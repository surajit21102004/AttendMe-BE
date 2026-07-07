const pool = require('../config/db');

exports.env = (req, res) => {
  res.json({
    db_user: process.env.DB_USER || null,
    db_host: process.env.DB_HOST || null,
    db_name: process.env.DB_NAME || null,
    port: process.env.PORT || null,
  });
};

exports.dbCheck = async (req, res) => {
  try {
    // Try a light-weight connection check
    const [rows] = await pool.query('SELECT 1 AS ok');
    res.json({ success: true, message: 'DB connected', rows });
  } catch (err) {
    res.status(500).json({ success: false, message: 'DB connection failed', error: err.message });
  }
};
