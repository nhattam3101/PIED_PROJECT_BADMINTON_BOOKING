import axios, { isCancel, type InternalAxiosRequestConfig } from "axios";
import { toast } from "sonner";

import { useAuthStore } from "@/features/auth/store";
import { toApiError } from "@/lib/api-error";

// Token nằm trong cookie HttpOnly: trình duyệt tự gửi, FE không đọc và không gắn header.
const config = { baseURL: "/api/v1", timeout: 15_000, withCredentials: true };

export const apiClient = axios.create(config);

// Không có interceptor. Chỉ dùng bên trong lock: nếu đi qua apiClient sẽ đệ quy hoặc tự khóa.
const sessionClient = axios.create(config);

async function renewSession() {
  // Cookie đã còn hạn nghĩa là tab khác vừa refresh. Refresh token chỉ dùng được một lần.
  try {
    await sessionClient.get("/auth/me");
    return;
  } catch (error) {
    if (toApiError(error).status !== 401) throw error;
  }
  await sessionClient.post("/auth/refresh");
}

let refreshing: Promise<unknown> | null = null;

function refreshSession() {
  // shortcut: không có Web Locks (HTTP qua IP LAN) thì chỉ chống trùng trong một tab.
  refreshing ??= (
    navigator.locks ? navigator.locks.request("rallyhub-auth-refresh", renewSession) : renewSession()
  ).finally(() => {
    refreshing = null;
  });
  return refreshing;
}

type RetryableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

apiClient.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    if (isCancel(error)) return Promise.reject(error);

    const request = error.config as RetryableConfig | undefined;
    let apiError = toApiError(error);
    let sessionExpired = false;

    if (apiError.code === "Auth.Unauthorized" && request && !request._retry) {
      request._retry = true;
      try {
        await refreshSession();
        return apiClient(request); // lỗi của lần retry đã được chính interceptor này xử lý
      } catch (refreshError) {
        apiError = toApiError(refreshError);
        sessionExpired = apiError.status === 401;
      }
    }

    // /auth/me trả 401 chỉ có nghĩa là khách: không toast, không chuyển trang.
    if (request?.url === "/auth/me" && apiError.status === 401) {
      useAuthStore.getState().logout();
    } else if (sessionExpired) {
      useAuthStore.getState().logout();
      toast.error(apiError.message, { id: "session-expired" });
      window.location.href = "/login";
    } else if (request?.url !== "/auth/logout") {
      toast.error(apiError.message); // useLogout tự toast
    }

    return Promise.reject(apiError);
  },
);
