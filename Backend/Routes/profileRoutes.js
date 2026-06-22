import express from "express";
import {
  createProfile,
  updateProfile,
  getProfile,
} from "../jobControllers/profileControllers.js";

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

router.get("/:userId", getProfile);

router.put("/update/:userId", updateProfile);

export default router;
