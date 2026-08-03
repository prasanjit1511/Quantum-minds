import { Link, useNavigate } from "react-router-dom";
import { FaBars, FaBell, FaSearch, FaUserCircle } from "react-icons/fa";

function DashboardNavbar({ setOpen }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const role = user?.role || "associate";

  const base =
    role === "admin"
      ? "/admin"
      : role === "supervisor"
      ? "/supervisor"
      : "/associate";

  return (
    <header className="sticky top-0 z-30 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800 text-white">
      <div className="h-16 flex items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-4">
          <button onClick={() => setOpen(true)} className="lg:hidden text-2xl text-white hover:text-cyan-400">
            <FaBars />
          </button>

          <Link to={`${base}/dashboard`}>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              QPilot AI
            </h1>
          </Link>
        </div>

        <div className="hidden md:flex flex-1 max-w-lg mx-8">
          <div className="relative w-full">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search Dashboard..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2.5 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(`${base}/transcripts`)}
            className="relative w-11 h-11 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-cyan-500 transition"
          >
            <FaBell className="text-lg text-slate-300" />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full animate-ping"></span>
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
          </button>

          <button
            onClick={() => navigate(`${base}/profile`)}
            className="hidden sm:flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 hover:border-cyan-500 transition"
          >
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || role)}&background=0891b2&color=fff`}
              alt="Profile"
              className="w-10 h-10 rounded-full"
            />
            <div className="text-left">
              <h3 className="text-sm font-semibold">{user?.name || "QPilot User"}</h3>
              <p className="text-xs text-slate-400 capitalize">{role}</p>
            </div>
          </button>

          <button onClick={() => navigate(`${base}/profile`)} className="sm:hidden w-11 h-11 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center">
            <FaUserCircle className="text-2xl text-cyan-400" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default DashboardNavbar;