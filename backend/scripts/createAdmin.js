import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";

await mongoose.connect("mongodb://127.0.0.1:27017/cloudkrishna");

const hashedPassword = await bcrypt.hash("admin123", 10);

await Admin.create({
  email: "admincloudkrishna@gmail.com",
  password: hashedPassword,
});

console.log("Admin created");
process.exit();
