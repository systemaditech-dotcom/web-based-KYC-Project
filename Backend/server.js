import express from "express";
import multer from "multer";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid";
import dotenv from "dotenv";
import csvParser from "csv-parser";
// import * as XLSX from "xlsx";
import XLSX from "xlsx";


import connectMongo from "./db/mongo.js";
import pool from "./db/mySQL.js";
import logpool from "./db/userLoginInfo.js";

import File from "./models/File.mongo.js";

import userRoutes from "./routes/usrRoutes.js";
import fileRoutes from "./routes/fileRoutes.js";
import usrLoginRoutes from "./routes/usrLoginRoutes.js"






const isValidName = (name) => /^[a-zA-Z\s]{2,100}$/.test(name);
const isValidPhone = (phone) => /^[6-9]\d{9}$/.test(phone);
const isValidAadhaar = (aadhaar) => /^\d{12}$/.test(aadhaar);
const isValidPAN = (pan) => /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan);
const isValidEmail = (email) => /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);

const isValidRow = (row) =>
  isValidName(row.fullName) &&
  isValidPhone(row.contact) &&
  isValidPhone(row.whatsapp) &&
  isValidAadhaar(row.aadhaar) &&
  isValidPAN(row.pan) &&
  isValidEmail(row.email);

// const validRows = rows.filter(isValidRow);
// const invalidRows = rows.filter(r => !isValidRow(r));
// console.log(`Valid rows: ${validRows.length}, Invalid rows: ${invalidRows.length}`);








dotenv.config();

// Fix __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to frontend/public
const FRONTEND_PUBLIC = path.join(__dirname, "../frontend/public");

// Store labeled_faces inside frontend/public
const LABELED_FACES_DIR = path.join(FRONTEND_PUBLIC, "labeled_faces");


const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());

// Mount routes
app.use("/api/usersinfo", userRoutes);
app.use("/api/files", fileRoutes);
app.use("/api/usrlogin", usrLoginRoutes);

app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));



// Ensure labeled_faces exists
if (!fs.existsSync(LABELED_FACES_DIR)) {
  fs.mkdirSync(LABELED_FACES_DIR, { recursive: true });
}


// Connect to MongoDB
connectMongo().catch(err => {
  console.error("Failed to connect to MongoDB, exiting.", err);
  process.exit(1);
});

// (Optional) Test MySQL pool at start
(async () => {
  try {
    const [rows] = await pool.query("SELECT 1 + 1 AS result");
    console.log("✅ MySQL pool OK", rows[0]);
  } catch (err) {
    console.error("❌ MySQL pool failed:", err.message);
  }
})();


// Multer config (temporary upload in backend/tmp)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const tmpPath = path.join(__dirname, "tmp");
    if (!fs.existsSync(tmpPath)) {
      fs.mkdirSync(tmpPath, { recursive: true });
    }
    cb(null, tmpPath);
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage });


// POST /api/add-person
app.post("/api/add-person", upload.single("image"), (req, res) => {
  try {
    const name = req.body.name?.trim();
    const file = req.file;

    if (!name || !file) {
      return res.status(400).json({ message: "Name and image are required." });
    }

    // sanitize folder name
    const safeName = name.replace(/[^a-z0-9_-]/gi, "_");

    const personFolder = path.join(LABELED_FACES_DIR, safeName);
    if (!fs.existsSync(personFolder)) {
      fs.mkdirSync(personFolder, { recursive: true });
    }

    // count existing files
    const existingFiles = fs.readdirSync(personFolder);
    const newIndex = existingFiles.length + 1;
    const filename = `${newIndex}.jpg`;
    const filepath = path.join(personFolder, filename);

    // move file
    fs.renameSync(file.path, filepath);

    res.json({ message: `✅ ${name} added successfully as ${filename}` });
  } catch (err) {
    console.error("Error saving file:", err);
    res.status(500).json({ message: "Error saving file" });
  }
});


