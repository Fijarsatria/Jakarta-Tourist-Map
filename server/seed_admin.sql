-- Seed / upsert admin user for JTM
-- Password hash generated with bcrypt 10 rounds:
--   node -e "import('bcryptjs').then(b=>b.default.hash('AdminGanteng',10).then(console.log))"
-- Replace the hash below if you regen with a new password.

SET @name = 'Admin';
SET @mail = 'adminjtm@gmail.com';
SET @role = 'admin';
SET @hash = '$2a$10$P3Xg8hAsvE7BWGvu8G81SevNRvQ8jXBcG6eBNDKxX8Qx0wi0n4rQC'; -- bcrypt hash for "AdminGanteng"

INSERT INTO users (name, email, password_hash, role)
SELECT @name, @mail, @hash, @role
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = @mail);

UPDATE users
SET name = @name,
    password_hash = @hash,
    role = @role
WHERE email = @mail;
