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
        default: "Agent maintained professionalism and resolved the query efficiently.",
      },
    },

    // 🎯 AI Accuracy Tracking-এর জন্য নতুন ফিল্ডসমূহ
    aiPredictionsCount: { type: Number, default: 1 }, // মোট কতগুলো সাজেশন দিয়েছে
    aiCorrectCount: { type: Number, default: 1 },     // তার মধ্যে কতগুলো সঠিক/ব্যবহার করা হয়েছে
    wasAiHelpful: { type: Boolean, default: true },   // এজেন্ট বা QA অনুযায়ী সাজেশন হেল্পফুল ছিল কিনা
  },
  { timestamps: true }
);

const Call = mongoose.model("Call", callSchema);

export default Call;