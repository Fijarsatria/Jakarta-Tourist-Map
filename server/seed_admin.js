import bcrypt from "bcryptjs";
import mysql from "mysql2/promise";
import "dotenv/config";

const admin = {
  name: "Admin",
  email: "adminjtm@gmail.com",
  password: "AdminGanteng",
  role: "admin",
};

const pool = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1",
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "jtm_db",
});

(async () => {
  try {
    const hash = await bcrypt.hash(admin.password, 10);
    const [rows] = await pool.query("SELECT id FROM users WHERE email = ?", [admin.email]);

    if (rows.length) {
      await pool.query(
        "UPDATE users SET name = ?, password_hash = ?, role = 'admin' WHERE email = ?",
        [admin.name, hash, admin.email]
      );
      console.log("Admin user updated:", admin.email);
    } else {
      await pool.query(
        "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
        [admin.name, admin.email, hash, admin.role]
      );
      console.log("Admin user created:", admin.email);
    }
  } catch (err) {
    console.error("Failed to seed admin:", err.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
})();
