import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Search, Menu, X } from "lucide-react";
import { useMe } from "@/features/auth/hooks/useMe";
import { useAuthStore } from "@/features/auth/store";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { setLoginPromptOpen } = useAuthStore();
  const me = useMe();
  const isGuest = me.data === null;
  const sessionFailed = me.isError && me.data === undefined;

  const NAV_ITEMS = [
    { label: "Trang chủ", path: "/" },
    { label: "Tìm sân", path: "/courts" },
    { label: "Dịch vụ", path: "/services" },
    { label: "Bảng giá", path: "/pricing" },
    { label: "Liên hệ", path: "/contact" },
  ];

  const handleBookingClick = () => {
    if (isGuest) {
      setLoginPromptOpen(true);
    } else {
      navigate("/courts");
    }
  };

  const handleLoginClick = () => {
    navigate("/login");
  };

  const handleNavItemClick = (path: string) => {
    if (path.startsWith("/")) {
      navigate(path);
      setMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => navigate("/")}
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "var(--primary)" }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="2.5" fill="var(--primary-foreground)" />
              <path
                d="M12 4C7.58 4 4 7.58 4 12s3.58 8 8 8 8-3.58 8-8-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"
                fill="var(--primary-foreground)"
                opacity="0.6"
              />
              <path
                d="M8 12h8M12 8v8"
                stroke="var(--primary-foreground)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span
            style={{
              fontSize: "1.3rem",
              fontWeight: 700,
              color: "var(--primary)",
              letterSpacing: "-0.5px",
            }}
          >
            RallyHub
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item, i) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={i}
                onClick={() => handleNavItemClick(item.path)}
                className={cn(
                  "transition-all duration-300 text-sm font-bold relative py-2 outline-none",
                  isActive 
                    ? "text-primary after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-0.5 after:bg-primary after:rounded-full after:animate-in after:fade-in after:slide-in-from-bottom-1" 
                    : "text-muted-foreground hover:text-primary"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Search + CTA */}
        <div className="hidden md:flex items-center gap-3">
          <div className="flex items-center gap-2 bg-muted rounded-full px-4 py-2">
            <Search size={15} className="text-muted-foreground" />
            <input
              type="text"
              placeholder="Tìm sân..."
              className="bg-transparent outline-none text-sm text-muted-foreground w-28"
            />
          </div>
          <button
            onClick={handleBookingClick}
            className="px-5 py-2 rounded-full text-primary-foreground text-sm transition-all duration-200 hover:shadow-lg hover:scale-105"
            style={{
              background: "var(--primary)",
              fontWeight: 600,
            }}
          >
            Đặt sân ngay
          </button>
          {sessionFailed && (
            <button onClick={() => void me.refetch()} className="min-h-11 px-3 text-sm font-bold text-primary">
              Thử lại
            </button>
          )}
          {isGuest && (
            <button
              onClick={handleLoginClick}
              className="px-5 py-2 rounded-full text-foreground text-sm transition-all duration-200 hover:shadow-lg hover:scale-105"
              style={{
                background: "var(--muted)",
                fontWeight: 600,
              }}
            >
              Đăng nhập
            </button>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden flex h-11 w-11 items-center justify-center text-muted-foreground"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-card border-t border-border px-6 py-4 flex flex-col gap-4">
          {NAV_ITEMS.map((item, i) => (
            <button
              key={i}
              onClick={() => handleNavItemClick(item.path)}
              className="text-left text-muted-foreground hover:text-primary py-1 text-sm font-medium"
            >
              {item.label}
            </button>
          ))}
          {isGuest && (
            <button onClick={handleLoginClick} className="min-h-11 rounded-full bg-muted text-sm font-bold text-foreground">
              Đăng nhập
            </button>
          )}
          {sessionFailed && (
            <button onClick={() => void me.refetch()} className="min-h-11 text-sm font-bold text-primary">
              Không kiểm tra được đăng nhập. Thử lại
            </button>
          )}
          <button
            onClick={handleBookingClick}
            className="px-5 py-2 rounded-full text-primary-foreground text-sm w-full"
            style={{
              background: "var(--primary)",
              fontWeight: 600,
            }}
          >
            Đặt sân ngay
          </button>
        </div>
      )}
    </nav>
  );
}
