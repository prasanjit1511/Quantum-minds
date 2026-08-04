import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaExclamationTriangle, FaVolumeUp, FaBell } from "react-icons/fa";
import io from "socket.io-client";

function NotificationPanel({ escalations = [], onTakeover }) {
  const [activities, setActivities] = useState([
    { id: 1, title: "System Ready & Connected", time: "Just now", color: "bg-emerald-500" },
  ]);

  useEffect(() => {
    const socket = io("http://localhost:5000");

    socket.emit("join-room", { role: "supervisor" });

    // Listen for live transcripts
    socket.on("receive-transcript", (data) => {
      if (data && data.text) {
        setActivities((prev) => [
          {
            id: Date.now() + Math.random(),
            title: `${data.sender || "User"}: "${data.text.slice(0, 30)}..."`,
            time: new Date().toLocaleTimeString(),
            color: "bg-cyan-500",
          },
          ...prev.slice(0, 9),
        ]);
      }
    });

    // Listen for High Risk / AI suggestions
    socket.on("ai-copilot-suggestion", (data) => {
      if (data && data.intent) {
        const isHigh = data.riskScore?.toLowerCase().includes("high");
        setActivities((prev) => [
          {
            id: Date.now() + Math.random(),
            title: isHigh ? `🚨 High Risk: ${data.intent}` : `💡 AI Intent: ${data.intent}`,
            time: new Date().toLocaleTimeString(),
            color: isHigh ? "bg-red-500" : "bg-blue-500",
          },
          ...prev.slice(0, 9),
        ]);
      }
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <div className="space-y-6">
      {/* Live Escalation Queue */}
      <div className="bg-slate-900 border border-red-500/30 rounded-2xl p-6 shadow-2xl space-y-4">
        <div className="flex justify-between items-center border-b border-slate-800 pb-3">
          <h2 className="text-xl font-bold text-red-400 flex items-center gap-2">
            <FaExclamationTriangle className="animate-bounce" /> Live Escalation Queue
          </h2>
          <span className="text-xs bg-red-500/20 text-red-400 font-mono border border-red-500/30 px-3 py-1 rounded-full flex items-center gap-1">
            <FaVolumeUp /> Sound Alert Active
          </span>
        </div>

        {escalations.length === 0 ? (
          <p className="text-slate-500 text-xs text-center py-4">
            No live escalations requiring immediate action.
          </p>
        ) : (
          <div className="space-y-3 max-h-[220px] overflow-y-auto">
            {escalations.map((item, idx) => (
              <div
                key={idx}
                className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex justify-between items-center"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-cyan-400 font-bold">
                      {item.sessionId}
                    </span>
                    <span className="text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded font-mono">
                      Risk: {item.riskScore || "High (85%)"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    <strong className="text-slate-400">Agent:</strong> {item.associate || item.agentName || "Active Associate"}
                  </p>
                  <p className="text-xs text-slate-400 italic">
                    "{item.suggestedReply || item.lastSpeech || "Immediate intervention required."}"
                  </p>
                </div>

                <button
                  onClick={() => onTakeover && onTakeover(item)}
                  className="bg-gradient-to-r from-red-600 to-pink-600 hover:scale-105 text-white text-xs font-bold px-4 py-2 rounded-xl transition shadow-lg cursor-pointer"
                >
                  Take Over Call
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* System Activity Feed */}
      <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl space-y-4">
        <h2 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
          <FaBell /> System Activity Feed
        </h2>

        <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
          {activities.map((act) => (
            <motion.div
              key={act.id}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between bg-slate-950 border border-slate-800/80 p-3 rounded-xl text-xs"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className={`w-2.5 h-2.5 rounded-full ${act.color} animate-pulse shrink-0`}></span>
                <div className="min-w-0">
                  <h3 className="font-semibold text-slate-200 truncate">{act.title}</h3>
                  <p className="text-slate-500 text-[10px] font-mono mt-0.5">{act.time}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NotificationPanel;