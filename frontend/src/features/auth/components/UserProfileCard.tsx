import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  User, 
  Settings, 
  LogOut, 
  ChevronUp, 
  ChevronDown,
  ShieldCheck,
  UserCircle
} from "lucide-react";
import { useLogout, useMe } from "../hooks";
import { roleLabel } from "../roles";
import { cn } from "@/lib/utils";
import { Button } from "@/shared/components/ui/button";

export function UserProfileCard() {
  const [isOpen, setIsOpen] = useState(false);
  const { data: user } = useMe();
  const { mutate: logout, isPending } = useLogout();

  if (!user) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
      {/* ─── Profile Details Card (Collapsible) ───────────────── */}
      <div 
        inert={!isOpen}
        className={cn(
          "w-64 bg-card/80 backdrop-blur-xl border border-card/20 rounded-2xl shadow-[0_20px_50px_color-mix(in_srgb,_var(--ink)_10%,_transparent)] transition-all duration-500 origin-bottom-right pointer-events-auto",
          isOpen ? "scale-100 opacity-100 translate-y-0" : "scale-75 opacity-0 translate-y-10 pointer-events-none"
        )}
      >
        <div className="p-5">
          {/* User Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground shadow-inner overflow-hidden">
              {user.avatarUrl ? (
                <img src={user.avatarUrl} alt="avatar" className="w-full h-full object-cover" />
              ) : user.fullName ? (
                <span className="text-lg font-bold">{user.fullName.charAt(0).toUpperCase()}</span>
              ) : (
                <User size={24} />
              )}
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="font-extrabold text-foreground truncate" title={user.fullName}>
                {user.fullName || "User"}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1">
                {user.roles.includes("ADMIN") ? (
                  <>
                    <ShieldCheck size={10} className="text-primary" />
                    {roleLabel(user.roles)}
                  </>
                ) : (
                  <>
                    <UserCircle size={10} className="text-primary" />
                    {roleLabel(user.roles)}
                  </>
                )}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <Link to="/profile" onClick={() => setIsOpen(false)}>
              <Button 
                variant="ghost" 
                className="w-full justify-start gap-3 rounded-xl hover:bg-muted text-foreground font-bold h-10 px-3"
              >
                <Settings size={18} className="text-muted-foreground" />
                <span>Hồ sơ cá nhân</span>
              </Button>
            </Link>

            <Button 
              variant="ghost" 
              onClick={() => logout()}
              disabled={isPending}
              className="w-full justify-start gap-3 rounded-xl hover:bg-destructive/10 text-destructive font-bold h-10 px-3"
            >
              <LogOut size={18} />
              <span>{isPending ? "Đang xử lý..." : "Đăng xuất"}</span>
            </Button>
          </div>
        </div>
      </div>

      {/* ─── Toggle Button ───────────────────────────────────── */}
      <Button
        variant="ghost"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "h-14 px-4 rounded-2xl flex items-center gap-3 shadow-lg transition-all duration-300 pointer-events-auto active:scale-95 group overflow-hidden relative hover:bg-transparent",
          isOpen 
            ? "bg-foreground text-background shadow-foreground/30 hover:bg-foreground/90" 
            : "bg-card text-foreground shadow-ink/10 hover:bg-muted"
        )}
      >
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground group-hover:scale-110 transition-transform overflow-hidden">
           {user.avatarUrl ? (
             <img src={user.avatarUrl} alt="avatar" className="w-full h-full object-cover" />
           ) : (
             <span className="text-xs font-black">{user.fullName?.charAt(0).toUpperCase() || "U"}</span>
           )}
        </div>
        
        <span className="font-bold text-sm">Tài khoản</span>
        
        {isOpen ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
        
        {/* Subtle Shine Effect */}
        <div className="absolute inset-0 bg-cream/10 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 skew-x-12" />
      </Button>
    </div>
  );
}
