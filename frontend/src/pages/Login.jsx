import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FaRobot,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowLeft,
} from "react-icons/fa";
import { useAuth } from "../context/AuthContext"; // AuthContext Import

function Login() {
  const navigate = useNavigate();
  const auth = useAuth(); // Auth context integration (if exists)

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault(); // Prevents page reload
    setError("");
    setLoading(true);

    try {
      // 1. Send Login Request to Backend
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password },
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.data && res.data.token) {
        // 2. Save Token & User Info to LocalStorage
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));

        // Update AuthContext if available
        if (auth && auth.setUser) {
          auth.setUser(res.data.user);
        }

        const role = res.data.user?.role?.toLowerCase() || "associate";

        // 3. Smooth Redirect based on Role
        if (role === "admin") {
          navigate("/admin/dashboard", { replace: true });
        } else if (role === "supervisor") {
          navigate("/supervisor/dashboard", { replace: true });
        } else {
          navigate("/associate/dashboard", { replace: true });
        }
      } else {
        setError("Invalid response from server");
      }
    } catch (err) {
      console.error("Login Error:", err);
      setError(
        err.response?.data?.message || "Invalid Email or Password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 flex items-center justify-center px-4">
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-[450px] h-[450px] bg-cyan-500/20 rounded-full blur-[180px]" />
        <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-blue-600/20 rounded-full blur-[180px]" />
      </div>

      {/* Home Button */}
      <button
        type="button"
        onClick={() => navigate("/")}
        className="absolute top-8 left-8 flex items-center gap-2 border border-cyan-500 text-cyan-400 px-5 py-3 rounded-xl hover:bg-cyan-500 hover:text-white transition z-10"
      >
        <FaArrowLeft />
        Home
      </button>

      <div className="relative w-full max-w-md z-10">
        <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl p-8">
          {/* Logo */}
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 flex items-center justify-center shadow-xl">
              <FaRobot className="text-5xl text-white" />
            </div>

            <h1 className="mt-6 text-5xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              QPilot AI
            </h1>

            <p className="text-slate-400 mt-3 text-sm">
              AI Powered Customer Support Platform
            </p>
          </div>

          {/* Error Message Alert */}
          {error && (
            <div className="mt-4 p-3 bg-red-500/10 border border-red-500/40 text-red-400 text-xs rounded-xl text-center font-medium">
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-6 mt-6">
            <div>
              <label className="text-sm font-medium text-slate-300">
                Email Address
              </label>
              <div className="mt-2 flex items-center rounded-xl border border-slate-700 bg-slate-800/70 px-4 focus-within:border-cyan-500">
                <FaEnvelope className="text-cyan-400 text-lg" />
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent px-4 py-4 text-white outline-none caret-cyan-400 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-slate-300">
                Password
              </label>
              <div className="mt-2 flex items-center rounded-xl border border-slate-700 bg-slate-800/70 px-4 focus-within:border-cyan-500">
                <FaLock className="text-cyan-400 text-lg" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent px-4 py-4 text-white outline-none caret-cyan-400 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-cyan-400 transition"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <div className="flex justify-between text-sm">
              <label className="flex gap-2 items-center text-slate-400 cursor-pointer">
                <input type="checkbox" className="rounded bg-slate-800 border-slate-700" /> Remember Me
              </label>

              <Link
                to="/forgot-password"
                className="text-cyan-400 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:scale-[1.02] active:scale-95 transition shadow-xl text-white disabled:opacity-50 cursor-pointer"
            >
              {loading ? "Logging in..." : "Login →"}
            </button>
          </form>

          <div className="mt-8 text-center text-slate-400 text-sm">
            Don't have an account?
            <Link
              to="/register"
              className="ml-2 text-cyan-400 hover:text-cyan-300 font-semibold"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;