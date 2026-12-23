import { z } from "zod";

// Theo validator của BE (Login/Register/VerifyEmail). Không trim password.
const email = z
  .string()
  .trim()
  .min(1, "Email không được để trống")
  .max(320, "Email tối đa 320 ký tự")
  .email("Email không hợp lệ");

const password = z.string().min(1, "Mật khẩu không được để trống").max(128, "Mật khẩu tối đa 128 ký tự");

export const loginSchema = z.object({ email, password });

export const registerSchema = z.object({
  fullName: z.string().trim().min(1, "Họ và tên không được để trống").max(150, "Họ và tên tối đa 150 ký tự"),
  email,
  password: password
    .min(8, "Mật khẩu phải có ít nhất 8 ký tự")
    .regex(/[A-Za-z]/, "Mật khẩu phải có chữ cái không dấu")
    .regex(/[0-9]/, "Mật khẩu phải có chữ số"),
});

export const verifySchema = z.object({
  email,
  password,
  code: z
    .string()
    .transform((value) => value.replace(/\s/g, ""))
    .pipe(z.string().regex(/^[0-9]{6}$/, "Mã xác thực gồm 6 chữ số")),
});
