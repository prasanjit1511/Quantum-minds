import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaMicrophone, FaRobot, FaUser, FaHeadset } from "react-icons/fa";

function LiveTranscript({ newReply }) {
  const [messages, setMessages] = useState([
    { sender: "Customer", text: "Hello, I was charged twice for my subscription.", type: "customer" },
    { sender: "Agent", text: "I'm sorry to hear that. Let me check your billing history.", type: "agent" },
    { sender: "AI", text: "Customer seems frustrated. Recommend apologizing first and verifying payment records.", type: "ai" },
    { sender: "Customer", text: "Thank you. I hope this gets resolved today.", type: "customer" },
  ]);

  useEffect(() => {
    if (!newReply || typeof newReply !== "string" || !newReply.trim()) return;

    const timer = setTimeout(() => {
      setMessages((prev) => {
        const lastMsg = prev[prev.length - 1];
        if (lastMsg && lastMsg.text === newReply) return prev;
        return [
          ...prev,
          { sender: "AI Copilot", text: newReply, type: "ai" },
        ];
      });
    }, 0);

    return () => clearTimeout(timer);
  }, [newReply]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4 text-white"
    >
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-3">
        <h2 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
          <FaMicrophone /> Live Transcript Stream
        </h2>
        <span className="text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full font-mono flex items-center gap-1.5 font-bold">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> LIVE STREAMING
        </span>
      </div>

      {/* Transcript Messages Window */}
      <div className="space-y-3 max-h-[380px] overflow-y-auto pr-2">
        {messages.map((msg, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className={`p-3.5 rounded-xl border text-xs leading-relaxed space-y-1 ${
              msg.type === "customer"
                ? "bg-slate-950 border-slate-800 text-slate-200"
                : msg.type === "agent"
                ? "bg-slate-800/80 border-slate-700/80 text-cyan-200"
                : "bg-cyan-950/40 border-cyan-500/30 text-cyan-300"
            }`}
          >
            <div className="flex items-center gap-2 font-bold font-mono text-[10px]">
              {msg.type === "customer" && <FaUser className="text-amber-400" />}
              {msg.type === "agent" && <FaHeadset className="text-cyan-400" />}
              {msg.type === "ai" && <FaRobot className="text-emerald-400" />}
              <span
                className={
                  msg.type === "customer"
                    ? "text-amber-400"
                    : msg.type === "agent"
                    ? "text-cyan-400"
                    : "text-emerald-400"
                }
              >
                {msg.sender}
              </span>
            </div>
            <p className="pl-5 leading-relaxed">{msg.text}</p>
          </motion.div>
        ))}
      </div>

      {/* Footer Status */}
      <div className="pt-3 border-t border-slate-800 flex justify-between items-center text-[11px] text-slate-400 font-mono">
        <span>Speech Recognition</span>
        <span className="text-emerald-400 font-bold flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span> Active
        </span>
      </div>
    </motion.div>
  );
}

export default LiveTranscript;