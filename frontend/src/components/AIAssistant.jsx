import { motion } from "framer-motion";

function AIAssistant() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl"
    >
      <h2 className="text-2xl font-bold text-blue-400 mb-6">
        🤖 AI Assistant
      </h2>

      <div className="space-y-4">

        <div className="bg-slate-800 rounded-xl p-4">
          <h3 className="text-green-400 font-semibold">
            Customer Emotion
          </h3>

          <p className="text-slate-300 mt-2">
            😠 Frustrated
          </p>
        </div>

        <div className="bg-slate-800 rounded-xl p-4">
          <h3 className="text-cyan-400 font-semibold">
            Customer Intent
          </h3>

          <p className="text-slate-300 mt-2">
            Billing Issue
          </p>
        </div>

        <div className="bg-slate-800 rounded-xl p-4">
          <h3 className="text-yellow-400 font-semibold">
            AI Recommendation
          </h3>

          <p className="text-slate-300 mt-2">
            Apologize politely, verify the billing history, explain the
            latest invoice, and offer a refund if applicable.
          </p>
        </div>

        <div className="bg-slate-800 rounded-xl p-4">
          <h3 className="text-red-400 font-semibold">
            Risk Level
          </h3>

          <div className="flex items-center justify-between mt-3">

            <span className="font-bold">
              High Risk
            </span>

            <span className="bg-red-600 px-3 py-1 rounded-full text-sm">
              92%
            </span>

          </div>
        </div>

        <button className="w-full bg-blue-600 hover:bg-blue-700 transition rounded-xl py-3 font-semibold">
          Generate Smart Reply
        </button>

      </div>
    </motion.div>
  );
}

export default AIAssistant;