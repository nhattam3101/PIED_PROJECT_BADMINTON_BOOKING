import { QueryClient, QueryClientProvider, focusManager } from "@tanstack/react-query";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { delay, http, HttpResponse } from "msw";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";

import { routes } from "@/app/router";
import { createSessionEndHandler } from "@/app/session";
import { clearPending, getPending } from "@/features/auth/pending";
import { setOnSessionEnd } from "@/lib/axios";
import { server } from "@/test/setup";

// React Router tạo Request với AbortSignal của jsdom, Request của Node không nhận. Chỉ là chuyện của môi trường test.
const NodeRequest = globalThis.Request;
globalThis.Request = class extends NodeRequest {
  constructor(input: RequestInfo | URL, init?: RequestInit) {
    super(input, { ...init, signal: undefined });
  }
};

const api = (path: string) => `http://localhost:3000/api/v1${path}`;
const problem = (status: number, code: string, detail: string, extra = {}) =>
  HttpResponse.json({ status, code, detail, ...extra }, { status });
const userWith = (...roles: string[]) => ({
  id: "u1",
  email: "an@b.com",
  fullName: "Nguyễn An",
  avatarUrl: null,
  roles,
  permissions: [],
});

/** BE giả có phiên: verify/login thành công thì /auth/me trả user. */
function backend(initial: ReturnType<typeof userWith> | null = null) {
  const state = { user: initial, me: 0, bodies: [] as unknown[] };
  const unauthorized = () => problem(401, "Auth.Unauthorized", "Chưa đăng nhập.");
  const signIn = async ({ request }: { request: Request }) => {
    state.bodies.push(await request.json());
    state.user = userWith("CUSTOMER");
    return HttpResponse.json(state.user);
  };
  server.use(
    http.get(api("/auth/me"), () => (state.me++, state.user ? HttpResponse.json(state.user) : unauthorized())),
    http.post(api("/auth/refresh"), () => problem(401, "Identity.InvalidRefreshToken", "Phiên đã hết hạn.")),
    http.post(api("/auth/register"), () => new HttpResponse(null, { status: 204 })),
    http.post(api("/auth/resend-verification"), () => new HttpResponse(null, { status: 204 })),
    http.post(api("/auth/verify-email"), signIn),
    http.post(api("/auth/login"), signIn),
    http.post(api("/auth/logout"), () => ((state.user = null), new HttpResponse(null, { status: 204 }))),
  );
  return state;
}

function open(path: string) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  setOnSessionEnd(createSessionEndHandler(client, router));
  render(
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
  const url = () => router.state.location.pathname + router.state.location.search;
  return { router, client, url, user: userEvent.setup() };
}

const field = (label: string) => screen.getByLabelText(label);
const button = (name: string | RegExp) => screen.getByRole("button", { name });
const heading = (name: string) => screen.findByRole("heading", { name });

afterEach(() => {
  clearPending();
  vi.unstubAllGlobals();
});

describe("guard", () => {
  it("đang tải thì không nháy login; F5 giữ phiên", async () => {
    backend(userWith("CUSTOMER"));
    const app = open("/profile");
    expect(screen.getByRole("status")).toBeDefined();
    expect(app.url()).toBe("/profile");
    await heading("Hồ sơ cá nhân");
    expect(app.url()).toBe("/profile");
  });

  it("khách vào trang cần đăng nhập: về /login?next=", async () => {
    backend();
    const app = open("/profile?tab=1");
    await heading("Đăng nhập");
    expect(app.url()).toBe(`/login?next=${encodeURIComponent("/profile?tab=1")}`);
  });

  it.each([
    ["500", () => problem(500, "Common.Unexpected", "Lỗi máy chủ.")],
    ["lỗi mạng", () => HttpResponse.error()],
  ])("/auth/me gặp %s không phải khách: có nút thử lại", async (_name, fail) => {
    backend(userWith("CUSTOMER"));
    server.use(http.get(api("/auth/me"), fail, { once: true }));
    const app = open("/profile");
    await app.user.click(within(await screen.findByRole("alert")).getByRole("button", { name: "Thử lại" }));
    await heading("Hồ sơ cá nhân");
  });

  it("sai role thì /unauthorized", async () => {
    backend(userWith("STAFF"));
    const app = open("/admin");
    await waitFor(() => expect(app.url()).toBe("/unauthorized"));
  });

  it("đã đăng nhập vào /login với next không đủ quyền: về trang theo role", async () => {
    backend(userWith("CUSTOMER"));
    const app = open("/login?next=%2Fadmin");
    await waitFor(() => expect(app.url()).toBe("/"));
  });

  it("khách không gọi lại /auth/me khi focus cửa sổ", async () => {
    const state = backend();
    open("/login");
    await heading("Đăng nhập");
    const calls = state.me;
    focusManager.setFocused(false);
    focusManager.setFocused(true);
    await delay(50);
    expect(state.me).toBe(calls);
    focusManager.setFocused(undefined);
  });
});

