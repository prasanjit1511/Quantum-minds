import { useState } from "react";
import {
  FaMoon,
  FaBell,
  FaGlobe,
  FaMicrophone,
  FaRobot,
  FaLock,
  FaUserCog,
  FaSave,
  FaKey,
  FaSlidersH,
  FaCheckCircle,
} from "react-icons/fa";

function Settings() {
  // System & AI States
  const [theme, setTheme] = useState("Dark Theme");
  const [language, setLanguage] = useState("English");
  const [apiKey, setApiKey] = useState("***********************************");
  const [latencyThreshold, setLatencyThreshold] = useState("1.5");

  // Toggle States
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    sound: true,
  });

  const [voiceSettings, setVoiceSettings] = useState({
    assistant: true,
    recognition: true,
  });

  const [aiSettings, setAiSettings] = useState({
    suggestions: true,
    autoResponse: false,
    autoEscalate: true,
  });

  // Security & Profile States
  const [passwords, setPasswords] = useState({
    current: "",
    newPass: "",
    confirm: "",
  });

  const [account, setAccount] = useState({
    fullName: "Active Agent",
    email: "agent@qpilot.ai",
    phone: "+880 1700 000000",
    department: "Customer Support",
  });

  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setPasswords({ current: "", newPass: "", confirm: "" });
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-6 py-6 text-white space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-extrabold text-cyan-400 flex items-center gap-3">
          <FaSlidersH /> System Settings
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Configure AI model parameters, security, language, and alert preferences.
        </p>
      </div>

      {saved && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-xl flex items-center gap-3 text-xs font-mono animate-fade-in">
          <FaCheckCircle size={18} /> Settings successfully updated and saved!
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        {/* Settings Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Gemini AI & Model Engine */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-3 mb-3">
              <FaRobot className="text-purple-400 text-2xl" />
              <h2 className="text-2xl font-bold">Gemini AI Engine</h2>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-slate-400 flex items-center gap-2">
                <FaKey /> GEMINI API KEY
              </label>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs text-white outline-none focus:border-cyan-500 font-mono"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-slate-400">SPEECH DEBOUNCE LATENCY</label>
              <select
                value={latencyThreshold}
                onChange={(e) => setLatencyThreshold(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs text-white outline-none focus:border-cyan-500"
              >
                <option value="1.0">1.0s (Ultra Low Latency)</option>
                <option value="1.5">1.5s (Balanced Recommended)</option>
                <option value="2.0">2.0s (High Accuracy)</option>
              </select>
            </div>

            <div className="space-y-3 pt-2 text-xs">
              <label className="flex justify-between items-center cursor-pointer">
                <span>Smart AI Suggestions</span>
                <input
                  type="checkbox"
                  checked={aiSettings.suggestions}
                  onChange={(e) => setAiSettings({ ...aiSettings, suggestions: e.target.checked })}
                  className="w-4 h-4 accent-cyan-500"
                />
              </label>

              <label className="flex justify-between items-center cursor-pointer">
                <span>Auto Escalation on High Risk</span>
                <input
                  type="checkbox"
                  checked={aiSettings.autoEscalate}
                  onChange={(e) => setAiSettings({ ...aiSettings, autoEscalate: e.target.checked })}
                  className="w-4 h-4 accent-cyan-500"
                />
              </label>
            </div>
          </div>

          {/* Theme & Language */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <FaMoon className="text-yellow-400 text-2xl" />
                <h2 className="text-2xl font-bold">Theme</h2>
              </div>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs outline-none focus:border-cyan-500"
              >
                <option>Dark Theme</option>
                <option>Light Theme</option>
                <option>System Default</option>
              </select>
            </div>

            <div className="pt-4 border-t border-slate-800">
              <div className="flex items-center gap-3 mb-4">
                <FaGlobe className="text-green-400 text-2xl" />
                <h2 className="text-2xl font-bold">Language</h2>
              </div>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs outline-none focus:border-cyan-500"
              >
                <option>English</option>
                <option>বাংলা</option>
                <option>Hindi</option>
              </select>
            </div>
          </div>

          {/* Voice Settings */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-5">
              <FaMicrophone className="text-pink-400 text-2xl" />
              <h2 className="text-2xl font-bold">Voice Settings</h2>
            </div>

            <div className="space-y-4 text-xs">
              <label className="flex justify-between items-center cursor-pointer">
                <span>Voice Assistant Streaming</span>
                <input
                  type="checkbox"
                  checked={voiceSettings.assistant}
                  onChange={(e) => setVoiceSettings({ ...voiceSettings, assistant: e.target.checked })}
                  className="w-4 h-4 accent-cyan-500"
                />
              </label>

              <label className="flex justify-between items-center cursor-pointer">
                <span>Continuous Speech Recognition</span>
                <input
                  type="checkbox"
                  checked={voiceSettings.recognition}
                  onChange={(e) => setVoiceSettings({ ...voiceSettings, recognition: e.target.checked })}
                  className="w-4 h-4 accent-cyan-500"
                />
              </label>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-5">
              <FaBell className="text-cyan-400 text-2xl" />
              <h2 className="text-2xl font-bold">Notifications</h2>
            </div>

            <div className="space-y-4 text-xs">
              <label className="flex justify-between items-center cursor-pointer">
                <span>Email Alerts</span>
                <input
                  type="checkbox"
                  checked={notifications.email}
                  onChange={(e) => setNotifications({ ...notifications, email: e.target.checked })}
                  className="w-4 h-4 accent-cyan-500"
                />
              </label>

              <label className="flex justify-between items-center cursor-pointer">
                <span>Push Notifications</span>
                <input
                  type="checkbox"
                  checked={notifications.push}
                  onChange={(e) => setNotifications({ ...notifications, push: e.target.checked })}
                  className="w-4 h-4 accent-cyan-500"
                />
              </label>

              <label className="flex justify-between items-center cursor-pointer">
                <span>Audio Alert Sound</span>
                <input
                  type="checkbox"
                  checked={notifications.sound}
                  onChange={(e) => setNotifications({ ...notifications, sound: e.target.checked })}
                  className="w-4 h-4 accent-cyan-500"
                />
              </label>
            </div>
          </div>

          {/* Security */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <FaLock className="text-red-400 text-2xl" />
              <h2 className="text-2xl font-bold">Security</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <input
                type="password"
                placeholder="Current Password"
                value={passwords.current}
                onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs outline-none focus:border-cyan-500"
              />

              <input
                type="password"
                placeholder="New Password"
                value={passwords.newPass}
                onChange={(e) => setPasswords({ ...passwords, newPass: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs outline-none focus:border-cyan-500"
              />

              <input
                type="password"
                placeholder="Confirm Password"
                value={passwords.confirm}
                onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs outline-none focus:border-cyan-500"
              />
            </div>
          </div>
        </div>

        {/* Account Settings */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center gap-3 mb-5">
            <FaUserCog className="text-cyan-400 text-2xl" />
            <h2 className="text-2xl font-bold">Account Info</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5 text-xs">
            <input
              type="text"
              placeholder="Full Name"
              value={account.fullName}
              onChange={(e) => setAccount({ ...account, fullName: e.target.value })}
              className="bg-slate-800 border border-slate-700 rounded-xl p-3 outline-none focus:border-cyan-500"
            />

            <input
              type="email"
              placeholder="Email Address"
              value={account.email}
              onChange={(e) => setAccount({ ...account, email: e.target.value })}
              className="bg-slate-800 border border-slate-700 rounded-xl p-3 outline-none focus:border-cyan-500"
            />

            <input
              type="text"
              placeholder="Phone Number"
              value={account.phone}
              onChange={(e) => setAccount({ ...account, phone: e.target.value })}
              className="bg-slate-800 border border-slate-700 rounded-xl p-3 outline-none focus:border-cyan-500"
            />

            <input
              type="text"
              placeholder="Department"
              value={account.department}
              onChange={(e) => setAccount({ ...account, department: e.target.value })}
              className="bg-slate-800 border border-slate-700 rounded-xl p-3 outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-3 px-8 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition font-bold text-xs text-white shadow-lg hover:scale-105"
          >
            <FaSave />
            Save Preferences
          </button>
        </div>
      </form>
    </div>
  );
}

export default Settings;