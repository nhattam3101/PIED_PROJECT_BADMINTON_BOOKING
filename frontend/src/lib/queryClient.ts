import { QueryClient } from "@tanstack/react-query";
import { toApiError } from "@/lib/api-error";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: true,
      // Lỗi 4xx (kể cả 429) gọi lại cũng vậy: không tự retry.
      retry: (failures, error) => {
        const status = toApiError(error).status;
        return failures < 1 && !(status && status < 500);
      },
      staleTime: 5 * 60 * 1000, // 5 phút
    },
  },
});
