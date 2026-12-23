import { Navigate, useLocation } from "react-router-dom";

import { loginPath } from "@/features/auth/redirect";
import type { UserRole } from "@/shared/types";
import { SessionGate } from "./SessionGate";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

/** Chỉ để điều hướng; quyền thật do BE kiểm tra. */
export function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const { pathname, search, hash } = useLocation();

  return (
    <SessionGate>
      {(user) => {
        if (!user) return <Navigate to={loginPath(pathname + search + hash)} replace />;
        if (allowedRoles && !allowedRoles.some((role) => user.roles.includes(role))) {
          return <Navigate to="/unauthorized" replace />;
        }
        return children;
      }}
    </SessionGate>
  );
}
