// backend/routes/userRoutes.js
import express from "express";
import { createUser, getUserById } from "../models/Usr_login.sql.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const userId = await createUser(req.body);
    res.status(201).json({ userId });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const user = await getUserById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



router.post(
  "/KYC-NEW-USR-LOGIN",
  async (req, res) => {
    try {
      const userData = {
        userId: req.body.userId,
        password: req.body.password,
        fullName: req.body.fullName,
        userType: req.body.userType,
      };

      if (!userData.userId || !userData.password || !userData.fullName || !userData.userType) {
        return res.status(400).json({ message: "All fields are required" });
      }

      const userId = uuidv4();
      const newUserInfoArr= [
        userId,
        userData.userId,
        userData.password,
        userData.fullName,
        userData.userType,
      ];

      createUser(newUserInfoArr);

      res.status(200).json({
        message: "✅ User KYC info received successfully",
        userData,
      });
    } catch (err) {
      console.error("Error saving file:", err);
      res.status(500).json({ message: "Error saving User Information" });
    }
  });



router.get("/usrinfo", async (req, res) => {
  try {
    const [rows] = await getUserById("*");
    res.json(rows);
  } catch (err) {
    console.error("Error fetching user information:", err);
    res.status(500).json({ error: "Failed to fetch login data" });
  }
});



export default router;
