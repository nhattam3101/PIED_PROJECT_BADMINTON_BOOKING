import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { AuthLayout } from "../components/AuthLayout";
import { VerifyEmailForm } from "../components/VerifyEmailForm";

export function VerifyEmailPage() {
  const { search } = useLocation();

  return (
    <AuthLayout slogan={["Check", "mail"]}>
      <Link
        to={{ pathname: "/register", search }}
        className="inline-flex min-h-11 items-center gap-2 justify-self-start font-bold text-court"
      >
        <ArrowLeft aria-hidden size={18} />
        Quay lại đăng ký
      </Link>
      <h1 className="text-[32px] leading-tight font-bold">Xác thực email</h1>
      <VerifyEmailForm />
    </AuthLayout>
  );
}
