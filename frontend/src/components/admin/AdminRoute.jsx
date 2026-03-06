import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const AdminRoute = () => {
  const { isAuthenticated, isAdminView } = useAuth();
  if (!isAuthenticated) return <Navigate to="/admin/login" replace />;
  return isAdminView ? <Outlet /> : <Navigate to="/" replace />;
};

export default AdminRoute;
