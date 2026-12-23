import { AuthLayout } from "../components/AuthLayout";
import { RegisterForm } from "../components/RegisterForm";

export const RegisterPage = () => (
  <AuthLayout slogan={["Nhập", "hội"]}>
    <h1 className="text-[32px] leading-tight font-bold">Đăng ký</h1>
    <RegisterForm />
  </AuthLayout>
);
