import express from "express";
import Student from "../models/student.js";

const router = express.Router();

/* GET total students count */
router.get("/stats", async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    res.json({ totalStudents });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
