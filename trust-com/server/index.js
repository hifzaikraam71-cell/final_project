import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import { seedDefaultAdmin } from './config/seedAdmin.js';
import authRoutes from './routes/authRoutes.js';
import dataRoutes from './routes/dataRoutes.js';
import committeeRoutes from './routes/committeeRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(null, true);
      }
    },
    credentials: true,
  })
);
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'TrustCom Admin API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/committees', committeeRoutes);
app.use('/api', dataRoutes);

app.use((err, req, res, next) => {
  res.status(500).json({ message: err.message || 'Server error' });
});

const startServer = async () => {
  await connectDB();
  await seedDefaultAdmin();

  if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
      console.log(`TrustCom Admin Server running on port ${PORT}`);
    });
  }
};

startServer().catch((err) => {
  console.error('Failed to start server:', err.message);
  process.exit(1);
});

export default app;
