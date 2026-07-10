import { ScheduledInterview } from "../models/scheduledInterview.js";

export async function scheduleInterview(req, res) {
    try {
        const { stack, difficultyLevel, duration } = req.body;
        const card = await ScheduledInterview.create({
            userId: req.user.id, // ✅ was req.userId
            stack,
            difficultyLevel,
            duration,
        });
        res.status(201).json({ message: "ok", data: card });
    } catch (err) {
        console.log(err); // 👈 also add this — see note below
        res.status(500).json({ message: "Internal server error" });
    }
}

export async function getScheduledInterviews(req, res) {
    try {
        const cards = await ScheduledInterview.find({
            userId: req.user.id, // ✅ was req.userId
            status: "scheduled",
        }).sort({ createdAt: -1 });
        res.status(200).json({ message: "ok", data: cards });
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Internal server error" });
    }
}

export async function updateScheduledInterviewStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const card = await ScheduledInterview.findOneAndUpdate(
      { _id: id, userId: req.user.id }, // ensures a user can only update their own card
      { status },
      { new: true }
    );

    if (!card) {
      return res.status(404).json({ message: "Scheduled interview not found" });
    }

    res.status(200).json({ message: "ok", data: card });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function deleteScheduledInterview(req, res) {
  try {
    const { id } = req.params;

    const card = await ScheduledInterview.findOneAndDelete({
      _id: id,
      userId: req.user.id, // same ownership check
    });

    if (!card) {
      return res.status(404).json({ message: "Scheduled interview not found" });
    }

    res.status(200).json({ message: "ok" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal server error" });
  }
}