import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaEnvelope, FaKey, FaLock, FaArrowLeft, FaRobot } from "react-icons/fa";

function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/auth/forgot-password", { email });
      setMessage(`Reset code generated! (Demo OTP: ${res.data.otpDemo})`);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to send reset code.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/auth/reset-password", {
        email,
        otp,
        newPassword,
      });
      alert(res.data.message);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Password reset failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 flex items-center justify-center px-4">
      <button
        onClick={() => navigate("/login")}
        className="absolute top-8 left-8 flex items-center gap-2 border border-cyan-500 text-cyan-400 px-5 py-3 rounded-xl hover:bg-cyan-500 hover:text-white transition"
      >
        <FaArrowLeft /> Back to Login
      </button>

      <div className="relative w-full max-w-md">
        <div className="bg-slate-900/80 backdrop-blur-2xl border border-slate-800 rounded-3xl shadow-2xl p-8">
          <div className="flex flex-col items-center mb-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center shadow-xl">
              <FaRobot className="text-4xl text-white" />
            </div>
            <h1 className="mt-4 text-3xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Reset Password
            </h1>
            <p className="text-slate-400 text-xs mt-1 text-center">
              {step === 1 ? "Enter your email to receive recovery OTP" : "Enter OTP and your new password"}
            </p>
          </div>

          {error && <div className="bg-red-500/10 border border-red-500/40 text-red-400 text-xs p-3 rounded-xl mb-4 text-center">{error}</div>}
          {message && <div className="bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 text-xs p-3 rounded-xl mb-4 text-center">{message}</div>}

          {step === 1 ? (
            <form onSubmit={handleSendOtp} className="space-y-5">
              <div>
                <label className="text-xs font-medium text-slate-300">Email Address</label>
                <div className="mt-2 flex items-center rounded-xl border border-slate-700 bg-slate-800/70 px-4">
                  <FaEnvelope className="text-cyan-400 text-lg" />
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent px-4 py-3.5 text-white placeholder:text-slate-500 outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl font-bold bg-cyan-600 hover:bg-cyan-500 text-white transition disabled:opacity-50"
              >
                {loading ? "Sending..." : "Send Reset Code"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <label className="text-xs font-medium text-slate-300">OTP Code</label>
                <div className="mt-1 flex items-center rounded-xl border border-slate-700 bg-slate-800/70 px-4">
                  <FaKey className="text-cyan-400" />
                  <input
                    type="text"
                    required
                    placeholder="6-digit OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full bg-transparent px-4 py-3 text-white outline-none font-mono tracking-widest"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-slate-300">New Password</label>
                <div className="mt-1 flex items-center rounded-xl border border-slate-700 bg-slate-800/70 px-4">
                  <FaLock className="text-cyan-400" />
                  <input
                    type="password"
                    required
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-transparent px-4 py-3 text-white outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition disabled:opacity-50"
              >
                {loading ? "Updating..." : "Update Password"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;