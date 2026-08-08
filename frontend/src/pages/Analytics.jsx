import { useState, useEffect } from "react";
import io from "socket.io-client";
import axios from "axios";
import { 
  FaPhoneAlt, 
  FaCheckCircle, 
  FaExclamationTriangle, 
  FaBrain, 
  FaChartLine, 
  FaChartBar, 
  FaTicketAlt, 
  FaChartPie, 
  FaLightbulb,
  FaSearch,
  FaTrash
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
    weeklyCallVolume: [
      { day: "Mon", calls: 12 },
      { day: "Tue", calls: 25 },
      { day: "Wed", calls: 18 },
      { day: "Thu", calls: 32 },
      { day: "Fri", calls: 45 },
      { day: "Sat", calls: 40 },
      { day: "Sun", calls: 38 }
    ],
    aiInsights: []
  });

  const [callsHistory, setCallsHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const loadData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/calls/analytics");
      if (res.data) {
        const resData = res.data;

        // Dynamic AI Insights Generation
        const dynamicInsights = [];
        const positiveSentiment = resData.sentimentAnalysis?.positive || 0;

        if (positiveSentiment > 50) {
          dynamicInsights.push(`✨ High customer satisfaction: ${positiveSentiment}% positive feedback detected.`);
        } else {
          dynamicInsights.push(`⚠️ ${resData.sentimentAnalysis?.negative || 0}% negative sentiment detected. Immediate QA review needed.`);
        }

        if (resData.riskAlerts > 10) {
          dynamicInsights.push(`🚨 High escalation surge (${resData.riskAlerts} alerts). Consider assigning senior associates.`);
        } else {
          dynamicInsights.push(`✅ Risk score remains well controlled across all live channels.`);
        }

        dynamicInsights.push(`🤖 Gemini AI model resolution rate stands strong at ${resData.aiResolutionRate || '50%'}.`);

        setData({
          ...resData,
          weeklyCallVolume: resData.weeklyCallVolume || [
            { day: "Mon", calls: Math.round((resData.totalCalls || 10) * 0.1) },
            { day: "Tue", calls: Math.round((resData.totalCalls || 10) * 0.2) },
            { day: "Wed", calls: Math.round((resData.totalCalls || 10) * 0.15) },
            { day: "Thu", calls: Math.round((resData.totalCalls || 10) * 0.25) },
            { day: "Fri", calls: Math.round((resData.totalCalls || 10) * 0.3) },
            { day: "Sat", calls: Math.round((resData.totalCalls || 10) * 0.28) },
            { day: "Sun", calls: Math.round((resData.totalCalls || 10) * 0.22) }
          ],
          aiInsights: dynamicInsights
        });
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
    // 🎯 Fixed: Async wrapper prevents cascading render warning
    const initData = async () => {
      await loadData();
    };
    initData();

    socket.emit("join-room", { role: "supervisor" });

    const handleCallEnded = () => loadData();
    const handleAiSuggestion = () => loadData();

    socket.on("call-ended", handleCallEnded);
    socket.on("ai-copilot-suggestion", handleAiSuggestion);

    return () => {
      socket.off("call-ended", handleCallEnded);
      socket.off("ai-copilot-suggestion", handleAiSuggestion);
    };
  }, []);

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

  const maxWeeklyCall = Math.max(...(data.weeklyCallVolume?.map(d => d.calls || 1) || [1]), 1);

  const filteredLogs = callsHistory.filter(
    (call) =>
      call.sessionId?.toLowerCase().includes(search.toLowerCase()) ||
      call.agentName?.toLowerCase().includes(search.toLowerCase()) ||
      call.sentiment?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 text-white space-y-6">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold text-cyan-400 flex items-center gap-3">
          <FaChartLine /> System Analytics & Reports
        </h1>
        <p className="text-slate-400 text-xs mt-1">
          Comprehensive platform metrics, live speech evaluations, and AI performance reports.
        </p>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-500 text-sm font-mono">
          Loading Real-Time Analytics Data...
        </div>
      ) : (
        <>
          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex justify-between items-center shadow-lg">
              <div>
                <p className="text-xs text-slate-400 font-mono uppercase">Total Calls</p>
                <h2 className="text-3xl font-bold text-cyan-400 mt-1">{data.totalCalls}</h2>
              </div>
              <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl text-xl">
                <FaPhoneAlt />
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex justify-between items-center shadow-lg">
              <div>
                <p className="text-xs text-slate-400 font-mono uppercase">Resolved Calls</p>
                <h2 className="text-3xl font-bold text-emerald-400 mt-1">{data.resolved}</h2>
              </div>
              <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl text-xl">
                <FaCheckCircle />
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex justify-between items-center shadow-lg">
              <div>
                <p className="text-xs text-slate-400 font-mono uppercase">Dynamic AI Accuracy</p>
                <h2 className="text-3xl font-bold text-blue-400 mt-1">{data.aiAccuracy}</h2>
              </div>
              <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl text-xl">
                <FaBrain />
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex justify-between items-center shadow-lg">
              <div>
                <p className="text-xs text-slate-400 font-mono uppercase">Risk Alerts</p>
                <h2 className="text-3xl font-bold text-red-400 mt-1">{data.riskAlerts}</h2>
              </div>
              <div className="p-3 bg-red-500/10 text-red-400 rounded-xl text-xl">
                <FaExclamationTriangle />
              </div>
            </div>
          </div>

          {/* Weekly Call Volume & Ticket Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl flex flex-col justify-between">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-sm font-bold text-cyan-400 flex items-center gap-2">
                  <FaChartBar /> Weekly Call Volume & Processing
                </h3>
                <span className="text-xs text-slate-500 font-mono">Live Sync</span>
              </div>

              <div className="h-64 flex items-end justify-between gap-3 px-4 pb-2 border-b border-slate-800">
                {data.weeklyCallVolume?.map((item, index) => {
                  const heightPercentage = Math.round((item.calls / maxWeeklyCall) * 100);
                  return (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                      <span className="text-[10px] text-cyan-300 font-mono opacity-0 group-hover:opacity-100 transition">
                        {item.calls}
                      </span>
                      <div
                        style={{ height: `${Math.max(heightPercentage, 10)}%` }}
                        className="w-full bg-gradient-to-t from-cyan-600 to-blue-500 rounded-t-lg transition-all duration-500 hover:from-cyan-400 hover:to-blue-400"
                      ></div>
                      <span className="text-xs text-slate-400 font-mono">{item.day}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl flex flex-col justify-between">
              <h3 className="text-sm font-bold text-cyan-400 flex items-center gap-2 mb-4">
                <FaTicketAlt /> Ticket Distribution
              </h3>

              <div className="space-y-4 my-auto">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-red-400 font-semibold">🚨 Escalated</span>
                    <span className="text-slate-300 font-mono">{data.ticketDistribution?.escalated || 0} Tickets</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-red-500 h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min(
                          ((data.ticketDistribution?.escalated || 0) / (data.totalCalls || 1)) * 100,
                          100
                        )}%`,
                      }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-amber-400 font-semibold">⏳ In Progress</span>
                    <span className="text-slate-300 font-mono">{data.ticketDistribution?.inProgress || 0} Tickets</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-amber-400 h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min(
                          ((data.ticketDistribution?.inProgress || 0) / (data.totalCalls || 1)) * 100,
                          100
                        )}%`,
                      }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-emerald-400 font-semibold">✓ Resolved</span>
                    <span className="text-slate-300 font-mono">{data.ticketDistribution?.resolved || 0} Tickets</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min(
                          ((data.ticketDistribution?.resolved || 0) / (data.totalCalls || 1)) * 100,
                          100
                        )}%`,
                      }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex justify-between items-center text-xs text-slate-500">
                <span>Total Logged Tickets</span>
                <span className="font-bold text-slate-300 font-mono">{data.totalCalls}</span>
              </div>
            </div>
          </div>

          {/* KPI Summary, Sentiment Analysis & Dynamic AI Insights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl">
              <h3 className="text-sm font-bold text-cyan-400 mb-4 flex items-center gap-2">
                <FaChartPie /> KPI Summary
              </h3>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-400">Customer Satisfaction</span>
                  <span className="font-bold text-emerald-400 font-mono">96%</span>
                </div>
                <div className="flex justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-400">Resolution Rate</span>
                  <span className="font-bold text-cyan-400 font-mono">{data.aiResolutionRate || "50%"}</span>
                </div>
                <div className="flex justify-between p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-slate-400">AI Accuracy</span>
                  <span className="font-bold text-blue-400 font-mono">{data.aiAccuracy}</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl">
              <h3 className="text-sm font-bold text-cyan-400 mb-4 flex items-center gap-2">
                😃 Sentiment Analysis
              </h3>
              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-400">Positive</span>
                    <span className="text-emerald-400 font-bold font-mono">{data.sentimentAnalysis?.positive || 0}%</span>
                  </div>
                  <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-500 h-full"
                      style={{ width: `${data.sentimentAnalysis?.positive || 0}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-400">Neutral</span>
                    <span className="text-amber-400 font-bold font-mono">{data.sentimentAnalysis?.neutral || 0}%</span>
                  </div>
                  <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-amber-400 h-full"
                      style={{ width: `${data.sentimentAnalysis?.neutral || 0}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-400">Negative</span>
                    <span className="text-red-400 font-bold font-mono">{data.sentimentAnalysis?.negative || 0}%</span>
                  </div>
                  <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-red-500 h-full"
                      style={{ width: `${data.sentimentAnalysis?.negative || 0}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl">
              <h3 className="text-sm font-bold text-cyan-400 mb-4 flex items-center gap-2">
                <FaLightbulb /> Dynamic AI Insights
              </h3>
              <div className="space-y-3">
                {data.aiInsights?.map((insight, idx) => (
                  <div key={idx} className="p-3 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-300 leading-relaxed flex items-start gap-2">
                    <span>{insight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Logged Sessions Table */}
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