app.post(
  "/api/KYC-NEW-USR",
  upload.fields([
    { name: "aadhaarPdf", maxCount: 1 },
    { name: "panPdf", maxCount: 1 },
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
  ]),
  async (req, res) => {

    const { id } = req.query;

    try {
      // 1. Text fields from the frontend
      console.log(req.body)
      const userData = {
        fullName: req.body.fullName,
        contact: req.body.contact,
        whatsapp: req.body.whatsapp,
        email: req.body.email,
        aadhaar: req.body.aadhaar,
        pan: req.body.pan,
        CurrentStatus: req.body.CurrentStatus,
        notification: req.body.notification,
      };

      // 2. Files uploaded
      const filesData = {
        aadhaarPdf: req.files["aadhaarPdf"]?.[0],
        panPdf: req.files["panPdf"]?.[0],
        image1: req.files["image1"]?.[0],
        image2: req.files["image2"]?.[0],
      };

      console.log("User Data:", userData);
      console.log("Files Data:", filesData);

      // const userId = uuidv4();

      const userId = id;

      // Insert query
      const sql = `
      INSERT INTO users (userId, fullName, contact, whatsapp, email, aadhaar, pan, CurrentStatus, notification)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

      // Execute query
      await pool.query(sql, [
        userId,
        userData.fullName,
        userData.contact,
        userData.whatsapp,
        userData.email,
        userData.aadhaar,
        userData.pan,
        userData.CurrentStatus,
        userData.notification,
      ]);

      // Create Mongoose document
      const filesDoc = new File({
        userId,
        aadhaarPdf: filesData.aadhaarPdf,
        panPdf: filesData.panPdf,
        image1: filesData.image1,
        image2: filesData.image2,
      });

      // Save to MongoDB
      await filesDoc.save();

      res.status(200).json({
        message: "✅ User KYC info received successfully",
        userData,
        filesData,
      });
    } catch (err) {
      console.error("Error saving file:", err);
      res.status(500).json({ message: "Error saving User Information" });
    }
  });

  
app.post(
  "/api/KYC-NEW-USR-CHECK-CHECKER",
  upload.fields([
    { name: "aadhaarPdf", maxCount: 1 },
    { name: "panPdf", maxCount: 1 },
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 },
  ]),
  async (req, res) => {

    const { id } = req.query;

    try {
      // 2. Files uploaded
      const filesData = {
        aadhaarPdf: req.files["aadhaarPdf"]?.[0],
        panPdf: req.files["panPdf"]?.[0],
        image1: req.files["image1"]?.[0],
        image2: req.files["image2"]?.[0],
      };

       // Create Mongoose document
      const filesDoc = new File({
        userId: id,
        aadhaarPdf: filesData.aadhaarPdf,
        panPdf: filesData.panPdf,
        image1: filesData.image1,
        image2: filesData.image2,
      });

      // Save to MongoDB
      await filesDoc.save();

      res.status(200).json({
        message: "✅ User KYC info received successfully",
        filesData,
      });

    }catch (err) {
      console.error("Error saving file:", err);
      res.status(500).json({ message: "Error saving User Information" });
    }
  });


app.post(
  "/api/KYC-NEW-USR-LOGIN",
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

      // Insert query
      const sql = `
      INSERT INTO users (id, userId, password, fullName, userType)
      VALUES (?, ?, ?, ?, ?)
    `;

      // Execute query
      await logpool.query(sql, [
        userId,
        userData.userId,
        userData.password,
        userData.fullName,
        userData.userType,
      ]);

      res.status(200).json({
        message: "✅ User KYC info received successfully",
        userData,
      });
    } catch (err) {
      console.error("Error saving file:", err);
      res.status(500).json({ message: "Error saving User Information" });
    }
  });



// app.post("/api/upload-user-data", upload.single("file"), async (req, res) => {
//   try {
//     if (!req.file) return res.status(400).json({ message: "No file uploaded" });

//     const filePath = req.file.path;
//     const ext = req.file.originalname.split(".").pop().toLowerCase();
//     let users = [];
//     // let allUsers = [];
//     let validUsers = [];    // to insert into DB
//     let invalidUsers = [];  // rows failing validation

//     const validateAndMap = (r) => {
//       const rowObj = {
//         userId: r.userId,
//         fullName: r.fullName,
//         contact: r.contact,
//         whatsapp: r.whatsapp,
//         email: r.email,
//         aadhaar: r.aadhaar,
//         pan: r.pan,
//       };

//       if (isValidRow(rowObj)) {
//         validUsers.push([
//           rowObj.userId,
//           rowObj.fullName,
//           rowObj.contact,
//           rowObj.whatsapp,
//           rowObj.email,
//           rowObj.aadhaar,
//           rowObj.pan,
//         ]);
//       } else {
//         invalidUsers.push(rowObj);
//       }
//     };



//     if (ext === "csv" || ext === "txt") {
//       // Parse CSV/TXT
//       const rows = [];

//       fs.createReadStream(filePath)
//         .pipe(csvParser())
//         .on("data", (row) => rows.push(row))
//         .on("end", async () => {
//           users = rows.map((r) => [
//             r.userId,
//             r.fullName,
//             r.contact,
//             r.whatsapp,
//             r.email,
//             r.aadhaar,
//             r.pan,
//           ]);

//           // allUsers.push(users);

//           users.forEach(validateAndMap);

//           // Insert into MySQL
//           const sql = `INSERT INTO users (userId, fullName, contact, whatsapp, email, aadhaar, pan) VALUES ?`;
//           await pool.query(sql, [users]);

//           fs.unlinkSync(filePath);
//           res.json({ message: "CSV/TXT uploaded & saved", count: users.length, users, validUsers, invalidUsers });
//         });
//     } else if (ext === "xls" || ext === "xlsx") {
//       // Parse Excel
//       const workbook = XLSX.readFile(filePath);
//       const sheetName = workbook.SheetNames[0];
//       const data = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

//       users = data.map((r) => [
//         r.userId,
//         r.fullName,
//         r.contact,
//         r.whatsapp,
//         r.email,
//         r.aadhaar,
//         r.pan,
//       ]);

//       // allUsers.push(users);

//       const sql = `INSERT INTO users (userId, fullName, contact, whatsapp, email, aadhaar, pan) VALUES ?`;
//       await pool.query(sql, [users]);

//       fs.unlinkSync(filePath);
//       res.json({ message: "Excel uploaded & saved", count: users.length, users, validUsers, invalidUsers });
//     } else {
//       return res.status(400).json({ message: "Invalid file type" });
//     }
//   } catch (error) {
//     console.error("Error uploading file:", error);
//     res.status(500).json({ message: "Server error", error: error.message });
//   }
// });


app.post("/api/upload-user-data", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const filePath = req.file.path;
    const ext = req.file.originalname.split(".").pop().toLowerCase();

    let users = [];        // all rows in array form
    let validUsers = [];   // valid rows in array form
    let invalidUsers = []; // invalid rows in array form

    // Helper function to validate a row and push into valid/invalid arrays
    const validateAndMap = (r) => {
      const rowObj = {
        userId: r.userId,
        fullName: r.fullName,
        contact: r.contact,
        whatsapp: r.whatsapp,
        email: r.email,
        aadhaar: r.aadhaar,
        pan: r.pan,
      };

      const rowArray = [
        rowObj.userId,
        rowObj.fullName,
        rowObj.contact,
        rowObj.whatsapp,
        rowObj.email,
        rowObj.aadhaar,
        rowObj.pan,
      ];

      users.push(rowArray); // keep track of all rows

      if (isValidRow(rowObj)) {
        validUsers.push(rowArray);
      } else {
        invalidUsers.push(rowArray);
      }
    };

    if (ext === "csv" || ext === "txt") {
      // Parse CSV/TXT
      const rows = [];

      fs.createReadStream(filePath)
        .pipe(csvParser())
        .on("data", (row) => rows.push(row))
        .on("end", async () => {
          rows.forEach(validateAndMap);

          // Insert only valid users

          // if (validUsers.length > 0) {
          //   const sql = `INSERT INTO users (userId, fullName, contact, whatsapp, email, aadhaar, pan) VALUES ?`;
          //   await pool.query(sql, [validUsers]);
          // }

          fs.unlinkSync(filePath);
          res.json({
            message: "CSV/TXT uploaded & processed",
            count: users.length,
            users,
            validUsers,
            invalidUsers,
          });
        });
    } else if (ext === "xls" || ext === "xlsx") {
      // Parse Excel
      const workbook = XLSX.readFile(filePath);
      const sheetName = workbook.SheetNames[0];
      const data = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

      data.forEach(validateAndMap);

      // Insert only valid users

      // if (validUsers.length > 0) {
      //   const sql = `INSERT INTO users (userId, fullName, contact, whatsapp, email, aadhaar, pan) VALUES ?`;
      //   await pool.query(sql, [validUsers]);
      // }

      fs.unlinkSync(filePath);
      res.json({
        message: "Excel uploaded & processed",
        count: users.length,
        users,
        validUsers,
        invalidUsers,
      });
    } else {
      return res.status(400).json({ message: "Invalid file type" });
    }
  } catch (error) {
    console.error("Error uploading file:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

app.post("/api/upload-user-data-to-database", async (req, res) => {
  try {
    const users = req.body.rows; // read the array sent from frontend

    if (!users || users.length === 0) {
      return res.status(400).json({ message: "No rows to insert" });
    }

    const sql = `INSERT INTO users (userId, fullName, contact, whatsapp, email, aadhaar, pan) VALUES ?`;
    await pool.query(sql, [users]);

    res.json({ message: "Rows inserted successfully", count: users.length });
  } catch (error) {
    console.error("Error inserting rows:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});



app.get("/api/usr-count", async (req, res) => {
  try {
    // Run all queries in parallel
    const [
      [approvedRows],
      [pendingRows],
      [rejectedRows],
      [resubmetted],
      [checkerRows],
      [clientRows]
    ] = await Promise.all([
      pool.execute(`SELECT COUNT(*) AS approvedClients FROM users WHERE CurrentStatus = 'Approved'`),
      pool.execute(`SELECT COUNT(*) AS pendingClients FROM users WHERE CurrentStatus = 'Pending'`),
      pool.execute(`SELECT COUNT(*) AS rejectedClients FROM users WHERE CurrentStatus = 'Rejected'`),
      pool.execute(`SELECT COUNT(*) AS rejectedClients FROM users WHERE CurrentStatus = 'Resubmetted'`),
      logpool.execute(`SELECT COUNT(*) AS checkerUsers FROM users WHERE userType = 'checker'`),
      logpool.execute(`SELECT COUNT(*) AS clientUsers FROM users WHERE userType = 'client'`)
    ]);

    res.json({
      approved: approvedRows[0].approvedClients,
      pending: pendingRows[0].pendingClients,
      rejected: rejectedRows[0].rejectedClients,
      resubmetted: resubmetted[0].resubmettedClients,
      checkers: checkerRows[0].checkerUsers,
      clients: clientRows[0].clientUsers
    });
  } catch (err) {
    console.error("Error calculating data:", err);
    res.status(500).json({ message: "Error calculating Information" });
  }
});


app.get("/api/usr-count", async (req, res) => {
  try {





  } catch (err) {
    console.error("Error calculating data:", err);
    res.status(500).json({ message: "Error calculating Information" });
  }
});


app.get("/api/userFiles", (req, res) => {
  const folderPath = path.join(process.cwd(), "uploads");
  // console.log(folderPath);
  fs.readdir(folderPath, (err, files) => {
    if (err) {
      console.error("Error reading uploads:", err);
      return res.status(500).json({ message: "Failed to list files" });
    }

    // console.log(files);

    // Map file names to public URLs
    const fileUrls = files.map((file) => ({
      name: file,
      url: `http://localhost:5000/uploads/${file}`,
    }));

    // console.log(fileUrls);

    res.json(fileUrls);
  });
});

