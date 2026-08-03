import { motion } from "framer-motion";

function About() {
  const aboutItems = [
    {
      icon: "🎤",
      title: "Live Transcription",
      desc: "Convert customer conversations into accurate real-time text using advanced speech recognition.",
    },
    {
      icon: "😊",
      title: "Emotion Detection",
      desc: "Understand customer emotions and sentiment instantly to improve communication quality.",
    },
    {
      icon: "🤖",
      title: "AI Guidance",
      desc: "Receive intelligent AI recommendations that help agents resolve issues faster.",
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-slate-900 text-white py-24"
    >
      {/* Background Glow */}
      <div className="absolute -top-24 left-0 w-72 h-72 bg-blue-500/10 rounded-full blur-[120px]" />

      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px]" />

      <motion.div
        className="relative max-w-7xl mx-auto px-6"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-blue-400 uppercase tracking-widest font-semibold">
            About QPilot AI
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Intelligent AI Co-Pilot
          </h2>

          <p className="text-slate-400 mt-6 max-w-3xl mx-auto text-lg leading-8">
            QPilot AI is an Agentic AI-powered assistant designed for
            customer support operations. It listens to conversations,
            understands customer intent and emotions, protects sensitive
            information, and delivers real-time AI recommendations to
            improve customer experience.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {aboutItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              whileHover={{
                y: -12,
                scale: 1.05,
              }}
              className="bg-slate-800/70 backdrop-blur-xl border border-slate-700 rounded-3xl p-8 shadow-xl hover:border-blue-500 hover:shadow-blue-500/20 transition-all duration-300"
            >
              {/* Floating Icon */}
              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="text-6xl mb-6"
              >
                {item.icon}
              </motion.div>

              <h3 className="text-2xl font-bold mb-4">
                {item.title}
              </h3>

              <p className="text-slate-400 leading-7">
                {item.desc}
              </p>

              <div className="mt-6">
                <span className="inline-block px-4 py-2 rounded-full bg-blue-600/20 text-blue-400 text-sm">
                  AI Powered
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default About;