import { AxiosError } from "axios";
import { delay, http, HttpResponse } from "msw";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { server } from "@/test/setup";

const api = (path: string) => `http://localhost:3000/api/v1${path}`;

// Mã lỗi và status lấy từ BE @ a712869: CommonErrors (Result.cs), IdentityErrors.
const problem = (status: number, code: string, detail: string, extra = {}) =>
  HttpResponse.json(
    { status, code, detail, traceId: "t1", ...extra },
    { status, headers: { "Content-Type": "application/problem+json" } },
  );
const unauthorized = () => problem(401, "Auth.Unauthorized", "Bạn chưa đăng nhập.");
const refreshRejected = () =>
  problem(401, "Identity.InvalidRefreshToken", "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.");

/** Server giả: access token hết hạn cho tới khi /auth/refresh chạy. */
function expiredSession() {
  const calls = { refresh: 0 };
  let valid = false;
  const guarded = (body: object) => () => (valid ? HttpResponse.json(body) : unauthorized());
  server.use(
    http.get(api("/auth/me"), guarded({ id: "u1" })),
    http.get(api("/things"), guarded({ items: [] })),
    http.post(api("/auth/refresh"), async () => {
      calls.refresh++;
      await delay(20);
      valid = true;
      return HttpResponse.json({ id: "u1" });
    }),
  );
  return calls;
}

const onEnd = vi.fn();

/** Mỗi lần gọi là một "tab": một instance module riêng. */
async function openModule() {
  vi.resetModules();
  const module = await import("./axios");
  module.setOnSessionEnd(onEnd);
  return module;
}
const openTab = async () => (await openModule()).apiClient;

beforeEach(() => {
  onEnd.mockClear();
  let queue: Promise<unknown> = Promise.resolve();
  Object.defineProperty(navigator, "locks", {
    configurable: true,
    value: {
      request: (_name: string, task: () => Promise<unknown>) => {
        const run = queue.then(task);
        queue = run.catch(() => {});
        return run;
      },
    },
  });
});

describe("request", () => {
  it("dùng base path /api/v1, không gắn Authorization, trả thẳng body", async () => {
    let auth: string | null = "chưa gọi";
    server.use(
      http.get(api("/things"), ({ request }) => {
        auth = request.headers.get("authorization");
        return HttpResponse.json({ data: 1 });
      }),
    );
    const client = await openTab();
    await expect(client.get("/things")).resolves.toEqual({ data: 1 });
    expect(auth).toBeNull();
  });

  it("chấp nhận 204", async () => {
    server.use(http.post(api("/auth/logout"), () => new HttpResponse(null, { status: 204 })));
    const client = await openTab();
    await expect(client.post("/auth/logout")).resolves.toBe("");
  });
});

describe("refresh", () => {
  it("nhiều request cùng 401 chỉ refresh một lần rồi retry", async () => {
    const calls = expiredSession();
    const client = await openTab();
    const results = await Promise.all([client.get("/things"), client.get("/things"), client.get("/things")]);
    expect(results).toEqual([{ items: [] }, { items: [] }, { items: [] }]);
    expect(calls.refresh).toBe(1);
  });

  it("hai tab chỉ refresh một lần", async () => {
    const calls = expiredSession();
    const [a, b] = [await openTab(), await openTab()];
    await Promise.all([a.get("/things"), b.get("/things")]);
    expect(calls.refresh).toBe(1);
  });

  it("/auth/me trong lock không đi qua interceptor: không lặp, không tự khóa", async () => {
    const calls = expiredSession();
    let me = 0;
    server.events.on("request:start", ({ request }) => {
      if (request.url === api("/auth/me")) me++;
    });
    const client = await openTab();
    await expect(client.get("/auth/me")).resolves.toEqual({ id: "u1" });
    expect(calls.refresh).toBe(1);
    expect(me).toBe(3); // request gốc, probe trong lock, retry
    server.events.removeAllListeners();
  });

  it("retry vẫn 401 thì dừng, không refresh lần hai", async () => {
    let refresh = 0;
    let things = 0;
    server.use(
      http.get(api("/things"), () => (things++, unauthorized())),
      http.get(api("/auth/me"), unauthorized),
      http.post(api("/auth/refresh"), () => (refresh++, HttpResponse.json({}))),
    );
    const client = await openTab();
    await expect(client.get("/things")).rejects.toMatchObject({ status: 401, code: "Auth.Unauthorized" });
    expect([things, refresh]).toEqual([2, 1]);
  });

  it("401 Identity.InvalidCredentials không kích hoạt refresh", async () => {
    server.use(
      http.post(api("/auth/login"), () =>
        problem(401, "Identity.InvalidCredentials", "Email hoặc mật khẩu không đúng."),
      ),
    );
    const client = await openTab();
    await expect(client.post("/auth/login", {})).rejects.toMatchObject({ code: "Identity.InvalidCredentials" });
    expect(onEnd).not.toHaveBeenCalled();
  });

  it("refresh bị từ chối: báo onSessionEnd, lỗi trả về là 401", async () => {
    server.use(
      http.get(api("/things"), unauthorized),
      http.get(api("/auth/me"), unauthorized),
      http.post(api("/auth/refresh"), refreshRejected),
    );
    const client = await openTab();
    await expect(client.get("/things")).rejects.toMatchObject({ status: 401, code: "Identity.InvalidRefreshToken" });
    expect(onEnd).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["500", () => problem(500, "Common.Unexpected", "Đã có lỗi xảy ra. Vui lòng thử lại sau.")],
    ["lỗi mạng", () => HttpResponse.error()],
  ])("refresh gặp %s thì không đăng xuất", async (_name, refresh) => {
    server.use(
      http.get(api("/things"), unauthorized),
      http.get(api("/auth/me"), unauthorized),
      http.post(api("/auth/refresh"), refresh),
    );
    const client = await openTab();
    await expect(client.get("/things")).rejects.not.toMatchObject({ status: 401 });
    expect(onEnd).not.toHaveBeenCalled();
  });
});

