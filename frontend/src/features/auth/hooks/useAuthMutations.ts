import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { ApiError } from "@/lib/api-error";
import { QUERY_KEYS } from "@/shared/constants";
import { clearPending } from "../pending";
import { authService } from "../services";
import type { LoginInput, RegisterInput, User, VerifyInput } from "../types";

// gcTime: 0 để password không nằm lại trong mutation cache.
const sensitive = { gcTime: 0 };

/** Đăng nhập, đăng ký và Google dùng chung key để không gửi chồng nhau. */
const SUBMIT = ["auth-submit"];

/** Đọc thẳng từ mutation cache: callback của Google có thể đến trước khi React render lại. */
export function useIsSubmitting() {
  const client = useQueryClient();
  return () => client.isMutating({ mutationKey: SUBMIT }) > 0;
}

/** Ghi user mới vào cache; GuestRoute thấy user sẽ tự điều hướng. */
function useSignedIn() {
  const client = useQueryClient();
  return async (user: User) => {
    await client.cancelQueries({ queryKey: QUERY_KEYS.ME });
    client.removeQueries({ predicate: (query) => query.queryKey[0] !== QUERY_KEYS.ME[0] });
    client.setQueryData(QUERY_KEYS.ME, user);
  };
}

export function useLogin() {
  const signedIn = useSignedIn();
  return useMutation<User, ApiError, LoginInput>({
    ...sensitive,
    mutationKey: SUBMIT,
    mutationFn: authService.login,
    onSuccess: signedIn,
  });
}

/** idToken không được nằm lại trong mutation cache. */
export function useGoogleLogin() {
  const signedIn = useSignedIn();
  return useMutation<User, ApiError, string>({
    ...sensitive,
    mutationKey: SUBMIT,
    mutationFn: authService.google,
    onSuccess: signedIn,
  });
}

export function useVerifyEmail() {
  const signedIn = useSignedIn();
  return useMutation<User, ApiError, VerifyInput>({
    ...sensitive,
    mutationFn: authService.verifyEmail,
    onSuccess: (user) => {
      clearPending();
      return signedIn(user);
    },
  });
}

export function useRegister() {
  return useMutation<void, ApiError, RegisterInput>({
    ...sensitive,
    mutationKey: SUBMIT,
    mutationFn: authService.register,
  });
}

export function useResendCode() {
  return useMutation<void, ApiError, string>({ mutationFn: authService.resend });
}

export function useLogout() {
  const client = useQueryClient();
  return useMutation<void, ApiError, void>({
    mutationFn: authService.logout,
    onSuccess: () => {
      // Tải lại để xóa sạch bộ nhớ; không để guard kịp gắn ?next= của trang vừa rời.
      client.clear();
      window.location.replace("/login");
    },
    // Không xóa được cookie HttpOnly từ FE: lỗi thì giữ phiên và báo.
    onError: (error) => toast.error(error.message, { id: "logout" }),
  });
}
