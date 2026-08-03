import { motion } from "framer-motion";

function Architecture() {
  const architecture = [
    {
      icon: "📞",
      title: "Customer Call",
      desc: "Customer starts a voice conversation with the support agent.",
    },
    {
      icon: "🎤",
      title: "Speech To Text",
      desc: "Real-time transcription converts speech into text instantly.",
    },
    {
      icon: "🔒",
      title: "PII Masking",
      desc: "Sensitive customer information is automatically protected.",
    },
    {
      icon: "🧠",
      title: "Agentic AI Brain",
      desc: "AI understands context, intent, memory and customer emotions.",
    },
    {
      icon: "🤖",
      title: "AI Recommendation",
      desc: "The assistant suggests the best response for the live agent.",
    },
    {
      icon: "📊",
      title: "Supervisor Dashboard",
      desc: "Managers monitor conversations and receive live insights.",
    },
  ];

  return (
    <section
      id="architecture"
      className="bg-slate-900 text-white py-24"
    >
      <motion.div
        className="max-w-7xl mx-auto px-6"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >

        {/* Heading */}
        <div className="text-center mb-16">

          <span className="text-blue-400 uppercase font-semibold tracking-widest">
            System Architecture
          </span>

          <h2 className="text-5xl font-bold mt-4">
            How QPilot AI Works
          </h2>

          <p className="text-slate-400 mt-6 max-w-3xl mx-auto text-lg leading-8">
            Every customer call passes through multiple AI modules before
            delivering intelligent recommendations to support agents.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {architecture.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              whileHover={{
                scale: 1.05,
                y: -10,
              }}
              className="bg-slate-800 border border-slate-700 rounded-2xl p-8 shadow-lg hover:border-blue-500"
            >
              <div className="text-5xl mb-5">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {item.title}
              </h3>

              <p className="text-slate-400 leading-7">
                {item.desc}
              </p>
            </motion.div>
          ))}

        </div>

      </motion.div>
    </section>
  );
}

export default Architecture;