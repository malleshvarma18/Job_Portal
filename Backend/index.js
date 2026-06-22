import express from "express";
import connect from "./connect.js";
import "dotenv/config";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRouter from "./Routes/authRoutes.js";
import userRouter from "./Routes/userRoutes.js";
import jobRoutes from './Routes/jobRoutes.js';
import profileRoutes from "./Routes/profileRoutes.js";
import recruiterProfileRoutes from './Routes/recruiterProfileRoutes.js'
const app = express();

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true,
  }),
);

app.use(cookieParser());

// routes
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/jobs",jobRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/recruiter",recruiterProfileRoutes)
app.use((err, req, res, nxt) => {
  console.log(err);
  return res.status(500).json({
    success: false,
    message: err.message,
  });
});

connect();

app.listen(3000, () => {
  console.log("server started on port 3000");
});
