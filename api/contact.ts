import crypto from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import nodemailer from 'nodemailer';

const DEFAULT_RECIPIENT = 'rahman14122004@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

export interface VercelLikeRequest extends IncomingMessage {
  body?: unknown;
  query?: Record<string, string | string[]>;
}

export interface VercelLikeResponse extends ServerResponse {
  status?: (statusCode: number) => VercelLikeResponse;
  json?: (body: unknown) => void;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function stripControlChars(value: string): string {
  return value.replace(/[\r\n\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, ' ');
}

function sanitizeContactPayload(raw: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  return {
    name: stripControlChars(raw.name).trim().slice(0, 120),
    email: stripControlChars(raw.email).trim().slice(0, 180),
    subject: stripControlChars(raw.subject).trim().slice(0, 180),
    message: raw.message.replace(/\x00/g, '').trim().slice(0, 4000),
  };
}

function validateContactPayload(values: {
  name: string;
  email: string;
  message: string;
}): { isValid: boolean; errors: ContactFormErrors } {
  const errors: ContactFormErrors = {};
  if (values.name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_REGEX.test(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.message.length < 10) {
    errors.message =
      'Please include a brief note (at least 10 characters) about your inquiry.';
  }
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

function isRateLimited(clientKey: string, now = Date.now()): boolean {
  const cutoff = now - RATE_WINDOW_MS;
  const recent = (rateBuckets.get(clientKey) ?? []).filter((ts) => ts > cutoff);

  if (recent.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(clientKey, recent);
    return true;
  }

  recent.push(now);
  rateBuckets.set(clientKey, recent);

  if (rateBuckets.size > 500) {
    for (const [key, timestamps] of rateBuckets.entries()) {
      const valid = timestamps.filter((ts) => ts > cutoff);
      if (valid.length === 0) {
        rateBuckets.delete(key);
      } else {
        rateBuckets.set(key, valid);
      }
    }
  }

  return false;
}

function sendJson(
  res: VercelLikeResponse,
  statusCode: number,
  payload: Record<string, unknown>
): void {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    const withStatus = res.status(statusCode);
    if (typeof withStatus.json === 'function') {
      withStatus.json(payload);
      return;
    }
  }
  res.statusCode = statusCode;
  res.end(JSON.stringify(payload));
}

async function readRawBody(req: VercelLikeRequest): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      try {
        return JSON.parse(req.body);
      } catch {
        return null;
      }
    }
    return req.body;
  }

  const chunks: Buffer[] = [];
  let totalBytes = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buf.length;
    if (totalBytes > 16 * 1024) {
      return null;
    }
    chunks.push(buf);
  }
  if (chunks.length === 0) return null;
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return null;
  }
}

export async function handleContactRequest(
  req: VercelLikeRequest,
  res: VercelLikeResponse
): Promise<void> {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, {
      ok: false,
      error: 'Method not allowed.',
    });
    return;
  }

  const body = await readRawBody(req);
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    sendJson(res, 400, {
      ok: false,
      error: 'Invalid request payload.',
    });
    return;
  }

  const record = body as Record<string, unknown>;

  // Silent honeypot drop for automated bots
  if (typeof record.website === 'string' && record.website.trim().length > 0) {
    sendJson(res, 200, {
      ok: true,
      id: 'AR-RECEIVED',
      deliveredVia: 'inbox',
      timestamp: new Date().toISOString(),
    });
    return;
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp = Array.isArray(forwarded)
    ? forwarded[0]
    : typeof forwarded === 'string'
      ? forwarded.split(',')[0]?.trim()
      : req.socket?.remoteAddress || 'unknown';

  if (isRateLimited(clientIp || 'unknown')) {
    sendJson(res, 429, {
      ok: false,
      error:
        'Too many messages sent recently. Please wait a few minutes and try again.',
    });
    return;
  }

  const sanitized = sanitizeContactPayload({
    name: typeof record.name === 'string' ? record.name : '',
    email: typeof record.email === 'string' ? record.email : '',
    subject: typeof record.subject === 'string' ? record.subject : '',
    message: typeof record.message === 'string' ? record.message : '',
  });

  const validation = validateContactPayload(sanitized);
  if (!validation.isValid) {
    sendJson(res, 400, {
      ok: false,
      error: 'Please check the highlighted fields and try again.',
      fieldErrors: validation.errors,
    });
    return;
  }

  const rawSmtpUser =
    process.env.GMAIL_SMTP_USER ||
    process.env.GMAIL_USER ||
    process.env.SMTP_USER ||
    process.env.EMAIL_USER;
  const smtpUser =
    rawSmtpUser?.replace(/^["']|["']$/g, '').trim() || DEFAULT_RECIPIENT;

  const rawSmtpPass =
    process.env.GMAIL_SMTP_APP_PASSWORD ||
    process.env.GMAIL_APP_PASSWORD ||
    process.env.GOOGLE_APP_PASSWORD ||
    process.env.EMAIL_APP_PASSWORD ||
    process.env.APP_PASSWORD ||
    process.env.SMTP_APP_PASSWORD ||
    process.env.SMTP_PASSWORD ||
    process.env.SMTP_PASS ||
    process.env.GMAIL_PASSWORD ||
    process.env.GMAIL_PASS;
  const smtpPass = rawSmtpPass
    ?.replace(/^["']|["']$/g, '')
    .replace(/\s+/g, '')
    .trim();

  if (!smtpPass) {
    sendJson(res, 503, {
      ok: false,
      error:
        'Email delivery is not configured on this deployment yet (add GMAIL_SMTP_APP_PASSWORD for Production in Vercel Environment Variables and trigger a Redeploy), or use the mail app button.',
    });
    return;
  }

  const id = `AR-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const timestamp = new Date().toISOString();
  const recipient =
    process.env.CONTACT_TO_EMAIL?.replace(/^["']|["']$/g, '').trim() ||
    smtpUser;
  const emailSubject = `[Portfolio ${id}] ${sanitized.subject || 'New Inquiry'}`;
  const textBody = [
    `Reference: ${id}`,
    `From: ${sanitized.name} <${sanitized.email}>`,
    `Topic: ${sanitized.subject || 'Portfolio Inquiry'}`,
    '',
    sanitized.message,
  ].join('\n');

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  });

  try {
    await transporter.sendMail({
      from: `"Abdul Rahman Portfolio" <${smtpUser}>`,
      to: recipient,
      replyTo: sanitized.email,
      subject: emailSubject,
      text: textBody,
    });
  } catch (error) {
    console.error('Vercel contact SMTP send failed:', error);
    sendJson(res, 502, {
      ok: false,
      error:
        'Email delivery failed on the server. Please try again or use the mail app button.',
    });
    return;
  } finally {
    transporter.close();
  }

  sendJson(res, 200, {
    ok: true,
    id,
    deliveredVia: 'email',
    timestamp,
  });
}

export default async function handler(
  req: VercelLikeRequest,
  res: VercelLikeResponse
): Promise<void> {
  return handleContactRequest(req, res);
}
