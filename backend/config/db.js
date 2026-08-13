// config/db.js
// Sets up a connection pool to MySQL/TiDB Cloud using mysql2.

const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT),

  // TiDB Cloud uses an SSL connection.
  // This allows the connection despite the certificate-chain
  // issue encountered during local testing.
  ssl: {
    rejectUnauthorized: false,
  },

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Quick connection check when the server starts.
pool
  .getConnection()
  .then((connection) => {
    console.log("MySQL/TiDB connected successfully");
    connection.release();
  })
  .catch((error) => {
    console.error("MySQL/TiDB connection failed:", error.message);
  });

module.exports = pool;