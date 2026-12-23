import axios, { isCancel, type InternalAxiosRequestConfig } from "axios";

import { toApiError, type ApiError } from "@/lib/api-error";

// Token nằm trong cookie HttpOnly: trình duyệt tự gửi, FE không đọc và không gắn header.
const config = { baseURL: "/api/v1", timeout: 15_000, withCredentials: true };

export const apiClient = axios.create(config);

/**
 * Không refresh. Mọi request chạy bên trong `withSessionLock` PHẢI dùng client này:
 * đi qua apiClient, 401 sẽ đòi lại chính lock đang giữ và treo.
 */
export const sessionClient = axios.create(config);
sessionClient.interceptors.response.use(
  (response) => response.data,
  (error) => Promise.reject(toApiError(error)),
);

let tail: Promise<unknown> = Promise.resolve();

/** Một lock cho mọi thao tác ghi cookie phiên: refresh, login, verify, logout. */
export function withSessionLock<T>(task: () => Promise<T>): Promise<T> {
  if (navigator.locks) return navigator.locks.request("rallyhub-auth-refresh", task) as Promise<T>;
  // shortcut: không có Web Locks (HTTP qua IP LAN) thì chỉ xếp hàng trong một tab.
  const run = tail.then(task);
  tail = run.catch(() => {});
  return run;
}

let onSessionEnd: (error: ApiError) => void = () => {};

/** App đăng ký lúc khởi động. Được gọi khi refresh bị từ chối, kể cả với khách. */
export function setOnSessionEnd(callback: typeof onSessionEnd) {
  onSessionEnd = callback;
}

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
  refreshing ??= withSessionLock(renewSession).finally(() => {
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

    if (apiError.code === "Auth.Unauthorized" && request && !request._retry) {
      request._retry = true;
      try {
        await refreshSession();
        return apiClient(request); // lỗi của lần retry đã được chính interceptor này xử lý
      } catch (refreshError) {
        apiError = toApiError(refreshError);
        if (apiError.status === 401) onSessionEnd(apiError);
      }
    }

    return Promise.reject(apiError);
  },
);
