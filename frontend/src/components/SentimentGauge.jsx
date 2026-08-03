import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    name: "Sentiment",
    value: 82,
    fill: "#06b6d4",
  },
];

function SentimentGauge() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-2xl font-bold text-cyan-400 mb-6">
        😊 AI Sentiment Score
      </h2>

      <div className="h-72">

        <ResponsiveContainer width="100%" height="100%">

          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="70%"
            outerRadius="100%"
            data={data}
            startAngle={180}
            endAngle={0}
          >

            <RadialBar
              dataKey="value"
              cornerRadius={15}
            />

          </RadialBarChart>

        </ResponsiveContainer>

      </div>

      <div className="text-center -mt-20">

        <h1 className="text-5xl font-bold text-cyan-400">
          82%
        </h1>

        <p className="text-slate-400 mt-2">
          Customer Satisfaction
        </p>

      </div>

    </div>
  );
}

export default SentimentGauge;