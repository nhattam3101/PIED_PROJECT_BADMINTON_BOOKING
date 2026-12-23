import { describe, expect, it } from "vitest";
import { loginSchema, registerSchema, verifySchema } from "./schema";

const register = { email: " a@b.com ", password: "abcdefg1", fullName: " An " };

describe("schema theo validator của BE", () => {
  it("trim email và họ tên, không trim password", () => {
    expect(registerSchema.parse({ ...register, password: " abcdef1 " })).toEqual({
      email: "a@b.com",
      fullName: "An",
      password: " abcdef1 ",
    });
    expect(loginSchema.parse({ email: "a@b.com", password: " x " }).password).toBe(" x ");
  });

  it.each([
    ["password", "abc1234"],
    ["password", "abcdefgh"],
    ["password", "12345678"],
    ["password", `a1${"x".repeat(127)}`],
    ["fullName", "   "],
    ["fullName", "x".repeat(151)],
    ["email", "khong-phai-email"],
    ["email", `${"a".repeat(316)}@b.com`],
  ])("register từ chối %s = %j", (field, value) => {
    expect(registerSchema.safeParse({ ...register, [field]: value }).success).toBe(false);
  });

  it("mã xác thực: 6 chữ số, bỏ khoảng trắng", () => {
    const base = { email: "a@b.com", password: "x" };
    expect(verifySchema.parse({ ...base, code: "123 456" }).code).toBe("123456");
    expect(verifySchema.safeParse({ ...base, code: "12345" }).success).toBe(false);
    expect(verifySchema.safeParse({ ...base, code: "12345a" }).success).toBe(false);
  });
});