// app.get("/api/userFiles/", async (req, res) => {
//   try {
//     const { userId } = req.query;

//     // Get files stored for this user
//     const userFiles = await File.findOne({ userId }).lean();

//     if (!userFiles) {
//       // return res.status(404).json({ message: "No files found for this user" });
//       return res.json([]);
//     }

//     // Convert file metadata into public URLs
//     const fileUrls = [];

//     if (userFiles.aadhaarPdf) {
//       fileUrls.push({
//         type: "aadhaarPdf",
//         name: userFiles.aadhaarPdf.filename,
//         url: `http://localhost:5000/${userFiles.aadhaarPdf.path}`,
//       });
//     }

//     if (userFiles.panPdf) {
//       fileUrls.push({
//         type: "panPdf",
//         name: userFiles.panPdf.filename,
//         url: `http://localhost:5000/${userFiles.panPdf.path}`,
//       });
//     }

//     if (userFiles.image1) {
//       fileUrls.push({
//         type: "image1",
//         name: userFiles.image1.filename,
//         url: `http://localhost:5000/${userFiles.image1.path}`,
//       });
//     }

//     if (userFiles.image2) {
//       fileUrls.push({
//         type: "image2",
//         name: userFiles.image2.filename,
//         url: `http://localhost:5000/${userFiles.image2.path}`,
//       });
//     }

