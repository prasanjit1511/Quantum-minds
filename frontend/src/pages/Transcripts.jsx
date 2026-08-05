import { useState, useEffect, useRef } from "react";
import io from "socket.io-client";
import { 
  FaMicrophone, 
  FaBrain, 
  FaSearch, 
  FaCheckCircle, 
  FaClock, 
  FaRobot,
  FaAward
} from "react-icons/fa";

const socket = io("http://localhost:5000");

function Transcripts() {
  const [messages, setMessages] = useState([
    {
      sender: "Customer",
      text: "Hello, I was charged twice for my subscription.",
      type: "customer"
    },
    {
      sender: "Agent",
      text: "I'm sorry to hear that. Let me check your billing history.",
      type: "agent"
    },
    {
      sender: "AI",
      text: "Customer seems frustrated. Recommend apologizing first and verifying payment records.",
      type: "ai"
    }
  ]);

  const [aiInsights, setAiInsights] = useState({
    emotion: "Frustrated",
    intent: "Billing Issue",
    recommendation: "Apologize politely, verify the billing history, explain the latest invoice, and offer a refund if applicable.",
    riskLevel: "High Risk",
    riskPercentage: "92%"
  });

  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState("");
  const [loadingLogs, setLoadingLogs] = useState(true);
  const chatEndRef = useRef(null);

  // Auto Scroll Chat Stream
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    }
  }, [messages]);

  useEffect(() => {
    const fetchTranscriptsData = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user") || "{}");
        const userRole = user.role?.toLowerCase() || "associate";
        const currentAgentName = user.name || "Associate";

        // 1. Fetch Active Live Transcript
        const activeRes = await fetch("http://localhost:5000/api/transcripts/active");
        if (activeRes.ok) {
          const activeData = await activeRes.json();
          if (activeData.messages && activeData.messages.length > 0) {
            setMessages(activeData.messages);
          }
          if (activeData.aiInsights) {
            setAiInsights(activeData.aiInsights);
          }
        }

        // 2. Role-Based Call Logs Fetching (Strict Filtering for Associate)
        let endpoint = "";
        if (userRole === "supervisor" || userRole === "admin") {
          endpoint = "http://localhost:5000/api/calls/all";
        } else {
          endpoint = `http://localhost:5000/api/calls/my-calls?agentName=${encodeURIComponent(currentAgentName)}`;
        }

        const logsRes = await fetch(endpoint);
        if (logsRes.ok) {
          const logsData = await logsRes.json();
          if (Array.isArray(logsData)) {
            setLogs(logsData);
          }
        }
      } catch (err) {
        console.error("Failed to load transcripts data:", err);
      } finally {
        setLoadingLogs(false);
      }
    };

    fetchTranscriptsData();

    socket.emit("join-room", { role: "supervisor" });

    socket.on("receive-transcript", (data) => {
      if (data && data.text) {
        const senderType = data.sender?.toLowerCase().includes("agent") ? "agent" : "customer";
        setMessages((prev) => [
          ...prev,
          {
            sender: data.sender || (senderType === "agent" ? "Agent" : "Customer"),
            text: data.text,
            type: senderType
          },
        ]);
      }
    });

    socket.on("ai-copilot-suggestion", (data) => {
      if (data) {
        setAiInsights({
          emotion: data.sentiment || data.emotion || "Frustrated",
          intent: data.intent || "Billing Issue",
          recommendation: data.suggestedReply || data.recommendation || "Verify details and proceed with refund.",
          riskLevel: data.riskScore?.includes("High") ? "High Risk" : "Low Risk",
          riskPercentage: data.riskScore?.match(/\d+%/)?.[0] || "88%"
        });
      }
    });

    socket.on("call-ended", () => {
      fetchTranscriptsData();
    });

    return () => {
      socket.off("receive-transcript");
      socket.off("ai-copilot-suggestion");
      socket.off("call-ended");
    };
  }, []);

  const handleGenerateSmartReply = () => {
    const textToSend = aiInsights.recommendation || "Apologize politely, verify billing history, and assist customer.";

    setMessages((prev) => [
      ...prev,
      {
        sender: "AI Copilot",
        text: textToSend,
        type: "ai"
      }
    ]);
  };

  const filteredLogs = logs.filter(
    (log) =>
      log.sessionId?.toLowerCase().includes(search.toLowerCase()) ||
      log.agentName?.toLowerCase().includes(search.toLowerCase()) ||
      log.summary?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 text-white space-y-6">
      {/* Header Bar */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-cyan-400">QA Automated Evaluation & Transcripts</h1>
          <p className="text-slate-400 text-xs mt-1">
            Real-time transcript stream monitoring & 100% automated AI call quality scoring.
          </p>
        </div>

        {/* Search */}
        <div className="relative min-w-[280px]">
          <FaSearch className="absolute left-3.5 top-3 text-slate-500 text-xs" />
          <input
            type="text"
            placeholder="Search logs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-xl pl-9 pr-4 py-2 focus:outline-none focus:border-cyan-500 transition"
          />
        </div>
      </div>

      {/* Top QA Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800/80 p-4 rounded-xl shadow-lg flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-[10px] uppercase font-mono tracking-wider">QA COVERAGE</p>
            <h2 className="text-2xl font-bold text-emerald-400 mt-1">100% Calls</h2>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-950/60 flex items-center justify-center text-emerald-400">
            <FaCheckCircle size={18} />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800/80 p-4 rounded-xl shadow-lg flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-[10px] uppercase font-mono tracking-wider">AVG QA SCORE</p>
            <h2 className="text-2xl font-bold text-cyan-400 mt-1">88.5 / 100</h2>
          </div>
          <div className="w-10 h-10 rounded-xl bg-cyan-950/60 flex items-center justify-center text-cyan-400">
            <FaAward size={18} />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800/80 p-4 rounded-xl shadow-lg flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-[10px] uppercase font-mono tracking-wider">AI ACCURACY</p>
            <h2 className="text-2xl font-bold text-purple-400 mt-1">98%</h2>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-950/60 flex items-center justify-center text-purple-400">
            <FaBrain size={18} />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800/80 p-4 rounded-xl shadow-lg flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-[10px] uppercase font-mono tracking-wider">AVG RESPONSE TIME</p>
            <h2 className="text-2xl font-bold text-amber-400 mt-1">1.2s</h2>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-950/60 flex items-center justify-center text-amber-400">
            <FaClock size={18} />
          </div>
        </div>
      </div>

      {/* Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Live Transcript Stream Box */}
        <div className="lg:col-span-2 bg-[#0a1120] border border-slate-800/80 rounded-2xl p-5 shadow-2xl flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800/60 pb-3">
            <h2 className="text-sm font-bold text-cyan-400 flex items-center gap-2">
              <FaMicrophone className="text-cyan-400" /> Live Transcript Stream
            </h2>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-0.5 rounded-full font-mono uppercase tracking-wider">
              ● LIVE STREAMING
            </span>
          </div>

          <div className="h-[380px] overflow-y-auto space-y-3 pr-1">
            {messages.map((msg, idx) => {
              const isCustomer = msg.type === "customer" || msg.sender?.toLowerCase().includes("customer");
              const isAgent = msg.type === "agent" || msg.sender?.toLowerCase().includes("agent");
              const isAi = msg.type === "ai" || msg.sender?.toLowerCase().includes("ai");

              return (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border text-xs space-y-1.5 transition-all ${
                    isCustomer
                      ? "bg-[#0f172a] border-slate-800"
                      : isAgent
                      ? "bg-[#0b1b2b] border-cyan-900/40"
                      : "bg-[#062c30]/40 border-teal-500/30"
                  }`}
                >
                  <div className="text-[11px] font-bold flex items-center gap-1.5">
                    {isCustomer && <span className="text-amber-400 font-mono">👤 Customer</span>}
                    {isAgent && <span className="text-cyan-400 font-mono">🎧 Agent</span>}
                    {isAi && <span className="text-emerald-400 font-mono">🤖 AI Assistant</span>}
                  </div>
                  <p className={`text-slate-200 leading-relaxed font-sans ${isAi ? "text-teal-200" : ""}`}>
                    {msg.text}
                  </p>
                </div>
              );
            })}
            <div ref={chatEndRef} />
          </div>

          <div className="pt-2 flex justify-between items-center text-[11px] text-slate-500 font-mono border-t border-slate-800/60">
            <span>Speech Recognition Engine</span>
            <span className="text-emerald-400 font-bold">Connected & Listening</span>
          </div>
        </div>

        {/* Right: Real-time Gemini AI Assistant Card */}
        <div className="bg-[#0a1120] border border-slate-800/80 rounded-2xl p-5 shadow-2xl flex flex-col justify-between space-y-4">
          <div className="border-b border-slate-800/60 pb-3">
            <h2 className="text-sm font-bold text-cyan-400 flex items-center gap-2">
              <FaRobot className="text-cyan-400" /> Gemini AI Assistant
            </h2>
          </div>

          <div className="space-y-3.5 my-auto">
            {/* Customer Emotion */}
            <div className="bg-[#0f172a] p-3.5 rounded-xl border border-slate-800/80">
              <span className="text-[11px] text-cyan-400 font-semibold block mb-1">Customer Emotion</span>
              <div className="flex items-center gap-1.5 text-slate-100 font-bold text-xs">
                {aiInsights.emotion}
              </div>
            </div>

            {/* Customer Intent */}
            <div className="bg-[#0f172a] p-3.5 rounded-xl border border-slate-800/80">
              <span className="text-[11px] text-cyan-400 font-semibold block mb-1">Customer Intent</span>
              <p className="text-slate-200 font-medium text-xs">{aiInsights.intent}</p>
            </div>

            {/* Gemini Recommendation */}
            <div className="bg-[#0f172a] p-3.5 rounded-xl border border-slate-800/80 space-y-1">
              <span className="text-[11px] text-amber-400 font-semibold flex items-center gap-1">
                💡 Gemini Recommendation
              </span>
              <p className="text-slate-300 text-xs leading-relaxed">
                {aiInsights.recommendation}
              </p>
            </div>

            {/* Risk Level */}
            <div className="bg-[#0f172a] p-3.5 rounded-xl border border-slate-800/80 flex justify-between items-center">
              <div>
                <span className="text-[11px] text-slate-400 block">Risk Level</span>
                <span className="text-slate-200 font-bold text-xs">{aiInsights.riskLevel}</span>
              </div>
              <span className="bg-red-600 text-white text-[10px] font-bold font-mono px-2.5 py-1 rounded-md">
                {aiInsights.riskPercentage}
              </span>
            </div>
          </div>

          <button
            onClick={handleGenerateSmartReply}
            className="w-full bg-cyan-500 hover:bg-cyan-400 active:scale-95 text-slate-950 text-xs font-bold py-3 rounded-xl transition shadow-lg flex items-center justify-center gap-2 cursor-pointer mt-auto"
          >
            Generate Gemini Smart Reply
          </button>
        </div>

      </div>

      {/* Personal Call Logs Table */}
      <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-6 shadow-xl space-y-4">
        <h2 className="text-base font-bold text-cyan-400">📂 My Saved AI Post-Call Summaries & QA Evaluations</h2>

        {loadingLogs ? (
          <div className="py-8 text-center text-slate-500 text-xs">Loading call logs...</div>
        ) : filteredLogs.length === 0 ? (
          <div className="py-8 text-center text-slate-500 text-xs">No call history logs found for your account.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 uppercase font-mono border-b border-slate-800">
                <tr>
                  <th className="p-3">Session ID</th>
                  <th className="p-3">Agent</th>
                  <th className="p-3">AI Post-Call Summary</th>
                  <th className="p-3">QA Score</th>
                  <th className="p-3">AI Coaching Feedback</th>
                  <th className="p-3">Logged Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredLogs.map((log) => {
                  const qaScore = log.qaEvaluation?.score || 85;
                  return (
                    <tr key={log._id} className="hover:bg-slate-800/50">
                      <td className="p-3 font-mono font-bold text-cyan-400">{log.sessionId}</td>
                      <td className="p-3 font-semibold text-slate-200">{log.agentName}</td>
                      <td className="p-3 text-slate-300 max-w-xs">{log.summary}</td>
                      <td className="p-3">
                        <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold ${
                          qaScore >= 80 
                            ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" 
                            : qaScore >= 60 
                            ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                            : "bg-red-500/20 text-red-400 border border-red-500/30"
                        }`}>
                          🏆 {qaScore} / 100
                        </span>
                      </td>
                      <td className="p-3 text-slate-300 italic max-w-xs">
                        "{log.qaEvaluation?.feedback || "Maintained professional tone and assisted customer effectively."}"
                      </td>
                      <td className="p-3 text-slate-400 text-[10px]">
                        {new Date(log.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}

export default Transcripts;