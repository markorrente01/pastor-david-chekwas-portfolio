import { Navigate, useLocation } from "react-router-dom";
import { useAdminAuth } from "../hooks/useAdminAuth";

type RequireAdminProps = {
  children: React.ReactNode;
};

export function RequireAdmin({ children }: RequireAdminProps) {
  const { status } = useAdminAuth();
  const location = useLocation();

  if (status === "loading") {
    return (
      <div className="admin-auth-loading">
        <div className="admin-auth-loading-mark">D<span>.</span></div>
        <div className="admin-auth-loading-line" />
        <p>Restoring your session...</p>
      </div>
    );
  }

  if (status === "unauthenticated") {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return children;
}
