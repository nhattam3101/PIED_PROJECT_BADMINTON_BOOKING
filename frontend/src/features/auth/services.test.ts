import { delay, http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { server } from "@/test/setup";
import { authService } from "./services";

describe("request giữ lock phiên", () => {
  it.each([
    ["/auth/login", () => authService.login({ email: "a@b.com", password: "p" })],
    ["/auth/verify-email", () => authService.verifyEmail({ email: "a@b.com", password: "p", code: "123456" })],
    ["/auth/logout", () => authService.logout()],
    ["/auth/google", () => authService.google("id-token")],
  ])("%s nhận 401 Auth.Unauthorized thì không treo", async (path, call) => {
    server.use(
      http.post(`http://localhost:3000/api/v1${path}`, () =>
        HttpResponse.json({ code: "Auth.Unauthorized", detail: "x" }, { status: 401 }),
      ),
    );
    const hung = delay(1000).then(() => Promise.reject(new Error("treo")));
    await expect(Promise.race([call(), hung])).rejects.toMatchObject({ name: "ApiError", status: 401 });
  });
});
