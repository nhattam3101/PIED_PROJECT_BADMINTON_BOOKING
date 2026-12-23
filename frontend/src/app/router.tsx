import { createBrowserRouter, type RouteObject } from "react-router-dom";

import { UserLayout } from "@/shared/layouts/UserLayout";
import { GuestRoute } from "@/shared/components/common/GuestRoute";
import { UnauthorizedPage, NotFoundPage } from "@/shared/pages";

// ─── Feature pages ───────────────────────────────────────
import { HomePage } from "@/features/landing/pages/HomePage";
import { LoginPage } from "@/features/auth/pages/LoginPage";
import { RegisterPage } from "@/features/auth/pages/RegisterPage";
import { VerifyEmailPage } from "@/features/auth/pages/VerifyEmailPage";
import { ProtectedRoute } from "@/shared/components/common";
import { ProfilePage } from "@/features/profile";
import { AdminLayout } from "@/shared/layouts/AdminLayout";
import { AdminDashboard, OwnerDashboard } from "@/features/dashboard";
import { CourtSearchPage } from "@/features/courts";

export const routes: RouteObject[] = [
  // ─── Public layout (User) ───────────────────────────
  {
    element: <UserLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "courts", element: <CourtSearchPage /> },
      {
        path: "login",
        element: (
          <GuestRoute>
            <LoginPage />
          </GuestRoute>
        ),
      },
      {
        path: "register",
        element: (
          <GuestRoute>
            <RegisterPage />
          </GuestRoute>
        ),
      },
      {
        path: "verify-email",
        element: (
          <GuestRoute>
            <VerifyEmailPage />
          </GuestRoute>
        ),
      },
      { path: "unauthorized", element: <UnauthorizedPage /> },

      // Protected: cần đăng nhập
      {
        path: "profile",
        element: (
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        ),
      },

      // 404 fallback cho user layout
      { path: "*", element: <NotFoundPage /> },
    ],
  },

  // ─── Admin layout (Protected, admin only) ───────────
  {
    path: "admin",
    element: (
      <ProtectedRoute allowedRoles={["ADMIN"]}>
        <AdminLayout/>
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
    ],
  },

  // ─── Owner layout (Protected, owner only) ───────────
  {
    path: "owner",
    element: (
      <ProtectedRoute allowedRoles={["OWNER"]}>
        <AdminLayout/>
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <OwnerDashboard /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
