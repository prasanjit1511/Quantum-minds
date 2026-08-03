import LiveTranscript from "../components/LiveTranscript";
import AIAssistant from "../components/AIAssistant";
import SentimentGauge from "../components/SentimentGauge";
import NotificationPanel from "../components/NotificationPanel";

function Transcripts() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-6">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-cyan-400">
          Live Transcripts
        </h1>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-slate-400">Active Calls</h3>
          <h1 className="text-4xl font-bold text-cyan-400 mt-2">24</h1>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-slate-400">Today's Calls</h3>
          <h1 className="text-4xl font-bold text-green-400 mt-2">542</h1>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-slate-400">AI Accuracy</h3>
          <h1 className="text-4xl font-bold text-purple-400 mt-2">98%</h1>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-slate-400">Average Response</h3>
          <h1 className="text-4xl font-bold text-yellow-400 mt-2">1.2s</h1>
        </div>

      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

        {/* Left */}
        <div className="xl:col-span-2">

          <LiveTranscript />

          <div className="mt-8 bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <h2 className="text-2xl font-bold text-cyan-400 mb-6">
              Conversation Timeline
            </h2>

            <div className="space-y-5">

              <div className="border-l-4 border-cyan-500 pl-4">
                <p className="text-cyan-400 font-semibold">10:14 AM</p>
                <p className="text-slate-300">
                  Customer requested refund for duplicate payment.
                </p>
              </div>

              <div className="border-l-4 border-green-500 pl-4">
                <p className="text-green-400 font-semibold">10:16 AM</p>
                <p className="text-slate-300">
                  AI suggested refund workflow.
                </p>
              </div>

              <div className="border-l-4 border-yellow-500 pl-4">
                <p className="text-yellow-400 font-semibold">10:18 AM</p>
                <p className="text-slate-300">
                  Supervisor notified for approval.
                </p>
              </div>

              <div className="border-l-4 border-purple-500 pl-4">
                <p className="text-purple-400 font-semibold">10:20 AM</p>
                <p className="text-slate-300">
                  Issue resolved successfully.
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* Right */}
        <div className="space-y-8">

          <AIAssistant />

          <SentimentGauge />

          <NotificationPanel />

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <h2 className="text-xl font-bold text-cyan-400 mb-5">
              Current Call
            </h2>

            <div className="space-y-4">

              <div className="flex justify-between">
                <span className="text-slate-400">Agent</span>
                <span>John Smith</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-400">Customer</span>
                <span>Sarah Ahmed</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-400">Duration</span>
                <span>08:24</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-400">Language</span>
                <span>English</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-400">Status</span>
                <span className="text-green-400 font-semibold">
                  ● Live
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