import fileUpload from "express-fileupload";
import express from "express";
import {
  employerGetAllApplications,
  jobseekerDeleteApplication,
  jobseekerGetAllApplications,
  postApplication, downloadResume,
} from "../controllers/applicationController.js";
import { isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

router.post("/post", isAuthenticated, fileUpload({limits:{fileSize:3*1024*1024,files:1,fields:10,fieldSize:16384},abortOnLimit:true}), postApplication);
router.get("/employer/getall", isAuthenticated, employerGetAllApplications);
router.get("/jobseeker/getall", isAuthenticated, jobseekerGetAllApplications);
router.delete("/delete/:id", isAuthenticated, jobseekerDeleteApplication);

router.get("/resume/:id",isAuthenticated,downloadResume);
export default router;
