import { Router } from 'express';
import { query } from '../db.js';
import asyncHandler from '../utils/asyncHandler.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get(
  '/me/favorites',
  requireAuth,
  asyncHandler(async (req, res) => {
    const [rows] = await query(
      `SELECT l.*, f.created_at AS favorited_at
       FROM favorites f
       JOIN locations l ON l.id = f.location_id
       WHERE f.user_id = ?
       ORDER BY f.created_at DESC`,
      [req.user.id]
    );
    res.json(rows);
  })
);

router.post(
  '/locations/:id/favorite',
  requireAuth,
  asyncHandler(async (req, res) => {
    const locationId = req.params.id;
    const [locations] = await query('SELECT id FROM locations WHERE id = ?', [locationId]);
    if (!locations.length) return res.status(404).json({ message: 'Location not found' });

    await query(
      'INSERT IGNORE INTO favorites (user_id, location_id) VALUES (?, ?)',
      [req.user.id, locationId]
    );
    res.status(201).json({ message: 'Added to favorites' });
  })
);

router.delete(
  '/locations/:id/favorite',
  requireAuth,
  asyncHandler(async (req, res) => {
    const [result] = await query('DELETE FROM favorites WHERE user_id = ? AND location_id = ?', [
      req.user.id,
      req.params.id
    ]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Favorite not found' });
    }
    res.json({ message: 'Removed from favorites' });
  })
);

export default router;
