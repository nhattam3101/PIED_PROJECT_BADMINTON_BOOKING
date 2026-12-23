import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider, type RouteObject } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";

import { ErrorPage, NotFoundPage, UnauthorizedPage } from ".";

const open = (route: RouteObject) =>
  render(<RouterProvider router={createMemoryRouter([{ path: "/", ...route }])} />);

describe("trang thông báo", () => {
  it.each([
    ["404", <NotFoundPage />, "Lạc đường rồi!"],
    ["403", <UnauthorizedPage />, "Không có quyền truy cập"],
  ])("%s có đúng một đường quay về", (_code, element, title) => {
    open({ element });
    expect(screen.getByRole("heading", { name: title })).toBeDefined();
    expect(screen.getByRole("link", { name: "Về trang chủ" }).getAttribute("href")).toBe("/");
    expect(screen.queryByRole("button")).toBeNull();
  });

  it("lỗi khi render hiện trang lỗi có nút tải lại", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const Broken = () => {
      throw new Error("hỏng");
    };
    open({ element: <Broken />, errorElement: <ErrorPage /> });
    expect(screen.getByRole("heading", { name: "Có lỗi xảy ra" })).toBeDefined();
    expect(screen.getByRole("button", { name: "Tải lại trang" })).toBeDefined();
    vi.restoreAllMocks();
  });
});
