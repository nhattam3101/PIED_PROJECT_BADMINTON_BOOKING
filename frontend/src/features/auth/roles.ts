import type { UserRole } from "@/shared/types";

const ROLE_LABELS: [UserRole, string][] = [
  ["ADMIN", "Quản trị viên"],
  ["OWNER", "Chủ sân"],
  ["STAFF", "Nhân viên"],
];

/** Nhãn của role cao nhất. */
export const roleLabel = (roles: UserRole[]) =>
  ROLE_LABELS.find(([role]) => roles.includes(role))?.[1] ?? "Thành viên";
