import { Navigate, useSearchParams } from "react-router-dom";

import { destinationFor } from "@/features/auth/redirect";
import { SessionGate } from "./SessionGate";

/** Trang chỉ cho khách. Đây cũng là nơi duy nhất điều hướng sau khi đăng nhập. */
export function GuestRoute({ children }: { children: React.ReactNode }) {
  const [params] = useSearchParams();

  return (
    <SessionGate>
      {(user) => (user ? <Navigate to={destinationFor(params.get("next"), user.roles)} replace /> : children)}
    </SessionGate>
  );
}
