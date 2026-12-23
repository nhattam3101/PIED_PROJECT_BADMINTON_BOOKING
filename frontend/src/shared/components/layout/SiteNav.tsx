import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useIsPresent } from "motion/react";
import { Button as PressButton } from "@animate-ui/react/primitives/buttons/button";
import { ReducedMotionConfig, transition, useShouldReduceMotion } from "@animate-ui/react/utils/motion";
import { X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";

import { useLogout } from "@/features/auth/hooks/useAuthMutations";
import { useMe } from "@/features/auth/hooks/useMe";
import { cn } from "@/lib/utils";

const item = "inline-flex min-h-11 min-w-11 items-center whitespace-nowrap font-medium aria-[current=page]:font-bold";

function NavLinks() {
  const me = useMe();
  const logout = useLogout();
  const user = me.data;
  const dashboard = user?.roles.includes("ADMIN") ? "/admin" : user?.roles.includes("OWNER") ? "/owner" : null;

  return (
    <>
      <NavLink to="/courts" className={item}>
        Tìm sân
      </NavLink>
      <Link to="/#cach-dat" className={item}>
        Cách đặt
      </Link>
      <Link to="/#chu-san" className={item}>
        Cho chủ sân
      </Link>
      {user === null && (
        <Link to="/login" className={cn(item, "font-bold")}>
          Đăng nhập
        </Link>
      )}
      {user && (
        <>
          {dashboard && (
            <Link to={dashboard} className={item}>
              Quản lý
            </Link>
          )}
          <NavLink
            to="/profile"
            aria-label={`Hồ sơ của ${user.fullName}`}
            title={user.fullName}
            className={cn(item, "gap-2 font-bold")}
          >
            <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-cream text-court">
              {user.fullName.charAt(0).toUpperCase()}
            </span>
            <span className="max-w-40 truncate wide:max-xl:sr-only">{user.fullName}</span>
          </NavLink>
          <button type="button" className={item} disabled={logout.isPending} onClick={() => logout.mutate()}>
            {logout.isPending ? "Đang đăng xuất..." : "Đăng xuất"}
          </button>
        </>
      )}
      {me.isError && user === undefined && (
        <button type="button" className={item} onClick={() => void me.refetch()}>
          Không kiểm tra được đăng nhập. Thử lại
        </button>
      )}
    </>
  );
}

/** Menu nổi đè lên trang, nội dung bên dưới không dịch chuyển. */
function MobileMenu({ children }: { children: ReactNode }) {
  const present = useIsPresent();
  const reduce = useShouldReduceMotion();
  const hidden = { opacity: 0, y: reduce ? 0 : -8 };

  return (
    <motion.nav
      id="site-menu"
      aria-label="Menu di động"
      aria-hidden={!present || undefined}
      inert={!present}
      initial={hidden}
      animate={{ opacity: 1, y: 0 }}
      exit={hidden}
      transition={reduce ? transition.instant : transition.menu}
      className="absolute inset-x-0 top-full flex flex-col border-t-2 border-b-2 border-cream/30 bg-court px-5 py-2 text-lg wide:hidden"
    >
      {children}
    </motion.nav>
  );
}

export function SiteNav() {
  // Lưu trang đang mở menu: chuyển trang (kể cả đổi #mục) thì menu tự đóng.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const { key } = useLocation();
  const open = openAt === key;

  return (
    <header
      className="relative z-20 bg-court text-cream [--focus:var(--shuttle)]"
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpenAt(null);
        toggle.current?.focus();
      }}
    >
      <nav aria-label="Chính" className="flex items-center gap-5 px-5 py-3.5 wide:px-[clamp(20px,5vw,76px)] wide:py-6">
        <Link to="/" className="poster mr-auto inline-flex min-h-11 items-center text-[26px]">
          RallyHub
        </Link>
        <div className="hidden items-center gap-5 wide:flex xl:gap-9">
          <NavLinks />
        </div>
        <PressButton
          ref={toggle}
          type="button"
          className="grid size-11 place-items-center wide:hidden"
          aria-label={open ? "Đóng menu" : "Mở menu"}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpenAt(open ? null : key)}
        >
          {open ? (
            <X size={28} />
          ) : (
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M3 7h18M3 13h18M3 19h12" />
            </svg>
          )}
        </PressButton>
      </nav>
      <ReducedMotionConfig>
        <AnimatePresence>
          {open && (
            <MobileMenu key="menu">
              <NavLinks />
            </MobileMenu>
          )}
        </AnimatePresence>
      </ReducedMotionConfig>
    </header>
  );
}
