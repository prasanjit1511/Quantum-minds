import { useState, useEffect } from "react";
import io from "socket.io-client";
import axios from "axios";
import { 
  FaPhoneAlt, 
  FaCheckCircle, 
  FaExclamationTriangle, 
  FaBrain, 
  FaRobot, 
  FaChartLine, 
  FaCheck, 
  FaClock,
  FaTrash,
  FaSearch 
} from "react-icons/fa";

const socket = io("http://localhost:5000");

function Analytics() {
  const [data, setData] = useState({
    totalCalls: 0,
    resolved: 0,
    aiAccuracy: "95%",
    riskAlerts: 0,
    totalLoggedCalls: 0,
    highRiskEscalations: 0,
    aiResolutionRate: "0%",
    aiModelHealth: "99.2%",
    ticketDistribution: { escalated: 0, inProgress: 0, resolved: 0 },
    sentimentAnalysis: { positive: 0, neutral: 0, negative: 0 },
  });

  const [callsHistory, setCallsHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const loadData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/calls/analytics");
      if (res.data) {
        setData(res.data);
      }

      const historyRes = await axios.get("http://localhost:5000/api/calls/all");
      if (historyRes.data) {
        setCallsHistory(historyRes.data);
      }
    } catch (err) {
      console.error("Failed to load analytics:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // 🎯 Mount হওয়ার সময় ডাটা ফেচ করা
    const initData = async () => {
      await loadData();
    };
    initData();

    socket.emit("join-room", { role: "supervisor" });

    const handleCallEnded = () => {
      loadData();
    };
    const handleAiSuggestion = () => {
      loadData();
    };

    socket.on("call-ended", handleCallEnded);
    socket.on("ai-copilot-suggestion", handleAiSuggestion);

    return () => {
      socket.off("call-ended", handleCallEnded);
      socket.off("ai-copilot-suggestion", handleAiSuggestion);
    };
  }, []);

  // 🗑️ Delete Call Log Function for Supervisor
  const handleDeleteLog = async (id) => {
    if (!window.confirm("Are you sure you want to delete this log entry from the database?")) {
      return;
    }

    try {
      await axios.delete(`http://localhost:5000/api/calls/${id}`);
      setCallsHistory((prev) => prev.filter((call) => call._id !== id));
      alert("✅ Log deleted successfully.");
      loadData();
    } catch (err) {
      console.error("Delete Error:", err);
      alert("⚠️ Failed to delete log.");
    }
  };

  const totalTickets = 
    (data.ticketDistribution?.escalated || 0) + 
    (data.ticketDistribution?.inProgress || 0) + 
    (data.ticketDistribution?.resolved || 0);

  const filteredLogs = callsHistory.filter(
    (call) =>
      call.sessionId?.toLowerCase().includes(search.toLowerCase()) ||
      call.agentName?.toLowerCase().includes(search.toLowerCase()) ||
      call.sentiment?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 text-white space-y-8">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold text-cyan-400 flex items-center gap-3">
          <FaChartLine /> Analytics & Platform Reports
        </h1>
        <p className="text-slate-400 text-xs mt-1">
          Comprehensive platform metrics, live speech evaluations, and system reports.
        </p>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-500 text-sm font-mono">
          Loading Real-Time Analytics Data...
        </div>
      ) : (
        <>
          {/* Row 1: Key Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
              <p className="text-slate-400 text-xs font-medium">Total Calls</p>
              <h2 className="text-3xl font-mono font-extrabold text-blue-400 mt-2">
                {data.totalCalls.toLocaleString()}
              </h2>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
              <p className="text-slate-400 text-xs font-medium">Resolved</p>
              <h2 className="text-3xl font-mono font-extrabold text-emerald-400 mt-2">
                {data.resolved.toLocaleString()}
              </h2>
            </div>

            {/* 🎯 Real Dynamic AI Accuracy Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-slate-400 text-xs font-medium">DYNAMIC AI ACCURACY</p>
                  <h2 className="text-3xl font-mono font-extrabold text-cyan-400 mt-1">
                    {data.aiAccuracy}
                  </h2>
                </div>
                <FaBrain className="text-purple-400 text-2xl mt-1" />
              </div>
              <span className="text-[10px] text-slate-500 block mt-2">Calculated from agent feedback (Yes/No)</span>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
              <p className="text-slate-400 text-xs font-medium">Risk Alerts</p>
              <h2 className="text-3xl font-mono font-extrabold text-red-400 mt-2">
                {data.riskAlerts}
              </h2>
            </div>
          </div>

          {/* Row 2: Secondary Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-xl">
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">TOTAL LOGGED CALLS</p>
                <h3 className="text-2xl font-bold text-slate-100 font-mono mt-1">{data.totalLoggedCalls}</h3>
              </div>
              <FaPhoneAlt className="text-cyan-500 text-2xl" />
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-xl">
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">HIGH RISK ESCALATIONS</p>
                <h3 className="text-2xl font-bold text-red-400 font-mono mt-1">{data.highRiskEscalations}</h3>
              </div>
              <FaExclamationTriangle className="text-red-500 text-2xl animate-pulse" />
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-xl">
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">AI RESOLUTION RATE</p>
                <h3 className="text-2xl font-bold text-emerald-400 font-mono mt-1">{data.aiResolutionRate}</h3>
              </div>
              <FaCheckCircle className="text-emerald-500 text-2xl" />
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between shadow-xl">
              <div>
                <p className="text-[10px] text-slate-400 uppercase font-mono tracking-wider">AI MODEL HEALTH</p>
                <h3 className="text-2xl font-bold text-purple-400 font-mono mt-1">{data.aiModelHealth}</h3>
              </div>
              <FaBrain className="text-purple-500 text-2xl" />
            </div>
          </div>

          {/* Row 3: Charts & Ticket Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="text-base font-bold text-cyan-400 flex items-center gap-2">
                📈 Weekly Call Volume & Processing
              </h3>
              <div className="h-64 flex items-end justify-between gap-2 pt-6 px-4 bg-slate-950/60 rounded-xl border border-slate-800/80">
                {[
                  { day: "Mon", calls: 120 },
                  { day: "Tue", calls: 165 },
                  { day: "Wed", calls: 150 },
                  { day: "Thu", calls: 210 },
                  { day: "Fri", calls: 280 },
                  { day: "Sat", calls: 240 },
                  { day: "Sun", calls: 310 },
                ].map((item, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                    <div className="text-[10px] text-cyan-300 font-mono opacity-0 group-hover:opacity-100 transition">
                      {item.calls}
                    </div>
                    <div 
                      style={{ height: `${(item.calls / 310) * 100}%` }}
                      className="w-full max-w-[36px] bg-gradient-to-t from-cyan-600 to-blue-500 rounded-t-lg transition-all duration-500 group-hover:from-cyan-400 group-hover:to-blue-400"
                    ></div>
                    <span className="text-xs text-slate-400 font-mono mt-1">{item.day}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4 flex flex-col justify-between">
              <h3 className="text-base font-bold text-cyan-400 flex items-center gap-2">
                🥧 Ticket Distribution
              </h3>

              <div className="space-y-4 my-auto">
                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-red-400">🚨 Escalated</span>
                    <span>{data.ticketDistribution?.escalated || 0} Tickets</span>
                  </div>
                  <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800">
                    <div 
                      className="bg-red-500 h-full transition-all duration-500" 
                      style={{ width: `${((data.ticketDistribution?.escalated || 0) / (totalTickets || 1)) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-amber-400">⏳ In Progress</span>
                    <span>{data.ticketDistribution?.inProgress || 0} Tickets</span>
                  </div>
                  <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800">
                    <div 
                      className="bg-amber-400 h-full transition-all duration-500" 
                      style={{ width: `${((data.ticketDistribution?.inProgress || 0) / (totalTickets || 1)) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-mono mb-1">
                    <span className="text-emerald-400">✓ Resolved</span>
                    <span>{data.ticketDistribution?.resolved || 0} Tickets</span>
                  </div>
                  <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800">
                    <div 
                      className="bg-emerald-500 h-full transition-all duration-500" 
                      style={{ width: `${((data.ticketDistribution?.resolved || 0) / (totalTickets || 1)) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between text-[11px] text-slate-400 border-t border-slate-800 pt-3">
                <span>Total Logged Tickets:</span>
                <span className="font-bold text-white font-mono">{totalTickets}</span>
              </div>
            </div>
          </div>

          {/* Row 4: KPI, Sentiment & AI Insights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="text-base font-bold text-cyan-400">KPI Summary</h3>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Customer Satisfaction</span>
                  <span className="font-bold text-emerald-400 font-mono">96%</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Resolution Rate</span>
                  <span className="font-bold text-cyan-400 font-mono">{data.aiResolutionRate}</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">AI Accuracy</span>
                  <span className="font-bold text-purple-400 font-mono">{data.aiAccuracy}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Escalation Rate</span>
                  <span className="font-bold text-red-400 font-mono">
                    {Math.round((data.highRiskEscalations / (data.totalCalls || 1)) * 100)}%
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="text-base font-bold text-cyan-400">Sentiment Analysis</h3>
              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300">Positive</span>
                    <span className="text-emerald-400 font-bold font-mono">{data.sentimentAnalysis?.positive || 0}%</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full" style={{ width: `${data.sentimentAnalysis?.positive || 0}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300">Neutral</span>
                    <span className="text-amber-400 font-bold font-mono">{data.sentimentAnalysis?.neutral || 0}%</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div className="bg-amber-400 h-full" style={{ width: `${data.sentimentAnalysis?.neutral || 0}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-300">Negative</span>
                    <span className="text-red-400 font-bold font-mono">{data.sentimentAnalysis?.negative || 0}%</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div className="bg-red-500 h-full" style={{ width: `${data.sentimentAnalysis?.negative || 0}%` }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="text-base font-bold text-cyan-400 flex items-center gap-2">
                <FaRobot /> AI Insights
              </h3>
              <div className="space-y-3 text-xs">
                <div className="bg-slate-950 border border-slate-800/80 p-3 rounded-xl flex items-start gap-2.5">
                  <FaCheck className="text-emerald-400 mt-0.5 shrink-0" />
                  <p className="text-slate-300">
                    <strong className="text-white">85%</strong> of customers express satisfaction with agent response quality.
                  </p>
                </div>

                <div className="bg-slate-950 border border-slate-800/80 p-3 rounded-xl flex items-start gap-2.5">
                  <FaClock className="text-amber-400 mt-0.5 shrink-0" />
                  <p className="text-slate-300">
                    Peak support traffic occurs consistently between <strong className="text-white">2 PM and 5 PM</strong>.
                  </p>
                </div>

                <div className="bg-slate-950 border border-slate-800/80 p-3 rounded-xl flex items-start gap-2.5">
                  <FaBrain className="text-purple-400 mt-0.5 shrink-0" />
                  <p className="text-slate-300">
                    Gemini AI recommends increasing associate coverage during weekends.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Row 5: Database Logged Sessions History */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex flex-wrap justify-between items-center gap-4">
              <h3 className="text-base font-bold text-cyan-400">Historical Database Logged Sessions</h3>
              <div className="relative min-w-[240px]">
                <FaSearch className="absolute left-3.5 top-3 text-slate-500 text-xs" />
                <input
                  type="text"
                  placeholder="Filter session ID, agent..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl pl-9 pr-4 py-2 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            {filteredLogs.length === 0 ? (
              <div className="py-8 text-center text-slate-500 text-xs font-mono">No logged sessions found.</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead className="bg-slate-950 text-slate-400 uppercase border-b border-slate-800">
                    <tr>
                      <th className="p-3">Session ID</th>
                      <th className="p-3">Agent</th>
                      <th className="p-3">Sentiment</th>
                      <th className="p-3">Risk Assessment</th>
                      <th className="p-3">Timestamp</th>
                      <th className="p-3 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {filteredLogs.map((call) => (
                      <tr key={call._id} className="hover:bg-slate-800/50 transition">
                        <td className="p-3 text-cyan-400 font-bold">{call.sessionId}</td>
                        <td className="p-3 font-semibold text-slate-200">{call.agentName || "Associate"}</td>
                        <td className="p-3 text-slate-300">{call.sentiment || "Neutral"}</td>
                        <td className="p-3">
                          <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold ${
                            call.riskScore?.includes("High") 
                              ? "bg-red-500/20 text-red-400 border border-red-500/30" 
                              : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          }`}>
                            {call.riskScore || "Low (0%)"}
                          </span>
                        </td>
                        <td className="p-3 text-slate-400">{new Date(call.createdAt).toLocaleString()}</td>
                        <td className="p-3 text-center">
                          <button
                            onClick={() => handleDeleteLog(call._id)}
                            title="Delete Record"
                            className="p-2 bg-red-500/10 hover:bg-red-500/30 text-red-400 border border-red-500/30 rounded-lg transition active:scale-90 cursor-pointer"
                          >
                            <FaTrash size={12} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </main>
  );
}

export default Analytics;