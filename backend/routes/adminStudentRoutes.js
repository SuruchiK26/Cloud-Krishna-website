import express from "express";
import Student from "../models/student.js";
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

/* GET all students */
router.get("/", adminAuth, async (req, res) => {
  const students = await Student.find().sort({ createdAt: -1 });
  res.json(students);
});

export default router;
