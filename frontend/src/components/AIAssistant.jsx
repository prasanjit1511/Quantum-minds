import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { FaRobot, FaBrain, FaSpinner } from "react-icons/fa";

function AIAssistant({
  lastSpeech = "Hello, I was charged twice for my subscription.",
  onAddReply,
}) {
  const [loading, setLoading] = useState(false);
  const [aiData, setAiData] = useState({
    emotion: "Frustrated",
    intent: "Billing Issue",
    recommendation:
      "Apologize politely, verify the billing history, explain the latest invoice, and offer a refund if applicable.",
    riskLevel: "High Risk",
    riskPercentage: "92%",
  });

  const handleGenerateReply = async () => {
    setLoading(true);
    try {
      // Direct API call to Gemini AI backend
      const res = await axios.post("http://localhost:5000/api/calls/analyze", {
        transcript: lastSpeech,
      });

      const replyText =
        res.data?.recommendation ||
        res.data?.reply ||
        "I have verified your account billing records. A refund request for the duplicate subscription charge has been initiated.";

      setAiData({
        emotion: res.data?.emotion || "Frustrated",
        intent: res.data?.intent || "Subscription Billing",
        recommendation: replyText,
        riskLevel: res.data?.riskLevel || "High Risk",
        riskPercentage: res.data?.riskPercentage || "88%",
      });

      // Pass generated reply to parent or LiveTranscript component
      if (onAddReply) {
        onAddReply(replyText);
      }
    } catch (err) {
      console.error("Gemini AI Processing Error:", err);
      const fallbackText =
        "I have verified your account billing records. A refund request for the duplicate subscription charge has been initiated.";

      setAiData((prev) => ({
        ...prev,
        recommendation: fallbackText,
      }));

      if (onAddReply) {
        onAddReply(fallbackText);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5 text-white"
    >
      <h2 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
        <FaRobot /> Gemini AI Assistant
      </h2>

      <div className="space-y-4 text-xs">
        {/* Customer Emotion */}
        <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-3.5">
          <p className="text-emerald-400 font-semibold mb-1">Customer Emotion</p>
          <p className="text-slate-200 font-bold flex items-center gap-1.5">
            😠 {aiData.emotion}
          </p>
        </div>

        {/* Customer Intent */}
        <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-3.5">
          <p className="text-cyan-400 font-semibold mb-1">Customer Intent</p>
          <p className="text-slate-200 font-medium">{aiData.intent}</p>
        </div>

        {/* AI Recommendation */}
        <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-3.5 space-y-1">
          <p className="text-yellow-400 font-semibold flex items-center gap-1">
            <FaBrain /> Gemini Recommendation
          </p>
          <p className="text-slate-300 leading-relaxed">{aiData.recommendation}</p>
        </div>

        {/* Risk Level */}
        <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-3.5 flex justify-between items-center">
          <div>
            <p className="text-red-400 font-semibold">Risk Level</p>
            <p className="font-bold text-slate-200 mt-0.5">{aiData.riskLevel}</p>
          </div>
          <span className="bg-red-600 px-3 py-1 rounded-full text-xs font-mono font-bold text-white shadow-md">
            {aiData.riskPercentage}
          </span>
        </div>
      </div>

      {/* Smart Reply Trigger Button */}
      <button
        onClick={handleGenerateReply}
        disabled={loading}
        className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 active:scale-95 text-white font-semibold py-3 px-4 rounded-xl text-xs transition shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
      >
        {loading ? (
          <>
            <FaSpinner className="animate-spin text-sm" /> Gemini AI Processing...
          </>
        ) : (
          "Generate Gemini Smart Reply"
        )}
      </button>
    </motion.div>
  );
}

export default AIAssistant;