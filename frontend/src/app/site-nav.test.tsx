import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { SiteNav } from "@/shared/components/layout/SiteNav";
import { server } from "@/test/setup";

function open(user: object | null) {
  server.use(
    http.get("http://localhost:3000/api/v1/auth/me", () =>
      user ? HttpResponse.json(user) : HttpResponse.json({ status: 401 }, { status: 401 }),
    ),
    http.post("http://localhost:3000/api/v1/auth/refresh", () => HttpResponse.json({ status: 401 }, { status: 401 })),
  );
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <MemoryRouter>
        <SiteNav />
      </MemoryRouter>
    </QueryClientProvider>,
  );
  return userEvent.setup();
}

describe("SiteNav", () => {
  it("menu mobile mở bằng Enter, Escape đóng và trả focus về nút", async () => {
    const keyboard = open(null);
    const toggle = screen.getByRole("button", { name: "Mở menu" });
    toggle.focus();
    await keyboard.keyboard("{Enter}");
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("navigation", { name: "Menu di động" })).toBeDefined();
    await keyboard.tab();
    await keyboard.keyboard("{Escape}");
    expect(screen.queryByRole("navigation", { name: "Menu di động" })).toBeNull();
    expect(document.activeElement).toBe(toggle);
  });

  it("đã đăng nhập: có tên, Quản lý theo role, Đăng xuất, không còn Đăng nhập", async () => {
    open({ id: "1", email: "a@b.com", fullName: "Nguyễn An", avatarUrl: null, roles: ["OWNER"], permissions: [] });
    expect(await screen.findByRole("link", { name: "Hồ sơ của Nguyễn An" })).toBeDefined();
    expect(screen.getByRole("link", { name: "Quản lý" }).getAttribute("href")).toBe("/owner");
    expect(screen.getByRole("button", { name: "Đăng xuất" })).toBeDefined();
    expect(screen.queryByRole("link", { name: "Đăng nhập" })).toBeNull();
  });
});
