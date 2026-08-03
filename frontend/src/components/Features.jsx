import { motion } from "framer-motion";

function Features() {
  const features = [
    {
      icon: "🎤",
      title: "Live Transcription",
      desc: "Convert customer conversations into real-time text instantly.",
    },
    {
      icon: "😊",
      title: "Emotion Detection",
      desc: "Detect customer emotions and sentiment during calls.",
    },
    {
      icon: "🤖",
      title: "AI Recommendations",
      desc: "Suggest the best response for customer support agents.",
    },
    {
      icon: "🔒",
      title: "PII Protection",
      desc: "Automatically hide sensitive customer information.",
    },
    {
      icon: "⚠️",
      title: "Risk Prediction",
      desc: "Identify risky conversations before escalation.",
    },
    {
      icon: "📊",
      title: "Supervisor Dashboard",
      desc: "Monitor all live calls with real-time analytics.",
    },
  ];

  return (
    <section
      id="features"
      className="bg-slate-950 text-white py-24"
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

          <span className="text-blue-400 font-semibold uppercase tracking-widest">
            Features
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Powerful AI Features
          </h2>

          <p className="text-slate-400 mt-6 max-w-3xl mx-auto text-lg leading-8">
            Everything your customer support team needs in one intelligent
            AI platform.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              whileHover={{
                scale: 1.05,
                y: -10,
              }}
              className="bg-slate-900 border border-slate-700 rounded-2xl p-8 shadow-lg hover:border-blue-500"
            >
              <div className="text-5xl mb-6">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {feature.title}
              </h3>

              <p className="text-slate-400 leading-7">
                {feature.desc}
              </p>

            </motion.div>
          ))}

        </div>

      </motion.div>
    </section>
  );
}

export default Features;