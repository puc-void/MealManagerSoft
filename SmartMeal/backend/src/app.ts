import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { env } from './config/env';
import { testDatabaseConnection } from './config/prisma';
import { errorHandler, notFoundHandler } from './middleware/error.middleware';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: env.FRONTEND_URL,
      credentials: true,
    })
  );
  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 300,
      standardHeaders: true,
      legacyHeaders: false,
    })
  );
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());

  app.get('/api/health', async (_req, res) => {
    const db = await testDatabaseConnection();
    res.status(db.connected ? 200 : 503).json({
      success: db.connected,
      service: 'smartmeal-backend',
      timestamp: new Date().toISOString(),
      database: db,
    });
  });

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

