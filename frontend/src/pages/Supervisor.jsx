import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaUserTie, FaUserCheck, FaExclamationTriangle, FaPhoneVolume } from "react-icons/fa";
import io from "socket.io-client";

import AnalyticsCards from "../components/AnalyticsCards";
import SupervisorStats from "../components/SupervisorStats";
import NotificationPanel from "../components/NotificationPanel";
import RecentActivity from "../components/RecentActivity";
import LiveClock from "../components/LiveClock";

const socket = io("http://localhost:5000");

function Supervisor() {
  // ১. অ্যাসোসিয়েটদের অ্যাকাউন্ট ডাটা ও অ্যাক্টিভিটি স্টেট
  const [associates, setAssociates] = useState([
    {
      id: "agent-101",
      name: "John Smith",
      email: "john.smith@qpilot.ai",
      status: "Online",
      currentSession: "session-883",
      totalCallsToday: 18,
      currentProblem: "None (Handling Query smoothly)",
      riskScore: "Low (12%)",
      loginTime: "09:00 AM",
    },
    {
      id: "agent-102",
      name: "Sarah Ahmed",
      email: "sarah.ahmed@qpilot.ai",
      status: "On Live Call",
      currentSession: "session-6a723cd",
      totalCallsToday: 24,
      currentProblem: "⚠️ Double Charge / Payment Refund Issue",
      riskScore: "High (88%)",
      loginTime: "08:30 AM",
    },
    {
      id: "agent-103",
      name: "David Lee",
      email: "david.lee@qpilot.ai",
      status: "Escalated Needs Help",
      currentSession: "session-109",
      totalCallsToday: 15,
      currentProblem: "🚨 Customer Legal Threat & Account Cancel Request",
      riskScore: "Critical (95%)",
      loginTime: "09:15 AM",
    },
    {
      id: "agent-104",
      name: "Maria Garcia",
      email: "maria.g@qpilot.ai",
      status: "Offline",
      currentSession: "N/A",
      totalCallsToday: 0,
      currentProblem: "Offline",
      riskScore: "Safe",
      loginTime: "Not Logged In",
    },
  ]);

  useEffect(() => {
    // ২. সকেট থেকে রিয়েল-টাইম অ্যাসোসিয়েট প্রবলেম আপডেট শোনা
    socket.on("ai-copilot-suggestion", (data) => {
      if (data && data.sessionId) {
        setAssociates((prev) =>
          prev.map((agent) => {
            if (agent.currentSession === data.sessionId || agent.status === "On Live Call") {
              return {
                ...agent,
                currentProblem: data.intent || "Active Customer Interaction",
                riskScore: data.riskScore || "Medium",
                status: data.riskScore?.includes("High") ? "Escalated Needs Help" : "On Live Call",
              };
            }
            return agent;
          })
        );
      }
    });

    return () => {
      socket.off("ai-copilot-suggestion");
    };
  }, []);

  const onlineCount = associates.filter((a) => a.status !== "Offline").length;
  const criticalCount = associates.filter((a) => a.status.includes("Escalated")).length;

  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-7xl mx-auto px-4 md:px-6 py-6 text-white space-y-8"
    >
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-cyan-400 flex items-center gap-2">
            <FaUserTie /> Supervisor Control & Live Operations
          </h1>
          <p className="text-slate-400 text-xs mt-1">
            Real-time monitoring of active logged-in accounts, live call streams, and customer escalation disputes.
          </p>
        </div>

        <div className="flex gap-3">
          <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3 py-1.5 rounded-xl text-xs font-bold font-mono flex items-center gap-1.5">
            <FaUserCheck /> {onlineCount} Logged-In
          </span>
          <span className="bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1.5 rounded-xl text-xs font-bold font-mono flex items-center gap-1.5 animate-pulse">
            <FaExclamationTriangle /> {criticalCount} Critical Escalations
          </span>
        </div>
      </div>

      {/* Analytics Cards */}
      <AnalyticsCards />

      {/* Supervisor Core Metrics */}
      <SupervisorStats />

      {/* Live Associates Account & Problem Tracker Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h2 className="text-xl font-bold text-cyan-400">
          👥 Active Associate Accounts & Real-Time Issue Monitor
        </h2>

        <div className="grid grid-cols-1 gap-4">
          {associates.map((associate) => (
            <div
              key={associate.id}
              className={`border rounded-2xl p-5 transition shadow-lg ${
                associate.status.includes("Escalated")
                  ? "bg-red-950/30 border-red-500/40"
                  : associate.status === "Offline"
                  ? "bg-slate-950/40 border-slate-800/60 opacity-60"
                  : "bg-slate-950/80 border-slate-800"
              }`}
            >
              <div className="flex flex-wrap justify-between items-center gap-4">
                {/* Account Info */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-cyan-400 font-bold text-lg">
                    {associate.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold text-slate-100">{associate.name}</h3>
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full font-mono ${
                          associate.status === "Online"
                            ? "bg-emerald-500/20 text-emerald-400"
                            : associate.status === "On Live Call"
                            ? "bg-amber-500/20 text-amber-400"
                            : associate.status.includes("Escalated")
                            ? "bg-red-500 text-white animate-bounce"
                            : "bg-slate-800 text-slate-400"
                        }`}
                      >
                        ● {associate.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">
                      Account: <span className="text-slate-300">{associate.email}</span> • Login: {associate.loginTime}
                    </p>
                  </div>
                </div>

                {/* Live Session Details */}
                <div className="text-left md:text-right">
                  <p className="text-[11px] text-slate-400 font-mono">
                    Active Session: <span className="text-cyan-400 font-bold">{associate.currentSession}</span>
                  </p>
                  <p className="text-xs text-slate-300 font-medium mt-1">
                    Calls Resolved Today: <span className="text-emerald-400 font-bold">{associate.totalCallsToday}</span>
                  </p>
                </div>
              </div>

              <hr className="border-slate-800 my-3" />

              {/* Live Customer Problem & Risk Indicator */}
              <div className="flex flex-wrap justify-between items-center gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-400">Current Issue Facing:</span>
                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-lg border ${
                      associate.status.includes("Escalated")
                        ? "bg-red-900/40 text-red-300 border-red-500/50"
                        : "bg-slate-900 text-slate-300 border-slate-800"
                    }`}
                  >
                    {associate.currentProblem}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-slate-400">
                    Risk Level: <strong className="text-red-400">{associate.riskScore}</strong>
                  </span>

                  {associate.status !== "Offline" && (
                    <button
                      onClick={() => alert(`Connecting Supervisor Audio Stream to ${associate.name}...`)}
                      className="bg-cyan-600 hover:bg-cyan-500 active:scale-95 text-white text-xs font-bold px-3.5 py-1.5 rounded-xl transition shadow-md flex items-center gap-1.5 cursor-pointer"
                    >
                      <FaPhoneVolume /> Monitor / Whisper
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Panels Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <NotificationPanel />
        <RecentActivity />
        <LiveClock />
      </div>
    </motion.main>
  );
}

export default Supervisor;