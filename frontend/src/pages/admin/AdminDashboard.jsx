import AnalyticsCards from "../../components/AnalyticsCards";
import LineChart from "../../components/LineChart";
import PieChart from "../../components/PieChart";
import BarChart from "../../components/BarChart";

import AIAssistant from "../../components/AIAssistant";
import SupervisorStats from "../../components/SupervisorStats";
import RiskPanel from "../../components/RiskPanel";
import NotificationPanel from "../../components/NotificationPanel";
import RecentActivity from "../../components/RecentActivity";
import SentimentGauge from "../../components/SentimentGauge";

function AdminDashboard() {
  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 text-white">
      <div className="mb-8">
        <h1 className="text-4xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Admin Dashboard
        </h1>
        <p className="text-slate-400 mt-2">
          Welcome Admin. System overview and high-level platform insights in real time.
        </p>
      </div>

      <AnalyticsCards />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <LineChart />
        <PieChart />
      </div>

      <div className="mt-8">
        <BarChart />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mt-8">
        <div className="xl:col-span-2 space-y-8">
          <SupervisorStats />
          <RecentActivity />
        </div>

        <div className="space-y-8">
          <AIAssistant />
          <RiskPanel />
          <SentimentGauge />
          <NotificationPanel />
        </div>
      </div>
    </main>
  );
}

export default AdminDashboard;