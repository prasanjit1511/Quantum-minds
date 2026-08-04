import { motion } from "framer-motion";
import { FaFileCsv, FaHistory } from "react-icons/fa";

function CallHistoryExport({ callLogs = [] }) {
  // Sample Data Fallback if no live calls exist yet
  const dummyLogs = [
    {
      sessionId: "session-6a723cdbb6d76ec6d6379315",
      agentName: "Active Associate",
      sentiment: "😡 Extremely Frustrated",
      riskScore: "High (88%)",
      summary: "Customer demanded refund due to duplicate billing issue.",
      date: new Date().toLocaleDateString(),
    },
  ];

  const logsToExport = callLogs.length > 0 ? callLogs : dummyLogs;

  const downloadCSV = () => {
    const headers = "Session ID,Agent Name,Sentiment,Risk Score,Gemini Summary,Date\n";
    const rows = logsToExport
      .map(
        (log) =>
          `"${log.sessionId}","${log.agentName}","${log.sentiment}","${log.riskScore}","${log.summary.replace(
            /"/g,
            '""'
          )}","${log.date || new Date().toLocaleDateString()}"`
      )
      .join("\n");

    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `QPilot_Call_Report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl text-white space-y-4"
    >
      <div className="flex justify-between items-center border-b border-slate-800 pb-3">
        <h2 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
          <FaHistory /> CRM Call Logs & AI Export
        </h2>
        <button
          onClick={downloadCSV}
          className="bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white text-xs font-bold px-4 py-2 rounded-xl transition shadow-lg flex items-center gap-2 cursor-pointer active:scale-95"
        >
          <FaFileCsv className="text-sm" /> Export Report (CSV)
        </button>
      </div>

      <div className="space-y-3 max-h-[200px] overflow-y-auto pr-1">
        {logsToExport.map((log, index) => (
          <div
            key={index}
            className="bg-slate-950 border border-slate-800/80 rounded-xl p-3 text-xs space-y-1"
          >
            <div className="flex justify-between font-mono text-slate-400 text-[10px]">
              <span>{log.sessionId}</span>
              <span className="text-emerald-400">{log.sentiment}</span>
            </div>
            <p className="text-slate-200 font-medium">
              <span className="text-slate-400">Agent:</span> {log.agentName}
            </p>
            <p className="text-slate-300 italic bg-slate-900/60 p-2 rounded-lg border border-slate-800/60 text-[11px]">
              {log.summary}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default CallHistoryExport;