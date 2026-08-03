import { useEffect, useState } from "react";

function LiveClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-lg">
      <h2 className="text-xl font-bold text-blue-400 mb-4">
        🕒 Live Time
      </h2>

      <p className="text-4xl font-bold">
        {time.toLocaleTimeString()}
      </p>

      <p className="text-slate-400 mt-2">
        {time.toDateString()}
      </p>
    </div>
  );
}

export default LiveClock;