describe("lock phiên", () => {
  const bounded = <T>(promise: Promise<T>) =>
    Promise.race([promise, delay(1000).then(() => Promise.reject(new Error("treo")))]);

  it.each(["có Web Locks", "không có Web Locks"])(
    "đang giữ lock mà nhận 401 Auth.Unauthorized thì không treo, lỗi là ApiError (%s)",
    async (mode) => {
      if (mode === "không có Web Locks") Object.defineProperty(navigator, "locks", { value: undefined });
      let refresh = 0;
      server.use(
        http.post(api("/auth/logout"), unauthorized),
        http.post(api("/auth/refresh"), () => (refresh++, HttpResponse.json({}))),
      );
      const { sessionClient, withSessionLock } = await openModule();
      await expect(bounded(withSessionLock(() => sessionClient.post("/auth/logout")))).rejects.toMatchObject({
        name: "ApiError",
        status: 401,
      });
      expect(refresh).toBe(0);
      // lỗi không được giữ lock lại
      await expect(bounded(withSessionLock(() => Promise.resolve("ok")))).resolves.toBe("ok");
    },
  );

  it("request cần refresh chờ lock được thả rồi mới refresh", async () => {
    const calls = expiredSession();
    const { apiClient, withSessionLock } = await openModule();
    let release!: () => void;
    const held = withSessionLock(() => new Promise<void>((resolve) => (release = resolve)));
    const request = apiClient.get("/things");
    await delay(60);
    expect(calls.refresh).toBe(0);
    release();
    await Promise.all([held, request]);
    expect(calls.refresh).toBe(1);
  });
});

describe("chuẩn hóa lỗi", () => {
  it("map ProblemDetails 422 kèm errors[]", async () => {
    const errors = [{ field: "password", code: "Identity.PasswordWeak", message: "Mật khẩu yếu." }];
    server.use(
      http.post(api("/auth/register"), () =>
        problem(422, "Validation.Failed", "Dữ liệu không hợp lệ.", { errors }),
      ),
    );
    const client = await openTab();
    await expect(client.post("/auth/register", {})).rejects.toMatchObject({
      name: "ApiError",
      status: 422,
      code: "Validation.Failed",
      message: "Dữ liệu không hợp lệ.",
      traceId: "t1",
      errors,
    });
  });

  it.each([
    ["500 rỗng (BE tắt sau proxy)", () => new HttpResponse(null, { status: 500 }), "Client.BadResponse", /sự cố/],
    ["trang HTML 502", () => new HttpResponse("<html>", { status: 502 }), "Client.BadResponse", /sự cố/],
    ["mất mạng", () => HttpResponse.error(), "Client.Network", /Không kết nối được/],
  ])("%s thành ApiError tiếng Việt", async (_name, handler, code, message) => {
    server.use(http.get(api("/things"), handler));
    const client = await openTab();
    await expect(client.get("/things")).rejects.toMatchObject({
      name: "ApiError",
      code,
      message: expect.stringMatching(message),
      errors: [],
    });
  });

  it("429 báo thử lại sau, không tự retry", async () => {
    let count = 0;
    server.use(http.get(api("/things"), () => (count++, problem(429, "Common.RateLimited", "x"))));
    const client = await openTab();
    await expect(client.get("/things")).rejects.toMatchObject({ status: 429, message: expect.stringMatching(/thử lại sau/) });
    expect(count).toBe(1);
  });

  it("timeout thành ApiError tiếng Việt", async () => {
    // MSW trong jsdom không kích hoạt timeout của XHR nên giả lập lỗi mà axios ném ra.
    const client = await openTab();
    const adapter = () => Promise.reject(new AxiosError("timeout", "ECONNABORTED"));
    await expect(client.get("/things", { adapter })).rejects.toMatchObject({
      code: "Client.Timeout",
      message: expect.stringMatching(/quá lâu/),
    });
  });
});
