import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "@/features/landing";
import { LoginPromptDialog } from "@/shared/components/common/LoginPromptDialog";
import { UserProfileCard } from "@/features/auth/components/UserProfileCard";
import { clearPending } from "@/features/auth/pending";

export function UserLayout() {
  const location = useLocation();
  const hideHeaderFooter = ["/login", "/register"].includes(location.pathname);

  // Rời luồng verify thì bỏ email/password khỏi bộ nhớ.
  useEffect(() => {
    if (location.pathname !== "/verify-email") clearPending();
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <LoginPromptDialog />
      
      {/* ─── Profile Sticky Card (Visible for all logged-in roles) ─── */}
      {!hideHeaderFooter && <UserProfileCard />}

      {/* ─── Header ─────────────────────────────────────── */}
      {!hideHeaderFooter && <Navbar />}

      {/* ─── Main Content ───────────────────────────────── */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* ─── Footer ─────────────────────────────────────── */}
      {!hideHeaderFooter && (
        <footer
          style={{ background: "var(--sidebar)" }}
          className="text-sidebar-foreground pt-20 pb-10 border-t border-court-deep/30"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
              {/* Brand */}
              <div className="md:col-span-1">
                <div className="flex items-center gap-2 mb-6">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20"
                    style={{
                      background: "var(--primary)",
                    }}
                  >
                    <span style={{ fontSize: "1.3rem" }}>🏸</span>
                  </div>
                  <span
                    style={{
                      fontSize: "1.5rem",
                      fontWeight: 800,
                      color: "var(--sidebar-foreground)",
                      letterSpacing: "-0.5px"
                    }}
                  >
                    RallyHub
                  </span>
                </div>
                <p
                  className="text-cream/70"
                  style={{
                    fontSize: "0.95rem",
                    lineHeight: 1.8,
                  }}
                >
                  Nền tảng đặt sân cầu lông hàng đầu Việt Nam. Kết nối người chơi
                  với sân cầu lông chất lượng cao chỉ trong vài click.
                </p>
                <div className="flex gap-4 mt-8">
                  {["📘", "📸", "🐦", "📺"].map((icon, i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-xl flex items-center justify-center cursor-pointer transition-all hover:bg-sidebar-accent hover:scale-110 border border-cream/5"
                      style={{
                        background: "color-mix(in srgb, var(--cream) 3%, transparent)",
                        fontSize: "1.1rem",
                      }}
                    >
                      {icon}
                    </div>
                  ))}
                </div>
              </div>

              {/* Links */}
              {[
                {
                  title: "Dịch vụ",
                  links: [
                    "Đặt sân online",
                    "Tìm sân gần tôi",
                    "Sân cao cấp",
                    "Gói thành viên",
                  ],
                },
                {
                  title: "Công ty",
                  links: [
                    "Về chúng tôi",
                    "Blog thể thao",
                    "Tuyển dụng",
                    "Báo chí",
                  ],
                },
                {
                  title: "Hỗ trợ",
                  links: [
                    "Trung tâm trợ giúp",
                    "Điều khoản sử dụng",
                    "Chính sách bảo mật",
                    "Liên hệ chúng tôi",
                  ],
                },
              ].map((col, i) => (
                <div key={i}>
                  <h4
                    className="text-sidebar-foreground font-bold mb-6 text-base tracking-tight"
                  >
                    {col.title}
                  </h4>
                  <ul className="flex flex-col gap-4">
                    {col.links.map((link, j) => (
                      <li key={j}>
                        <a
                          href="#"
                          className="text-cream/70 hover:text-shuttle transition-all duration-300 text-sm font-medium inline-block hover:translate-x-1"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div
              className="border-t border-cream/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-6"
            >
              <p className="text-cream/60 text-sm font-medium">
                © 2025 RallyHub. All rights reserved. Made with 🏸 in Vietnam.
              </p>
              <div className="flex items-center gap-4">
                <span
                  className="px-4 py-1.5 rounded-xl text-xs font-bold"
                  style={{
                    background: "color-mix(in srgb, var(--shuttle) 10%, transparent)",
                    color: "var(--shuttle)",
                    border: "1px solid color-mix(in srgb, var(--shuttle) 15%, transparent)",
                  }}
                >
                  🇻🇳 Việt Nam
                </span>
                <span
                  className="px-4 py-1.5 rounded-xl text-xs font-bold"
                  style={{
                    background: "color-mix(in srgb, var(--cream) 3%, transparent)",
                    color: "color-mix(in srgb, var(--cream) 60%, transparent)",
                    border: "1px solid color-mix(in srgb, var(--cream) 5%, transparent)",
                  }}
                >
                  v3.0.0
                </span>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
