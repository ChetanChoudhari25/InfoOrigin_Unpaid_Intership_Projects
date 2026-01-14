const mysql = require("mysql2");
require("dotenv").config();

const db = mysql.createConnection({
  host: process.env.HOST,
  user: process.env.USER,
  password: process.env.PASS,
  database: process.env.DB
}).promise();

// db.connect(err => {
//   if (err) {
//     console.error("Database connection failed:", err.message);
//     process.exit(1);
//   }
//   console.log("Connected to MySQL database.");
// });

module.exports = db;