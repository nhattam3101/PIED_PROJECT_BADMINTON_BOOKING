import { describe, expect, it } from "vitest";
import { destinationFor, safeNext } from "./redirect";

describe("safeNext chống open redirect", () => {
  it.each(["/profile", "/courts?q=a#b"])("nhận %s", (next) => expect(safeNext(next)).toBe(next));

  it.each([
    null,
    "",
    "profile",
    "https://evil.com",
    "javascript:alert(1)",
    "//evil.com",
    "/\\evil.com",
    "/\t/evil.com",
    "/\n/evil.com",
    "/a/..//evil.com",
    "/login",
    "/Register/",
    "/verify-email?next=/x",
  ])("từ chối %j", (next) => expect(safeNext(next)).toBeNull());
});

describe("destinationFor", () => {
  it("không có next thì theo role: ADMIN trước OWNER, STAFF như CUSTOMER", () => {
    expect(destinationFor(null, ["CUSTOMER", "OWNER", "ADMIN"])).toBe("/admin");
    expect(destinationFor(null, ["CUSTOMER", "OWNER"])).toBe("/owner");
    expect(destinationFor(null, ["STAFF"])).toBe("/");
    expect(destinationFor(null, [])).toBe("/");
  });

  it("next hợp lệ và đủ quyền thì đi theo next", () => {
    expect(destinationFor("/profile", ["ADMIN"])).toBe("/profile");
    expect(destinationFor("/owner", ["ADMIN", "OWNER"])).toBe("/owner");
  });

  it.each(["/admin", "/Admin/users", "/admin?x=1"])("next %s không đủ quyền thì về trang theo role", (next) => {
    expect(destinationFor(next, ["OWNER"])).toBe("/owner");
    expect(destinationFor(next, ["CUSTOMER"])).toBe("/");
  });
});
