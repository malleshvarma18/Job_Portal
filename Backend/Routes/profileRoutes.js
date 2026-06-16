import express from "express";
import { createProfile } from "../jobControllers/profileControllers.js";
import upload from "../middleware/upload.js";

const router = express.Router();

router.post(
  "/create",
  upload.fields([
    { name: "profilePic", maxCount: 1 },
    { name: "resume", maxCount: 1 },
    { name: "certification", maxCount: 1 },
  ]),
  createProfile,
);

export default router;
