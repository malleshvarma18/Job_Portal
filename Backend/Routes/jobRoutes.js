import express from 'express';
import {createJob,getJobs} from '../jobControllers/jobRelations.js'
import upload from '../middleware/upload.js';
const router=express.Router();
router.post("/create",createJob);
router.get("/get",getJobs);
export default router;