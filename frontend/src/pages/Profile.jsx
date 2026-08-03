import {
  FaUserCircle,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaBriefcase,
  FaGraduationCap,
  FaCalendarAlt,
  FaEdit,
} from "react-icons/fa";

function Profile() {
  const user =
    JSON.parse(localStorage.getItem("user")) || {};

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

  const data = roleData[user.role] || roleData.associate;

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-6 py-8">

        <h1 className="text-4xl font-bold text-cyan-400 mb-8">
          Profile
        </h1>

        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 rounded-3xl p-10 shadow-xl">

          <div className="flex flex-col md:flex-row items-center gap-8">

            <div className="w-36 h-36 rounded-full bg-white/20 flex items-center justify-center">

              <FaUserCircle className="text-8xl text-white" />

            </div>

            <div className="flex-1">

              <h1 className="text-4xl font-bold">
                {user.name}
              </h1>

              <p className="text-cyan-100 text-lg mt-2 capitalize">
                {data.title} • QPilot AI
              </p>

              <button className="mt-6 flex items-center gap-2 bg-white text-slate-900 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">

                <FaEdit />

                Edit Profile

              </button>

            </div>

          </div>

        </div>

        {/* Info */}
        <div className="grid lg:grid-cols-2 gap-8 mt-10">

          {/* Personal */}
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800">

            <h2 className="text-2xl font-bold text-cyan-400 mb-6">
              Personal Information
            </h2>

            <div className="space-y-5">

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-cyan-400" />
                <span>{user.email}</span>
              </div>

              <div className="flex items-center gap-4">
                <FaPhone className="text-cyan-400" />
                <span>+8801700000000</span>
              </div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-cyan-400" />
                <span>Dhaka, Bangladesh</span>
              </div>

              <div className="flex items-center gap-4">
                <FaCalendarAlt className="text-cyan-400" />
                <span>Joined July 2026</span>
              </div>

            </div>

          </div>

          {/* Professional */}
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800">

            <h2 className="text-2xl font-bold text-cyan-400 mb-6">
              Professional Information
            </h2>

            <div className="space-y-5">

              <div className="flex items-center gap-4">
                <FaBriefcase className="text-cyan-400" />
                <span>{data.title}</span>
              </div>

              <div className="flex items-center gap-4">
                <FaGraduationCap className="text-cyan-400" />
                <span>B.Sc in Computer Science & Engineering</span>
              </div>

              <div className="flex items-center gap-4">
                <FaBriefcase className="text-cyan-400" />
                <span>QPilot AI Platform</span>
              </div>

              <div className="flex items-center gap-4">
                <FaBriefcase className="text-cyan-400" />
                <span>Experience : {data.experience}</span>
              </div>

            </div>

          </div>

        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mt-10">

          <div className="bg-slate-900 rounded-2xl p-6 text-center border border-slate-800">

            <h2 className="text-4xl font-bold text-cyan-400">
              {data.accuracy}
            </h2>

            <p className="text-slate-400 mt-2">
              Accuracy
            </p>

          </div>

          <div className="bg-slate-900 rounded-2xl p-6 text-center border border-slate-800">

            <h2 className="text-4xl font-bold text-green-400">
              {data.solved}
            </h2>

            <p className="text-slate-400 mt-2">
              Cases Solved
            </p>

          </div>

          <div className="bg-slate-900 rounded-2xl p-6 text-center border border-slate-800">

            <h2 className="text-4xl font-bold text-yellow-400">
              {data.team}
            </h2>

            <p className="text-slate-400 mt-2">
              Team Members
            </p>

          </div>

          <div className="bg-slate-900 rounded-2xl p-6 text-center border border-slate-800">

            <h2 className="text-4xl font-bold text-pink-400">
              {data.performance}
            </h2>

            <p className="text-slate-400 mt-2">
              Performance
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;