import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LoadingSpinner from "./LoadingSpinner";

// Wrap any page that requires login with <ProtectedRoute>...</ProtectedRoute>.
// Pass adminOnly to also require the admin role.
// NOTE: this is a UX convenience only. The real security boundary is the
// `protect` / `authorize` middleware on the Express server.
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth();

  if (loading) return <LoadingSpinner />;

  if (!user) return <Navigate to="/login" replace />;

  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;
