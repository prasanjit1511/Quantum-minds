import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import io from "socket.io-client";

function RecentActivity() {
  const [logs, setLogs] = useState([
    {
      id: 1,
      text: "System Initialized & Socket Connected",
      time: new Date().toLocaleTimeString(),
      badgeColor: "bg-blue-500",
    },
  ]);

  useEffect(() => {
    const socket = io("http://localhost:5000");

    socket.emit("join-room", { role: "supervisor" });

    socket.on("receive-transcript", (data) => {
      if (data && data.text) {
        setLogs((prev) => [
          {
            id: Date.now() + Math.random(),
            text: `Speech Tracked: "${data.text.slice(0, 24)}..."`,
            time: new Date().toLocaleTimeString(),
            badgeColor: "bg-blue-400",
          },
          ...prev.slice(0, 9),
        ]);
      }
    });

    socket.on("ai-copilot-suggestion", (data) => {
      if (data && data.intent) {
        const isHigh = data.riskScore?.toLowerCase().includes("high");
        setLogs((prev) => [
          {
            id: Date.now() + Math.random(),
            text: isHigh ? `🚨 Risk Score High: ${data.intent}` : `AI Insight: ${data.intent}`,
            time: new Date().toLocaleTimeString(),
            badgeColor: isHigh ? "bg-red-500" : "bg-cyan-500",
          },
          ...prev.slice(0, 9),
        ]);
      }
    });

    socket.on("call-ended", () => {
      setLogs((prev) => [
        {
          id: Date.now() + Math.random(),
          text: "Call Session Successfully Closed",
          time: new Date().toLocaleTimeString(),
          badgeColor: "bg-emerald-500",
        },
        ...prev.slice(0, 9),
      ]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
      <h3 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
        📜 Recent Activity
      </h3>

      <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
        {logs.map((log) => (
          <motion.div
            key={log.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-start gap-3 text-xs bg-slate-950 p-3 rounded-xl border border-slate-800"
          >
            <span
              className={`w-2.5 h-2.5 rounded-full ${log.badgeColor} mt-1 shrink-0 animate-pulse`}
            ></span>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-slate-200 truncate">{log.text}</p>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">{log.time}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default RecentActivity;