import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email"],
    },

    mobile: {
      type: String,
      required: true,
      match: [/^[6-9]\d{9}$/, "Invalid mobile number"],
    },

    course: {
      type: String,
      required: true,
      trim: true,
    },

    college: {
      type: String,
      trim: true,
      default: "",
    },

    year: {
      type: Number, // ✅ NUMBER
      required: true,
      enum: [1, 2, 3, 4, 5], // 5 = Graduate
    },

    interest: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },

    resume: {
      type: String, // Azure Blob URL
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model("cloudkrishnastudent", studentSchema);
