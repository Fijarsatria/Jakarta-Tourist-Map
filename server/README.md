# Jakarta Tourist Map (JTM) Backend

Node.js + Express REST API backed by MySQL for the Jakarta Tourist Map (JTM) web app.

## 1. ERD Description

- **users**
  - One-to-many with `locations` via `created_by` (admin ownership).
  - One-to-many with `reviews`; cascading delete removes user reviews.
  - Many-to-many with `locations` through `favorites`.
- **locations**
  - One-to-many with `location_photos`.
  - Aggregates data from `reviews` (`avg_rating`, `total_reviews`).
  - Many-to-many with `users` via `favorites`.
- **location_photos**
  - Belongs to a single `location`.
- **reviews**
  - Belongs to `users` and `locations`.
  - Unique constraint `(user_id, location_id)` enforces one review per pair.
- **favorites**
  - Join table between `users` and `locations` with PK `(user_id, location_id)`.

## 2. MySQL Schema

```sql
CREATE TABLE users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('user','admin') NOT NULL DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE locations (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(180) NOT NULL,
  category VARCHAR(80) NOT NULL,
  latitude DECIMAL(10,7) NOT NULL,
  longitude DECIMAL(10,7) NOT NULL,
  address VARCHAR(255) NOT NULL,
  description TEXT,
  main_photo_url VARCHAR(255),
  avg_rating DECIMAL(3,2) DEFAULT 0,
  total_reviews INT UNSIGNED DEFAULT 0,
  is_featured TINYINT(1) DEFAULT 0,
  created_by BIGINT UNSIGNED,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_locations_created_by FOREIGN KEY (created_by) REFERENCES users(id)
    ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE location_photos (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  location_id BIGINT UNSIGNED NOT NULL,
  photo_url VARCHAR(255) NOT NULL,
  caption VARCHAR(255),
  CONSTRAINT fk_location_photos_location FOREIGN KEY (location_id) REFERENCES locations(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE reviews (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  location_id BIGINT UNSIGNED NOT NULL,
  rating TINYINT UNSIGNED NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_review_user_location (user_id, location_id),
  CONSTRAINT fk_reviews_user FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_reviews_location FOREIGN KEY (location_id) REFERENCES locations(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE favorites (
  user_id BIGINT UNSIGNED NOT NULL,
  location_id BIGINT UNSIGNED NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, location_id),
  CONSTRAINT fk_favorites_user FOREIGN KEY (user_id) REFERENCES users(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_favorites_location FOREIGN KEY (location_id) REFERENCES locations(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;
```

## 3. Getting Started

1. Duplicate `.env.example` to `.env` and set database + JWT secrets.
2. Install dependencies: `npm install`
3. Run migrations / execute schema SQL above in your MySQL instance.
4. Start API server: `npm run dev`

The API endpoints and middleware implementation live under `src/`.

## 4. Deploying to Render with InfinityFree MySQL

- Duplikasi `.env.example` menjadi `.env` untuk pengembangan lokal dan biarkan tetap ter-gitignore.
- Di dashboard Render, set Environment Variables:
  - `DB_HOST=sql210.infinityfree.com`
  - `DB_PORT=3306`
  - `DB_USER=if0_40590837`
  - `DB_PASSWORD=(isi password MySQL InfinityFree)`
  - `DB_NAME=if0_40590837_XXX`
- Build command: `npm install`
- Start command: `npm start`
- Password jangan pernah di-commit; simpan hanya di `.env` lokal (yang sudah di-gitignore) dan di Environment Variables Render.
