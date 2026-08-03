import { motion } from "framer-motion";

function BarChart() {
  const data = [
    { day: "Mon", value: 70 },
    { day: "Tue", value: 85 },
    { day: "Wed", value: 60 },
    { day: "Thu", value: 95 },
    { day: "Fri", value: 80 },
    { day: "Sat", value: 55 },
    { day: "Sun", value: 90 },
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
        Weekly Performance
      </h2>

      <div className="flex items-end justify-between h-72 gap-3">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center flex-1"
          >
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${item.value}%` }}
              transition={{
                duration: 1,
                delay: index * 0.15,
              }}
              className="w-full rounded-t-xl bg-gradient-to-t from-blue-600 to-cyan-400 hover:from-cyan-500 hover:to-blue-500 transition-all"
            />

            <span className="mt-3 text-slate-300 text-sm">
              {item.day}
            </span>

            <span className="text-blue-400 font-semibold text-sm">
              {item.value}%
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default BarChart;