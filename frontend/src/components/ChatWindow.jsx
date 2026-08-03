import { FaRobot, FaUser } from "react-icons/fa";

function ChatWindow() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-2xl font-bold text-cyan-400 mb-6">
        💬 Live Conversation
      </h2>

      <div className="space-y-5 max-h-[400px] overflow-y-auto">

        <div className="flex gap-3">

          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
            <FaUser />
          </div>

          <div className="bg-slate-800 rounded-2xl p-4 max-w-md">
            Hi, I was charged twice for my subscription.
          </div>

        </div>

        <div className="flex gap-3 justify-end">

          <div className="bg-cyan-600 rounded-2xl p-4 max-w-md">
            I'm checking your billing history. Please wait a moment.
          </div>

          <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center">
            <FaRobot />
          </div>

        </div>

        <div className="flex gap-3">

          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
            <FaUser />
          </div>

          <div className="bg-slate-800 rounded-2xl p-4 max-w-md">
            Thank you.
          </div>

        </div>

      </div>

      <div className="mt-6 flex gap-3">

        <input
          placeholder="Type AI message..."
          className="flex-1 bg-slate-800 rounded-xl px-4 py-3 outline-none"
        />

        <button className="bg-cyan-500 hover:bg-cyan-600 px-6 rounded-xl font-semibold">
          Send
        </button>

      </div>

    </div>
  );
}

export default ChatWindow;