import { useState, useEffect } from "react";
import axios from "axios";
import { FaFileAlt, FaSearch, FaBrain, FaPhoneAlt, FaCheckCircle, FaClock, FaUser } from "react-icons/fa";

import LiveTranscript from "../components/LiveTranscript";
import AIAssistant from "../components/AIAssistant";
import SentimentGauge from "../components/SentimentGauge";
import NotificationPanel from "../components/NotificationPanel";

function Transcripts() {
  const [calls, setCalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  
  // State to pass generated reply to LiveTranscript component
  const [latestReply, setLatestReply] = useState("");

  useEffect(() => {
    const fetchCalls = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/calls/all");
        setCalls(res.data);
      } catch (err) {
        console.error("Error loading past call transcripts:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCalls();
  }, []);

  // Callback function when "Generate Smart Reply" button is clicked in AIAssistant
  const handleAddReply = (replyText) => {
    setLatestReply(replyText);
  };

  const filteredCalls = calls.filter(
    (c) =>
      c.sessionId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.summary?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.agentName?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 text-white space-y-8 min-h-screen">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-cyan-400">
            Transcripts & CRM Logs
          </h1>
          <p className="text-slate-400 text-xs md:text-sm mt-1">
            Real-time transcript monitoring & post-call AI summarized logs.
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-4 py-2.5 rounded-xl shadow-lg">
          <FaSearch className="text-slate-400 text-sm" />
          <input
            type="text"
            placeholder="Search logs, sessions, AI summary..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent text-xs text-white outline-none w-48 md:w-64"
          />
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
          <div>
            <h3 className="text-slate-400 text-xs font-mono uppercase">Active Calls</h3>
            <h1 className="text-3xl font-extrabold text-cyan-400 mt-1">1 Live</h1>
          </div>
          <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400">
            <FaPhoneAlt size={20} className="animate-pulse" />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
          <div>
            <h3 className="text-slate-400 text-xs font-mono uppercase">Total Recorded Logs</h3>
            <h1 className="text-3xl font-extrabold text-emerald-400 mt-1">{calls.length}</h1>
          </div>
          <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400">
            <FaCheckCircle size={20} />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
          <div>
            <h3 className="text-slate-400 text-xs font-mono uppercase">AI Accuracy</h3>
            <h1 className="text-3xl font-extrabold text-purple-400 mt-1">98%</h1>
          </div>
          <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
            <FaBrain size={20} />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex items-center justify-between">
          <div>
            <h3 className="text-slate-400 text-xs font-mono uppercase">Avg Response Time</h3>
            <h1 className="text-3xl font-extrabold text-amber-400 mt-1">1.2s</h1>
          </div>
          <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400">
            <FaClock size={20} />
          </div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">
        {/* LEFT PANEL */}
        <div className="xl:col-span-2 space-y-8">
          {/* Live Transcript Stream (Connected with dynamic latestReply) */}
          <LiveTranscript newReply={latestReply} />

          {/* Saved Call History */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-bold text-cyan-400 mb-5 flex items-center gap-2">
              <FaFileAlt /> Saved CRM Call History & Summaries
            </h2>

            {loading ? (
              <div className="text-center py-8 text-slate-500 text-sm">Loading database logs...</div>
            ) : filteredCalls.length === 0 ? (
              <div className="p-6 text-center text-slate-500 text-xs border border-dashed border-slate-800 rounded-xl">
                No saved call history found matching search query.
              </div>
            ) : (
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                {filteredCalls.map((call) => (
                  <div key={call._id} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3">
                    <div className="flex justify-between items-center border-b border-slate-800/80 pb-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-bold text-cyan-400">{call.sessionId}</span>
                        <span className="text-[10px] text-slate-500 font-mono">
                          {new Date(call.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-md font-mono">
                          {call.sentiment || "Neutral"}
                        </span>
                        <span className="text-[10px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-2.5 py-0.5 rounded-md font-mono">
                          {call.agentName || "Associate"}
                        </span>
                      </div>
                    </div>

                    <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800/60 text-xs">
                      <span className="text-[10px] text-cyan-400 font-mono flex items-center gap-1.5 mb-1 font-bold">
                        <FaBrain /> GEMINI CRM SUMMARY
                      </span>
                      <p className="text-slate-300 leading-relaxed">{call.summary || "No summary recorded."}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="space-y-6">
          {/* AI Assistant (Triggers onAddReply callback) */}
          <AIAssistant onAddReply={handleAddReply} />

          <SentimentGauge />
          <NotificationPanel />

          {/* Current Session Meta */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl text-xs space-y-4">
            <h2 className="text-base font-bold text-cyan-400 border-b border-slate-800 pb-2">
              Current Session Meta
            </h2>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-400 flex items-center gap-1.5">
                  <FaUser className="text-slate-500" /> Active Agent
                </span>
                <span className="font-semibold text-slate-200">Associate User</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-400">Customer Stream</span>
                <span className="font-semibold text-slate-200">Live Audio Input</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-400">Language Model</span>
                <span className="font-mono text-cyan-400">Gemini 2.0 Flash</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-400">Status</span>
                <span className="text-emerald-400 font-bold font-mono flex items-center gap-1">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping"></span> Live Connected
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Transcripts;