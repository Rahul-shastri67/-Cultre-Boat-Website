import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { env } from './config/env.js';
import { connectDb } from './config/db.js';
import routes from './routes/index.js';
import { apiLimiter } from './middleware/rateLimit.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';
import { seed } from './seed/seed.js';
import { dbReady } from './config/db.js';

const app = express();
app.set('trust proxy', 1); // Render and most hosts sit behind a proxy

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({
  origin(origin, cb) {
    const devLocal = !env.isProd && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin || '');
    if (!origin || devLocal || env.clientOrigins.includes(origin)) return cb(null, true); // no Origin = curl / server-to-server
    cb(new Error('Not allowed by CORS'));
  },
  methods: ['GET', 'POST'],
}));
app.use(express.json({ limit: '20kb' }));
app.use('/api', apiLimiter, routes);
app.use(notFound);
app.use(errorHandler);

const start = () => {
  // Listen first so the site is reachable immediately; the DB connects in the background.
  // Until it is connected the API serves the bundled seed data.
  app.listen(env.port, () => console.log(`[server] http://localhost:${env.port}/api/health`));
  connectDb().then(async () => {
    if (dbReady()) { try { await seed(); } catch (e) { console.error('[seed] failed:', e.message); } }
  });
};

if (process.env.NODE_ENV !== 'test') start();
export default app;
