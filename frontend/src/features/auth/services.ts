import { apiClient, sessionClient, withSessionLock } from "@/lib/axios";
import type { LoginInput, RegisterInput, User, VerifyInput } from "./types";

// Request ghi cookie phiên chạy trong lock và dùng sessionClient (không refresh).
export const authService = {
  me: () => apiClient.get<never, User>("/auth/me"),
  register: (body: RegisterInput) => apiClient.post<never, void>("/auth/register", body),
  resend: (email: string) => apiClient.post<never, void>("/auth/resend-verification", { email }),
  login: (body: LoginInput) => withSessionLock(() => sessionClient.post<never, User>("/auth/login", body)),
  google: (idToken: string) => withSessionLock(() => sessionClient.post<never, User>("/auth/google", { idToken })),
  verifyEmail: (body: VerifyInput) =>
    withSessionLock(() => sessionClient.post<never, User>("/auth/verify-email", body)),
  logout: () => withSessionLock(() => sessionClient.post<never, void>("/auth/logout")),
};
