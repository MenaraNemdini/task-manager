import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

function ProtectedRoute() {
  const session = useAuthStore((state) => state.session);
  const location = useLocation();

  // Not logged in: send them to /login, remembering where they wanted to go
  if (!session) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  // Logged in: show whichever page is inside this route
  return <Outlet />;
}

export default ProtectedRoute;