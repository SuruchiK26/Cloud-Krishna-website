import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import  connectDB from './config/db.js'
import studentRoutes from './routes/studentRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import adminAuthRoutes from "./routes/adminAuthRoutes.js";
import adminStudentRoutes from "./routes/adminStudentRoutes.js";


dotenv.config()
connectDB()


const app = express()
app.use(cors())
app.use(express.json())

app.use("/api/admin/auth", adminAuthRoutes);
app.use("/api/admin/students", adminStudentRoutes);
app.use("/uploads", express.static("uploads"));
app.use('/api/students', studentRoutes)
app.use('/api/admin', adminRoutes)


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});