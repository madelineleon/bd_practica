const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  port: 3306,
  user: 'root',
  password: 'anais',
  database: 'personal',
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool;