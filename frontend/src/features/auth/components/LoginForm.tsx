import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/shared/components/ui/button";
import { showFormError } from "../errors";
import { useLogin } from "../hooks/useAuthMutations";
import { setPending } from "../pending";
import { loginSchema } from "../schema";
import type { LoginInput } from "../types";
import { FormError } from "./FormError";
import { FormField } from "./FormField";

export function LoginForm() {
  const navigate = useNavigate();
  const { search, state } = useLocation();
  const login = useLogin();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: (state as { email?: string } | null)?.email ?? "", password: "" },
  });

  const onSubmit = (data: LoginInput) =>
    login.mutate(data, {
      onError: (error) => {
        if (error.code !== "Identity.EmailNotVerified") {
          return showFormError(error, setError, ["email", "password"]);
        }
        setPending(data);
        navigate({ pathname: "/verify-email", search });
      },
    });

  return (
    <form noValidate className="w-full space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <FormError message={errors.root?.message} />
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
        autoComplete="current-password"
        error={errors.password?.message}
      />
      <Button type="submit" size="xl" disabled={login.isPending} className="w-full font-extrabold">
        {login.isPending ? "Đang xử lý..." : "Đăng nhập"}
      </Button>
      <p className="text-center text-sm font-medium text-muted-foreground">
        Chưa có tài khoản?{" "}
        <Link to={{ pathname: "/register", search }} className="inline-flex min-h-11 items-center font-bold text-primary hover:underline">
          Tạo tài khoản ngay
        </Link>
      </p>
    </form>
  );
}
