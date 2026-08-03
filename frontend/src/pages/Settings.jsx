import {
  FaMoon,
  FaBell,
  FaGlobe,
  FaMicrophone,
  FaRobot,
  FaLock,
  FaUserCog,
  FaSave,
} from "react-icons/fa";

function Settings() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-6 py-6 text-white">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-cyan-400">
          Settings
        </h1>

      </div>

      {/* Settings Grid */}
      <div className="grid lg:grid-cols-2 gap-6">

        {/* Theme */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <FaMoon className="text-yellow-400 text-2xl" />
            <h2 className="text-2xl font-bold">Theme</h2>
          </div>

          <select className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 outline-none">
            <option>Dark Theme</option>
            <option>Light Theme</option>
            <option>System Default</option>
          </select>
        </div>

        {/* Notifications */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <FaBell className="text-cyan-400 text-2xl" />
            <h2 className="text-2xl font-bold">Notifications</h2>
          </div>

          <div className="space-y-4">
            <label className="flex justify-between">
              <span>Email Alerts</span>
              <input type="checkbox" defaultChecked />
            </label>

            <label className="flex justify-between">
              <span>Push Notifications</span>
              <input type="checkbox" defaultChecked />
            </label>

            <label className="flex justify-between">
              <span>SMS Notifications</span>
              <input type="checkbox" />
            </label>
          </div>
        </div>

        {/* Language */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <FaGlobe className="text-green-400 text-2xl" />
            <h2 className="text-2xl font-bold">Language</h2>
          </div>

          <select className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 outline-none">
            <option>English</option>
            <option>বাংলা</option>
            <option>Hindi</option>
          </select>
        </div>

        {/* Voice */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <FaMicrophone className="text-pink-400 text-2xl" />
            <h2 className="text-2xl font-bold">Voice Settings</h2>
          </div>

          <div className="space-y-4">
            <label className="flex justify-between">
              <span>Voice Assistant</span>
              <input type="checkbox" defaultChecked />
            </label>

            <label className="flex justify-between">
              <span>Voice Recognition</span>
              <input type="checkbox" defaultChecked />
            </label>
          </div>
        </div>

        {/* AI */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <FaRobot className="text-purple-400 text-2xl" />
            <h2 className="text-2xl font-bold">AI Preferences</h2>
          </div>

          <div className="space-y-4">
            <label className="flex justify-between">
              <span>Smart Suggestions</span>
              <input type="checkbox" defaultChecked />
            </label>

            <label className="flex justify-between">
              <span>Auto Response</span>
              <input type="checkbox" />
            </label>
          </div>
        </div>

        {/* Security */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <FaLock className="text-red-400 text-2xl" />
            <h2 className="text-2xl font-bold">Security</h2>
          </div>

          <div className="space-y-4">
            <input
              type="password"
              placeholder="Current Password"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 outline-none"
            />

            <input
              type="password"
              placeholder="New Password"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 outline-none"
            />

            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 outline-none"
            />
          </div>
        </div>

      </div>

      {/* Account */}
      <div className="mt-8 bg-slate-900 border border-slate-800 rounded-2xl p-6">

        <div className="flex items-center gap-3 mb-5">
          <FaUserCog className="text-cyan-400 text-2xl" />
          <h2 className="text-2xl font-bold">Account Settings</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">

          <input
            type="text"
            placeholder="Full Name"
            className="bg-slate-800 border border-slate-700 rounded-xl p-3 outline-none"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="bg-slate-800 border border-slate-700 rounded-xl p-3 outline-none"
          />

          <input
            type="text"
            placeholder="Phone Number"
            className="bg-slate-800 border border-slate-700 rounded-xl p-3 outline-none"
          />

          <input
            type="text"
            placeholder="Department"
            className="bg-slate-800 border border-slate-700 rounded-xl p-3 outline-none"
          />

        </div>

      </div>

      {/* Save Button */}
      <div className="mt-8 flex justify-end">

        <button className="flex items-center gap-3 px-8 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition font-bold">
          <FaSave />
          Save Changes
        </button>

      </div>

    </div>
  );
}

export default Settings;