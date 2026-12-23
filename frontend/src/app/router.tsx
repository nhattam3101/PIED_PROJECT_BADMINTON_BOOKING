import { lazy, Suspense } from "react";
import { createBrowserRouter, type RouteObject } from "react-router-dom";

import { UserLayout } from "@/shared/layouts/UserLayout";
import { GuestRoute } from "@/shared/components/common/GuestRoute";
import { ErrorPage, UnauthorizedPage, NotFoundPage } from "@/shared/pages";

// ─── Feature pages ───────────────────────────────────────
import { HomePage } from "@/features/landing/pages/HomePage";
import { LoginPage } from "@/features/auth/pages/LoginPage";
import { RegisterPage } from "@/features/auth/pages/RegisterPage";
import { VerifyEmailPage } from "@/features/auth/pages/VerifyEmailPage";
import { ProtectedRoute } from "@/shared/components/common";
import { ProfilePage } from "@/features/profile";
import { CourtSearchPage } from "@/features/courts";
import { LoadingSpinner } from "@/shared/components/common";

// Tách dashboard (kèm recharts) khỏi bundle người chơi.
const AdminLayout = lazy(() => import("@/shared/layouts/AdminLayout"));
const AdminDashboard = lazy(() =>
  import("@/features/dashboard/pages/AdminDashboard").then((m) => ({ default: m.AdminDashboard })),
);
const OwnerDashboard = lazy(() =>
  import("@/features/dashboard/pages/OwnerDashboard").then((m) => ({ default: m.OwnerDashboard })),
);

const dashboard = (
  <Suspense fallback={<LoadingSpinner className="min-h-screen" />}>
    <AdminLayout />
  </Suspense>
);

export const routes: RouteObject[] = [
  // ─── Public layout (User) ───────────────────────────
  {
    element: <UserLayout />,
    children: [
      // Lỗi trong trang con vẫn giữ navbar và footer.
      {
        errorElement: <ErrorPage />,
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
            handle: { requiresAuth: true },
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
    ],
  },

  // ─── Admin layout (Protected, admin only) ───────────
  {
    path: "admin",
    handle: { requiresAuth: true },
    errorElement: <ErrorPage />,
    element: (
      <ProtectedRoute allowedRoles={["ADMIN"]}>
        {dashboard}
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <AdminDashboard /> },
    ],
  },

  // ─── Owner layout (Protected, owner only) ───────────
  {
    path: "owner",
    handle: { requiresAuth: true },
    errorElement: <ErrorPage />,
    element: (
      <ProtectedRoute allowedRoles={["OWNER"]}>
        {dashboard}
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <OwnerDashboard /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
