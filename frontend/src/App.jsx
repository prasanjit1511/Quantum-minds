import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

import AdminDashboard from "./pages/admin/AdminDashboard";
import SupervisorDashboard from "./pages/supervisor/SupervisorDashboard";
import AssociateDashboard from "./pages/associate/AssociateDashboard";

import Analytics from "./pages/Analytics";
import Supervisor from "./pages/Supervisor";
import Associates from "./pages/Associates"; // ✅ FIXED: Correct relative import path
import Assistant from "./pages/Assistant";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Transcripts from "./pages/Transcripts";
import VideoCall from "./pages/VideoCall";

import DashboardLayout from "./layouts/DashboardLayout";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* ADMIN */}
      <Route
        element={
          <ProtectedRoute role="admin">
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/analytics" element={<Analytics />} />
        <Route path="/admin/supervisor" element={<Supervisor />} />
        <Route path="/admin/assistant" element={<Assistant />} />
        <Route path="/admin/transcripts" element={<Transcripts />} />
        <Route path="/admin/profile" element={<Profile />} />
        <Route path="/admin/settings" element={<Settings />} />
      </Route>

      {/* SUPERVISOR */}
      <Route
        element={
          <ProtectedRoute role="supervisor">
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/supervisor/dashboard" element={<SupervisorDashboard />} />
        <Route path="/supervisor/analytics" element={<Analytics />} />
        <Route path="/supervisor/associates" element={<Associates />} />
        <Route path="/supervisor/assistant" element={<Assistant />} />
        <Route path="/supervisor/transcripts" element={<Transcripts />} />
        <Route path="/supervisor/profile" element={<Profile />} />
        <Route path="/supervisor/settings" element={<Settings />} />
      </Route>

      {/* ASSOCIATE */}
      <Route
        element={
          <ProtectedRoute role="associate">
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/associate/dashboard" element={<AssociateDashboard />} />
        <Route path="/associate/assistant" element={<Assistant />} />
        <Route path="/associate/transcripts" element={<Transcripts />} />
        <Route path="/associate/profile" element={<Profile />} />
        <Route path="/associate/settings" element={<Settings />} />
      </Route>

      <Route path="/video-call" element={<VideoCall />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;