import { LogOut } from "lucide-react";
import { useLogout, useMe } from "@/features/auth/hooks";
import { roleLabel } from "@/features/auth/roles";
import { Button } from "@/shared/components/ui/button";

/** Chỉ hiện dữ liệu từ /auth/me. ProtectedRoute lo loading, lỗi và khách. */
export function ProfilePage() {
  const { data: user } = useMe();
  const logout = useLogout();
  if (!user) return null;

  return (
    <div className="mx-auto max-w-xl px-4 pb-24 pt-24 sm:px-6">
      <h1 className="mb-6 text-2xl font-extrabold text-foreground">Hồ sơ cá nhân</h1>
      <div className="mb-4 rounded-2xl border border-border bg-card p-5">
        <div className="mb-4 flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-primary text-2xl font-bold text-primary-foreground">
          {user.avatarUrl ? (
            <img src={user.avatarUrl} alt="" className="h-full w-full object-cover" />
          ) : (
            user.fullName.charAt(0).toUpperCase()
          )}
        </div>
        <dl className="space-y-3">
          {[
            ["Họ và tên", user.fullName],
            ["Email", user.email],
            ["Vai trò", roleLabel(user.roles)],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
              <dd className="break-words font-bold text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Button
        onClick={() => logout.mutate()}
        disabled={logout.isPending}
        variant="destructive_outline"
        size="xl"
        className="w-full"
      >
        <LogOut aria-hidden /> Đăng xuất
      </Button>
    </div>
  );
}
