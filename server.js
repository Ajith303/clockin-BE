import express from "express";
import mongoose from "mongoose";
import morgan from "morgan";
import dotenv from "dotenv";
import cors from "cors"; // ✅ add this

import employeeRoute from "./route/employeeRoute.js";
import attendanceRoute from "./route/attendanceRoute.js";

import AuthMiddleware from "./middleware/authMiddleWare.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI;

// ===== Middleware =====
app.use(express.json());
app.use(morgan("dev"));
app.use(cors()); // ✅ enable CORS for all origins (dev)

// ===== Routes =====
app.use("/emp", employeeRoute); // employee create/login/get/update/delete
app.use("/attendance", AuthMiddleware, attendanceRoute);

// ===== DB Connect =====
mongoose.connect(MONGO_URI)
.then(() => console.log("Mongoose connected successfully"))
.catch((err) => console.log("Mongoose connection error:", err));

// ===== Start Server =====
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
