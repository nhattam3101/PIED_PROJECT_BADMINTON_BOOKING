import { Link } from "react-router-dom";

import { useMe } from "@/features/auth/hooks/useMe";

const item = "inline-flex min-h-11 items-center";

export function SiteFooter() {
  const user = useMe().data;

  return (
    <footer className="overflow-hidden bg-court-deep px-[clamp(20px,5vw,76px)] pt-[clamp(64px,8vw,110px)] pb-10 text-cream [--focus:var(--shuttle)]">
      <p aria-hidden="true" className="poster text-[clamp(56px,17vw,290px)] leading-none! whitespace-nowrap">
        RallyHub
      </p>
      <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3">
        <Link to="/courts" className={item}>
          Tìm sân
        </Link>
        <Link to="/#cach-dat" className={item}>
          Cách đặt
        </Link>
        <Link to="/#chu-san" className={item}>
          Cho chủ sân
        </Link>
        <Link to={user ? "/profile" : "/login"} className={item}>
          {user ? "Tài khoản" : "Đăng nhập"}
        </Link>
        <small className="w-full text-[15px] wide:ml-auto wide:w-auto">© {new Date().getFullYear()} RallyHub</small>
      </div>
    </footer>
  );
}
