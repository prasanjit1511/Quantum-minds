import { useState, useEffect, useRef } from "react";
import io from "socket.io-client";
import { 
  FaVideo, 
  FaCopy, 
  FaBrain, 
  FaMicrophone, 
  FaExternalLinkAlt, 
  FaBolt, 
  FaPhoneSlash, 
  FaClipboardList, 
  FaExclamationTriangle 
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

const socket = io("http://localhost:5000");

function AssociateDashboard() {
  const { user } = useAuth();
  const [meetLink, setMeetLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [transcripts, setTranscripts] = useState([]);
  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [isListening, setIsListening] = useState(false);

  // Post-Call Summary Modal States
  const [callEnded, setCallEnded] = useState(false);
  const [callSummary, setCallSummary] = useState("");

  const recognitionRef = useRef(null);
  const isListeningRef = useRef(false);
  const audioContextRef = useRef(null);
  const mediaStreamsRef = useRef([]);

  // Dynamic Session ID tied to current associate
  const sessionId = `session-${user?.id || user?._id || user?.name?.toLowerCase().replace(/\s+/g, '-') || "agent-1"}`;

  useEffect(() => {
    isListeningRef.current = isListening;
  }, [isListening]);

  const handleGenerateMeet = () => {
    setMeetLink("https://meet.google.com/new");
  };

  // 🎯 ১. stopAudioProcessing ফাংশনটি আগে ডিক্লেয়ার করা হয়েছে (ESLint Error Fix)
  const stopAudioProcessing = () => {
    isListeningRef.current = false;
    setIsListening(false);

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (err) {
        console.log("Mic stop error:", err);
      }
    }

    mediaStreamsRef.current.forEach((stream) => {
      if (stream && stream.getTracks) {
        stream.getTracks().forEach((track) => track.stop());
      }
    });
    mediaStreamsRef.current = [];

    if (audioContextRef.current) {
      try {
        audioContextRef.current.close();
      } catch (e) {
        console.log("AudioContext close error:", e);
      }
      audioContextRef.current = null;
    }
  };

  // 🎯 ২. সকেট ও স্পিচ রিকগনিশন কনফিগারেশন
  useEffect(() => {
    const emitJoinRoom = () => {
      const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
      const currentName = (user?.name || storedUser.name || "Associate").trim();
      const currentEmail = (user?.email || storedUser.email || "").trim();
      const currentUserId = user?.id || user?._id || storedUser._id || storedUser.id || "agent-1";

      socket.emit("join-room", {
        userId: currentUserId,
        role: user?.role || storedUser.role || "associate",
        name: currentName,
        email: currentEmail,
        sessionId,
      });
    };

    emitJoinRoom();
    socket.on("connect", emitJoinRoom);

    // Speech Recognition Setup
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognitionClass = window.SpeechRecognition || window.webkitSpeechRecognition;
      const speechObj = new SpeechRecognitionClass();
      speechObj.continuous = true;
      speechObj.interimResults = false;
      speechObj.lang = "en-US";

      speechObj.onresult = (e) => {
        const spokenText = e.results[e.results.length - 1][0].transcript;

        const activeUser = JSON.parse(localStorage.getItem("user") || "{}");
        const activeName = (user?.name || activeUser.name || "Associate").trim();
        const activeId = user?.id || user?._id || activeUser._id || "agent-1";

        socket.emit("send-transcript", {
          sessionId,
          agentId: activeId,
          agentName: activeName,
          sender: "Client/Agent",
          text: spokenText,
        });

        setTranscripts((prev) => [
          ...prev,
          { sender: "Live Audio", text: spokenText, time: new Date().toLocaleTimeString() },
        ]);
      };

      speechObj.onend = () => {
        if (isListeningRef.current) {
          try {
            speechObj.start();
          } catch {
            // Keep active
          }
        }
      };

      recognitionRef.current = speechObj;
    }

    const handleAiSuggestion = (data) => {
      if (data && (!data.sessionId || data.sessionId === sessionId)) {
        setAiSuggestion(data);
      }
    };

    const handleCallEnded = (data) => {
      if (data && (!data.sessionId || data.sessionId === sessionId)) {
        setCallEnded(true);
        setCallSummary(data.callSummary || "Summary generated and call logged to supervisor CRM.");
        stopAudioProcessing();
      }
    };

    socket.on("ai-copilot-suggestion", handleAiSuggestion);
    socket.on("call-ended", handleCallEnded);

    return () => {
      socket.off("connect", emitJoinRoom);
      socket.off("ai-copilot-suggestion", handleAiSuggestion);
      socket.off("call-ended", handleCallEnded);
      stopAudioProcessing();
    };
  }, [sessionId, user]);

  // 🎯 অডিও ডিভাইস ও স্টিরিও মিক্স ডিভাইস মার্জ করা
  const toggleMic = async () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      stopAudioProcessing();
    } else {
      isListeningRef.current = true;
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const audioInputs = devices.filter((d) => d.kind === "audioinput");

        const stereoMixDevice = audioInputs.find((d) => 
          d.label.toLowerCase().includes("stereo mix") || 
          d.label.toLowerCase().includes("what u hear")
        );

        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        const audioCtx = new AudioContextClass();
        audioContextRef.current = audioCtx;
        const destination = audioCtx.createMediaStreamDestination();

        // এজেন্টের মাইক্রোফোন ক্যাপচার
        const micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamsRef.current.push(micStream);
        const micSource = audioCtx.createMediaStreamSource(micStream);
        micSource.connect(destination);

        // Stereo Mix থাকলে যুক্ত করা
        if (stereoMixDevice) {
          try {
            const stereoStream = await navigator.mediaDevices.getUserMedia({
              audio: { deviceId: { exact: stereoMixDevice.deviceId } },
            });
            mediaStreamsRef.current.push(stereoStream);
            const stereoSource = audioCtx.createMediaStreamSource(stereoStream);
            stereoSource.connect(destination);
          } catch (e) {
            console.warn("Stereo Mix permission or capture error:", e);
          }
        }

        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        console.warn("Falling back to standard mic input:", err);
        try {
          recognitionRef.current.start();
          setIsListening(true);
        } catch {
          setIsListening(true);
        }
      }
    }
  };

  const handleActionButtonClick = (actionName) => {
    alert(`⚡ Executing Agentic Action: [${actionName}] successfully!`);
  };

  const handleEndCall = () => {
    const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
    stopAudioProcessing();

    socket.emit("end-call", {
      sessionId,
      agentName: (user?.name || storedUser.name || "Associate").trim(),
      transcripts,
      sentiment: aiSuggestion?.sentiment || "Neutral",
      riskScore: aiSuggestion?.riskScore || "Low (0%)",
      summary: "",
    });
  };

  const isHighRisk = aiSuggestion?.riskScore?.includes("High");

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 md:p-6 space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-cyan-400">Associate Workspace</h1>
          <p className="text-xs text-slate-400 mt-1">Real-time Call Processing & Gemini Agentic AI Sync</p>
        </div>

        <div className="flex items-center gap-3">
          {!meetLink ? (
            <button
              onClick={handleGenerateMeet}
              className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-lg cursor-pointer"
            >
              <FaVideo /> Create Google Meet Link
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 p-1.5 rounded-xl">
              <span className="text-xs font-mono text-cyan-400 px-2">https://meet.google.com/new</span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(meetLink);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="bg-slate-800 hover:bg-slate-700 text-xs px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1 cursor-pointer"
              >
                <FaCopy /> {copied ? "Copied!" : "Copy"}
              </button>
              <a
                href={meetLink}
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-xs px-3 py-1.5 rounded-lg font-bold transition flex items-center gap-1"
              >
                <FaExternalLinkAlt /> Join Meet
              </a>
            </div>
          )}

          <button
            onClick={toggleMic}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer ${
              isListening ? "bg-red-600 animate-pulse text-white" : "bg-cyan-600 hover:bg-cyan-500 text-white"
            }`}
          >
            <FaMicrophone /> {isListening ? "Listening Audio..." : "Connect Mic to AI"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Live Stream Transcript</h3>
              <button
                onClick={handleEndCall}
                className="bg-red-600 hover:bg-red-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 shadow cursor-pointer active:scale-95"
              >
                <FaPhoneSlash /> End Call & Summarize
              </button>
            </div>

            <div className="h-[420px] overflow-y-auto space-y-3 p-3 bg-slate-950 rounded-xl border border-slate-800">
              {transcripts.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-slate-500 text-xs gap-2">
                  <FaMicrophone className="text-3xl text-slate-700" />
                  <p>Click "Connect Mic & Stereo Mix to AI" and start speaking in English...</p>
                </div>
              )}
              {transcripts.map((t, idx) => (
                <div key={idx} className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-xs">
                  <span className="text-[10px] text-cyan-400 font-mono">{t.sender} • {t.time}</span>
                  <p className="text-slate-200 mt-1 leading-relaxed">{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={`bg-slate-900 border rounded-2xl p-5 shadow-xl transition-all duration-300 ${
          isHighRisk 
            ? "border-red-500 shadow-red-500/20 shadow-2xl ring-2 ring-red-500/30" 
            : "border-slate-800"
        }`}>
          <div className="flex justify-between items-center mb-4 border-b border-slate-800 pb-3">
            <h3 className="text-xs font-mono text-cyan-400 uppercase flex items-center gap-2 tracking-wider">
              <FaBrain className="text-sm" /> Gemini Agentic Copilot
            </h3>
            {aiSuggestion && (
              <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border flex items-center gap-1 ${
                isHighRisk 
                  ? "bg-red-500/20 text-red-400 border-red-500/50 animate-pulse" 
                  : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
              }`}>
                {isHighRisk ? <><FaExclamationTriangle /> HIGH RISK ALERT</> : "✓ LOW RISK"}
              </span>
            )}
          </div>

          {aiSuggestion ? (
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block font-mono mb-1">SENTIMENT</span>
                  <span className="font-bold text-sm text-cyan-200">
                    {aiSuggestion.sentiment || "😐 Neutral"}
                  </span>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 block font-mono mb-1">RISK LEVEL</span>
                  <span className={`font-bold text-sm ${isHighRisk ? "text-red-400" : "text-emerald-400"}`}>
                    {aiSuggestion.riskScore || "Low (20%)"}
                  </span>
                </div>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block font-mono mb-1">CUSTOMER INTENT</span>
                <p className="text-slate-200 mt-0.5 leading-relaxed font-semibold">{aiSuggestion.intent}</p>
              </div>

              <div className="p-3.5 bg-cyan-950/40 border border-cyan-800/50 rounded-xl space-y-1">
                <span className="text-[10px] text-cyan-400 font-mono font-bold block uppercase tracking-wider">
                  💡 SUGGESTED SMART RESPONSE
                </span>
                <p className="text-cyan-100 font-medium leading-relaxed italic">
                  "{aiSuggestion.suggestedReply}"
                </p>
              </div>

              {aiSuggestion.actionButton && (
                <button
                  onClick={() => handleActionButtonClick(aiSuggestion.actionButton)}
                  className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs transition flex items-center justify-center gap-2 shadow-lg cursor-pointer ${
                    isHighRisk
                      ? "bg-red-600 hover:bg-red-500 text-white shadow-red-600/30"
                      : "bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/30"
                  }`}
                >
                  <FaBolt /> {aiSuggestion.actionButton}
                </button>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-[11px] mt-2">
                <span className="text-slate-400">Was this suggestion accurate?</span>
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      socket.emit("ai-feedback", { sessionId, isAccurate: true });
                      alert("Thanks for feedback! 👍");
                    }}
                    className="bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 px-2 py-1 rounded hover:bg-emerald-600/30 cursor-pointer transition"
                  >
                    👍 Yes
                  </button>
                  <button 
                    onClick={() => {
                      socket.emit("ai-feedback", { sessionId, isAccurate: false });
                      alert("Feedback saved! 👎");
                    }}
                    className="bg-red-600/20 text-red-400 border border-red-500/30 px-2 py-1 rounded hover:bg-red-600/30 cursor-pointer transition"
                  >
                    👎 No
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-[360px] text-slate-500 text-xs gap-3 text-center">
              <FaBrain className="text-4xl text-slate-800 animate-pulse" />
              <p className="max-w-[200px]">Connect microphone & speak to generate real-time AI suggestions, sentiment & risk scores...</p>
            </div>
          )}
        </div>
      </div>

      {callEnded && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-lg w-full space-y-4 shadow-2xl">
            <div className="flex items-center gap-2 text-emerald-400 border-b border-slate-800 pb-3">
              <FaClipboardList className="text-xl" />
              <h3 className="font-bold text-base">AI Post-Call Summary (Saved to CRM)</h3>
            </div>

            <p className="text-slate-300 text-xs leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-800">
              {callSummary}
            </p>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  navigator.clipboard.writeText(callSummary);
                  alert("Summary copied to clipboard!");
                }}
                className="flex-1 bg-cyan-600 hover:bg-cyan-500 text-white py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <FaCopy /> Copy Summary
              </button>
              <button
                onClick={() => {
                  setCallEnded(false);
                  setTranscripts([]);
                  setAiSuggestion(null);
                }}
                className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer"
              >
                Close & Reset Workspace
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AssociateDashboard;