// backend/db/mysql.js
import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

const logpool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.USER_DB_NAME_SQL || "myapp",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export default logpool;