describe("đăng ký và xác thực", () => {
  async function fillRegister(user: ReturnType<typeof userEvent.setup>) {
    await heading("Đăng ký");
    await user.type(field("Họ và Tên"), "Nguyễn An");
    await user.type(field("Địa chỉ Email"), "an@b.com");
    await user.type(field("Mật khẩu"), "matkhau1 ");
    await user.click(button("Đăng ký tài khoản"));
  }

  it("register → verify → vào trang next; password không lọt ra URL/state", async () => {
    const state = backend();
    const app = open("/register?next=%2Fprofile");
    await fillRegister(app.user);

    await heading("Xác thực email");
    expect(app.url()).toBe("/verify-email?next=%2Fprofile");
    expect(app.router.state.location.state).toBeNull();
    expect(screen.queryByLabelText("Mật khẩu")).toBeNull();
    expect(button(/Gửi lại mã sau \d+s/)).toHaveProperty("disabled", true);

    await app.user.click(field("Mã xác thực"));
    await app.user.paste("123 456");
    await app.user.click(button("Xác nhận"));

    await heading("Hồ sơ cá nhân");
    expect(state.bodies).toEqual([{ email: "an@b.com", password: "matkhau1 ", code: "123456" }]);
    expect(getPending()).toBeNull();
  });

  it("F5 ở trang verify: phải nhập lại email và password", async () => {
    backend();
    open("/verify-email");
    await heading("Xác thực email");
    expect(field("Địa chỉ Email")).toHaveProperty("value", "");
    expect(field("Mật khẩu")).toHaveProperty("value", "");
    expect(button("Gửi lại mã")).toHaveProperty("disabled", false);
  });

  it("rời luồng verify thì xóa password trong bộ nhớ", async () => {
    backend();
    const app = open("/register");
    await fillRegister(app.user);
    await heading("Xác thực email");
    expect(getPending()).not.toBeNull();
    await app.router.navigate("/login");
    await waitFor(() => expect(getPending()).toBeNull());
  });

  it("EmailNotVerified: sang verify, gửi lại mã bấm được ngay, rồi mới đếm ngược", async () => {
    backend();
    server.use(http.post(api("/auth/login"), () => problem(403, "Identity.EmailNotVerified", "Chưa xác thực.")));
    const app = open("/login");
    await heading("Đăng nhập");
    await app.user.type(field("Địa chỉ Email"), "an@b.com");
    await app.user.type(field("Mật khẩu"), "matkhau1");
    await app.user.click(button("Đăng nhập"));

    await heading("Xác thực email");
    expect(screen.getByText(/Đăng nhập không gửi mã/)).toBeDefined();
    await app.user.click(button("Gửi lại mã"));
    await screen.findByRole("button", { name: /Gửi lại mã sau \d+s/ });
  });

  it("CodeRequestTooMany hiện message của BE, không đếm ngược", async () => {
    backend();
    server.use(
      http.post(api("/auth/resend-verification"), () =>
        problem(400, "Identity.CodeRequestTooMany", "Bạn đã yêu cầu quá nhiều mã."),
      ),
    );
    const app = open("/verify-email");
    await heading("Xác thực email");
    await app.user.type(field("Địa chỉ Email"), "an@b.com");
    await app.user.click(button("Gửi lại mã"));
    expect(await screen.findByRole("alert")).toHaveProperty("textContent", "Bạn đã yêu cầu quá nhiều mã.");
    expect(button("Gửi lại mã")).toHaveProperty("disabled", false);
  });

  it.each([
    ["Identity.EmailTaken", "/register", "Đăng ký tài khoản"],
    ["Identity.EmailAlreadyVerified", "/verify-email", "Gửi lại mã"],
  ])("%s dẫn sang login với email điền sẵn", async (code, path, action) => {
    backend();
    const fail = () => problem(409, code, "Email đã dùng.");
    server.use(http.post(api("/auth/register"), fail), http.post(api("/auth/resend-verification"), fail));
    const app = open(path);
    if (path === "/register") await fillRegister(app.user);
    else {
      await heading("Xác thực email");
      await app.user.type(field("Địa chỉ Email"), "an@b.com");
      await app.user.click(button(action));
    }
    await app.user.click(await screen.findByRole("link", { name: "Đăng nhập với email này" }));
    await heading("Đăng nhập");
    expect(field("Địa chỉ Email")).toHaveProperty("value", "an@b.com");
  });

  it("422 hiện dưới đúng ô và chỉ một lần", async () => {
    backend();
    server.use(
      http.post(api("/auth/register"), () =>
        problem(422, "Common.ValidationFailed", "Dữ liệu không hợp lệ.", {
          errors: [{ field: "email", code: "Identity.EmailInvalid", message: "Email BE từ chối." }],
        }),
      ),
    );
    const app = open("/register");
    await fillRegister(app.user);
    await screen.findByText("Email BE từ chối.");
    expect(screen.getAllByText("Email BE từ chối.")).toHaveLength(1);
    expect(screen.queryByText("Dữ liệu không hợp lệ.")).toBeNull();
    expect(field("Địa chỉ Email").getAttribute("aria-invalid")).toBe("true");
    expect(document.activeElement).toBe(field("Địa chỉ Email"));
  });
});

