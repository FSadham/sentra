import { Navigate, Outlet } from "react-router";
import { useSelector } from "react-redux";


export default function ProtectRoute({allowedRoles}) {
  const { accessToken , role } = useSelector((state) => state.auth.userInfo);
  if (!accessToken) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/forbiden" replace />;
  }

  return <Outlet />;
}