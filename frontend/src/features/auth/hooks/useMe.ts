import { useQuery } from "@tanstack/react-query";
import { toApiError } from "@/lib/api-error";
import { QUERY_KEYS } from "@/shared/constants";
import { authService } from "../services";

/** Nguồn duy nhất về user. `null` là khách (401); lỗi mạng/5xx là `isError`. */
export function useMe() {
  return useQuery({
    queryKey: QUERY_KEYS.ME,
    queryFn: async () => {
      try {
        return await authService.me();
      } catch (error) {
        if (toApiError(error).status === 401) return null;
        throw error;
      }
    },
    // Cả `null` cũng được giữ: khách không gọi lại /auth/me mỗi lần focus.
    staleTime: 5 * 60 * 1000,
  });
}
