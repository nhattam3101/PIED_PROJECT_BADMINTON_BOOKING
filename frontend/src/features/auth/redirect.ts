import type { UserRole } from "@/shared/types";

const AUTH_PAGES = ["/login", "/register", "/verify-email"];

/** Khu vực theo role: dùng chung cho router và cho `next` sau đăng nhập. */
const ROLE_AREAS: Record<string, UserRole> = { "/admin": "ADMIN", "/owner": "OWNER" };

function pathOf(next: string) {
  return new URL(next, "http://internal").pathname.toLowerCase().replace(/(.)\/+$/, "$1");
}

/** Chỉ nhận đường dẫn nội bộ. Ký tự điều khiển bị chặn vì trình duyệt bỏ tab/xuống dòng trong URL. */
export function safeNext(next: string | null): string | null {
  if (!next || !/^\/(?![/\\])/.test(next) || /\p{Cc}/u.test(next)) return null;
  const path = pathOf(next);
  return path.startsWith("//") || AUTH_PAGES.includes(path) ? null : next;
}

export function destinationFor(next: string | null, roles: UserRole[]): string {
  const target = safeNext(next);
  if (target) {
    const path = pathOf(target);
    const area = Object.keys(ROLE_AREAS).find((a) => path === a || path.startsWith(`${a}/`));
    if (!area || roles.includes(ROLE_AREAS[area])) return target;
  }
  return Object.keys(ROLE_AREAS).find((a) => roles.includes(ROLE_AREAS[a])) ?? "/";
}

/** `/login?next=...`, bỏ `next` nếu không an toàn hoặc chỉ là trang chủ. */
export function loginPath(current: string): string {
  const next = safeNext(current);
  return next && next !== "/" ? `/login?next=${encodeURIComponent(next)}` : "/login";
}
