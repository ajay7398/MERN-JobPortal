import express from "express";
import {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob,
  toggleCloseJob,
  getJobsEmployer,
} from "../controllers/jobController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Root routes ("/")
router.post("/", protect, createJob);
router.get("/", getJobs);

// Employer-specific route (keep above "/:id")
router.get("/get-jobs-employer", protect, getJobsEmployer);

// Single job routes ("/:id")
router.get("/:id", getJobById);
router.put("/:id", protect, updateJob);
router.delete("/:id", protect, deleteJob);

// Toggle job status
router.put("/:id/toggle-close", protect, toggleCloseJob);

export default router;
