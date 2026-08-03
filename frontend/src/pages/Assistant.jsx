import AIAssistant from "../components/AIAssistant";
import ChatWindow from "../components/ChatWindow";
import VoiceAnimation from "../components/VoiceAnimation";
import NotificationPanel from "../components/NotificationPanel";
import SentimentGauge from "../components/SentimentGauge";

function Assistant() {
  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 text-white space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-cyan-400">AI Assistant</h1>
        <p className="text-slate-400 mt-1 text-sm">Real-time Gemini AI Copilot & Voice Support Intelligence.</p>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
          <h3 className="text-slate-400 text-sm">AI Accuracy</h3>
          <h1 className="text-4xl font-bold text-cyan-400 mt-2">98%</h1>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
          <h3 className="text-slate-400 text-sm">Suggestions</h3>
          <h1 className="text-4xl font-bold text-emerald-400 mt-2">124</h1>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
          <h3 className="text-slate-400 text-sm">Resolved</h3>
          <h1 className="text-4xl font-bold text-purple-400 mt-2">312</h1>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
          <h3 className="text-slate-400 text-sm">Confidence</h3>
          <h1 className="text-4xl font-bold text-amber-400 mt-2">96%</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-8">
          <AIAssistant />
          <ChatWindow />
        </div>

        <div className="space-y-8">
          <VoiceAnimation />
          <SentimentGauge />
          
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
            <h2 className="text-xl font-bold text-cyan-400 mb-5">Gemini AI Engine Status</h2>
            <div className="space-y-4 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Model</span>
                <span className="text-cyan-400 font-bold">Gemini Pro 1.5</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Latency</span>
                <span className="text-emerald-400 font-bold">0.3 sec</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Speech AI</span>
                <span className="text-emerald-400 font-bold">Active</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">PII Masking</span>
                <span className="text-emerald-400 font-bold">Enabled</span>
              </div>
            </div>
          </div>
          <NotificationPanel />
        </div>
      </div>
    </main>
  );
}

export default Assistant;