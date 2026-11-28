import type { IncomingMessage, ServerResponse } from 'node:http';

interface VercelLikeResponse extends ServerResponse {
  status?: (statusCode: number) => VercelLikeResponse;
  json?: (body: unknown) => void;
}

export default function handler(
  _req: IncomingMessage,
  res: VercelLikeResponse
): void {
  const payload = {
    ok: true,
    smtpConfigured: Boolean(
      process.env.GMAIL_SMTP_APP_PASSWORD?.replace(/\s+/g, '').trim()
    ),
  };
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    const withStatus = res.status(200);
    if (typeof withStatus.json === 'function') {
      withStatus.json(payload);
      return;
    }
  }
  res.statusCode = 200;
  res.end(JSON.stringify(payload));
}
