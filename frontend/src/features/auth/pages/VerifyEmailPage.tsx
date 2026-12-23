import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { VerifyEmailForm } from "../components/VerifyEmailForm";

export function VerifyEmailPage() {
  const { search } = useLocation();

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-muted px-4 pb-8 pt-24">
      <div className="w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-lg sm:p-8">
        <Link
          to={{ pathname: "/register", search }}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary"
        >
          <ArrowLeft aria-hidden size={18} />
          Quay lại đăng ký
        </Link>
        <h1 className="my-4 text-center text-3xl font-extrabold text-foreground">Xác thực email</h1>
        <VerifyEmailForm />
      </div>
    </div>
  );
}