describe("kết thúc phiên", () => {
  it("logout: gọi API, xóa cache, tải lại về /login", async () => {
    const state = backend(userWith("CUSTOMER"));
    const app = open("/profile");
    await heading("Hồ sơ cá nhân");
    const replace = vi.fn();
    vi.stubGlobal("location", { href: "http://localhost:3000/profile", replace });
    await app.user.click(within(screen.getByRole("main")).getByRole("button", { name: "Đăng xuất" }));
    await waitFor(() => expect(replace).toHaveBeenCalledWith("/login"));
    expect(state.user).toBeNull();
    // Observer còn mount có thể tạo lại query rỗng trước khi trang tải lại: chỉ cần không còn dữ liệu user.
    expect(app.client.getQueryCache().getAll().filter((query) => query.state.data)).toEqual([]);
  });

  it("hết phiên khi đang dùng: về /login?next=<trang cũ>", async () => {
    const state = backend(userWith("CUSTOMER"));
    const app = open("/profile");
    await heading("Hồ sơ cá nhân");
    state.user = null;
    await app.client.refetchQueries();
    await waitFor(() => expect(app.url()).toBe("/login?next=%2Fprofile"));
    await heading("Đăng nhập");
  });

  it.each(["/", "/courts", "/khong-co-trang"])("hết phiên ở trang công khai %s: ở lại, chỉ bỏ user", async (path) => {
    const state = backend(userWith("CUSTOMER"));
    const app = open(path);
    await screen.findByRole("button", { name: "Đăng xuất" });
    state.user = null;
    await app.client.refetchQueries();
    await waitFor(() => expect(app.client.getQueryData(["me"])).toBeNull());
    await delay(50);
    expect(app.url()).toBe(path);
    expect(screen.queryByRole("button", { name: "Đăng xuất" })).toBeNull();
  });
});
