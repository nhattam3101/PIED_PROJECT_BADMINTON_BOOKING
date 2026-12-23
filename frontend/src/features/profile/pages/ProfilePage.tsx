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
    <div className="mx-auto max-w-2xl px-5 pt-10 pb-20">
      <h1 className="poster text-[clamp(36px,6vw,64px)] text-court">Hồ sơ cá nhân</h1>
      <div className="mt-8 mb-6 flex size-20 items-center justify-center overflow-hidden rounded-full bg-court text-3xl font-bold text-cream">
        {user.avatarUrl ? (
          <img src={user.avatarUrl} alt="" className="size-full object-cover" />
        ) : (
          user.fullName.charAt(0).toUpperCase()
        )}
      </div>
      <dl>
        {[
          ["Họ và tên", user.fullName],
          ["Email", user.email],
          ["Vai trò", roleLabel(user.roles)],
        ].map(([label, value]) => (
          <div key={label} className="grid gap-1 border-t-2 border-ink py-4 wide:grid-cols-[180px_1fr]">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="font-bold break-words">{value}</dd>
          </div>
        ))}
      </dl>
      <Button onClick={() => logout.mutate()} disabled={logout.isPending} variant="destructive_outline" size="pill" className="mt-4">
        <LogOut aria-hidden /> Đăng xuất
      </Button>
    </div>
  );
}
