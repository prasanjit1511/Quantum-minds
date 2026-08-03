import { motion } from "framer-motion";

function VoiceAnimation() {
  const bars = [20, 40, 60, 80, 60, 40, 20];

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6">

      <h2 className="text-xl font-bold text-blue-400 mb-5">
        🎤 Live Voice Activity
      </h2>

      <div className="flex justify-center items-end gap-2 h-28">

        {bars.map((height, index) => (
          <motion.div
            key={index}
            className="w-3 bg-cyan-400 rounded-full"
            animate={{
              height: [height, height + 30, height],
            }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              delay: index * 0.1,
            }}
          />
        ))}

      </div>

      <p className="text-center text-slate-400 mt-5">
        AI is listening...
      </p>

    </div>
  );
}

export default VoiceAnimation;