import express from "express";
import Student from "../models/student.js";
import multer from "multer";

const router = express.Router();

/* =========================
   FILE UPLOAD CONFIG
========================= */
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

/* =========================
   POST: STUDENT FORM
========================= */
router.post("/", upload.single("resume"), async (req, res) => {
  try {
    const {
      name,
      email,
      mobile,
      course,
      college,
      year,
      interest,
      description,
    } = req.body;

    /* ---------- BACKEND VALIDATION ---------- */
    if (!name || !email || !mobile || !course || !year || !interest) {
      return res.status(400).json({
        message: "Required fields are missing",
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        message: "Invalid email format",
      });
    }

    // Mobile validation (India)
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      return res.status(400).json({
        message: "Invalid mobile number",
      });
    }

    // Year validation (Number)
    const yearNumber = Number(year);
    if (![1, 2, 3, 4, 5].includes(yearNumber)) {
      return res.status(400).json({
        message: "Invalid year value",
      });
    }

    /* ---------- DUPLICATE EMAIL CHECK ---------- */
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(409).json({
        message: "Email already registered",
      });
    }

    /* ---------- SAVE STUDENT ---------- */
    const student = new Student({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      mobile,
      course: course.trim(),
      college: college ? college.trim() : "",
      year: yearNumber,
      interest: interest.trim(),
      description: description ? description.trim() : "",
      resume: req.file ? req.file.filename : null,
    });

    await student.save();

    return res.status(201).json({
      message: "Student saved successfully",
    });
  } catch (error) {
    console.error(error);

    // MongoDB unique index safety
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email already exists",
      });
    }

    return res.status(500).json({
      message: "Server error",
    });
  }
});

export default router;
