// backend/models/User.sql.js
import pool from "../db/mySQL.js";

// create user (returns insertId)
export const createUser = async (userData) => {
  const { fullName, contactNumber, whatsappNumber, email, aadhaarNumber, panNumber } = userData;
  const [result] = await pool.execute(
    `INSERT INTO users (fullName, contactNumber, whatsappNumber, email, aadhaarNumber, panNumber)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [fullName, contactNumber, whatsappNumber, email, aadhaarNumber, panNumber]
  );
  return result.insertId;
};

export const getUserById = async (id) => {
  const [rows] = await pool.execute("SELECT * FROM users WHERE id = ?", [id]);
  return rows[0];
};
