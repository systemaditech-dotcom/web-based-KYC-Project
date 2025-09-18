// backend/routes/fileRoutes.js
import express from "express";
import multer from "multer";
import File from "../models/File.mongo.js";

const upload = multer({ dest: "uploads/" }); // simple disk storage
const router = express.Router();

router.post("/upload", upload.fields([
  { name: "aadhaarPdf", maxCount: 1 },
  { name: "panPdf", maxCount: 1 },
  { name: "images", maxCount: 2 }
]), async (req, res) => {
  try {
    const { userId } = req.body;
    const doc = new File({
      userId,
      aadhaarPdf: req.files?.aadhaarPdf?.[0]?.path,
      panPdf: req.files?.panPdf?.[0]?.path,
      images: (req.files?.images || []).map(f => f.path)
    });
    await doc.save();
    res.json({ message: "Files saved", doc });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
