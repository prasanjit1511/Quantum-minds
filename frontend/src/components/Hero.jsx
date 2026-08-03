import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white flex items-center pt-28"
    >
      {/* Background */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/20 rounded-full blur-[140px]" />

      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-blue-600/20 rounded-full blur-[170px]" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-purple-500/10 rounded-full blur-[200px]" />

      {/* Floating */}
      <motion.div
        className="absolute top-36 left-24 w-4 h-4 rounded-full bg-cyan-400"
        animate={{ y: [0, -25, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <motion.div
        className="absolute bottom-40 right-24 w-3 h-3 rounded-full bg-blue-500"
        animate={{ y: [0, 25, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 px-5 py-2 rounded-full text-cyan-400 font-semibold">
            🚀 QWizard Hackathon 2026
          </span>

          <h1 className="text-6xl md:text-7xl font-black mt-8">
            QPilot AI
          </h1>

          <h2 className="text-2xl md:text-3xl text-cyan-400 mt-6 h-12">
            <TypeAnimation
              sequence={[
                "Real-Time Agentic AI",
                2000,
                "Live Customer Assistant",
                2000,
                "AI Powered Call Intelligence",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-300 max-w-xl">
            Empower your customer support team with AI-powered live
            transcription, emotion detection, intelligent suggestions,
            PII masking, supervisor monitoring and real-time analytics.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5 mt-10">

            <Link to="/login">
              <button className="px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 transition duration-300 hover:scale-105 shadow-xl shadow-cyan-500/30">
                Launch Dashboard →
              </button>
            </Link>

            <a href="#architecture">
              <button className="px-8 py-4 rounded-xl border border-cyan-500 hover:bg-cyan-500 hover:text-white transition duration-300 hover:scale-105">
                Watch Demo
              </button>
            </a>

          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-10 mt-12">

            <div>
              <h2 className="text-4xl font-bold text-cyan-400">
                24/7
              </h2>
              <p className="text-slate-400 mt-1">
                AI Monitoring
              </p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-blue-400">
                200ms
              </h2>
              <p className="text-slate-400 mt-1">
                Response Time
              </p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-green-400">
                99%
              </h2>
              <p className="text-slate-400 mt-1">
                Accuracy
              </p>
            </div>

          </div>

        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{
            opacity: 1,
            x: 0,
            y: [0, -12, 0],
          }}
          transition={{
            opacity: { duration: 1 },
            x: { duration: 1 },
            y: {
              duration: 4,
              repeat: Infinity,
            },
          }}
          className="flex justify-center"
        >

          <div className="relative w-full max-w-md bg-slate-900/80 backdrop-blur-xl rounded-3xl border border-slate-700 shadow-2xl p-8">

            <div className="absolute -top-4 right-6 bg-green-500 px-4 py-1 rounded-full text-sm font-semibold">
              ● LIVE
            </div>

            <h2 className="text-3xl font-bold text-cyan-400 mb-6">
              🤖 AI Assistant
            </h2>

            <div className="space-y-4">

              <div className="bg-slate-800 rounded-xl p-4">
                🎤 Live Transcription
              </div>

              <div className="bg-slate-800 rounded-xl p-4">
                😊 Emotion : Frustrated
              </div>

              <div className="bg-slate-800 rounded-xl p-4">
                📌 Intent : Billing Issue
              </div>

              <div className="bg-slate-800 rounded-xl p-4">
                <h3 className="font-semibold text-cyan-400">
                  AI Recommendation
                </h3>

                <p className="text-sm text-slate-300 mt-2">
                  Apologize politely and verify the customer's
                  billing history before processing refund.
                </p>
              </div>

              <div className="bg-red-500/20 border border-red-500 rounded-xl p-4 text-red-400 font-semibold animate-pulse">
                ⚠ Risk Score : High
              </div>

            </div>

          </div>

        </motion.div>

      </div>

      {/* Scroll */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cyan-400 text-4xl"
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
        }}
      >
        ⌄
      </motion.div>

    </section>
  );
}

export default Hero;