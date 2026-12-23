import { create } from "zustand";

// Bản cũ lưu token và user ở đây: xóa khỏi trình duyệt của người dùng.
localStorage.removeItem("auth-storage");

/** Chỉ trạng thái UI. User lấy từ `useMe()`. */
export const useAuthStore = create<{
  isLoginPromptOpen: boolean;
  setLoginPromptOpen: (open: boolean) => void;
}>()((set) => ({
  isLoginPromptOpen: false,
  setLoginPromptOpen: (open) => set({ isLoginPromptOpen: open }),
}));
