// models/File.mongo.js
import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true }, // UUID link to MySQL user

    aadhaarPdf: {
      filename: String,
      path: String,
      mimetype: String,
      size: Number,
    },
    panPdf: {
      filename: String,
      path: String,
      mimetype: String,
      size: Number,
    },
    image1: {
      filename: String,
      path: String,
      mimetype: String,
      size: Number,
    },
    image2: {
      filename: String,
      path: String,
      mimetype: String,
      size: Number,
    },
  },
  { timestamps: true }
);

export default mongoose.model("File", fileSchema);
