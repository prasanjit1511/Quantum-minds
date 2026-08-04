import { useState, useEffect } from "react";
import io from "socket.io-client";

import AnalyticsCards from "../components/AnalyticsCards";
import LineChart from "../components/LineChart";
import PieChart from "../components/PieChart";
import BarChart from "../components/BarChart";

import VideoCall from "../pages/VideoCall";

import LiveTranscript from "../components/LiveTranscript";
import ChatWindow from "../components/ChatWindow";
import AIAssistant from "../components/AIAssistant";
import SentimentGauge from "../components/SentimentGauge";
import SupervisorStats from "../components/SupervisorStats";
import RiskPanel from "../components/RiskPanel";

import NotificationPanel from "../components/NotificationPanel";
import RecentActivity from "../components/RecentActivity";
import LiveClock from "../components/LiveClock";
import VoiceAnimation from "../components/VoiceAnimation";
import SettingsPanel from "../components/SettingsPanel";
import CallHistoryExport from "../components/CallHistoryExport";

const socket = io("http://localhost:5000");

function Dashboard() {
  const [liveTranscript, setLiveTranscript] = useState([]);
  const [aiInsights, setAiInsights] = useState({
    sentiment: "😐 Neutral",
    intent: "Monitoring Live Calls...",
    suggestedReply: "Listening to live audio...",
    riskScore: "Low (0%)",
    actionButton: "Log Customer Note",
  });
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // 1. Join Supervisor / Admin Socket Room
    socket.emit("join-room", { userId: "admin-1", role: "supervisor" });

    // 2. Receive Live Speech Transcripts
    socket.on("receive-transcript", (data) => {
      setLiveTranscript((prev) => [...prev, data]);
    });

    // 3. Receive Live Gemini AI Suggestions & Risk Updates
    socket.on("ai-copilot-suggestion", (data) => {
      if (data) {
        setAiInsights(data);

        // Auto trigger Notification if High Risk
        if (data.riskScore?.includes("High")) {
          setNotifications((prev) => [
            {
              id: Date.now(),
              type: "HIGH_RISK",
              message: `🚨 Escalation Warning: Customer is ${data.sentiment}`,
              time: new Date().toLocaleTimeString(),
            },
            ...prev,
          ]);
        }
      }
    });

    return () => {
      socket.off("receive-transcript");
      socket.off("ai-copilot-suggestion");
    };
  }, []);

  const isHighRisk = aiInsights.riskScore?.includes("High");

  return (
    <div className="max-w-7xl mx-auto space-y-8 p-4 md:p-6 text-white">

      {/* Header */}
      <div className="flex justify-between items-center bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
        <div>
          <h1 className="text-4xl font-extrabold text-cyan-400 tracking-tight">
            QPilot AI Dashboard
          </h1>
          <p className="text-slate-400 mt-1 text-sm">
            Real-Time AI Customer Support & Supervisor Monitoring System
          </p>
        </div>

        {/* Live Risk Status Badge */}
        <div className={`px-4 py-2 rounded-xl border text-xs font-bold font-mono transition-all ${
          isHighRisk 
            ? "bg-red-500/20 text-red-400 border-red-500/50 animate-pulse shadow-lg shadow-red-500/20" 
            : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
        }`}>
          {isHighRisk ? "🚨 HIGH RISK CALL IN PROGRESS" : "✓ SYSTEM ALL CLEAR"}
        </div>
      </div>

      {/* KPI Cards */}
      <AnalyticsCards />

      {/* Call History Export (CRM CSV Download) */}
      <CallHistoryExport />

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <LineChart />
        </div>
        <PieChart />
      </div>

      {/* Weekly Performance */}
      <BarChart />

      {/* ================= MAIN DASHBOARD ================= */}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">

        {/* LEFT SIDE */}
        <div className="xl:col-span-8 space-y-6">

          {/* Live Video Call */}
          <VideoCall />

          {/* Live Transcript (Passing Real-Time Data) */}
          <LiveTranscript transcripts={liveTranscript} />

          {/* AI Chat Window */}
          <ChatWindow />

          {/* AI Suggestions (Passing Dynamic AI Insights) */}
          <AIAssistant aiInsights={aiInsights} />

          {/* Supervisor Statistics */}
          <SupervisorStats />

        </div>

        {/* RIGHT SIDE */}
        <div className="xl:col-span-4 space-y-6">

          {/* Emotion Gauge */}
          <SentimentGauge sentiment={aiInsights.sentiment} />

          {/* Risk Panel */}
          <RiskPanel riskScore={aiInsights.riskScore} isHighRisk={isHighRisk} />

          {/* Voice Animation */}
          <VoiceAnimation isListening={liveTranscript.length > 0} />

          {/* Notifications */}
          <NotificationPanel notifications={notifications} />

          {/* Activity */}
          <RecentActivity />

          {/* Live Clock */}
          <LiveClock />

          {/* Settings */}
          <SettingsPanel />

        </div>

      </div>

    </div>
  );
}

export default Dashboard;