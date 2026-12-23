import type { ReactNode } from "react";
import { useMe } from "@/features/auth/hooks/useMe";
import type { User } from "@/features/auth/types";
import { ErrorState } from "./ErrorState";
import { LoadingSpinner } from "./LoadingSpinner";

/** Chờ biết người dùng là ai trước khi quyết định điều hướng, để F5 không nháy trang login. */
export function SessionGate({ children }: { children: (user: User | null) => ReactNode }) {
  const me = useMe();
  if (me.data !== undefined) return children(me.data);
  if (me.isError) return <ErrorState message={me.error.message} onRetry={() => void me.refetch()} />;
  return <LoadingSpinner className="min-h-[60vh]" />;
}
