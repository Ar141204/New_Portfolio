import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import express, { type Request, type Response } from 'express';
import nodemailer from 'nodemailer';
import {
  sanitizeContactInput,
  validateContactForm,
} from './src/utils/portfolioLogic.ts';

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const DATA_DIR = path.resolve(process.cwd(), '.data');
const INQUIRIES_FILE = path.resolve(DATA_DIR, 'inquiries.ndjson');
const DEFAULT_RECIPIENT = 'rahman14122004@gmail.com';

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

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

async function persistInquiry(record: {
  id: string;
  timestamp: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  deliveredVia: 'email' | 'inbox';
}): Promise<void> {
  if (!INQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path configuration');
  }
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.appendFile(INQUIRIES_FILE, `${JSON.stringify(record)}\n`, 'utf8');
}

async function sendViaGmailSmtp(payload: {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<boolean> {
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
    return false;
  }

  const recipient =
    process.env.CONTACT_TO_EMAIL?.replace(/^["']|["']$/g, '').trim() ||
    smtpUser;
  const emailSubject = `[Portfolio ${payload.id}] ${payload.subject || 'New Inquiry'}`;
  const textBody = [
    `Reference: ${payload.id}`,
    `From: ${payload.name} <${payload.email}>`,
    `Topic: ${payload.subject || 'Portfolio Inquiry'}`,
    '',
    payload.message,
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
      replyTo: payload.email,
      subject: emailSubject,
      text: textBody,
    });
    return true;
  } catch {
    return false;
  } finally {
    transporter.close();
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));
  app.use(
    (
      err: unknown,
      req: Request,
      res: Response,
      next: (err?: unknown) => void
    ) => {
      if (err && req.path.startsWith('/api/')) {
        res.status(400).json({
          ok: false,
          error: 'Invalid or oversized request payload.',
        });
        return;
      }
      next(err);
    }
  );

  app.get('/api/health', (_req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.json({ ok: true });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({
        ok: false,
        error: 'Invalid request payload.',
      });
      return;
    }

    // Silent honeypot drop for automated bots
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(200).json({
        ok: true,
        id: 'AR-RECEIVED',
        deliveredVia: 'inbox',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    const clientKey = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientKey)) {
      res.status(429).json({
        ok: false,
        error: 'Too many messages sent recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const sanitized = sanitizeContactInput({
      name: typeof body.name === 'string' ? body.name : '',
      email: typeof body.email === 'string' ? body.email : '',
      subject: typeof body.subject === 'string' ? body.subject : '',
      message: typeof body.message === 'string' ? body.message : '',
    });

    const validation = validateContactForm(sanitized);
    if (!validation.isValid) {
      res.status(400).json({
        ok: false,
        error: 'Please check the highlighted fields and try again.',
        fieldErrors: validation.errors,
      });
      return;
    }

    const id = `AR-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const timestamp = new Date().toISOString();

    const sentEmail = await sendViaGmailSmtp({
      id,
      name: sanitized.name,
      email: sanitized.email,
      subject: sanitized.subject,
      message: sanitized.message,
    });
    const deliveredVia: 'email' | 'inbox' = sentEmail ? 'email' : 'inbox';

    try {
      await persistInquiry({
        id,
        timestamp,
        name: sanitized.name,
        email: sanitized.email,
        subject: sanitized.subject || 'Portfolio Inquiry',
        message: sanitized.message,
        deliveredVia,
      });
    } catch {
      if (!sentEmail) {
        res.status(500).json({
          ok: false,
          error: 'Could not deliver your message right now. Please try emailing directly.',
        });
        return;
      }
    }

    res.status(200).json({
      ok: true,
      id,
      deliveredVia,
      timestamp,
    });
  });

  if (IS_PRODUCTION) {
    const distDir = path.resolve(process.cwd(), 'dist');
    const indexHtml = path.resolve(distDir, 'index.html');
    app.use(express.static(distDir, { index: false }));
    app.use((_req: Request, res: Response) => {
      res.sendFile(indexHtml);
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
