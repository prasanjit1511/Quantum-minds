import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Team() {
  const members = [
    {
      name: "Prasanjit Kumar Roy",
      role: "Team Lead • Architecture & Integration",
      icon: "👨‍💻",
      github: "https://github.com/",
      linkedin: "https://linkedin.com/",
    },
    {
      name: "Basudeb Shikder",
      role: "Backend • AI Development",
      icon: "🤖",
      github: "https://github.com/",
      linkedin: "https://linkedin.com/",
    },
    {
      name: "Akash Karmakar",
      role: "Frontend • UI & Testing",
      icon: "🎨",
      github: "https://github.com/",
      linkedin: "https://linkedin.com/",
    },
  ];

  return (
    <section
      id="team"
      className="relative overflow-hidden bg-slate-950 text-white py-24"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-[120px]" />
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
            Our Team
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Meet Quantum Minds
          </h2>

          <p className="text-slate-400 mt-6 max-w-3xl mx-auto text-lg leading-8">
            We are passionate developers building an intelligent AI-powered
            customer support platform for the QWizard Hackathon 2026.
          </p>
        </motion.div>

        {/* Team Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {members.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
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
              className="backdrop-blur-xl bg-slate-900/70 border border-slate-700 rounded-3xl p-8 text-center shadow-xl hover:border-blue-500 hover:shadow-blue-500/20 transition-all duration-300"
            >
              {/* Avatar */}
              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
                className="w-24 h-24 mx-auto rounded-full bg-slate-800 flex items-center justify-center text-5xl border border-slate-700"
              >
                {member.icon}
              </motion.div>

              {/* Name */}
              <h3 className="text-2xl font-bold mt-6">
                {member.name}
              </h3>

              {/* Role */}
              <p className="text-blue-400 mt-3 font-medium">
                {member.role}
              </p>

              {/* Social Icons */}
              <div className="flex justify-center gap-6 mt-6 text-2xl">
                <motion.a
                  whileHover={{ scale: 1.3, rotate: 10 }}
                  href={member.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-400 hover:text-white"
                >
                  <FaGithub />
                </motion.a>

                <motion.a
                  whileHover={{ scale: 1.3, rotate: -10 }}
                  href={member.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400 hover:text-blue-500"
                >
                  <FaLinkedin />
                </motion.a>
              </div>

              {/* Badge */}
              <div className="mt-6">
                <span className="inline-block px-4 py-2 rounded-full bg-blue-600/20 text-blue-400 text-sm font-semibold">
                  Quantum Minds
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Team;