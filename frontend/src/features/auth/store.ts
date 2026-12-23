import { create } from 'zustand';

import type { UserRole } from '@/shared/types';
import type { User } from './types';

interface AuthState {
  accessToken: string | null;
  role: UserRole | null;
  user: User | null;
  isLoginPromptOpen: boolean;
  setAuth: (accessToken: string, role: UserRole, user?: User) => void;
  logout: () => void;
  setLoginPromptOpen: (open: boolean) => void;
}

// Bản cũ lưu token và user ở đây: xóa khỏi trình duyệt của người dùng.
localStorage.removeItem('auth-storage');

// Chỉ giữ trong bộ nhớ, không persist. Task 2 thay bằng GET /auth/me.
export const useAuthStore = create<AuthState>()((set) => ({
  accessToken: null,
  role: null,
  user: null,
  isLoginPromptOpen: false,
  setAuth: (accessToken, role, user) => set({ accessToken, role, user }),
  logout: () => set({ accessToken: null, role: null, user: null }),
  setLoginPromptOpen: (open) => set({ isLoginPromptOpen: open }),
}));
