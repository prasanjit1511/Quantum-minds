import { useState, useEffect } from "react";
import io from "socket.io-client";
import AnalyticsCards from "../../components/AnalyticsCards";
import SupervisorStats from "../../components/SupervisorStats";
import NotificationPanel from "../../components/NotificationPanel";
import RecentActivity from "../../components/RecentActivity";

const socket = io("http://localhost:5000");

function SupervisorDashboard() {
  const [liveEscalations, setLiveEscalations] = useState([]);

  useEffect(() => {
    // Join Supervisor Socket Room
    socket.emit("join-room", { userId: "supervisor-1", role: "supervisor" });

    // Listen for Real-Time AI Copilot Suggestions & Escalations
    socket.on("ai-copilot-suggestion", (data) => {
      if (data && data.riskScore?.includes("High")) {
        setLiveEscalations((prev) => [
          {
            id: Date.now(),
            title: `High Risk Detected: ${data.intent || "Angry Customer"}`,
            associate: data.agentName || "Active Associate",
            sessionId: data.sessionId || "Session #Live",
            sentiment: data.sentiment,
            riskScore: data.riskScore,
            suggestedReply: data.suggestedReply,
          },
          ...prev.filter((item) => item.sessionId !== data.sessionId), // Keep latest per session
        ]);
      }
    });

    return () => {
      socket.off("ai-copilot-suggestion");
    };
  }, []);

  const handleIntervene = (session) => {
    alert(`🚨 Intervening in Call Session: [${session.sessionId || "Live Session"}]`);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 text-white space-y-8">
      
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Supervisor Dashboard
          </h1>
          <p className="text-slate-400 mt-2 text-sm">
            Monitor team performance, track live escalations, and manage associate call streams.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></span>
          <span className="text-xs font-mono text-emerald-400 font-bold">LIVE SOCKET ENGINE CONNECTED</span>
        </div>
      </div>

      {/* Analytics Overview Cards */}
      <AnalyticsCards />

      {/* Supervisor Core Metrics */}
      <SupervisorStats />

      {/* Team & Escalation Section */}
      <div className="grid lg:grid-cols-2 gap-8">
        
        {/* Live Active Agents */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold text-cyan-400">
              👥 Live Associates / Agents
            </h2>
            <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full font-mono">
              ● 3 Active
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between items-center bg-slate-950 p-4 rounded-xl border border-slate-800 text-sm">
              <span className="font-medium text-slate-200">John Smith</span>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-lg">
                Available
              </span>
            </div>

            <div className="flex justify-between items-center bg-slate-950 p-4 rounded-xl border border-slate-800 text-sm">
              <span className="font-medium text-slate-200">Sarah Ahmed</span>
              <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-lg animate-pulse">
                On Live Call
              </span>
            </div>

            <div className="flex justify-between items-center bg-slate-950 p-4 rounded-xl border border-slate-800 text-sm">
              <span className="font-medium text-slate-200">David Lee</span>
              <span className="text-xs font-bold text-red-400 bg-red-500/10 px-3 py-1 rounded-lg">
                Escalated
              </span>
            </div>
          </div>
        </div>

        {/* Dynamic Escalation Queue */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold text-red-400 flex items-center gap-2">
              ⚠️ Escalation Queue
            </h2>
            <span className="text-xs bg-red-500/10 text-red-400 border border-red-500/20 px-3 py-1 rounded-full font-mono">
              {liveEscalations.length} Active Escalations
            </span>
          </div>

          <div className="space-y-3 text-xs max-h-[300px] overflow-y-auto pr-1">
            
            {/* Real-Time Socket Escalations */}
            {liveEscalations.map((esc) => (
              <div key={esc.id} className="bg-red-500/10 border border-red-500/30 p-4 rounded-xl flex justify-between items-center animate-pulse">
                <div>
                  <p className="font-bold text-red-300">{esc.title}</p>
                  <p className="text-slate-400 mt-1">Associate: {esc.associate} • {esc.sessionId}</p>
                  <p className="text-cyan-400 font-mono mt-1 italic">"{esc.suggestedReply}"</p>
                </div>
                <button 
                  onClick={() => handleIntervene(esc)}
                  className="bg-red-600 hover:bg-red-500 text-white px-3 py-1.5 rounded-lg font-bold transition shadow-lg"
                >
                  Intervene
                </button>
              </div>
            ))}

            {/* Static Default Queue */}
            <div className="bg-amber-500/10 border border-amber-500/30 p-4 rounded-xl flex justify-between items-center">
              <div>
                <p className="font-bold text-amber-300">High Churn Risk / Angry Customer</p>
                <p className="text-slate-400 mt-1">Associate: David Lee • Session #109</p>
              </div>
              <button className="bg-amber-600 hover:bg-amber-500 text-white px-3 py-1.5 rounded-lg font-bold transition">
                Assist
              </button>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/30 p-4 rounded-xl flex justify-between items-center">
              <div>
                <p className="font-bold text-blue-300">Technical Support Escalation</p>
                <p className="text-slate-400 mt-1">Associate: John Smith • Session #883</p>
              </div>
              <button className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg font-bold transition">
                View
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* Notifications and Logs */}
      <div className="grid lg:grid-cols-2 gap-8">
        <NotificationPanel />
        <RecentActivity />
      </div>

    </main>
  );
}

export default SupervisorDashboard;