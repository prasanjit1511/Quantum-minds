import { motion } from "framer-motion";

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-white">

      <motion.div
        className="max-w-7xl mx-auto px-6 py-16"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >

        <div className="grid md:grid-cols-3 gap-12">

          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-blue-500">
              Quantum Minds
            </h2>

            <p className="text-slate-400 mt-5 leading-7">
              QPilot AI is a Real-Time Agentic AI Co-Pilot built to
              empower customer support with live transcription,
              AI recommendations, emotion detection and supervisor
              insights.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="text-xl font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-slate-400">

              <li><a href="#home" className="hover:text-blue-400 transition">Home</a></li>
              <li><a href="#about" className="hover:text-blue-400 transition">About</a></li>
              <li><a href="#features" className="hover:text-blue-400 transition">Features</a></li>
              <li><a href="#architecture" className="hover:text-blue-400 transition">Architecture</a></li>
              <li><a href="#workflow" className="hover:text-blue-400 transition">Workflow</a></li>
              <li><a href="#stats" className="hover:text-blue-400 transition">Statistics</a></li>
              <li><a href="#team" className="hover:text-blue-400 transition">Team</a></li>

            </ul>
          </motion.div>

          {/* Project Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <h3 className="text-xl font-semibold mb-5">
              Project Info
            </h3>

            <div className="space-y-3 text-slate-400">

              <p>🚀 QWizard Hackathon 2026</p>

              <p>👨‍💻 Team : Quantum Minds</p>

              <p>🤖 Project : QPilot AI</p>

              <p>💙 Built with React + Tailwind CSS + Framer Motion</p>

            </div>
          </motion.div>

        </div>

        {/* Bottom */}
        <motion.div
          className="border-t border-slate-800 mt-12 pt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-slate-500">
            © 2026 Quantum Minds • QPilot AI • All Rights Reserved
          </p>
        </motion.div>

      </motion.div>

    </footer>
  );
}

export default Footer;