//     res.json(fileUrls);
//   } catch (err) {
//     console.error("Error fetching user files:", err);
//     res.status(500).json({ message: "Failed to fetch user files" });
//   }
// });


app.get("/api/usrinfo", async (req, res) => {
  try {
    const [rows] = await logpool.execute("SELECT * FROM users");
    res.json(rows);
  } catch (err) {
    console.error("Error fetching user information:", err);
    res.status(500).json({ error: "Failed to fetch login data" });
  }
});


// GET /api/labels
app.get("/api/labels", (req, res) => {
  try {
    const labels = fs
      .readdirSync(LABELED_FACES_DIR)
      .filter((dir) =>
        fs.statSync(path.join(LABELED_FACES_DIR, dir)).isDirectory()
      );
    res.json(labels);
  } catch (err) {
    console.error("Error fetching labels:", err);
    res.status(500).json({ error: "Failed to fetch labels" });
  }
});


// retrive data for user
// MySQL endpoint
app.get("/api/users-mysql-single", async (req, res) => {
  // const id = req.params.user - id;
  const { id } = req.params;

  try {
    const [rows] = await pool.execute("SELECT * FROM users WHERE id=?", [id]);
    res.json(rows);
  } catch (err) {
    console.error("MySQL Error:", err);
    res.status(500).json({ error: "Failed to fetch users from MySQL" });
  }
});


