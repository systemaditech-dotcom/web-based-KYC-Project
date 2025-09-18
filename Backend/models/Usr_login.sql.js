// backend/models/User.sql.js
import logpool from "../db/userLoginInfo.js";

// create user (returns insertId)
export const createUser = async (userData) => {

  const sql = `INSERT INTO users (id, userId, password, fullName, userType, CurrentStatus, notification) VALUES (?, ?, ?, ?, ?, ?, ?)`;
  let userData1;
  if (Array.isArray(userData)) {
    userData1 = userData;
  } else {
    const { id, userId, password, fullName, userType } = userData;
    userData1 = [id, userId, password, fullName, userType];
  }
  const [result] = await logpool.execute(sql, userData1);
  return result.insertId;
};

export const getUserById = async (id) => {
  const [rows] = await logpool.execute("SELECT * FROM users WHERE id = ?", [id]);
  return rows[0];
};

