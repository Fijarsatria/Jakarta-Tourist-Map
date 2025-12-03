import { Router } from 'express';
import { query, withTransaction } from '../db.js';
import asyncHandler from '../utils/asyncHandler.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router({ mergeParams: true });

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const locationId = req.params.id;
    const [reviews] = await query(
      `SELECT r.id, r.rating, r.comment, r.created_at, r.updated_at, u.name AS user_name
       FROM reviews r
       JOIN users u ON u.id = r.user_id
       WHERE r.location_id = ?
       ORDER BY r.created_at DESC`,
      [locationId]
    );
    return res.json(reviews);
  })
);

router.post(
  '/',
  requireAuth,
  asyncHandler(async (req, res) => {
    const locationId = req.params.id;
    const { rating, comment } = req.body;
    const numericRating = Number(rating);
    const normalizedComment =
      typeof comment === 'string' && comment.trim().length ? comment.trim() : null;

    if (!Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    const [locations] = await query('SELECT id FROM locations WHERE id = ?', [locationId]);
    if (!locations.length) return res.status(404).json({ message: 'Location not found' });

    await withTransaction(async conn => {
      const [existing] = await conn.execute(
        'SELECT id FROM reviews WHERE user_id = ? AND location_id = ?',
        [req.user.id, locationId]
      );

      if (existing.length) {
        await conn.execute(
          'UPDATE reviews SET rating = ?, comment = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
          [numericRating, normalizedComment, existing[0].id]
        );
      } else {
        await conn.execute(
          'INSERT INTO reviews (user_id, location_id, rating, comment) VALUES (?, ?, ?, ?)',
          [req.user.id, locationId, numericRating, normalizedComment]
        );
      }

      const [statsRows] = await conn.execute(
        'SELECT COALESCE(AVG(rating),0) AS avg_rating, COUNT(*) AS total_reviews FROM reviews WHERE location_id = ?',
        [locationId]
      );
      const stats = statsRows[0];
      await conn.execute(
        'UPDATE locations SET avg_rating = ?, total_reviews = ? WHERE id = ?',
        [Number(stats.avg_rating || 0), stats.total_reviews, locationId]
      );
    });

    return res.json({ message: 'Review saved' });
  })
);

export default router;
