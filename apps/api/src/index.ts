import express from 'express';
import cors from 'cors';
import { dbClient } from '@/db';
import { publicRouter, privateRouter } from '@/routes';

const app = express();
const port = process.env.PORT || 3000;

const startServer = async () => {
  // 1. Initialize database connection
  try {
    await dbClient.connect();
    console.log('[server]: Database connected successfully');
  } catch (error) {
    console.error('[server]: Database connection failed:', error);
    // Do not crash server in dev/test mock setups if DATABASE_URL is unavailable
    if (process.env.NODE_ENV === 'production') {
      throw error;
    }
  }

  // 2. Setup Global Middlewares
  app.use(express.json());
  app.use(cors({ origin: true, credentials: true }));

  // 3. Register Routing Layers
  app.use('/api/public', publicRouter);
  app.use('/api/private', privateRouter);

  // 4. Start HTTP Server
  app.listen(port, () => {
    console.log(`[server]: API running on port ${port}`);
  });
};

startServer().catch((error) => {
  console.error('[server]: Bootstrapping error:', error);
  process.exit(1);
});
