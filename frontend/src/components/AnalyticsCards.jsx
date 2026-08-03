import { motion } from "framer-motion";

function AnalyticsCards() {
  const cards = [
    {
      title: "Total Calls",
      value: "2,548",
      color: "text-blue-400",
    },
    {
      title: "Resolved",
      value: "2,301",
      color: "text-green-400",
    },
    {
      title: "AI Accuracy",
      value: "98%",
      color: "text-cyan-400",
    },
    {
      title: "Risk Alerts",
      value: "12",
      color: "text-red-400",
    },
  ];

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-slate-900 border border-slate-700 rounded-2xl p-6"
        >
          <h3 className="text-slate-400">{card.title}</h3>

          <h2 className={`text-4xl font-bold mt-3 ${card.color}`}>
            {card.value}
          </h2>
        </motion.div>
      ))}
    </div>
  );
}

export default AnalyticsCards;