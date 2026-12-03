import { env } from '../config/env.js';

export const notFound = (req, res) => res.status(404).json({ ok: false, message: 'Not found' });

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ ok: false, message: 'Invalid JSON.' });
  if (err.message === 'Not allowed by CORS') return res.status(403).json({ ok: false, message: 'Origin not allowed.' });
  console.error('[error]', req.method, req.originalUrl, env.isProd ? err.message : err);
  res.status(500).json({ ok: false, message: 'Something went wrong on our side. Please try again.' });
}
