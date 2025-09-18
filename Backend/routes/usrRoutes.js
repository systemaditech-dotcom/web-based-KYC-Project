// backend/routes/userRoutes.js
import express from "express";
import { createUser, getUserById } from "../models/Usr.sql.js";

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


// router.post(
//   "/api/KYC-NEW-USR",
//   upload.fields([
//     { name: "aadhaarPdf", maxCount: 1 },
//     { name: "panPdf", maxCount: 1 },
//     { name: "image1", maxCount: 1 },
//     { name: "image2", maxCount: 1 },
//   ]),
//   async (req, res) => {

//     const { id } = req.query;

//     try {
//       // 1. Text fields from the frontend
//       const userData = {
//         fullName: req.body.fullName,
//         contact: req.body.contact,
//         whatsrouter: req.body.whatsrouter,
//         email: req.body.email,
//         aadhaar: req.body.aadhaar,
//         pan: req.body.pan,
//       };

//       // 2. Files uploaded
//       const filesData = {
//         aadhaarPdf: req.files["aadhaarPdf"]?.[0],
//         panPdf: req.files["panPdf"]?.[0],
//         image1: req.files["image1"]?.[0],
//         image2: req.files["image2"]?.[0],
//       };

//       console.log("User Data:", userData);
//       console.log("Files Data:", filesData);

//       // const userId = uuidv4();

//       const userId = id;

//       // Insert query
//       const sql = `
//       INSERT INTO users (id, fullName, contact, whatsrouter, email, aadhaar, pan, CurrentStatus, notification)
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
//     `;

//       // Execute query
//       await pool.query(sql, [
//         userId,
//         userData.fullName,
//         userData.contact,
//         userData.whatsrouter,
//         userData.email,
//         userData.aadhaar,
//         userData.pan,
//         userData.CurrentStatus,
//         userData.notification,
//       ]);

//       // Create Mongoose document
//       const filesDoc = new File({
//         userId,
//         aadhaarPdf: filesData.aadhaarPdf,
//         panPdf: filesData.panPdf,
//         image1: filesData.image1,
//         image2: filesData.image2,
//       });

//       // Save to MongoDB
//       await filesDoc.save();

//       res.status(200).json({
//         message: "✅ User KYC info received successfully",
//         userData,
//         filesData,
//       });
//     } catch (err) {
//       console.error("Error saving file:", err);
//       res.status(500).json({ message: "Error saving User Information" });
//     }
//   });



router.get("/api/users-mysql-single", async (req, res) => {
  const id = req.params.user - id;
  try {
    const [rows] = await pool.execute("SELECT * FROM users WHERE id=?", [id]);
    res.json(rows);
  } catch (err) {
    console.error("MySQL Error:", err);
    res.status(500).json({ error: "Failed to fetch users from MySQL" });
  }
});


router.get("/api/users-mysql", async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM users");
    res.json(rows);
  } catch (err) {
    console.error("MySQL Error:", err);
    res.status(500).json({ error: "Failed to fetch users from MySQL" });
  }
});


router.get("/api/getinfo", async (req, res) => {
  try {
    const { id } = req.query;  // safely extract after the request comes in

    if (!id) {
      return res.status(400).json({ error: "Missing id parameter" });
    }

    // Use placeholder to avoid SQL injection
    const [rows] = await pool.execute(
      "SELECT * FROM users WHERE id = ?",
      [id]
    );

    res.json(rows);
  } catch (err) {
    console.error("MySQL Error:", err);
    res.status(500).json({ error: "Failed to fetch users from MySQL" });
  }
});


export default router;
