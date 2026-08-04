import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaExclamationTriangle, FaVolumeUp, FaUserShield } from "react-icons/fa";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

function RiskPanel() {
  const [escalations, setEscalations] = useState([
    {
      id: "session-6a723cdbb6d76ec6d6379315",
      title: "High Risk Detected: Billing Dispute & Refund Request",
      agent: "Active Associate",
      message: "I sincerely apologize for the payment discrepancy. I am initiating a priority refund trace right now.",
      time: "Just now",
    },
  ]);

  const [riskMetrics] = useState([
    { title: "Customer Satisfaction", status: "Low", color: "bg-yellow-500" },
    { title: "Escalation Probability", status: "High", color: "bg-red-500" },
    { title: "Compliance Score", status: "96%", color: "bg-green-500" },
    { title: "Sentiment", status: "Negative", color: "bg-orange-500" },
  ]);

  const [overallRisk, setOverallRisk] = useState(82);

  useEffect(() => {
    // Listen to real-time AI suggestions from backend socket
    socket.on("ai-copilot-suggestion", (data) => {
      if (
        data.riskScore?.toLowerCase().includes("high") ||
        data.riskLevel?.toLowerCase().includes("high")
      ) {
        const newAlert = {
          id: data.sessionId || `SESSION-${Date.now()}`,
          title: `High Risk Detected: ${data.intent || "Immediate Intervention Required"}`,
          agent: "Active Associate",
          message: data.suggestedReply || data.recommendation || "High risk query detected in active stream.",
          time: new Date().toLocaleTimeString(),
        };

        setEscalations((prev) => {
          const filtered = prev.filter((item) => item.id !== newAlert.id);
          return [newAlert, ...filtered];
        });

        // Dynamic risk update on live socket event
        setOverallRisk(88);
      }
    });

    return () => {
      socket.off("ai-copilot-suggestion");
    };
  }, []);

  // 🚨 Socket Handler for Supervisor Intervention
  const handleIntervene = (sessionId) => {
    if (!sessionId) return;

    // Emit event to socket server
    socket.emit("supervisor-intervene", {
      sessionId,
      agentName: "Supervisor User",
    });

    alert(`Intervention alert sent to backend for session: ${sessionId}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6 text-white"
    >
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-3">
        <h2 className="text-xl font-bold text-red-400 flex items-center gap-2">
          <FaExclamationTriangle /> Live Escalation & Risk Analysis
        </h2>
        <span className="text-[10px] bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1 rounded-full font-mono flex items-center gap-1.5 font-bold">
          <FaVolumeUp className="animate-pulse" /> Sound Alert Active
        </span>
      </div>

      {/* 1. Live Escalation Cards */}
      <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
        {escalations.length === 0 ? (
          <p className="text-center text-slate-500 text-xs py-4">
            No live escalations requiring immediate action.
          </p>
        ) : (
          escalations.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-950/30 border border-red-500/30 rounded-xl p-3.5 space-y-2 relative"
            >
              <div className="flex justify-between items-start">
                <h4 className="text-xs font-bold text-red-400 leading-tight">
                  {item.title}
                </h4>
                <button
                  onClick={() => handleIntervene(item.id)}
                  className="bg-red-600 hover:bg-red-700 active:scale-95 text-white text-[10px] font-bold px-3 py-1 rounded-lg transition shadow-md cursor-pointer"
                >
                  Intervene
                </button>
              </div>

              <p className="text-[10px] text-slate-400 font-mono">
                Associate: <span className="text-slate-200">{item.agent}</span> • {item.id}
              </p>

              <p className="text-xs text-slate-300 italic bg-slate-950/60 p-2 rounded-lg border border-slate-800/80">
                "{item.message}"
              </p>
            </motion.div>
          ))
        )}
      </div>

      {/* 2. Risk Metrics Breakdown Grid */}
      <div className="grid grid-cols-2 gap-3 pt-2">
        {riskMetrics.map((risk, index) => (
          <div
            key={index}
            className="bg-slate-950/80 border border-slate-800/80 rounded-xl p-3 flex justify-between items-center"
          >
            <div>
              <p className="text-[10px] text-slate-400 font-medium">{risk.title}</p>
              <h3 className="text-xs font-bold mt-0.5 text-slate-200">{risk.status}</h3>
            </div>
            <div className={`w-3 h-3 rounded-full ${risk.color} animate-pulse`} />
          </div>
        ))}
      </div>

      {/* 3. Overall Risk Progress Bar */}
      <div className="pt-2 border-t border-slate-800 space-y-2">
        <div className="flex justify-between text-xs">
          <span className="text-slate-300 font-medium">Overall Risk Score</span>
          <span className="text-red-400 font-bold font-mono">{overallRisk}%</span>
        </div>

        <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${overallRisk}%` }}
            transition={{ duration: 1 }}
            className="h-full bg-gradient-to-r from-yellow-500 via-orange-500 to-red-600 rounded-full"
          />
        </div>
      </div>

      <button
        onClick={() => handleIntervene(escalations[0]?.id)}
        className="w-full bg-red-600 hover:bg-red-700 active:scale-95 transition rounded-xl py-2.5 text-xs font-bold text-white shadow-lg flex items-center justify-center gap-2 cursor-pointer"
      >
        <FaUserShield /> Escalate to Supervisor
      </button>
    </motion.div>
  );
}

export default RiskPanel;