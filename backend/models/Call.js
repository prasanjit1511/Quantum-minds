import mongoose from "mongoose";

const callSchema = new mongoose.Schema(
  {
    sessionId: { type: String, required: true },
    agentName: { type: String, default: "Associate" },
    transcripts: [
      {
        sender: String,
        text: String,
        time: String,
      },
    ],
    summary: { type: String, default: "" },
    sentiment: { type: String, default: "Neutral" },
    riskScore: { type: String, default: "Low (0%)" },
  },
  { timestamps: true }
);

const Call = mongoose.model("Call", callSchema);

export default Call; // 👈 এই ইমপোর্ট সিঙ্কটি না থাকলে ES Module এ crash করবে