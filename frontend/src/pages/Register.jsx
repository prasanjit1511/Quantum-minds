import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  FaRobot,
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowLeft,
} from "react-icons/fa";

function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "associate",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await axios.post("http://localhost:5000/api/auth/register", form);
      alert("Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-950 overflow-hidden flex items-center justify-center px-4">
      <button
        onClick={() => navigate("/")}
        className="absolute top-8 left-8 flex items-center gap-2 px-5 py-3 rounded-xl border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white transition"
      >
        <FaArrowLeft /> Home
      </button>

      <div className="w-full max-w-lg">
        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 shadow-2xl">
          <div className="text-center">
            <div className="w-20 h-20 rounded-full mx-auto bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center">
              <FaRobot className="text-4xl text-white" />
            </div>

            <h1 className="mt-4 text-4xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Register
            </h1>
          </div>

          {error && (
            <div className="mt-4 p-3 bg-red-500/10 border border-red-500/40 text-red-400 text-xs rounded-xl text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4 mt-6">
            <div>
              <label className="text-slate-300 text-xs">Full Name</label>
              <div className="mt-1 flex items-center rounded-xl border border-slate-700 bg-slate-800/70 px-4">
                <FaUser className="text-cyan-400" />
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Enter Full Name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full bg-transparent px-4 py-3 text-white outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-slate-300 text-xs">Email</label>
              <div className="mt-1 flex items-center rounded-xl border border-slate-700 bg-slate-800/70 px-4">
                <FaEnvelope className="text-cyan-400" />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Enter Email"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full bg-transparent px-4 py-3 text-white outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-slate-300 text-xs">Password</label>
              <div className="mt-1 flex items-center rounded-xl border border-slate-700 bg-slate-800/70 px-4">
                <FaLock className="text-cyan-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  placeholder="Password"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full bg-transparent px-4 py-3 text-white outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <div>
              <label className="text-slate-300 text-xs">Select Role</label>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none"
              >
                <option value="associate">Associate / Agent</option>
                <option value="supervisor">Supervisor</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-bold text-lg hover:scale-105 transition disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create Account"}
            </button>
          </form>

          <div className="text-center mt-6 text-slate-400 text-sm">
            Already have an account?
            <Link to="/login" className="text-cyan-400 ml-2">
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;