import { useState, useEffect } from "react";
import io from "socket.io-client";
import { FaPhoneAlt, FaUserCheck, FaBolt, FaCheckCircle, FaExclamationTriangle, FaUserShield } from "react-icons/fa";
import CallHistoryExport from "../../components/CallHistoryExport";
import NotificationPanel from "../../components/NotificationPanel";
import RecentActivity from "../../components/RecentActivity";

const socket = io("http://localhost:5000");

function SupervisorDashboard() {
  // 📊 Dynamic Real-Time Metrics State
  const [stats, setStats] = useState({
    totalCalls: 0,
    activeCalls: 0,
    agentsOnline: 0,
    avgResponse: "12 sec",
    resolvedToday: 0,
    resolved: 0,
    aiAccuracy: "98.5%",
    riskAlerts: 0,
  });

  const [liveEscalations, setLiveEscalations] = useState([]);

  // 👥 Dynamic Live Associates State (Populated from Backend MongoDB)
  const [activeAssociates, setActiveAssociates] = useState([]);

  useEffect(() => {
    // 1. Join Socket Room & Request Initial Live Stats from Backend
    socket.emit("join-room", { userId: "supervisor-1", role: "supervisor" });
    socket.emit("get-supervisor-stats");

    // 2. Receive Real-Time Stats & Associates Broadcast
    socket.on("update-supervisor-stats", (data) => {
      if (data) {
        setStats((prev) => ({
          ...prev,
          ...data,
        }));
        if (data.associates && Array.isArray(data.associates)) {
          setActiveAssociates(data.associates);
        }
      }
    });

    // 3. Receive Live Transcripts & Dynamically Update Agent Status
    socket.on("receive-transcript", (data) => {
      if (data && data.agentName) {
        setActiveAssociates((prev) =>
          prev.map((agent) =>
            agent.name.toLowerCase().includes(data.agentName.toLowerCase())
              ? {
                  ...agent,
                  status: "On Live Call",
                  problem: `Talking: "${data.text.slice(0, 22)}..."`,
                  statusColor: "bg-amber-500/20 text-amber-400",
                }
              : agent
          )
        );
      }
    });

    // 4. Listen for AI Suggestions to Update Active Calls & Risk Alerts
    socket.on("ai-copilot-suggestion", (data) => {
      setStats((prev) => ({
        ...prev,
        activeCalls: prev.activeCalls > 0 ? prev.activeCalls : 1,
      }));

      if (
        data &&
        (data.riskScore?.toLowerCase().includes("high") ||
          data.riskLevel?.toLowerCase().includes("high"))
      ) {
        const newEscalation = {
          id: data.sessionId || `SESSION-${Date.now()}`,
          title: `High Risk Detected: ${data.intent || "Immediate Intervention Required"}`,
          associate: data.agentName || "Active Associate",
          sessionId: data.sessionId || "Session #Live",
          suggestedReply: data.suggestedReply || data.recommendation || "High risk query detected.",
        };

        setLiveEscalations((prev) => {
          const filtered = prev.filter((item) => item.sessionId !== newEscalation.sessionId);
          return [newEscalation, ...filtered];
        });

        // Dynamic status update for the specific associate
        if (data.agentName) {
          setActiveAssociates((prev) =>
            prev.map((agent) =>
              agent.name.toLowerCase().includes(data.agentName.toLowerCase())
                ? {
                    ...agent,
                    status: "Escalated",
                    problem: `🚨 ${data.intent || "High Risk Issue"}`,
                    statusColor: "bg-red-500/20 text-red-400",
                  }
                : agent
            )
          );
        }
      }
    });

    // 5. Update Resolved Calls Count on Call Ended Event (ESLint Warning Fixed)
    socket.on("call-ended", () => {
      setStats((prev) => ({
        ...prev,
        activeCalls: Math.max(0, prev.activeCalls - 1),
        resolvedToday: prev.resolvedToday + 1,
        resolved: prev.resolved + 1,
      }));

      // Refresh Stats & Associates Status
      socket.emit("get-supervisor-stats");
    });

    return () => {
      socket.off("update-supervisor-stats");
      socket.off("receive-transcript");
      socket.off("ai-copilot-suggestion");
      socket.off("call-ended");
    };
  }, []);

  const handleIntervene = (sessionId) => {
    if (!sessionId) return;
    socket.emit("supervisor-intervene", {
      sessionId,
      agentName: "Supervisor User",
    });
    alert(`🚨 Intervening & joining Call Session: [${sessionId}]`);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 text-white space-y-8">
      {/* Header Section */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-cyan-400">Supervisor Dashboard</h1>
          <p className="text-slate-400 mt-1 text-xs">
            Monitor team performance, track live escalations, and manage associate call streams.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></span>
          <span className="text-xs font-mono text-emerald-400 font-bold">LIVE SOCKET ENGINE CONNECTED</span>
        </div>
      </div>

      {/* 📊 Top Real-Time KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
          <p className="text-slate-400 text-xs font-medium">Total Calls</p>
          <h2 className="text-3xl font-extrabold text-blue-400 mt-2 font-mono">
            {stats.totalCalls.toLocaleString()}
          </h2>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
          <p className="text-slate-400 text-xs font-medium">Resolved</p>
          <h2 className="text-3xl font-extrabold text-emerald-400 mt-2 font-mono">
            {stats.resolved.toLocaleString()}
          </h2>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
          <p className="text-slate-400 text-xs font-medium">AI Accuracy</p>
          <h2 className="text-3xl font-extrabold text-cyan-400 mt-2 font-mono">
            {stats.aiAccuracy}
          </h2>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
          <p className="text-slate-400 text-xs font-medium">Risk Alerts</p>
          <h2 className="text-3xl font-extrabold text-red-400 mt-2 font-mono">
            {stats.riskAlerts + liveEscalations.length}
          </h2>
        </div>
      </div>

      {/* CRM Call History Export Widget */}
      <CallHistoryExport />

      {/* 📊 Dynamic Supervisor Statistics */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
        <h3 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
          📊 Supervisor Statistics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex justify-between items-center">
            <div>
              <p className="text-slate-400 text-xs">Active Calls</p>
              <h4 className="text-2xl font-bold text-blue-400 mt-1 font-mono">
                {stats.activeCalls}
              </h4>
            </div>
            <FaPhoneAlt className="text-red-500 text-2xl animate-pulse" />
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex justify-between items-center">
            <div>
              <p className="text-slate-400 text-xs">Agents Online</p>
              <h4 className="text-2xl font-bold text-emerald-400 mt-1 font-mono">
                {stats.agentsOnline}
              </h4>
            </div>
            <FaUserCheck className="text-emerald-400 text-2xl" />
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex justify-between items-center">
            <div>
              <p className="text-slate-400 text-xs">Avg Response</p>
              <h4 className="text-2xl font-bold text-yellow-400 mt-1 font-mono">
                {stats.avgResponse}
              </h4>
            </div>
            <FaBolt className="text-yellow-400 text-2xl" />
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex justify-between items-center">
            <div>
              <p className="text-slate-400 text-xs">Resolved Today</p>
              <h4 className="text-2xl font-bold text-emerald-400 mt-1 font-mono">
                {stats.resolvedToday}
              </h4>
            </div>
            <FaCheckCircle className="text-emerald-400 text-2xl" />
          </div>
        </div>
      </div>

      {/* 👥 Dynamic Live Associates & Escalation Queue */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Live Associates List */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
          <div className="flex justify-between items-center">
            <h3 className="text-base font-bold text-white">👥 Live Associates / Agents</h3>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full font-mono">
              {activeAssociates.length} Active
            </span>
          </div>
          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
            {activeAssociates.length === 0 ? (
              <p className="text-center text-slate-500 text-xs py-8">
                No active associates registered or online.
              </p>
            ) : (
              activeAssociates.map((agent, index) => (
                <div
                  key={agent.id || index}
                  className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl flex justify-between items-center text-xs"
                >
                  <div>
                    <p className="font-bold text-slate-200">{agent.name}</p>
                    <p className="text-[10px] text-slate-400 font-mono">{agent.email}</p>
                    <p className="text-[10px] text-cyan-400 mt-0.5">{agent.problem}</p>
                  </div>
                  <span className={`text-[10px] font-bold px-3 py-1 rounded-lg ${agent.statusColor}`}>
                    {agent.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Live Escalation Queue */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
          <div className="flex justify-between items-center">
            <h3 className="text-base font-bold text-red-400 flex items-center gap-2">
              <FaExclamationTriangle /> Live Escalation Queue
            </h3>
            <span className="text-[10px] bg-red-500/20 text-red-400 px-2.5 py-0.5 rounded-full font-mono font-bold">
              {liveEscalations.length} Active
            </span>
          </div>

          <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
            {liveEscalations.length === 0 ? (
              <p className="text-center text-slate-500 text-xs py-8">
                No active escalations requiring supervisor intervention.
              </p>
            ) : (
              liveEscalations.map((esc) => (
                <div
                  key={esc.id}
                  className="bg-red-950/30 border border-red-500/30 rounded-xl p-4 space-y-2 relative"
                >
                  <div className="flex justify-between items-start">
                    <h4 className="text-xs font-bold text-red-400 leading-tight">{esc.title}</h4>
                    <button
                      onClick={() => handleIntervene(esc.sessionId)}
                      className="bg-red-600 hover:bg-red-700 active:scale-95 text-white text-[10px] font-bold px-3 py-1 rounded-lg transition shadow-md cursor-pointer flex items-center gap-1"
                    >
                      <FaUserShield /> Intervene
                    </button>
                  </div>
                  <p className="text-[10px] text-slate-400 font-mono">
                    Associate: <span className="text-slate-200">{esc.associate}</span> • {esc.sessionId}
                  </p>
                  <p className="text-xs text-slate-300 italic bg-slate-950/60 p-2 rounded-lg border border-slate-800/80">
                    "{esc.suggestedReply}"
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Notifications & System Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <NotificationPanel />
        <RecentActivity />
      </div>
    </main>
  );
}

export default SupervisorDashboard;