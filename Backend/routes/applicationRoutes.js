import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import upload from "../middlewares/upload.js";
import {
  applyToJob,
  getEmployerJobApplications,
  getMyApplications,
  updateApplicationStatus,
} from "../controllers/applicationController.js";

const router = express.Router();

// User applies to a job (upload CV)
router.post("/", protect, upload.single("resume"), applyToJob);

// Get my job applications

router.get("/my", protect, getMyApplications);

router.get("/employer-application", protect, getEmployerJobApplications);

router.put("/application-update/:id", protect, updateApplicationStatus);




export default router;