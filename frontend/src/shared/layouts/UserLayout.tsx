import { useEffect } from "react";
import { Outlet, ScrollRestoration, useLocation } from "react-router-dom";

import { clearPending } from "@/features/auth/pending";
import { SiteFooter } from "@/shared/components/layout/SiteFooter";
import { SiteNav } from "@/shared/components/layout/SiteNav";

export function UserLayout() {
  const location = useLocation();
  const hideHeaderFooter = ["/login", "/register", "/verify-email"].includes(location.pathname);

  // Rời luồng verify thì bỏ email/password khỏi bộ nhớ.
  useEffect(() => {
    if (location.pathname !== "/verify-email") clearPending();
  }, [location.pathname]);

  return (
    <div className="theme-light flex min-h-screen flex-col overflow-x-clip bg-background text-[17px] leading-[1.55] text-foreground">
      <ScrollRestoration />
      {!hideHeaderFooter && <SiteNav />}
      <main className="flex-1">
        <Outlet />
      </main>
      {!hideHeaderFooter && <SiteFooter />}
    </div>
  );
}
