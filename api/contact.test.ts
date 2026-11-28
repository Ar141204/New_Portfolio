import test from 'node:test';
import assert from 'node:assert/strict';
import { Readable } from 'node:stream';
import {
  handleContactRequest,
  type VercelLikeRequest,
  type VercelLikeResponse,
} from './contact';

function createMockRequest(
  method: string,
  body?: unknown,
  headers: Record<string, string> = {}
): VercelLikeRequest {
  const req = Readable.from([]) as unknown as VercelLikeRequest;
  req.method = method;
  req.headers = headers;
  req.body = body;
  Object.defineProperty(req, 'socket', {
    value: { remoteAddress: '203.0.113.10' },
  });
  return req;
}

function createMockResponse() {
  const headers: Record<string, string> = {};
  let statusCode = 200;
  let jsonBody: unknown = null;

  const res = {
    setHeader(name: string, value: string) {
      headers[name.toLowerCase()] = value;
      return this;
    },
    status(code: number) {
      statusCode = code;
      return this;
    },
    json(payload: unknown) {
      jsonBody = payload;
    },
    end(chunk?: string) {
      if (chunk) {
        jsonBody = JSON.parse(chunk);
      }
    },
  } as unknown as VercelLikeResponse;

  return {
    res,
    getStatus: () => statusCode,
    getBody: () => jsonBody as Record<string, unknown>,
    getHeaders: () => headers,
  };
}

test('Vercel /api/contact rejects non-POST requests with 405', async () => {
  const req = createMockRequest('GET');
  const mock = createMockResponse();
  await handleContactRequest(req, mock.res);
  assert.equal(mock.getStatus(), 405);
  assert.equal(mock.getBody().ok, false);
});

test('Vercel /api/contact returns 400 with fieldErrors on invalid fields', async () => {
  const req = createMockRequest('POST', {
    name: 'A',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Too short',
  });
  const mock = createMockResponse();
  await handleContactRequest(req, mock.res);
  assert.equal(mock.getStatus(), 400);
  assert.equal(mock.getBody().ok, false);
  assert.ok(mock.getBody().fieldErrors);
});

test('Vercel /api/contact silently accepts honeypot spam submissions', async () => {
  const req = createMockRequest('POST', {
    name: 'Bot',
    email: 'bot@example.com',
    message: 'Buy links now please',
    website: 'https://spam.example.com',
  });
  const mock = createMockResponse();
  await handleContactRequest(req, mock.res);
  assert.equal(mock.getStatus(), 200);
  assert.equal(mock.getBody().ok, true);
});

const SMTP_PASS_ENV_KEYS = [
  'GMAIL_SMTP_APP_PASSWORD',
  'GMAIL_APP_PASSWORD',
  'GOOGLE_APP_PASSWORD',
  'EMAIL_APP_PASSWORD',
  'APP_PASSWORD',
  'SMTP_APP_PASSWORD',
  'SMTP_PASSWORD',
  'SMTP_PASS',
  'GMAIL_PASSWORD',
  'GMAIL_PASS',
] as const;

test('Vercel /api/contact returns clear 503 guidance when GMAIL_SMTP_APP_PASSWORD is missing', async () => {
  const savedEnv = new Map<string, string | undefined>();
  for (const key of SMTP_PASS_ENV_KEYS) {
    savedEnv.set(key, process.env[key]);
    delete process.env[key];
  }
  try {
    const req = createMockRequest(
      'POST',
      {
        name: 'Abdul Rahman M',
        email: 'abdulrahman14122004@gmail.com',
        subject: 'Testing',
        message: 'Final form testing from Live website',
      },
      { 'x-forwarded-for': '198.51.100.42' }
    );
    const mock = createMockResponse();
    await handleContactRequest(req, mock.res);
    assert.equal(mock.getStatus(), 503);
    assert.equal(mock.getBody().ok, false);
    assert.match(String(mock.getBody().error), /GMAIL_SMTP_APP_PASSWORD/);
    assert.match(String(mock.getBody().error), /Redeploy/);
  } finally {
    for (const [key, value] of savedEnv.entries()) {
      if (value !== undefined) {
        process.env[key] = value;
      }
    }
  }
});
