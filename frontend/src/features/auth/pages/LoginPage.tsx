import { AuthLayout } from "../components/AuthLayout";
import { LoginForm } from "../components/LoginForm";

export const LoginPage = () => (
  <AuthLayout slogan={["Vào", "trận"]}>
    <h1 className="text-[32px] leading-tight font-bold">Đăng nhập</h1>
    <LoginForm />
  </AuthLayout>
);
