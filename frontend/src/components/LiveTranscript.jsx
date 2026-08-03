import { motion } from "framer-motion";

function LiveTranscript() {
  const messages = [
    {
      speaker: "Customer",
      text: "Hello, I was charged twice for my subscription.",
      color: "text-red-400",
    },
    {
      speaker: "Agent",
      text: "I'm sorry to hear that. Let me check your billing history.",
      color: "text-blue-400",
    },
    {
      speaker: "AI",
      text: "Customer seems frustrated. Recommend apologizing first and verifying payment records.",
      color: "text-green-400",
    },
    {
      speaker: "Customer",
      text: "Thank you. I hope this gets resolved today.",
      color: "text-red-400",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl"
    >
      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold text-blue-400">
          🎤 Live Transcript
        </h2>

        <span className="bg-green-600 px-3 py-1 rounded-full text-sm font-semibold animate-pulse">
          ● LIVE
        </span>

      </div>

      <div className="space-y-4 max-h-[420px] overflow-y-auto">

        {messages.map((msg, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              delay: index * 0.15,
            }}
            className="bg-slate-800 rounded-xl p-4"
          >
            <h4 className={`font-bold ${msg.color}`}>
              {msg.speaker}
            </h4>

            <p className="text-slate-300 mt-2 leading-7">
              {msg.text}
            </p>
          </motion.div>
        ))}

      </div>

      <div className="mt-6 border-t border-slate-700 pt-4 flex justify-between text-sm">

        <span className="text-slate-400">
          Speech Recognition
        </span>

        <span className="text-green-400 font-semibold">
          ● Active
        </span>

      </div>
    </motion.div>
  );
}

export default LiveTranscript;