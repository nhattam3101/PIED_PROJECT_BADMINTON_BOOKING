import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { delay, http, HttpResponse } from "msw";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { routes } from "@/app/router";
import { resetGoogle } from "@/features/auth/google";
import { server } from "@/test/setup";

// React Router tạo Request với AbortSignal của jsdom, Request của Node không nhận.
const NodeRequest = globalThis.Request;
globalThis.Request = class extends NodeRequest {
  constructor(input: RequestInfo | URL, init?: RequestInit) {
    super(input, { ...init, signal: undefined });
  }
};

const api = (path: string) => `http://localhost:3000/api/v1${path}`;
const problem = (status: number, code: string, detail: string) =>
  HttpResponse.json({ status, code, detail }, { status });
const user = { id: "u1", email: "an@b.com", fullName: "Nguyễn An", avatarUrl: null, roles: ["CUSTOMER"], permissions: [] };
const script = () => document.querySelectorAll('script[src="https://accounts.google.com/gsi/client"]');

/** BE giả: `calls` ghi mọi request đăng nhập. */
function backend() {
  const state = { user: null as typeof user | null, calls: [] as unknown[] };
  const signIn = async ({ request }: { request: Request }) => {
    state.calls.push(await request.json());
    await delay(30);
    state.user = user;
    return HttpResponse.json(user);
  };
  server.use(
    http.get(api("/auth/me"), () =>
      state.user ? HttpResponse.json(state.user) : problem(401, "Auth.Unauthorized", "Chưa đăng nhập."),
    ),
    http.post(api("/auth/refresh"), () => problem(401, "Identity.InvalidRefreshToken", "Hết hạn.")),
    http.post(api("/auth/google"), signIn),
    http.post(api("/auth/login"), signIn),
  );
  return state;
}

/** `google` giả: `signIn` gọi callback đã đăng ký như khi người dùng chọn tài khoản. */
function fakeGoogle() {
  let callback: (response: { credential: string }) => void = () => {};
  const id = {
    initialize: vi.fn((config: { callback: typeof callback }) => {
      callback = config.callback;
    }),
    renderButton: vi.fn(),
  };
  return { id, signIn: () => act(async () => callback({ credential: "id-token" })) };
}

const install = (google: ReturnType<typeof fakeGoogle>) =>
  vi.stubGlobal("google", { accounts: { id: google.id } });

function open(path: string) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  render(
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
  const url = () => router.state.location.pathname + router.state.location.search;
  return { router, client, url, user: userEvent.setup() };
}

const ready = (google: ReturnType<typeof fakeGoogle>) => waitFor(() => expect(google.id.renderButton).toHaveBeenCalled());
const submit = () => screen.getByRole("button", { name: /Đăng nhập|Đang xử lý/ });

