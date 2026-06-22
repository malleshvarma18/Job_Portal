import express from 'express'
import upload from '../middleware/upload.js'

import{createRecruiterProfile} from '../RecruiterControllers/recruiterProfileControllers.js';

const router=express.Router();
router.post(
  "/recruiterprofile",
  upload.fields([{ name: "companyLogo", maxCount: 1 }]),
  createRecruiterProfile,
);
export default router;