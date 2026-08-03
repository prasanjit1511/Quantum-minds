import { useState, useEffect } from "react";
import io from "socket.io-client";
import { FaMicrophone, FaStop } from "react-icons/fa";

const socket = io("http://localhost:5000");

function SpeechRecognition() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [aiData, setAiData] = useState({
    emotion: "Neutral",
    intent: "Listening...",
    risk: "Low",
    reply: "Waiting for voice input...",
  });
  const [recognitionObj, setRecognitionObj] = useState(null);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const sessionId = `session-${user.id || "demo-session"}`;

  useEffect(() => {
    socket.emit("join-room", { userId: user.id, role: user.role || "associate", sessionId });

    socket.on("ai-copilot-suggestion", (data) => {
      setAiData({
        emotion: data.sentiment || "Neutral",
        intent: data.intent || "General Query",
        risk: data.riskScore || "Low",
        reply: data.suggestedReply || "No suggestion",
      });
    });

    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognitionClass = window.SpeechRecognition || window.webkitSpeechRecognition;
      const rec = new SpeechRecognitionClass();
      rec.continuous = true;
      rec.interimResults = false;
      rec.lang = "en-US";

      rec.onresult = (event) => {
        const spokenText = event.results[event.results.length - 1][0].transcript;
        setTranscript((prev) => prev + " " + spokenText);

        // Send spoken text to Backend -> Gemini AI
        socket.emit("send-transcript", {
          sessionId,
          agentId: user.id,
          agentName: user.name || "Agent",
          sender: "Customer",
          text: spokenText,
        });
      };

      setRecognitionObj(rec);
    }

    return () => socket.off("ai-copilot-suggestion");
  }, [sessionId, user.id, user.name, user.role]);

  const toggleListening = () => {
    if (isListening) {
      recognitionObj?.stop();
      setIsListening(false);
    } else {
      setTranscript("");
      recognitionObj?.start();
      setIsListening(true);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl text-white">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-cyan-400">🎤 Live Gemini AI Speech Sync</h2>
        <button
          onClick={toggleListening}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition ${
            isListening ? "bg-red-600 animate-pulse text-white" : "bg-cyan-500 hover:bg-cyan-600 text-slate-950"
          }`}
        >
          {isListening ? <FaStop /> : <FaMicrophone />}
          {isListening ? "Stop Voice Sync" : "Start Voice Sync"}
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 min-h-[160px]">
          <h3 className="text-cyan-400 font-bold text-xs uppercase mb-2">Live Transcript Stream</h3>
          <p className="text-slate-300 text-sm">{transcript || "Click 'Start Voice Sync' and talk..."}</p>
        </div>

        <div className="space-y-3 text-xs">
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between">
            <span className="text-slate-400">Emotion / Sentiment:</span>
            <span className="text-green-400 font-bold">{aiData.emotion}</span>
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between">
            <span className="text-slate-400">Customer Intent:</span>
            <span className="text-yellow-400 font-bold">{aiData.intent}</span>
          </div>

          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex justify-between">
            <span className="text-slate-400">Risk Score:</span>
            <span className="text-red-400 font-bold">{aiData.risk}</span>
          </div>

          <div className="p-3 bg-cyan-950/40 border border-cyan-800/40 rounded-xl">
            <span className="text-cyan-400 font-bold block mb-1">Gemini AI Smart Reply:</span>
            <p className="text-cyan-100">{aiData.reply}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SpeechRecognition;