beforeEach(() => vi.stubEnv("VITE_GOOGLE_CLIENT_ID", "client-id"));
afterEach(() => {
  resetGoogle();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("đăng nhập Google", () => {
  it.each([
    ["/login", "/"],
    ["/register", "/"],
    ["/login?next=%2Fprofile", "/profile"],
    ["/register?next=%2Fprofile", "/profile"],
  ])("%s: gửi idToken rồi về %s", async (path, destination) => {
    const state = backend();
    const google = fakeGoogle();
    install(google);
    const app = open(path);
    await ready(google);
    expect(google.id.renderButton.mock.lastCall?.[1]).toMatchObject({
      type: "standard",
      theme: "outline",
      size: "large",
      shape: "pill",
      text: "continue_with",
      locale: "vi",
    });
    await google.signIn();
    await waitFor(() => expect(app.url()).toBe(destination));
    expect(state.calls).toEqual([{ idToken: "id-token" }]);
    expect(JSON.stringify([{ ...localStorage }, { ...sessionStorage }])).not.toContain("id-token");
  });

  it.each([
    [401, "Identity.InvalidGoogleToken", "Phiên Google không hợp lệ."],
    [403, "Identity.GoogleEmailNotVerified", "Email Google chưa xác minh."],
    [403, "Identity.AccountBanned", "Tài khoản đã bị khóa."],
    [429, "Common.RateLimited", "Bạn thao tác quá nhanh. Vui lòng thử lại sau ít phút."],
  ])("%s %s: hiện lỗi trong form", async (status, code, message) => {
    backend();
    server.use(http.post(api("/auth/google"), () => problem(status, code, message)));
    const google = fakeGoogle();
    install(google);
    const app = open("/login");
    await ready(google);
    await google.signIn();
    expect((await screen.findByRole("alert")).textContent).toBe(message);
    expect(app.url()).toBe("/login");
  });

  it("/register: lỗi Google thay lỗi email trùng, không sót link đăng nhập", async () => {
    backend();
    server.use(
      http.post(api("/auth/register"), () => problem(409, "Identity.EmailTaken", "Email đã được dùng.")),
      http.post(api("/auth/google"), () => problem(403, "Identity.AccountBanned", "Tài khoản đã bị khóa.")),
    );
    const google = fakeGoogle();
    install(google);
    const app = open("/register");
    await ready(google);
    await app.user.type(screen.getByLabelText("Họ và Tên"), "Nguyễn An");
    await app.user.type(screen.getByLabelText("Địa chỉ Email"), "an@b.com");
    await app.user.type(screen.getByLabelText("Mật khẩu"), "matkhau1");
    await app.user.click(screen.getByRole("button", { name: "Đăng ký tài khoản" }));
    await screen.findByRole("link", { name: "Đăng nhập với email này" });
    await google.signIn();
    await screen.findByText("Tài khoản đã bị khóa.");
    expect(screen.queryByRole("link", { name: "Đăng nhập với email này" })).toBeNull();
  });

  it("đang chờ Google: khóa cả nút gửi lẫn nút Google", async () => {
    const state = backend();
    const google = fakeGoogle();
    install(google);
    open("/login");
    await ready(google);
    await google.signIn();
    await google.signIn();
    expect(submit()).toHaveProperty("disabled", true);
    await waitFor(() => expect(state.user).not.toBeNull());
    expect(state.calls).toHaveLength(1);
  });

  it("đang chờ đăng nhập email: bỏ qua Google", async () => {
    const state = backend();
    const google = fakeGoogle();
    install(google);
    const app = open("/login");
    await ready(google);
    await app.user.type(screen.getByLabelText("Địa chỉ Email"), "an@b.com");
    await app.user.type(screen.getByLabelText("Mật khẩu"), "matkhau1");
    await app.user.click(submit());
    await google.signIn();
    await waitFor(() => expect(app.url()).toBe("/"));
    expect(state.calls).toEqual([{ email: "an@b.com", password: "matkhau1" }]);
  });

  it("thiếu client id: không tải script, không có nút và chữ hoặc", async () => {
    vi.stubEnv("VITE_GOOGLE_CLIENT_ID", "");
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    backend();
    open("/login");
    await screen.findByRole("heading", { name: "Đăng nhập" });
    expect(screen.queryByText("hoặc")).toBeNull();
    expect(script()).toHaveLength(0);
    expect(warn).toHaveBeenCalled();
  });

  it("script lỗi: ẩn nút, form email vẫn dùng được, vào lại thì thử lại", async () => {
    const state = backend();
    const app = open("/login");
    await screen.findByText("hoặc");
    fireEvent.error(script()[0]);
    await waitFor(() => expect(screen.queryByText("hoặc")).toBeNull());
    expect(script()).toHaveLength(0);
    await app.user.type(screen.getByLabelText("Địa chỉ Email"), "an@b.com");
    await app.user.type(screen.getByLabelText("Mật khẩu"), "matkhau1");
    await app.user.click(submit());
    await waitFor(() => expect(app.url()).toBe("/"));
    expect(state.calls).toHaveLength(1);
  });

  it("chuyển /login ↔ /register: một script, initialize một lần", async () => {
    backend();
    const google = fakeGoogle();
    const app = open("/login");
    await screen.findByText("hoặc");
    expect(script()).toHaveLength(1);
    install(google);
    fireEvent.load(script()[0]);
    await ready(google);
    await app.user.click(screen.getByRole("link", { name: "Tạo tài khoản ngay" }));
    await screen.findByRole("heading", { name: "Đăng ký" });
    await waitFor(() => expect(google.id.renderButton).toHaveBeenCalledTimes(2));
    expect(script()).toHaveLength(1);
    expect(google.id.initialize).toHaveBeenCalledTimes(1);
  });

  it("trang khác không tải script", async () => {
    backend();
    open("/");
    await delay(50);
    expect(script()).toHaveLength(0);
  });
});
