import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";

import { CourtSearchPage } from "@/features/courts/components/CourtSearchPage";
import { MOCK_COURTS } from "@/features/courts/mock";
import { Hero } from "@/features/landing/components/Hero";
import { SiteNav } from "@/shared/components/layout/SiteNav";
import { SubmitLabel } from "@/shared/components/motion/SubmitLabel";
import { media, server } from "@/test/setup";

const inRouter = (ui: React.ReactNode, path = "/") => render(<MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>);
const rows = () => document.querySelectorAll("li");

afterEach(() => {
  media.reducedMotion = false;
});

describe("hero", () => {
  it("tiêu đề giữ nguyên tên; nút là một thẻ a duy nhất; h1 không bị animate", () => {
    inRouter(<Hero />);
    const heading = screen.getByRole("heading", { level: 1, name: "Tối nay ra sân" });
    expect(heading.getAttribute("style")).toBeNull();
    const link = screen.getByRole("link", { name: "Tìm sân trống" });
    expect(link.getAttribute("href")).toBe("/courts");
    expect(document.querySelectorAll("a")).toHaveLength(1);
    expect(link.style.opacity).toBe("");
  });

  it("reduced motion: không có phần tử nào ở trạng thái đầu", () => {
    media.reducedMotion = true;
    inRouter(<Hero />);
    const moved = [...document.querySelectorAll<HTMLElement>("*")].filter(
      (el) => (el.style.transform && el.style.transform !== "none") || el.style.opacity === "0",
    );
    expect(moved).toEqual([]);
  });
});

describe("lọc sân", () => {
  it("lần tải đầu không có hàng nào bắt đầu từ opacity 0", () => {
    inRouter(<CourtSearchPage />, "/courts");
    expect([...rows()].map((row) => row.style.opacity)).not.toContain("0");
  });

  it("tìm liên tiếp: hàng cũ ẩn ngay rồi rời DOM, không sót", async () => {
    const user = userEvent.setup();
    inRouter(<CourtSearchPage />, "/courts");
    for (const query of ["elite", "tan binh", "zzz", "", "go vap"]) {
      const input = screen.getByLabelText("Khu vực hoặc tên sân");
      await user.clear(input);
      await user.type(input, `${query}{Enter}`);
    }
    expect(screen.getAllByRole("heading", { level: 2 })).toHaveLength(1);
    await waitFor(() => expect(rows()).toHaveLength(1));
    await user.clear(screen.getByLabelText("Khu vực hoặc tên sân"));
    await user.click(screen.getByRole("button", { name: "Tìm" }));
    await waitFor(() => expect(rows()).toHaveLength(MOCK_COURTS.length));
  });
});

describe("menu mobile", () => {
  it("đang đóng thì inert, xong thì rời DOM", async () => {
    server.use(http.get("http://localhost:3000/api/v1/auth/me", () => new Promise<HttpResponse<null>>(() => {})));
    const user = userEvent.setup();
    inRouter(
      <QueryClientProvider client={new QueryClient()}>
        <SiteNav />
      </QueryClientProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Mở menu" }));
    const menu = document.getElementById("site-menu")!;
    await user.keyboard("{Escape}");
    expect(menu.hasAttribute("inert")).toBe(true);
    await waitFor(() => expect(document.getElementById("site-menu")).toBeNull());
  });
});

describe("nút submit", () => {
  it("đang xử lý: đổi nhãn và có vòng xoay", async () => {
    const view = render(<SubmitLabel busy={false} idle="Đăng nhập" pending="Đang xử lý..." />);
    expect(view.container.textContent).toBe("Đăng nhập");
    view.rerender(<SubmitLabel busy idle="Đăng nhập" pending="Đang xử lý..." />);
    expect(await screen.findByText("Đang xử lý...")).toBeDefined();
    expect(view.container.querySelector("svg")).not.toBeNull();
    await waitFor(() => expect(view.container.textContent).toBe("Đang xử lý..."));
  });
});
