import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function Loading() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 bg-slate-950 flex items-center justify-center z-[9999]">
      <motion.h1
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="text-5xl text-blue-500 font-bold"
      >
        QPilot AI
      </motion.h1>
    </div>
  );
}

export default Loading;