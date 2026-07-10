import express from 'express';
import { liveInterview } from '../controllers/auth/live-interview.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { getInterview } from '../controllers/interview/getInterview.js';
import { deleteScheduledInterview, getScheduledInterviews, scheduleInterview, updateScheduledInterviewStatus } from '../controllers/interview.js';

const router = express.Router();

router.post("/liveInterview", authMiddleware, liveInterview)

router.post("/getInterview", getInterview)

//scheduling interviews
router.post("/schedule", authMiddleware, scheduleInterview);
router.get("/scheduled", authMiddleware, getScheduledInterviews);
router.patch("/scheduled/:id", authMiddleware, updateScheduledInterviewStatus);
router.delete("/scheduled/:id", authMiddleware, deleteScheduledInterview);

export default router