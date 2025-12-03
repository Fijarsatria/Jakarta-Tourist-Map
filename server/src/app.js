import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes.js';
import locationRoutes from './routes/locations.routes.js';
import favoritesRoutes from './routes/favorites.routes.js';
import reviewsRoutes from './routes/reviews.routes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api', locationRoutes);
app.use('/api', favoritesRoutes);
app.use('/api/locations/:id/reviews', reviewsRoutes);

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Internal server error' });
});

export default app;
