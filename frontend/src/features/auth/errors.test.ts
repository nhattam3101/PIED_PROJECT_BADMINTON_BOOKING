import { describe, expect, it, vi } from "vitest";
import { ApiError } from "@/lib/api-error";
import { showFormError } from "./errors";

const invalid = (...fields: string[]) =>
  new ApiError(
    "Common.ValidationFailed",
    "Dữ liệu không hợp lệ.",
    422,
    fields.map((field) => ({ field, code: "x", message: `lỗi ${field}` })),
  );

describe("map lỗi vào form", () => {
  it("422 gắn vào đúng ô, focus ô đầu, không có lỗi chung", () => {
    const setError = vi.fn();
    showFormError(invalid("email", "password"), setError, ["email", "password"]);
    expect(setError.mock.calls).toEqual([
      ["email", { message: "lỗi email" }, { shouldFocus: true }],
      ["password", { message: "lỗi password" }, { shouldFocus: false }],
    ]);
  });

  it("field form không có thì hiện ở lỗi chung", () => {
    const setError = vi.fn();
    showFormError(invalid("idToken"), setError, ["email"]);
    expect(setError.mock.calls).toEqual([["root", { message: "lỗi idToken" }]]);
  });

  it("lỗi khác hiện một lần ở lỗi chung", () => {
    const setError = vi.fn();
    showFormError(new ApiError("Identity.InvalidCredentials", "Sai.", 401), setError, ["email"]);
    expect(setError.mock.calls).toEqual([["root", { message: "Sai." }]]);
  });
});
