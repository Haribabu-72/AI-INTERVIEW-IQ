import mongoose from "mongoose";

const scheduledInterviewSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, required: true },
    stack: { type: String, required: true },
    difficultyLevel: { type: String, required: true },
    duration: { type: Number, required: true }, // in minutes
    status: { type: String, enum: ["scheduled", "completed"], default: "scheduled" },
}, { timestamps: true });

export const ScheduledInterview = mongoose.model("ScheduledInterview", scheduledInterviewSchema);