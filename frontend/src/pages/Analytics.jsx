import { useState, useEffect } from "react";
import axios from "axios";
import { FaChartLine, FaPhoneAlt, FaExclamationTriangle, FaCheckCircle, FaBrain } from "react-icons/fa";

import AnalyticsCards from "../components/AnalyticsCards";
import LineChart from "../components/LineChart";
import PieChart from "../components/PieChart";
import BarChart from "../components/BarChart";

function Analytics() {
  const [calls, setCalls] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/calls/all");
        setCalls(res.data);
      } catch (err) {
        console.error("Error loading analytics data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  // Dynamic Metrics Calculation
  const totalCalls = calls.length;
  const highRiskCalls = calls.filter((c) => c.riskScore?.includes("High")).length;
  const resolvedRate = totalCalls > 0 ? Math.round(((totalCalls - highRiskCalls) / totalCalls) * 100) : 100;

  return (
    <div className="w-full text-white space-y-8 p-4 md:p-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div>
        <h1 className="text-4xl font-extrabold text-cyan-400 flex items-center gap-3">
          <FaChartLine /> Analytics & Platform Reports
        </h1>
        <p className="text-slate-400 mt-1 text-sm">
          Comprehensive platform metrics, live speech evaluations, and system reports.
        </p>
      </div>

      {/* Static Component Cards */}
      <AnalyticsCards />

      {/* Dynamic DB Live Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex justify-between items-center">
          <div>
            <span className="text-xs font-mono text-slate-400 uppercase">Total Logged Calls</span>
            <h2 className="text-3xl font-extrabold text-cyan-400 mt-1">{totalCalls}</h2>
          </div>
          <FaPhoneAlt className="text-cyan-500/30 text-3xl" />
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex justify-between items-center">
          <div>
            <span className="text-xs font-mono text-slate-400 uppercase">High Risk Escalations</span>
            <h2 className="text-3xl font-extrabold text-red-400 mt-1">{highRiskCalls}</h2>
          </div>
          <FaExclamationTriangle className="text-red-500/30 text-3xl" />
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex justify-between items-center">
          <div>
            <span className="text-xs font-mono text-slate-400 uppercase">AI Resolution Rate</span>
            <h2 className="text-3xl font-extrabold text-emerald-400 mt-1">{resolvedRate}%</h2>
          </div>
          <FaCheckCircle className="text-emerald-500/30 text-3xl" />
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl flex justify-between items-center">
          <div>
            <span className="text-xs font-mono text-slate-400 uppercase">AI Model Health</span>
            <h2 className="text-3xl font-extrabold text-purple-400 mt-1">99.2%</h2>
          </div>
          <FaBrain className="text-purple-500/30 text-3xl" />
        </div>
      </div>

      {/* Visual Charts Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <LineChart />
        </div>
        <div>
          <PieChart />
        </div>
      </div>

      <div>
        <BarChart />
      </div>

      {/* KPI & Insights Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* KPI Summary */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-lg">
          <h2 className="text-xl font-bold text-cyan-400 mb-5">KPI Summary</h2>
          <div className="space-y-4 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-300">Customer Satisfaction</span>
              <span className="text-emerald-400 font-bold">96%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">Resolution Rate</span>
              <span className="text-blue-400 font-bold">{resolvedRate}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">AI Accuracy</span>
              <span className="text-cyan-400 font-bold">98%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">Escalation Rate</span>
              <span className="text-red-400 font-bold">
                {totalCalls > 0 ? Math.round((highRiskCalls / totalCalls) * 100) : 0}%
              </span>
            </div>
          </div>
        </div>

        {/* Sentiment Analysis */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-lg">
          <h2 className="text-xl font-bold text-emerald-400 mb-5">Sentiment Analysis</h2>
          <div className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Positive</span>
                <span>72%</span>
              </div>
              <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="w-[72%] h-full bg-emerald-500 rounded-full"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Neutral</span>
                <span>20%</span>
              </div>
              <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="w-[20%] h-full bg-amber-400 rounded-full"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Negative</span>
                <span>8%</span>
              </div>
              <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="w-[8%] h-full bg-red-500 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-lg">
          <h2 className="text-xl font-bold text-purple-400 mb-5">AI Insights</h2>
          <div className="space-y-3 text-xs">
            <div className="bg-slate-950 rounded-xl p-3 border border-slate-800 text-slate-300">
              ✅ 85% of customers are satisfied with agent response quality.
            </div>
            <div className="bg-slate-950 rounded-xl p-3 border border-slate-800 text-slate-300">
              📈 Peak support traffic occurs between 2 PM and 5 PM.
            </div>
            <div className="bg-slate-950 rounded-xl p-3 border border-slate-800 text-slate-300">
              🤖 Gemini AI recommends increasing staffing during weekends.
            </div>
          </div>
        </div>
      </div>

      {/* DB History Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h2 className="text-xl font-bold text-cyan-400 mb-4">Historical Database Logged Sessions</h2>
        {loading ? (
          <div className="py-8 text-center text-slate-500">Loading call logs...</div>
        ) : calls.length === 0 ? (
          <div className="py-8 text-center text-slate-500 text-sm">No call sessions recorded in MongoDB yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 uppercase font-mono border-b border-slate-800">
                <tr>
                  <th className="p-3">Session ID</th>
                  <th className="p-3">Agent</th>
                  <th className="p-3">Sentiment</th>
                  <th className="p-3">Risk Assessment</th>
                  <th className="p-3">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {calls.map((call) => (
                  <tr key={call._id} className="hover:bg-slate-800/50">
                    <td className="p-3 font-mono text-cyan-400 font-bold">{call.sessionId}</td>
                    <td className="p-3 font-semibold text-slate-200">{call.agentName}</td>
                    <td className="p-3">{call.sentiment}</td>
                    <td className="p-3">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold ${
                        call.riskScore?.includes("High") 
                          ? "bg-red-500/20 text-red-400 border border-red-500/30" 
                          : "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                      }`}>
                        {call.riskScore || "Low (0%)"}
                      </span>
                    </td>
                    <td className="p-3 text-slate-400">{new Date(call.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Analytics;