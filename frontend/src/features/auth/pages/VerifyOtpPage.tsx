import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Mail, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { VerifyOtpForm } from "../components/VerifyOtpForm";
import { Button } from "@/shared/components/ui/button";

export function VerifyOtpPage() {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Lấy email từ state điều hướng (được gửi từ trang Register)
  const email = location.state?.email || "";

  useEffect(() => {
    if (!email) {
      toast.error("Thiếu thông tin email xác thực");
      navigate("/register");
    }
  }, [email, navigate]);

  return (
    <div className="min-h-[calc(100vh-80px)] w-full flex items-center justify-center py-20 px-6 bg-muted relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-court/10 blur-[120px] rounded-full" />
      </div>

      <div className="w-full max-w-md bg-card/95 backdrop-blur-2xl p-8 md:p-10 rounded-[2.5rem] shadow-[0_30px_70px_color-mix(in_srgb,_var(--court)_6%,_transparent)] border border-card relative z-10 transition-all">
        <Button 
          variant="ghost"
          onClick={() => navigate("/register")}
          className="flex items-center gap-2 text-muted-foreground hover:text-primary font-bold text-sm mb-8 transition-colors group p-0 hover:bg-transparent h-auto"
        >
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          Quay lại đăng ký
        </Button>

        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-primary/10 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 text-primary shadow-sm animate-bounce-slow">
            <Mail size={40} />
          </div>
          <h1 className="text-3xl font-black text-foreground mb-3 tracking-tight">Xác thực Email</h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Chúng tôi đã gửi mã xác thực đến <br />
            <span className="font-extrabold text-primary">{email}</span>
          </p>
        </div>

        <VerifyOtpForm email={email} />
      </div>
    </div>
  );
}
