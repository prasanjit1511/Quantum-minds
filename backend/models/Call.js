import mongoose from "mongoose";

const callSchema = new mongoose.Schema(
  {
    sessionId: { type: String, required: true },
    agentName: { type: String, required: true, default: "Associate" },
    transcripts: { type: Array, default: [] },
    summary: { type: String, default: "" },
    sentiment: { type: String, default: "Neutral" },
    riskScore: { type: String, default: "Low (0%)" },
    status: { type: String, default: "Ended" },
    
    // 🎯 Automatic QA Evaluation Metrics
    qaEvaluation: {
      score: { type: Number, default: 85 },
      greetingScore: { type: Number, default: 20 },
      empathyScore: { type: Number, default: 25 },
      resolutionScore: { type: Number, default: 25 },
      complianceScore: { type: Number, default: 15 },
      feedback: { 
        type: String, 
        default: "Agent maintained professionalism and resolved the query efficiently." 
      },
    },
  },
  { timestamps: true }
);

const Call = mongoose.model("Call", callSchema);

export default Call;