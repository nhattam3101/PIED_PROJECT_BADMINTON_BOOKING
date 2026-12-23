import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitLabel } from "@/shared/components/motion/SubmitLabel";
import { Button } from "@/shared/components/ui/button";
import { showFormError } from "../errors";
import { useGoogleLogin, useIsSubmitting, useRegister } from "../hooks/useAuthMutations";
import { setPending } from "../pending";
import { registerSchema } from "../schema";
import type { RegisterInput } from "../types";
import { FormError } from "./FormError";
import { FormField } from "./FormField";
import { GoogleSignIn } from "./GoogleSignIn";

export function RegisterForm() {
  const navigate = useNavigate();
  const { search } = useLocation();
  const registerUser = useRegister();
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    getValues,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: "", email: "", password: "" },
  });

  const google = useGoogleLogin();
  const isSubmitting = useIsSubmitting();
  const busy = registerUser.isPending || google.isPending;

  const onGoogle = (idToken: string) => {
    if (isSubmitting()) return;
    clearErrors();
    registerUser.reset();
    google.mutate(idToken, { onError: (error) => showFormError(error, setError, []) });
  };

  const onSubmit = (data: RegisterInput) => {
    if (isSubmitting()) return;
    registerUser.mutate(data, {
      onSuccess: () => {
        setPending({ email: data.email, password: data.password, sentAt: Date.now() });
        navigate({ pathname: "/verify-email", search });
      },
      onError: (error) => showFormError(error, setError, ["fullName", "email", "password"]),
    });
  };

  return (
    <form noValidate className="w-full space-y-5" onSubmit={handleSubmit(onSubmit)}>
      <FormError
        message={errors.root?.message}
        loginEmail={registerUser.error?.code === "Identity.EmailTaken" ? getValues("email").trim() : undefined}
      />
      <FormField
        {...register("fullName")}
        id="fullName"
        label="Họ và Tên"
        autoComplete="name"
        error={errors.fullName?.message}
      />
      <FormField
        {...register("email")}
        id="email"
        label="Địa chỉ Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
      />
      <FormField
        {...register("password")}
        id="password"
        label="Mật khẩu"
        type="password"
        autoComplete="new-password"
        error={errors.password?.message}
      />
      <Button type="submit" size="pill" disabled={busy} className="w-full">
        <SubmitLabel busy={busy} idle="Đăng ký tài khoản" pending="Đang xử lý..." />
      </Button>
      <GoogleSignIn busy={busy} onToken={onGoogle} />
      <p className="">
        Đã có tài khoản?{" "}
        <Link to={{ pathname: "/login", search }} className="inline-flex min-h-11 items-center font-bold text-court underline underline-offset-4">
          Đăng nhập ngay
        </Link>
      </p>
    </form>
  );
}
