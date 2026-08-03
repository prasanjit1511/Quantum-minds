import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, role }) {
  const { user } = useAuth();

  // Not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Admin can access every route
  if (user.role === "admin") {
    return children;
  }

  // Supervisor cannot access admin routes
  if (user.role === "supervisor") {
    if (role === "admin") {
      return <Navigate to="/supervisor/dashboard" replace />;
    }

    return children;
  }

  // Associate can access ONLY associate routes
  if (user.role === "associate") {
    if (role === "associate") {
      return children;
    }

    return <Navigate to="/associate/dashboard" replace />;
  }

  return <Navigate to="/login" replace />;
}

export default ProtectedRoute;