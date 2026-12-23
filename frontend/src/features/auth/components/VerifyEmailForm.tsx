import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import { SubmitLabel } from "@/shared/components/motion/SubmitLabel";
import { Button } from "@/shared/components/ui/button";
import { showFormError } from "../errors";
import { useResendCode, useVerifyEmail } from "../hooks/useAuthMutations";
import { cooldownLeft, getPending, setPending } from "../pending";
import { verifySchema } from "../schema";
import type { VerifyInput } from "../types";
import { FormError } from "./FormError";
import { FormField } from "./FormField";

const ALREADY_VERIFIED = "Identity.EmailAlreadyVerified";

export function VerifyEmailForm() {
  const [pending] = useState(getPending);
  const [left, setLeft] = useState(cooldownLeft);
  const [sent, setSent] = useState(!!pending?.sentAt);
  const verify = useVerifyEmail();
  const resend = useResendCode();
  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    getValues,
    trigger,
    formState: { errors },
  } = useForm<z.input<typeof verifySchema>, unknown, VerifyInput>({
    resolver: zodResolver(verifySchema),
    defaultValues: { email: pending?.email ?? "", password: pending?.password ?? "", code: "" },
  });

  useEffect(() => {
    if (left <= 0) return;
    const timer = setTimeout(() => setLeft(left - 1), 1000);
    return () => clearTimeout(timer);
  }, [left]);

  const onSubmit = (data: VerifyInput) => {
    resend.reset();
    verify.mutate(data, {
      onError: (error) => showFormError(error, setError, pending ? ["code"] : ["email", "password", "code"]),
    });
  };

  const onResend = async () => {
    verify.reset();
    clearErrors();
    if (!(await trigger("email"))) return;
    resend.mutate(getValues("email").trim(), {
      onSuccess: () => {
        const current = getPending();
        if (current) setPending({ ...current, sentAt: Date.now() });
        setSent(true);
        setLeft(60);
      },
      onError: (error) => showFormError(error, setError, pending ? [] : ["email"]),
    });
  };

  const alreadyVerified = [verify.error?.code, resend.error?.code].includes(ALREADY_VERIFIED);

  return (
    <form noValidate className="w-full space-y-5" onSubmit={handleSubmit(onSubmit)}>
      <p aria-live="polite" className="text-muted-foreground">
        {sent ? (
          <>Đã gửi mã đến {pending ? <strong className="text-foreground">{pending.email}</strong> : "email của bạn"}.</>
        ) : pending ? (
          <>
            <strong className="text-foreground">{pending.email}</strong> chưa xác thực. Đăng nhập không gửi mã: hãy bấm
            “Gửi lại mã” để nhận mã mới.
          </>
        ) : (
          "Nhập email, mật khẩu và mã đã nhận. Chưa có mã thì bấm “Gửi lại mã”."
        )}
      </p>
      <FormError
        message={errors.root?.message}
        loginEmail={alreadyVerified ? getValues("email").trim() : undefined}
      />
      {!pending && (
        <>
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
        </>
      )}
      {/* Không đặt maxLength: mã dán kèm khoảng trắng sẽ bị cắt trước khi lọc. */}
      <FormField
        {...register("code", {
          onChange: (event) => {
            event.target.value = event.target.value.replace(/\D/g, "").slice(0, 6);
          },
        })}
        id="code"
        label="Mã xác thực"
        inputMode="numeric"
        autoComplete="one-time-code"
        error={errors.code?.message}
        className="text-center text-2xl font-bold tracking-[0.4em] md:text-2xl"
      />
      <Button type="submit" size="pill" disabled={verify.isPending} className="w-full">
        <SubmitLabel busy={verify.isPending} idle="Xác nhận" pending="Đang xác thực..." />
      </Button>
      <Button
        type="button"
        variant="ghost_primary"
        size="lg"
        press
        onClick={onResend}
        disabled={left > 0 || resend.isPending}
        className="w-full text-[17px]"
      >
        {left > 0 ? `Gửi lại mã sau ${left}s` : "Gửi lại mã"}
      </Button>
    </form>
  );
}
