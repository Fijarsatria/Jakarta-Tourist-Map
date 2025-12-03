import { Router } from 'express';
import { query, withTransaction } from '../db.js';
import asyncHandler from '../utils/asyncHandler.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get(
  '/locations',
  asyncHandler(async (req, res) => {
    const [rows] = await query(
      `SELECT l.*, COALESCE(l.avg_rating, 0) AS avg_rating, COALESCE(l.total_reviews, 0) AS total_reviews
       FROM locations l
       ORDER BY l.is_featured DESC, l.created_at DESC`
    );

    const [photos] = await query('SELECT * FROM location_photos');

    const locationsWithPhotos = rows.map(loc => {
      const locPhotos = photos.filter(p => p.location_id === loc.id);
      return { ...loc, photos: locPhotos };
    });

    return res.json(locationsWithPhotos);
  })
);

router.get(
  '/locations/:id',
  asyncHandler(async (req, res) => {
    const locationId = req.params.id;
    const [locations] = await query('SELECT * FROM locations WHERE id = ?', [locationId]);
    if (!locations.length) return res.status(404).json({ message: 'Location not found' });
    const [photos] = await query(
      'SELECT id, photo_url, caption FROM location_photos WHERE location_id = ? ORDER BY id ASC',
      [locationId]
    );
    return res.json({ ...locations[0], photos });
  })
);

router.get(
  '/admin/locations',
  requireAuth,
  requireAdmin,
  asyncHandler(async (req, res) => {
    const [rows] = await query(
      `SELECT l.*, 
              COALESCE(l.avg_rating, 0)       AS avg_rating,
              COALESCE(l.total_reviews, 0)    AS total_reviews
       FROM locations l
       ORDER BY l.is_featured DESC, l.created_at DESC`
    );
    return res.json(rows);
  })
);

router.post(
  '/admin/locations',
  requireAuth,
  requireAdmin,
  asyncHandler(async (req, res) => {
    const {
      name,
      category,
      latitude,
      longitude,
      address,
      description,
      main_photo_url,
      is_featured = 0,
      photos = []
    } = req.body;

    if (!name || !category || latitude === undefined || longitude === undefined || !address) {
      return res
        .status(400)
        .json({ message: 'Name, category, latitude, longitude, and address are required' });
    }

    const locationId = await withTransaction(async conn => {
      const [result] = await conn.execute(
        `INSERT INTO locations
         (name, category, latitude, longitude, address, description, main_photo_url, is_featured, created_by)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          name,
          category,
          latitude,
          longitude,
          address,
          description || null,
          main_photo_url || null,
          is_featured ? 1 : 0,
          req.user.id
        ]
      );

      const newLocationId = result.insertId;
      if (Array.isArray(photos) && photos.length) {
        const values = photos
          .filter(photo => photo && photo.photo_url)
          .map(photo => [newLocationId, photo.photo_url, photo.caption || null]);
        if (values.length) {
          await conn.query(
            'INSERT INTO location_photos (location_id, photo_url, caption) VALUES ?',
            [values]
          );
        }
      }
      return newLocationId;
    });
    res.status(201).json({ id: locationId });
  })
);

router.put(
  '/admin/locations/:id',
  requireAuth,
  requireAdmin,
  asyncHandler(async (req, res) => {
    const locationId = req.params.id;
    const {
      name,
      category,
      latitude,
      longitude,
      address,
      description,
      main_photo_url,
      is_featured,
      photos
    } = req.body;

    const fields = [];
    const values = [];
    const pushField = (field, value) => {
      fields.push(`${field} = ?`);
      values.push(value);
    };

    if (name !== undefined) pushField('name', name);
    if (category !== undefined) pushField('category', category);
    if (latitude !== undefined) pushField('latitude', latitude);
    if (longitude !== undefined) pushField('longitude', longitude);
    if (address !== undefined) pushField('address', address);
    if (description !== undefined) pushField('description', description);
    if (main_photo_url !== undefined) pushField('main_photo_url', main_photo_url);
    if (is_featured !== undefined) pushField('is_featured', is_featured ? 1 : 0);

    if (!fields.length && !Array.isArray(photos)) {
      return res.status(400).json({ message: 'Nothing to update' });
    }

    await withTransaction(async conn => {
      if (fields.length) {
        await conn.execute(
          `UPDATE locations SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
          [...values, locationId]
        );
      }

      if (Array.isArray(photos)) {
        await conn.execute('DELETE FROM location_photos WHERE location_id = ?', [locationId]);
        const valuesToInsert = photos
          .filter(photo => photo && photo.photo_url)
          .map(photo => [locationId, photo.photo_url, photo.caption || null]);
        if (valuesToInsert.length) {
          await conn.query(
            'INSERT INTO location_photos (location_id, photo_url, caption) VALUES ?',
            [valuesToInsert]
          );
        }
      }
    });

    return res.json({ message: 'Location updated' });
  })
);

router.delete(
  '/admin/locations/:id',
  requireAuth,
  requireAdmin,
  asyncHandler(async (req, res) => {
    const [result] = await query('DELETE FROM locations WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Location not found' });
    return res.json({ message: 'Location deleted' });
  })
);

export default router;
