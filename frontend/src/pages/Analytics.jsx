import AnalyticsCards from "../components/AnalyticsCards";
import LineChart from "../components/LineChart";
import PieChart from "../components/PieChart";
import BarChart from "../components/BarChart";

function Analytics() {
  return (
    <div className="w-full text-white space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-cyan-400">Analytics</h1>
        <p className="text-slate-400 mt-1 text-sm">Comprehensive platform metrics and system reports.</p>
      </div>

      <AnalyticsCards />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <LineChart />
        </div>
        <div>
          <PieChart />
        </div>
      </div>

      <div>
        <BarChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* KPI Summary */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-lg">
          <h2 className="text-xl font-bold text-cyan-400 mb-5">KPI Summary</h2>
          <div className="space-y-4 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-300">Customer Satisfaction</span>
              <span className="text-emerald-400 font-bold">96%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">Resolution Rate</span>
              <span className="text-blue-400 font-bold">91%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">AI Accuracy</span>
              <span className="text-cyan-400 font-bold">98%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">Escalation Rate</span>
              <span className="text-red-400 font-bold">3%</span>
            </div>
          </div>
        </div>

        {/* Sentiment Analysis */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-lg">
          <h2 className="text-xl font-bold text-emerald-400 mb-5">Sentiment Analysis</h2>
          <div className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Positive</span>
                <span>72%</span>
              </div>
              <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="w-[72%] h-full bg-emerald-500 rounded-full"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Neutral</span>
                <span>20%</span>
              </div>
              <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="w-[20%] h-full bg-amber-400 rounded-full"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Negative</span>
                <span>8%</span>
              </div>
              <div className="h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="w-[8%] h-full bg-red-500 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-lg">
          <h2 className="text-xl font-bold text-purple-400 mb-5">AI Insights</h2>
          <div className="space-y-3 text-xs">
            <div className="bg-slate-950 rounded-xl p-3 border border-slate-800 text-slate-300">
              ✅ 85% of customers are satisfied with agent response quality.
            </div>
            <div className="bg-slate-950 rounded-xl p-3 border border-slate-800 text-slate-300">
              📈 Peak support traffic occurs between 2 PM and 5 PM.
            </div>
            <div className="bg-slate-950 rounded-xl p-3 border border-slate-800 text-slate-300">
              🤖 Gemini AI recommends increasing staffing during weekends.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;