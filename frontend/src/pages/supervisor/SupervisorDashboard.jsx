import { useState, useEffect } from "react";
import io from "socket.io-client";
import axios from "axios";
import { 
  FaPhoneAlt, 
  FaUserCheck, 
  FaBolt, 
  FaCheckCircle, 
  FaExclamationTriangle, 
  FaVolumeUp, 
  FaBell, 
  FaHistory,
  FaUserShield,
  FaBrain
} from "react-icons/fa";

const socket = io("http://localhost:5000");

function SupervisorDashboard() {
  const [stats, setStats] = useState({
    totalCalls: 0,
    resolved: 0,
    aiAccuracy: "98.5%",
    riskAlerts: 0,
    activeCalls: 0,
    agentsOnline: 0,
    avgResponse: "12 sec",
    resolvedToday: 0,
    associates: [],
  });

  const [liveEscalations, setLiveEscalations] = useState([]);
  const [activities, setActivities] = useState([
    { id: 1, title: "System Ready & Socket Connected", time: "Just now", color: "bg-emerald-500" },
  ]);
  const [recentLogs, setRecentLogs] = useState([
    { id: 1, text: "System Initialized & Socket Connected", time: new Date().toLocaleTimeString(), badgeColor: "bg-blue-500" },
  ]);

  useEffect(() => {
    // 🎯 ডাটা ফেচিং লজিক সরাসরি useEffect-এর ভেতরে
    const loadLiveAssociates = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/auth/associates");
        if (res.data) {
          setStats((prev) => ({
            ...prev,
            associates: res.data,
          }));
        }
      } catch (err) {
        console.error("Failed to fetch live associates:", err);
      }
    };

    // 1. Join Socket Room as Supervisor
    socket.emit("join-room", { userId: "supervisor-1", role: "supervisor" });

    // 2. Initial Data Request
    socket.emit("get-supervisor-stats");
    loadLiveAssociates();

    // 📊 Real-time Stats Receiver from Backend
    const handleUpdateStats = (updatedStats) => {
      if (updatedStats) {
        setStats((prev) => ({
          ...prev,
          ...updatedStats,
          associates: updatedStats.associates?.length ? updatedStats.associates : prev.associates,
        }));
      }
    };

    // 🎙️ Real-time Transcript Listener
    const handleReceiveTranscript = (data) => {
      if (data && data.text) {
        setActivities((prev) => [
          {
            id: Date.now() + Math.random(),
            title: `${data.agentName || "Agent"}: "${data.text.slice(0, 35)}..."`,
            time: new Date().toLocaleTimeString(),
            color: "bg-cyan-500",
          },
          ...prev.slice(0, 9),
        ]);

        setRecentLogs((prev) => [
          {
            id: Date.now() + Math.random(),
            text: `Speech Tracked from ${data.agentName || "Agent"}`,
            time: new Date().toLocaleTimeString(),
            badgeColor: "bg-cyan-400",
          },
          ...prev.slice(0, 9),
        ]);
      }
    };

    // 🚨 Real-time AI Suggestions & Escalation Queue Sync
    const handleAiSuggestion = (data) => {
      if (data) {
        const isHighRisk =
          data.riskScore?.toLowerCase().includes("high") ||
          data.riskLevel?.toLowerCase().includes("high");

        if (isHighRisk) {
          const newEscalation = {
            sessionId: data.sessionId || `SESSION-${Date.now()}`,
            intent: data.intent || "High Risk Issue Detected",
            agentName: data.agentName || "Active Associate",
            suggestedReply: data.suggestedReply || data.recommendation || "High risk query detected.",
            riskScore: data.riskScore || "High Risk",
          };

          setLiveEscalations((prev) => {
            const filtered = prev.filter((item) => item.sessionId !== newEscalation.sessionId);
            return [newEscalation, ...filtered];
          });

          setActivities((prev) => [
            {
              id: Date.now() + Math.random(),
              title: `🚨 High Risk Call (${data.agentName}): ${data.intent || "Immediate Intervention Required"}`,
              time: new Date().toLocaleTimeString(),
              color: "bg-red-500",
            },
            ...prev.slice(0, 9),
          ]);
        }

        setRecentLogs((prev) => [
          {
            id: Date.now() + Math.random(),
            text: `AI Insight for ${data.agentName || "Agent"}: ${data.intent || "Analysis"}`,
            time: new Date().toLocaleTimeString(),
            badgeColor: isHighRisk ? "bg-red-500" : "bg-emerald-500",
          },
          ...prev.slice(0, 9),
        ]);

        loadLiveAssociates();
      }
    };

    // 🔚 Call Ended Event
    const handleCallEnded = (data) => {
      if (data?.sessionId) {
        setLiveEscalations((prev) => prev.filter((item) => item.sessionId !== data.sessionId));
      }
      socket.emit("get-supervisor-stats");
      loadLiveAssociates();
    };

    socket.on("update-supervisor-stats", handleUpdateStats);
    socket.on("receive-transcript", handleReceiveTranscript);
    socket.on("ai-copilot-suggestion", handleAiSuggestion);
    socket.on("call-ended", handleCallEnded);

    return () => {
      socket.off("update-supervisor-stats", handleUpdateStats);
      socket.off("receive-transcript", handleReceiveTranscript);
      socket.off("ai-copilot-suggestion", handleAiSuggestion);
      socket.off("call-ended", handleCallEnded);
    };
  }, []);

  const handleTakeover = (sessionId) => {
    if (!sessionId) return;
    socket.emit("supervisor-intervene", {
      sessionId,
      agentName: "Supervisor User",
    });
    alert(`🚨 Intervened and joined session: [${sessionId}]`);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 text-white space-y-6">
      {/* Top Banner */}
      <div className="flex flex-wrap justify-between items-center bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl gap-4">
        <div>
          <h1 className="text-3xl font-bold text-cyan-400">Supervisor Dashboard</h1>
          <p className="text-slate-400 text-xs mt-1">
            Monitor team performance, track live escalations, and manage associate call streams.
          </p>
        </div>
        <div className="bg-slate-950 border border-slate-800 px-4 py-2 rounded-xl flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></span>
          <span className="text-xs font-mono text-emerald-400 font-bold">LIVE SOCKET ENGINE CONNECTED</span>
        </div>
      </div>

      {/* Row 1: KPI Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl">
          <p className="text-slate-400 text-xs font-medium">Total Calls</p>
          <h2 className="text-3xl font-mono font-bold text-blue-400 mt-2">{stats.totalCalls}</h2>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl">
          <p className="text-slate-400 text-xs font-medium">Resolved</p>
          <h2 className="text-3xl font-mono font-bold text-emerald-400 mt-2">{stats.resolved}</h2>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl flex justify-between items-start">
          <div>
            <p className="text-slate-400 text-xs font-medium">Real AI Accuracy</p>
            <h2 className="text-3xl font-mono font-bold text-cyan-400 mt-2">{stats.aiAccuracy}</h2>
          </div>
          <FaBrain className="text-purple-400 text-2xl mt-1" />
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl">
          <p className="text-slate-400 text-xs font-medium">Risk Alerts</p>
          <h2 className="text-3xl font-mono font-bold text-red-400 mt-2">
            {stats.riskAlerts + liveEscalations.length}
          </h2>
        </div>
      </div>

      {/* 📊 Supervisor Statistics Bar */}
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl space-y-4">
        <h2 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
          📊 Supervisor Statistics
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-slate-950 border border-slate-800/80 p-4 rounded-xl flex justify-between items-center">
            <div>
              <p className="text-slate-400 text-[10px] uppercase font-mono">Active Calls</p>
              <h3 className="text-2xl font-bold text-cyan-400 font-mono mt-1">{stats.activeCalls}</h3>
            </div>
            <FaPhoneAlt className="text-cyan-500/40 text-2xl" />
          </div>

          <div className="bg-slate-950 border border-slate-800/80 p-4 rounded-xl flex justify-between items-center">
            <div>
              <p className="text-slate-400 text-[10px] uppercase font-mono">Agents Online</p>
              <h3 className="text-2xl font-bold text-emerald-400 font-mono mt-1">{stats.agentsOnline}</h3>
            </div>
            <FaUserCheck className="text-emerald-500/40 text-2xl" />
          </div>

          <div className="bg-slate-950 border border-slate-800/80 p-4 rounded-xl flex justify-between items-center">
            <div>
              <p className="text-slate-400 text-[10px] uppercase font-mono">Avg Response</p>
              <h3 className="text-2xl font-bold text-amber-400 font-mono mt-1">{stats.avgResponse}</h3>
            </div>
            <FaBolt className="text-amber-500/40 text-2xl" />
          </div>

          <div className="bg-slate-950 border border-slate-800/80 p-4 rounded-xl flex justify-between items-center">
            <div>
              <p className="text-slate-400 text-[10px] uppercase font-mono">Resolved Today</p>
              <h3 className="text-2xl font-bold text-emerald-400 font-mono mt-1">{stats.resolvedToday}</h3>
            </div>
            <FaCheckCircle className="text-emerald-500/40 text-2xl" />
          </div>
        </div>
      </div>

      {/* Row 3: Live Associates & Escalations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Live Associates List */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-cyan-400">👤 Live Associates / Agents</h2>
            <span className="text-xs bg-emerald-500/20 text-emerald-400 font-mono border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
              {stats.associates.length} Registered
            </span>
          </div>

          <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
            {stats.associates.length === 0 ? (
              <p className="text-slate-500 text-xs py-8 text-center">No associates found in database.</p>
            ) : (
              stats.associates.map((agent) => (
                <div key={agent.id} className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex justify-between items-center text-xs">
                  <div>
                    <h3 className="font-bold text-slate-100">{agent.name}</h3>
                    <p className="text-slate-500 font-mono text-[10px]">{agent.email}</p>
                    <p className="text-slate-400 text-[10px] mt-1">{agent.problem || agent.currentIssue}</p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border font-mono ${agent.statusColor}`}>
                    {agent.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 🚨 Live Escalation Queue */}
        <div className="bg-slate-900 border border-red-500/30 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <h2 className="text-lg font-bold text-red-400 flex items-center gap-2">
              <FaExclamationTriangle className="animate-bounce" /> Live Escalation Queue
            </h2>
            <span className="text-xs bg-red-500/20 text-red-400 font-mono border border-red-500/30 px-2.5 py-1 rounded-full flex items-center gap-1">
              <FaVolumeUp /> Active Alert ({liveEscalations.length})
            </span>
          </div>

          {liveEscalations.length === 0 ? (
            <p className="text-slate-500 text-xs text-center py-12">
              No active escalations requiring supervisor intervention.
            </p>
          ) : (
            <div className="space-y-3 max-h-[250px] overflow-y-auto pr-1">
              {liveEscalations.map((item, idx) => (
                <div key={idx} className="bg-slate-950 border border-red-500/40 rounded-xl p-4 flex justify-between items-center">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-cyan-400 font-bold">{item.sessionId}</span>
                      <span className="text-[10px] bg-red-500/20 text-red-400 px-2 py-0.5 rounded font-mono">
                        {item.riskScore || "High Risk"}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300">
                      <strong>Agent:</strong> {item.agentName || "Active Associate"}
                    </p>
                    <p className="text-xs text-slate-400 italic">"{item.intent || "Issue Detected"}"</p>
                  </div>

                  <button
                    onClick={() => handleTakeover(item.sessionId)}
                    className="bg-gradient-to-r from-red-600 to-pink-600 hover:scale-105 text-white text-xs font-bold px-3.5 py-2 rounded-xl transition shadow-lg cursor-pointer flex items-center gap-1"
                  >
                    <FaUserShield /> Take Over
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* 🔔 System Activity Feed & Recent Activity Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* System Activity Feed */}
        <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-xl space-y-4">
          <h2 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
            <FaBell /> System Activity Feed
          </h2>

          <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
            {activities.map((act) => (
              <div key={act.id} className="flex items-center justify-between bg-slate-950 border border-slate-800/80 p-3 rounded-xl text-xs">
                <div className="flex items-center gap-3 min-w-0">
                  <span className={`w-2.5 h-2.5 rounded-full ${act.color} animate-pulse shrink-0`}></span>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-slate-200 truncate">{act.title}</h3>
                    <p className="text-slate-500 text-[10px] font-mono mt-0.5">{act.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h2 className="text-lg font-bold text-cyan-400 flex items-center gap-2">
            <FaHistory /> Recent Activity
          </h2>

          <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
            {recentLogs.map((log) => (
              <div key={log.id} className="flex items-start gap-3 text-xs bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className={`w-2.5 h-2.5 rounded-full ${log.badgeColor} mt-1 shrink-0 animate-pulse`}></span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-200 truncate">{log.text}</p>
                  <p className="text-[10px] text-slate-500 font-mono mt-0.5">{log.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}

export default SupervisorDashboard;