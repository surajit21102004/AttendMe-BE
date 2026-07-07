const pool = require('../config/db');

exports.testInsert = async (req, res) => {
  try {
    await pool.execute(
      'CREATE TABLE IF NOT EXISTS test_table (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255), created_at DATETIME)'
    );

    const [result] = await pool.execute(
      'INSERT INTO test_table (name, created_at) VALUES (?, NOW())',
      ['AttendMe test']
    );

    res.status(201).json({
      success: true,
      message: 'Insert successful',
      insertedId: result.insertId
    });
  } catch (error) {
    console.error('DB insert error:', error);
    res.status(500).json({
      success: false,
      message: 'Insert failed',
      error: error.message
    });
  }
};