// MongoDB endpoint
app.get("/api/users-mongo-single", async (req, res) => {
  const id = req.params.id;
  try {
    // const users = await MongoUser.find();
    const users = await File.findById(id).lean();
    res.json(users);
  } catch (err) {
    console.error("MongoDB Error:", err);
    res.status(500).json({ error: "Failed to fetch users from MongoDB" });
  }
});


// retrive data for checker and admin
// MySQL endpoint
app.get("/api/users-mysql", async (req, res) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM users");
    res.json(rows);
  } catch (err) {
    console.error("MySQL Error:", err);
    res.status(500).json({ error: "Failed to fetch users from MySQL" });
  }
});


// MongoDB endpoint
app.get("/api/users-mongo", async (req, res) => {
  try {
    const users = await File.find();
    res.json(users);
  } catch (err) {
    console.error("MongoDB Error:", err);
    res.status(500).json({ error: "Failed to fetch users from MongoDB" });
  }
});


app.get("/api/getinfo", async (req, res) => {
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



app.get("/api/getUserInfoAdmin", async (req, res) => {
  try {
    const status = "Verified";
    const [rows] = await pool.execute("SELECT * FROM users WHERE CurrentStatus = ?", [status]);
    // console.log(rows);
    res.json(rows);
  } catch (err) {
    console.error("MySQL Error:", err);
    res.status(500).json({ error: "Faild to fetch users from MySQL" })
  }
});

app.get("/api/getUserInfoChecker", async (req, res) => {
  try {
    const status = "Pending";
    const [rows] = await pool.execute("SELECT * FROM users WHERE CurrentStatus = ?", [status]);
    // console.log(rows);
    res.json(rows);
  } catch (err) {
    console.error("MySQL Error:", err);
    res.status(500).json({ error: "Faild to fetch users from MySQL" })
  }
});


app.post("/api/ChangeStatus", async (req, res) => {
  try {
    const { status, id, notification } = req.body;
    const [rows] = await pool.execute("UPDATE users SET CurrentStatus = ?, notification = ? WHERE id = ?", [status, notification, id]);
    // console.log(rows);
    res.json(rows);
  } catch (err) {
    console.error("MySQL Error:", err);
    res.status(500).json({ error: "Faild to fetch users from MySQL" })
  }
});


app.get("/api/getCheckerInfo", async (req, res) => {
  try {
    const checker = "checker";
    const [rows] = await logpool.execute("SELECT * FROM users WHERE userType = ?", [checker]);
    // console.log(rows);
    res.json(rows);
  } catch (err) {
    console.error("MySQL Error:", err);
    res.status(500).json({ error: "Faild to fetch users from MySQL" })
  }
});

app.post("/api/RemoveChecker", async (req, res) => {
  try {
    const id = req.body.id;
    const [rows] = await logpool.execute("DELETE FROM users WHERE id = ?", [id]);
    // console.log(rows);
    res.json(rows);
  } catch (err) {
    console.error("MySQL Error:", err);
    res.status(500).json({ error: "Faild to fetch users from MySQL" })
  }
});



// Serve frontend/public (models + labeled_faces)
app.use(express.static(FRONTEND_PUBLIC));

app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});


