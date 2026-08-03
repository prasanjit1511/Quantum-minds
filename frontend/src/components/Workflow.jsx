import { motion } from "framer-motion";

function Workflow() {
  const steps = [
    {
      icon: "📞",
      title: "Customer Starts Call",
      desc: "A customer initiates a support conversation.",
    },
    {
      icon: "🎤",
      title: "Live Transcription",
      desc: "Speech is converted into text in real time.",
    },
    {
      icon: "😊",
      title: "Emotion Analysis",
      desc: "AI detects customer sentiment and emotions.",
    },
    {
      icon: "🧠",
      title: "AI Understanding",
      desc: "The Agentic AI understands context and intent.",
    },
    {
      icon: "🤖",
      title: "AI Recommendation",
      desc: "The AI suggests the best response for the agent.",
    },
    {
      icon: "⚠️",
      title: "Risk Detection",
      desc: "Potential risks are detected before escalation.",
    },
    {
      icon: "👨‍💼",
      title: "Supervisor Alert",
      desc: "High-risk conversations notify supervisors instantly.",
    },
    {
      icon: "✅",
      title: "Call Resolution",
      desc: "The issue is resolved with AI-assisted guidance.",
    },
  ];

  return (
    <section
      id="workflow"
      className="bg-slate-950 text-white py-24"
    >
      <motion.div
        className="max-w-5xl mx-auto px-6"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >

        {/* Heading */}
        <div className="text-center mb-16">

          <span className="text-blue-400 uppercase tracking-widest font-semibold">
            Workflow
          </span>

          <h2 className="text-5xl font-bold mt-4">
            AI Cognitive Workflow
          </h2>

          <p className="text-slate-400 mt-6 max-w-3xl mx-auto text-lg leading-8">
            Every customer conversation passes through multiple intelligent
            AI stages before reaching the final solution.
          </p>

        </div>

        {/* Timeline */}
        <div className="space-y-8">

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{
                scale: 1.03,
                x: 5,
              }}
              className="flex items-start gap-6 bg-slate-900 border border-slate-700 rounded-2xl p-6 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/20 transition-all"
            >
              <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-xl font-bold flex-shrink-0">
                {index + 1}
              </div>

              <div>

                <div className="text-3xl mb-2">
                  {step.icon}
                </div>

                <h3 className="text-2xl font-bold">
                  {step.title}
                </h3>

                <p className="text-slate-400 mt-2 leading-7">
                  {step.desc}
                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </motion.div>
    </section>
  );
}

export default Workflow;