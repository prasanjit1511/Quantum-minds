import { motion } from "framer-motion";

function RecentActivity() {
  const activity = [
    "Customer Connected",
    "AI Detected Billing Issue",
    "Risk Score Increased",
    "Agent Resolved Issue",
    "Call Successfully Closed",
  ];

  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-700">

      <h2 className="text-2xl font-bold text-blue-400 mb-6">
        📜 Recent Activity
      </h2>

      <div className="space-y-5">

        {activity.map((item, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 }}
            className="flex gap-4"
          >
            <div className="w-3 h-3 rounded-full bg-blue-500 mt-2"></div>

            <div>
              <h3 className="font-semibold">{item}</h3>

              <p className="text-slate-400 text-sm">
                {index + 1} min ago
              </p>
            </div>

          </motion.div>

        ))}

      </div>

    </div>
  );
}

export default RecentActivity;