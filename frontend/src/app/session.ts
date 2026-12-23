import type { QueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { createBrowserRouter } from "react-router-dom";

import { loginPath } from "@/features/auth/redirect";
import type { ApiError } from "@/lib/api-error";
import { QUERY_KEYS } from "@/shared/constants";

type Router = ReturnType<typeof createBrowserRouter>;
export type RouteHandle = { requiresAuth?: boolean } | undefined;

/** Xử lý khi refresh bị từ chối. Khách (chưa có user trong cache) thì im lặng. */
export function createSessionEndHandler(client: QueryClient, router: Router) {
  return (error: ApiError) => {
    if (!client.getQueryData(QUERY_KEYS.ME)) return;
    client.setQueryData(QUERY_KEYS.ME, null);
    client.removeQueries({ predicate: (query) => query.queryKey[0] !== QUERY_KEYS.ME[0] });
    // Trang công khai thì ở lại: chỉ bỏ user. Route cần đăng nhập đánh dấu `handle.requiresAuth`.
    const protectedPage = router.state.matches.some(({ route }) => (route.handle as RouteHandle)?.requiresAuth);
    if (!protectedPage) return;
    toast.error(error.message, { id: "session-expired" });
    const { pathname, search, hash } = router.state.location;
    void router.navigate(loginPath(pathname + search + hash), { replace: true });
  };
}
