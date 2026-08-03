import { motion } from "framer-motion";

function NotificationPanel() {
  const notifications = [
    {
      title: "Customer Call Started",
      time: "2 sec ago",
      color: "bg-green-500",
    },
    {
      title: "High Risk Detected",
      time: "15 sec ago",
      color: "bg-red-500",
    },
    {
      title: "Supervisor Joined",
      time: "1 min ago",
      color: "bg-yellow-500",
    },
    {
      title: "AI Suggestion Generated",
      time: "2 min ago",
      color: "bg-blue-500",
    },
  ];

  return (
    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-700">
      <h2 className="text-2xl font-bold text-blue-400 mb-6">
        🔔 Notifications
      </h2>

      <div className="space-y-4">

        {notifications.map((item, index) => (

          <motion.div
            key={index}
            whileHover={{ scale: 1.02 }}
            className="flex items-center justify-between bg-slate-800 p-4 rounded-xl"
          >
            <div className="flex items-center gap-3">

              <div className={`w-3 h-3 rounded-full ${item.color}`}></div>

              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.time}</p>
              </div>

            </div>

          </motion.div>

        ))}

      </div>
    </div>
  );
}

export default NotificationPanel;