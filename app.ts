import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth';
import experienceRoutes from './routes/experiences';
import bookingRoutes from './routes/bookings';
import { logger } from './middleware/logger';
import { errorHandler } from './middleware/errorHandler';
import db from './db/knex';

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);

app.use('/auth', authRoutes);
app.use('/experiences', experienceRoutes);
app.use('/experiences', bookingRoutes); // since booking is under /experiences/:id/book

app.get('/health', async (req, res) => {
  try {
    await db.raw('SELECT 1');
    res.json({ status: 'ok' });
  } catch {
    res.status(500).json({ status: 'error' });
  }
});

app.use(errorHandler);

export default app;