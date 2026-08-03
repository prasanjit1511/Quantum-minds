import {
  LineChart as ReLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", calls: 120 },
  { day: "Tue", calls: 180 },
  { day: "Wed", calls: 150 },
  { day: "Thu", calls: 220 },
  { day: "Fri", calls: 280 },
  { day: "Sat", calls: 240 },
  { day: "Sun", calls: 300 },
];

function LineChart() {
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-lg">
      <h2 className="text-2xl font-bold text-blue-400 mb-6">
        📈 Weekly Call Volume
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <ReLineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />

          <XAxis dataKey="day" stroke="#94a3b8" />

          <YAxis stroke="#94a3b8" />

          <Tooltip
            contentStyle={{
              backgroundColor: "#0f172a",
              border: "1px solid #334155",
              color: "#fff",
            }}
          />

          <Line
            type="monotone"
            dataKey="calls"
            stroke="#3b82f6"
            strokeWidth={4}
            dot={{ r: 5 }}
            activeDot={{ r: 8 }}
          />
        </ReLineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default LineChart;