export const API_ENDPOINTS = {
  /**
   * Auth endpoints - Dùng trong auth/services.ts.
   * - LOGIN: POST /auth/login (authService.login)
   * - REGISTER: POST /auth/register (authService.register)
   * - LOGOUT: POST /auth/logout (authService.logout)
   */
  AUTH: {
    LOGIN: "/User/Login",
    REGISTER: "/User/Register",
    LOGOUT: "/User/Logout",
    VERIFY_OTP: "/User/Verify-otp",
  },
  /**
   * User endpoints.
   * - ME: Lấy thông tin user hiện tại (từ JWT)
   * - PROFILE: Update profile user hiện tại
   */
  USER: {
    ME: "/User/Me",
    PROFILE: "/User/Profile",
  },
} as const;

/**
 * React Query keys - Dùng cho cache invalidation và query identification.
 * Mỗi key tương ứng với 1 data entity/collection.
 */
export const QUERY_KEYS = {
  ME: ["me"] as const, // User profile hiện tại
} as const;
