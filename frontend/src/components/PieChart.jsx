import {
  PieChart as RePieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { name: "Resolved", value: 68 },
  { name: "In Progress", value: 20 },
  { name: "Escalated", value: 12 },
];

const COLORS = ["#3b82f6", "#10b981", "#ef4444"];

function PieChart() {
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-lg">
      <h2 className="text-2xl font-bold text-blue-400 mb-6">
        🥧 Ticket Distribution
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <RePieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={100}
            innerRadius={55}
            paddingAngle={5}
            dataKey="value"
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip
            contentStyle={{
              backgroundColor: "#0f172a",
              border: "1px solid #334155",
              color: "#fff",
            }}
          />

          <Legend />
        </RePieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PieChart;