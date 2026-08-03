import { motion } from "framer-motion";

function Stats() {
  const stats = [
    {
      number: "25%",
      title: "Faster Resolution",
      desc: "Reduce Average Handling Time",
    },
    {
      number: "95%",
      title: "Customer Satisfaction",
      desc: "Improve Customer Experience",
    },
    {
      number: "100%",
      title: "QA Coverage",
      desc: "Every Call Monitored",
    },
    {
      number: "50%",
      title: "Faster Training",
      desc: "Accelerate New Agent Onboarding",
    },
  ];

  return (
    <section id="stats" className="bg-slate-900 text-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-blue-400 uppercase tracking-widest font-semibold">
            Statistics
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Business Impact
          </h2>

          <p className="text-slate-400 mt-6 max-w-3xl mx-auto">
            QPilot AI improves customer experience, boosts productivity,
            and helps organizations deliver faster, smarter support.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              className="bg-slate-800 border border-slate-700 rounded-2xl p-8 text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <motion.h3
                className="text-5xl font-bold text-blue-400"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 120,
                  delay: index * 0.2,
                }}
              >
                {item.number}
              </motion.h3>

              <h4 className="text-2xl font-semibold mt-5">
                {item.title}
              </h4>

              <p className="text-slate-400 mt-4">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Stats;