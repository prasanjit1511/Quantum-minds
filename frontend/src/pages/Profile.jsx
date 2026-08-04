import { useState } from "react";
import {
  FaUserCircle,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaBriefcase,
  FaGraduationCap,
  FaCalendarAlt,
  FaEdit,
  FaCheckCircle,
  FaSave,
} from "react-icons/fa";

function Profile() {
  const storedUser = JSON.parse(localStorage.getItem("user")) || {};

  const [name, setName] = useState(storedUser.name || "Active User");
  const [email, setEmail] = useState(storedUser.email || "user@qpilot.ai");
  const [phone, setPhone] = useState("+880 1700-000000");
  const [location, setLocation] = useState("Dhaka, Bangladesh");
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const roleData = {
    admin: {
      title: "System Administrator",
      experience: "5+ Years",
      accuracy: "99%",
      solved: "1500+",
      team: "25",
      performance: "5.0",
    },
    supervisor: {
      title: "Supervisor",
      experience: "3+ Years",
      accuracy: "98%",
      solved: "950+",
      team: "12",
      performance: "4.9",
    },
    associate: {
      title: "Associate",
      experience: "1+ Years",
      accuracy: "96%",
      solved: "450+",
      team: "—",
      performance: "4.7",
    },
  };

  const userRole = storedUser.role?.toLowerCase() || "associate";
  const data = roleData[userRole] || roleData.associate;

  const handleSave = (e) => {
    e.preventDefault();
    const updatedUser = { ...storedUser, name, email };
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setIsEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 space-y-8">
        {/* Header Title */}
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-extrabold text-cyan-400">User Profile</h1>
          {saved && (
            <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-4 py-2 rounded-xl flex items-center gap-2 text-xs font-mono">
              <FaCheckCircle /> Profile Updated Successfully!
            </div>
          )}
        </div>

        {/* Profile Header Banner */}
        <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 rounded-3xl p-8 md:p-10 shadow-xl">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-32 h-32 md:w-36 md:h-36 rounded-full bg-white/20 flex items-center justify-center border-4 border-white/20 shadow-2xl flex-shrink-0">
              <FaUserCircle className="text-8xl text-white" />
            </div>

            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold">{name}</h1>
              <p className="text-cyan-100 text-base md:text-lg mt-2 capitalize font-mono">
                {data.title} • QPilot AI Engine
              </p>

              <button
                onClick={() => setIsEditing(!isEditing)}
                className="mt-5 inline-flex items-center gap-2 bg-white text-slate-900 px-6 py-2.5 rounded-xl font-bold text-xs hover:bg-slate-100 transition shadow-lg hover:scale-105"
              >
                <FaEdit /> {isEditing ? "Close Editor" : "Edit Profile"}
              </button>
            </div>
          </div>
        </div>

        {/* Edit Form Section */}
        {isEditing && (
          <form
            onSubmit={handleSave}
            className="bg-slate-900 border border-cyan-500/30 rounded-3xl p-6 md:p-8 space-y-6 shadow-2xl animate-fade-in"
          >
            <h2 className="text-xl font-bold text-cyan-400 flex items-center gap-2">
              <FaEdit /> Edit Identity Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
              <div>
                <label className="text-slate-400 font-mono mb-2 block">FULL NAME</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="text-slate-400 font-mono mb-2 block">EMAIL ADDRESS</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="text-slate-400 font-mono mb-2 block">PHONE NUMBER</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="text-slate-400 font-mono mb-2 block">LOCATION</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white outline-none focus:border-cyan-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-extrabold px-6 py-3 rounded-xl text-xs flex items-center gap-2 transition"
            >
              <FaSave /> Save Changes
            </button>
          </form>
        )}

        {/* Info Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Personal Info */}
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-xl space-y-6">
            <h2 className="text-2xl font-bold text-cyan-400">Personal Information</h2>

            <div className="space-y-4 text-sm text-slate-200">
              <div className="flex items-center gap-4">
                <FaEnvelope className="text-cyan-400 text-lg" />
                <span>{email}</span>
              </div>

              <div className="flex items-center gap-4">
                <FaPhone className="text-cyan-400 text-lg" />
                <span>{phone}</span>
              </div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-cyan-400 text-lg" />
                <span>{location}</span>
              </div>

              <div className="flex items-center gap-4">
                <FaCalendarAlt className="text-cyan-400 text-lg" />
                <span>Joined July 2026</span>
              </div>
            </div>
          </div>

          {/* Professional Info */}
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-xl space-y-6">
            <h2 className="text-2xl font-bold text-cyan-400">Professional Information</h2>

            <div className="space-y-4 text-sm text-slate-200">
              <div className="flex items-center gap-4">
                <FaBriefcase className="text-cyan-400 text-lg" />
                <span>Designation: {data.title}</span>
              </div>

              <div className="flex items-center gap-4">
                <FaGraduationCap className="text-cyan-400 text-lg" />
                <span>B.Sc in Computer Science & Engineering</span>
              </div>

              <div className="flex items-center gap-4">
                <FaBriefcase className="text-cyan-400 text-lg" />
                <span>Platform: QPilot AI Real-Time Copilot</span>
              </div>

              <div className="flex items-center gap-4">
                <FaBriefcase className="text-cyan-400 text-lg" />
                <span>Experience: {data.experience}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Performance Metrics Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-slate-900 rounded-2xl p-6 text-center border border-slate-800 shadow-lg">
            <h2 className="text-3xl md:text-4xl font-extrabold text-cyan-400">{data.accuracy}</h2>
            <p className="text-slate-400 text-xs mt-2 uppercase font-mono">Accuracy</p>
          </div>

          <div className="bg-slate-900 rounded-2xl p-6 text-center border border-slate-800 shadow-lg">
            <h2 className="text-3xl md:text-4xl font-extrabold text-emerald-400">{data.solved}</h2>
            <p className="text-slate-400 text-xs mt-2 uppercase font-mono">Cases Solved</p>
          </div>

          <div className="bg-slate-900 rounded-2xl p-6 text-center border border-slate-800 shadow-lg">
            <h2 className="text-3xl md:text-4xl font-extrabold text-amber-400">{data.team}</h2>
            <p className="text-slate-400 text-xs mt-2 uppercase font-mono">Team Members</p>
          </div>

          <div className="bg-slate-900 rounded-2xl p-6 text-center border border-slate-800 shadow-lg">
            <h2 className="text-3xl md:text-4xl font-extrabold text-purple-400">{data.performance}</h2>
            <p className="text-slate-400 text-xs mt-2 uppercase font-mono">Performance</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;