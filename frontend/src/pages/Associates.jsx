import { useState, useEffect } from "react";
import io from "socket.io-client";
import { FaUserShield, FaHeadset } from "react-icons/fa";

const socket = io("http://localhost:5000");

function Associates() {
  const [associates, setAssociates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Fetch Real Associates from MongoDB Database (Inside useEffect)
    const fetchAssociates = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/auth/associates");
        if (res.ok) {
          const data = await res.json();
          setAssociates(data);
        }
      } catch (err) {
        console.error("Failed to fetch associates:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAssociates();

    // 2. Join Socket Room as Supervisor
    socket.emit("join-room", { role: "supervisor" });

    // 3. Listen for Broadcast Stats Update from Server
    socket.on("update-supervisor-stats", (data) => {
      if (data && data.associates) {
        setAssociates(data.associates);
      }
    });

    // 4. Socket Event: Listen to Real-Time Speech & Transcripts
    socket.on("receive-transcript", (data) => {
      if (data && data.agentName) {
        setAssociates((prev) =>
          prev.map((agent) => {
            const isMatch =
              agent.name?.toLowerCase() === data.agentName.toLowerCase() ||
              agent.email?.toLowerCase().includes(data.agentName.toLowerCase());

            if (isMatch) {
              return {
                ...agent,
                status: "On Live Call",
                statusColor: "bg-amber-500/20 text-amber-400 border-amber-500/30",
                currentIssue: `⚠️ Speech: "${data.text.slice(0, 35)}..."`,
                sessionId: data.sessionId || agent.sessionId,
              };
            }
            return agent;
          })
        );
      }
    });

    // 5. Socket Event: Listen to AI Risk & Intent Analysis
    socket.on("ai-copilot-suggestion", (data) => {
      if (data && data.agentName) {
        const isHigh = data.riskScore?.toLowerCase().includes("high");
        setAssociates((prev) =>
          prev.map((agent) => {
            const isMatch =
              agent.name?.toLowerCase() === data.agentName.toLowerCase() ||
              agent.email?.toLowerCase().includes(data.agentName.toLowerCase());

            if (isMatch) {
              return {
                ...agent,
                status: isHigh ? "Escalated Needs Help" : "On Live Call",
                statusColor: isHigh
                  ? "bg-red-500/20 text-red-400 border-red-500/30"
                  : "bg-amber-500/20 text-amber-400 border-amber-500/30",
                currentIssue: isHigh
                  ? `🚨 ${data.intent || "High Risk Issue Detected"}`
                  : `⚠️ ${data.intent || "In Conversation"}`,
                riskLevel: data.riskScore || (isHigh ? "High (88%)" : "Low (15%)"),
                riskColor: isHigh ? "text-red-400" : "text-emerald-400",
              };
            }
            return agent;
          })
        );
      }
    });

    // 6. Socket Event: Refresh List when Call Ends
    socket.on("call-ended", () => {
      fetchAssociates();
    });

    return () => {
      socket.off("update-supervisor-stats");
      socket.off("receive-transcript");
      socket.off("ai-copilot-suggestion");
      socket.off("call-ended");
    };
  }, []);

  const handleMonitorWhisper = (agent) => {
    if (!agent.sessionId || agent.sessionId === "N/A") {
      alert(`⚠️ ${agent.name} is currently not handling any active call session.`);
      return;
    }
    socket.emit("supervisor-intervene", {
      sessionId: agent.sessionId,
      agentName: "Supervisor",
    });
    alert(`🎧 Monitoring & Whispering in Session: [${agent.sessionId}] for ${agent.name}`);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 text-white space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-cyan-400 flex items-center gap-2">
            <FaHeadset /> Active Associate Accounts & Real-Time Issue Monitor
          </h1>
          <p className="text-slate-400 text-xs mt-1">
            Live stream tracking of registered agents, real-time risk scores, and ongoing issues.
          </p>
        </div>
        <span className="text-xs bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full font-mono">
          {associates.length} Associates Registered
        </span>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-500 text-sm">
          Loading Real-Time Associates Data...
        </div>
      ) : associates.length === 0 ? (
        <div className="text-center py-12 bg-slate-900 border border-slate-800 rounded-2xl text-slate-500 text-sm">
          No registered associate accounts found in database.
        </div>
      ) : (
        <div className="space-y-4">
          {associates.map((agent) => {
            const isEscalated = agent.status?.includes("Escalated");
            const isOffline = agent.status === "Offline";

            return (
              <div
                key={agent.id || agent._id}
                className={`bg-slate-900 border rounded-2xl p-5 shadow-xl transition space-y-4 ${
                  isEscalated
                    ? "border-red-500/50 bg-red-950/10 shadow-red-900/20"
                    : isOffline
                    ? "border-slate-800/60 opacity-80"
                    : "border-slate-800"
                }`}
              >
                <div className="flex flex-wrap justify-between items-center gap-3">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-xl text-cyan-400 font-mono">
                      {agent.name ? agent.name.charAt(0).toUpperCase() : "A"}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-base text-slate-100">{agent.name}</h3>
                        <span
                          className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border font-mono ${
                            agent.statusColor ||
                            (isOffline
                              ? "bg-slate-700/30 text-slate-400 border-slate-700/50"
                              : "bg-emerald-500/20 text-emerald-400 border-emerald-500/30")
                          }`}
                        >
                          • {agent.status || "Offline"}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">{agent.email}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-[11px] text-slate-400 font-mono">
                      Active Session:{" "}
                      <span className="text-cyan-400 font-bold">{agent.sessionId || "N/A"}</span>
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex flex-wrap justify-between items-center gap-4">
                  <div className="flex items-center gap-2 bg-slate-950 border border-slate-800/80 px-3 py-1.5 rounded-xl text-xs max-w-xl">
                    <span className="text-slate-400 font-mono text-[10px]">Current Issue Facing:</span>
                    <span className="text-slate-200 font-medium truncate">
                      {agent.currentIssue || "None"}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <p className="text-xs font-mono">
                      Risk Level:{" "}
                      <span className={`font-bold ${agent.riskColor || "text-emerald-400"}`}>
                        {agent.riskLevel || "Low (12%)"}
                      </span>
                    </p>
                    <button
                      onClick={() => handleMonitorWhisper(agent)}
                      className="bg-cyan-600 hover:bg-cyan-500 active:scale-95 text-white text-xs font-bold px-4 py-2 rounded-xl transition shadow-lg flex items-center gap-1.5 cursor-pointer"
                    >
                      <FaUserShield /> Monitor / Whisper
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default Associates;