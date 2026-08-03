import { useState } from "react";
import { Link as ScrollLink } from "react-scroll";
import { Link as RouterLink } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", to: "home" },
    { name: "About", to: "about" },
    { name: "Features", to: "features" },
    { name: "Architecture", to: "architecture" },
    { name: "Workflow", to: "workflow" },
    { name: "Statistics", to: "stats" },
    { name: "Team", to: "team" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 lg:px-8 py-5">

        {/* Logo */}
        <ScrollLink
          to="home"
          smooth
          duration={500}
          offset={-80}
          className="cursor-pointer"
        >
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Quantum Minds
            </h1>

            <p className="text-xs text-slate-400 mt-1">
              Listen • Think • Guide • Learn
            </p>
          </div>
        </ScrollLink>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex items-center gap-8 text-slate-300">

          {navItems.map((item) => (
            <li key={item.to}>
              <ScrollLink
                to={item.to}
                smooth
                duration={500}
                offset={-80}
                spy
                activeClass="text-cyan-400"
                className="cursor-pointer hover:text-cyan-400 transition-all duration-300"
              >
                {item.name}
              </ScrollLink>
            </li>
          ))}

        </ul>

        {/* Right Buttons */}
        <div className="hidden md:flex items-center gap-4">

          {/* Login */}
          <RouterLink to="/login">
            <button className="px-6 py-3 rounded-xl border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white transition-all duration-300">
              Login
            </button>
          </RouterLink>

          {/* Register */}
          <RouterLink to="/register">
            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:opacity-90 transition-all duration-300">
              Register
            </button>
          </RouterLink>

        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-3xl text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800">

          {navItems.map((item) => (
            <ScrollLink
              key={item.to}
              to={item.to}
              smooth
              duration={500}
              offset={-80}
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-4 text-slate-300 hover:bg-slate-800 hover:text-cyan-400 cursor-pointer transition"
            >
              {item.name}
            </ScrollLink>
          ))}

          <div className="p-4 space-y-3">

            {/* Login */}
            <RouterLink to="/login">
              <button
                onClick={() => setMenuOpen(false)}
                className="w-full border border-cyan-500 text-cyan-400 py-3 rounded-xl hover:bg-cyan-500 hover:text-white transition-all duration-300"
              >
                Login
              </button>
            </RouterLink>

            {/* Register */}
            <RouterLink to="/register">
              <button
                onClick={() => setMenuOpen(false)}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 rounded-xl hover:opacity-90 transition-all duration-300"
              >
                Register
              </button>
            </RouterLink>

          </div>

        </div>
      )}

    </nav>
  );
}

export default Navbar;