import AnalyticsCards from "../components/AnalyticsCards";
import SupervisorStats from "../components/SupervisorStats";
import NotificationPanel from "../components/NotificationPanel";
import RecentActivity from "../components/RecentActivity";
import LiveClock from "../components/LiveClock";

function Supervisor() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-6">

      {/* Page Title */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-cyan-400">
          Supervisor Dashboard
        </h1>

      </div>

      {/* Analytics Cards */}
      <AnalyticsCards />

      {/* Supervisor Stats */}
      <div className="mt-8">
        <SupervisorStats />
      </div>

      {/* Live Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">

        {/* Live Agents */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">

          <h2 className="text-xl font-bold text-cyan-400 mb-6">
            Live Agents
          </h2>

          <div className="space-y-4">

            <div className="flex items-center justify-between rounded-xl bg-slate-800 p-4">
              <span>John Smith</span>
              <span className="text-green-400 font-semibold">
                ● Available
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-slate-800 p-4">
              <span>Sarah Ahmed</span>
              <span className="text-yellow-400 font-semibold">
                ● On Call
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-slate-800 p-4">
              <span>David Lee</span>
              <span className="text-red-400 font-semibold">
                ● Escalated
              </span>
            </div>

          </div>

        </div>

        {/* Escalation Queue */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">

          <h2 className="text-xl font-bold text-red-400 mb-6">
            Escalation Queue
          </h2>

          <div className="space-y-4">

            <div className="rounded-xl border border-red-500 bg-red-500/10 p-4">
              Payment Issue
            </div>

            <div className="rounded-xl border border-yellow-500 bg-yellow-500/10 p-4">
              Customer Complaint
            </div>

            <div className="rounded-xl border border-blue-500 bg-blue-500/10 p-4">
              Technical Support
            </div>

          </div>

        </div>

      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">

        <NotificationPanel />

        <RecentActivity />

        <LiveClock />

      </div>

    </main>
  );
}

export default Supervisor;