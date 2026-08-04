import express from "express";
import Call from "../models/Call.js";

const router = express.Router();

// Get All Calls
router.get("/all", async (req, res) => {
  try {
    const calls = await Call.find().sort({ createdAt: -1 });
    res.json(calls);
  } catch (err) {
    res.status(500).json({ message: "Server error fetching calls" });
  }
});

export default router;