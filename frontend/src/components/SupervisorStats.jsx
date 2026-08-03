import { motion } from "framer-motion";

function SupervisorStats() {
  const stats = [
    {
      title: "Active Calls",
      value: "24",
      color: "text-blue-400",
      icon: "📞",
    },
    {
      title: "Agents Online",
      value: "18",
      color: "text-green-400",
      icon: "👨‍💻",
    },
    {
      title: "Avg Response",
      value: "18 sec",
      color: "text-yellow-400",
      icon: "⚡",
    },
    {
      title: "Resolved Today",
      value: "156",
      color: "text-cyan-400",
      icon: "✅",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl"
    >
      <h2 className="text-2xl font-bold text-blue-400 mb-6">
        📊 Supervisor Statistics
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        {stats.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{
              scale: 1.05,
              y: -5,
            }}
            className="bg-slate-800 rounded-xl p-5 border border-slate-700"
          >
            <div className="flex justify-between items-center">

              <div>
                <p className="text-slate-400">
                  {item.title}
                </p>

                <h3 className={`text-3xl font-bold mt-2 ${item.color}`}>
                  {item.value}
                </h3>
              </div>

              <div className="text-5xl">
                {item.icon}
              </div>

            </div>
          </motion.div>
        ))}

      </div>

      {/* Performance */}

      <div className="mt-8">

        <div className="flex justify-between mb-2">
          <span>Overall Performance</span>
          <span className="text-green-400 font-bold">92%</span>
        </div>

        <div className="w-full h-4 bg-slate-700 rounded-full overflow-hidden">

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "92%" }}
            transition={{ duration: 1.5 }}
            className="h-full bg-gradient-to-r from-green-500 to-cyan-400"
          />

        </div>

      </div>

    </motion.div>
  );
}

export default SupervisorStats;