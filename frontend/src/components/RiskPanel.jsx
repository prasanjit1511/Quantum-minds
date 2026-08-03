import { motion } from "framer-motion";

function RiskPanel() {
  const risks = [
    {
      title: "Customer Satisfaction",
      status: "Low",
      color: "bg-yellow-500",
    },
    {
      title: "Escalation Probability",
      status: "High",
      color: "bg-red-500",
    },
    {
      title: "Compliance Score",
      status: "96%",
      color: "bg-green-500",
    },
    {
      title: "Sentiment",
      status: "Negative",
      color: "bg-orange-500",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl"
    >
      <h2 className="text-2xl font-bold text-red-400 mb-6">
        ⚠ Risk Analysis
      </h2>

      <div className="space-y-5">
        {risks.map((risk, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            className="bg-slate-800 rounded-xl p-4 border border-slate-700"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-slate-400">
                  {risk.title}
                </p>

                <h3 className="text-lg font-semibold mt-1">
                  {risk.status}
                </h3>
              </div>

              <div
                className={`w-4 h-4 rounded-full ${risk.color} animate-pulse`}
              ></div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Overall Risk */}

      <div className="mt-8">

        <div className="flex justify-between mb-2">
          <span className="text-slate-300">
            Overall Risk Score
          </span>

          <span className="text-red-400 font-bold">
            82%
          </span>
        </div>

        <div className="w-full h-4 bg-slate-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "82%" }}
            transition={{ duration: 1.5 }}
            className="h-full bg-gradient-to-r from-yellow-500 via-orange-500 to-red-600"
          />
        </div>

      </div>

      <button className="w-full mt-8 bg-red-600 hover:bg-red-700 transition rounded-xl py-3 font-semibold">
        Escalate to Supervisor
      </button>
    </motion.div>
  );
}

export default RiskPanel;