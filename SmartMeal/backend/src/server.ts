import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import { createApp } from './app';
import { env } from './config/env';
import { prisma, testDatabaseConnection } from './config/prisma';

async function bootstrap() {
  const app = createApp();
  const server = http.createServer(app);

  const io = new SocketIOServer(server, {
    cors: {
      origin: env.FRONTEND_URL,
      credentials: true,
    },
  });

  io.on('connection', (socket) => {
    socket.on('disconnect', () => {
      // Socket disconnected
    });
  });

  const dbStatus = await testDatabaseConnection();
  if (dbStatus.connected) {
    console.log('NeonDB PostgreSQL connection verified.');
  } else {
    console.warn(`NeonDB not connected yet: ${dbStatus.error}`);
  }

  server.listen(env.PORT, () => {
    console.log(`SmartMeal backend listening on http://localhost:${env.PORT}`);
  });

  const shutdown = async () => {
    await prisma.$disconnect();
    server.close(() => process.exit(0));
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

bootstrap().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

