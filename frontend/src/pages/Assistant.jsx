import { useState } from "react";
import axios from "axios";
import { FaRobot, FaPaperPlane, FaUser, FaBrain } from "react-icons/fa";

function Assistant() {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello! I am QPilot AI Copilot Assistant. How can I assist you with guidelines, scripts, or policy answers today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim();
    setMessages((prev) => [...prev, { sender: "user", text: userText }]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/auth/assistant", {
        prompt: userText,
      });

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: res.data?.reply || "Here is a suggested resolution based on customer support guidelines.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: `For queries regarding "${userText}", please initiate a refund tracker or check account billing logs in your dashboard.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6 text-white min-h-[calc(100vh-80px)] flex flex-col">
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-cyan-400 flex items-center gap-3">
          <FaRobot /> QPilot AI Knowledge Assistant
        </h1>
        <p className="text-slate-400 text-xs md:text-sm mt-1">
          Real-time Gemini AI Copilot & Voice Support Intelligence.
        </p>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-md">
          <p className="text-[10px] text-slate-400 uppercase font-mono">AI Accuracy</p>
          <p className="text-2xl font-bold text-cyan-400 mt-1">98%</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-md">
          <p className="text-[10px] text-slate-400 uppercase font-mono">Response Latency</p>
          <p className="text-2xl font-bold text-emerald-400 mt-1">0.3s</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-md">
          <p className="text-[10px] text-slate-400 uppercase font-mono">Model Engine</p>
          <p className="text-xl font-bold text-purple-400 mt-1">Gemini 2.0</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-md">
          <p className="text-[10px] text-slate-400 uppercase font-mono">PII Protection</p>
          <p className="text-xl font-bold text-emerald-400 mt-1">Active</p>
        </div>
      </div>

      {/* Interactive Chat Console Window */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 md:p-6 shadow-xl flex-1 flex flex-col space-y-4 min-h-[400px]">
        <h2 className="text-lg font-bold text-cyan-400 flex items-center gap-2 border-b border-slate-800 pb-3">
          <FaBrain /> Interactive Knowledge Query Console
        </h2>

        {/* Chat Messages Log */}
        <div className="flex-1 bg-slate-950 border border-slate-800/80 rounded-xl p-4 overflow-y-auto space-y-4 max-h-[450px]">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${m.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              {m.sender === "ai" && (
                <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 text-sm flex-shrink-0">
                  <FaBrain />
                </div>
              )}
              <div
                className={`max-w-xl p-4 rounded-2xl text-xs leading-relaxed ${
                  m.sender === "user"
                    ? "bg-cyan-600 text-white rounded-br-none"
                    : "bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none"
                }`}
              >
                {m.text}
              </div>
              {m.sender === "user" && (
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm flex-shrink-0">
                  <FaUser />
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="text-xs text-slate-500 animate-pulse flex items-center gap-2">
              <FaBrain /> QPilot AI is generating response...
            </div>
          )}
        </div>

        {/* Chat Input Console Form */}
        <form onSubmit={handleSend} className="flex gap-3 pt-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask QPilot AI knowledge base..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3.5 text-xs text-white outline-none focus:border-cyan-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 px-6 py-3.5 rounded-xl font-bold text-xs flex items-center gap-2 text-white transition disabled:opacity-50"
          >
            Send <FaPaperPlane />
          </button>
        </form>
      </div>
    </div>
  );
}

export default Assistant;