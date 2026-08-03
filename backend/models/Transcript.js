import mongoose from "mongoose";

const transcriptSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, index: true },
  agentId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  agentName: { type: String },
  customerName: { type: String, default: "Customer" },
  messages: [
    {
      sender: { type: String, enum: ["Customer", "Agent"], required: true },
      text: { type: String, required: true },
      timestamp: { type: Date, default: Date.now },
    },
  ],
  aiInsights: {
    sentiment: { type: String, default: "Neutral" },
    intent: { type: String, default: "General Query" },
    suggestedReply: { type: String },
    riskScore: { type: String, default: "Low" },
  },
  status: { type: String, enum: ["Active", "Ended"], default: "Active" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Transcript", transcriptSchema);