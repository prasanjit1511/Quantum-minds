import { FaMoon, FaSun, FaBell, FaUserCog } from "react-icons/fa";

function SettingsPanel() {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <h2 className="text-2xl font-bold text-cyan-400 mb-6">
        ⚙ Dashboard Settings
      </h2>

      <div className="space-y-5">

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <FaMoon className="text-yellow-400" />
            <span>Dark Mode</span>
          </div>

          <button className="bg-cyan-500 px-4 py-2 rounded-lg">
            ON
          </button>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <FaBell className="text-red-400" />
            <span>Notifications</span>
          </div>

          <button className="bg-green-500 px-4 py-2 rounded-lg">
            Enabled
          </button>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <FaUserCog className="text-blue-400" />
            <span>AI Suggestions</span>
          </div>

          <button className="bg-blue-500 px-4 py-2 rounded-lg">
            Active
          </button>
        </div>

        <button className="w-full mt-6 bg-gradient-to-r from-cyan-500 to-blue-600 py-3 rounded-xl font-bold hover:scale-105 transition">
          Save Settings
        </button>

      </div>

    </div>
  );
}

export default SettingsPanel;