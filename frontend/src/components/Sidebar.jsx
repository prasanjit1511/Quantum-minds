import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  FaTimes,
  FaHome,
  FaChartBar,
  FaRobot,
  FaCog,
  FaUserCircle,
  FaFileAlt,
  FaSignOutAlt,
  FaUserTie,
  FaUsers,
} from "react-icons/fa";

function Sidebar({ open, setOpen }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const role = user?.role || "associate";

  const base =
    role === "admin"
      ? "/admin"
      : role === "supervisor"
      ? "/supervisor"
      : "/associate";

  const closeSidebar = () => {
    if (window.innerWidth < 1024 && setOpen) {
      setOpen(false);
    }
  };

  const menuClass =
    "flex items-center gap-4 px-5 py-3 rounded-xl text-slate-300 hover:bg-slate-800 hover:text-cyan-400 transition cursor-pointer";

  const activeClass =
    "flex items-center gap-4 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold cursor-pointer shadow-lg shadow-cyan-500/20";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/70 z-40 lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-72 bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="px-6 py-6 border-b border-slate-800">
          <div className="flex justify-between items-center">
            <Link to={`${base}/dashboard`} onClick={closeSidebar}>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                QPilot AI
              </h1>
              <p className="text-xs uppercase text-slate-500 mt-1 font-mono">
                {role} Panel
              </p>
            </Link>

            <button onClick={() => setOpen(false)} className="lg:hidden text-white">
              <FaTimes size={22} />
            </button>
          </div>
        </div>

        {/* MENU */}
        <nav className="flex-1 overflow-y-auto px-5 py-6 space-y-2">
          <NavLink
            to={`${base}/dashboard`}
            onClick={closeSidebar}
            className={({ isActive }) => (isActive ? activeClass : menuClass)}
          >
            <FaHome />
            Dashboard
          </NavLink>

          {/* ADMIN */}
          {role === "admin" && (
            <>
              <NavLink to="/admin/analytics" onClick={closeSidebar} className={({ isActive }) => (isActive ? activeClass : menuClass)}>
                <FaChartBar /> Analytics
              </NavLink>
              <NavLink to="/admin/supervisor" onClick={closeSidebar} className={({ isActive }) => (isActive ? activeClass : menuClass)}>
                <FaUserTie /> Supervisors
              </NavLink>
              <NavLink to="/admin/assistant" onClick={closeSidebar} className={({ isActive }) => (isActive ? activeClass : menuClass)}>
                <FaRobot /> AI Assistant
              </NavLink>
              <NavLink to="/admin/transcripts" onClick={closeSidebar} className={({ isActive }) => (isActive ? activeClass : menuClass)}>
                <FaFileAlt /> Transcripts
              </NavLink>
              <NavLink to="/admin/settings" onClick={closeSidebar} className={({ isActive }) => (isActive ? activeClass : menuClass)}>
                <FaCog /> Settings
              </NavLink>
            </>
          )}

          {/* SUPERVISOR */}
          {role === "supervisor" && (
            <>
              <NavLink to="/supervisor/analytics" onClick={closeSidebar} className={({ isActive }) => (isActive ? activeClass : menuClass)}>
                <FaChartBar /> Analytics
              </NavLink>
              <NavLink to="/supervisor/associates" onClick={closeSidebar} className={({ isActive }) => (isActive ? activeClass : menuClass)}>
                <FaUsers /> Associates
              </NavLink>
              <NavLink to="/supervisor/transcripts" onClick={closeSidebar} className={({ isActive }) => (isActive ? activeClass : menuClass)}>
                <FaFileAlt /> Transcripts
              </NavLink>
              <NavLink to="/supervisor/assistant" onClick={closeSidebar} className={({ isActive }) => (isActive ? activeClass : menuClass)}>
                <FaRobot /> AI Assistant
              </NavLink>
              <NavLink to="/supervisor/settings" onClick={closeSidebar} className={({ isActive }) => (isActive ? activeClass : menuClass)}>
                <FaCog /> Settings
              </NavLink>
            </>
          )}

          {/* ASSOCIATE */}
          {role === "associate" && (
            <>
              <NavLink to="/associate/assistant" onClick={closeSidebar} className={({ isActive }) => (isActive ? activeClass : menuClass)}>
                <FaRobot /> AI Assistant
              </NavLink>
              <NavLink to="/associate/transcripts" onClick={closeSidebar} className={({ isActive }) => (isActive ? activeClass : menuClass)}>
                <FaFileAlt /> Live Calls
              </NavLink>
              <NavLink to="/associate/settings" onClick={closeSidebar} className={({ isActive }) => (isActive ? activeClass : menuClass)}>
                <FaCog /> Settings
              </NavLink>
            </>
          )}

          {/* COMMON */}
          <NavLink to={`${base}/profile`} onClick={closeSidebar} className={({ isActive }) => (isActive ? activeClass : menuClass)}>
            <FaUserCircle /> Profile
          </NavLink>
        </nav>

        {/* Bottom Logout */}
        <div className="border-t border-slate-800 p-5">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-red-600 hover:bg-red-700 transition text-white font-bold shadow-lg"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;