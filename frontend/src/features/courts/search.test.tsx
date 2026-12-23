import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { CourtSearchPage } from "./components/CourtSearchPage";
import { MOCK_COURTS } from "./mock";

function open(path = "/courts") {
  render(
    <MemoryRouter initialEntries={[path]}>
      <CourtSearchPage />
    </MemoryRouter>,
  );
  return userEvent.setup();
}

const names = () => screen.queryAllByRole("heading", { level: 2 }).map((h) => h.textContent);

describe("tìm sân (dữ liệu mẫu)", () => {
  it("ghi rõ là dữ liệu mẫu và hiện đủ sân", () => {
    open();
    expect(screen.getByText(/Dữ liệu mẫu/)).toBeDefined();
    expect(names()).toHaveLength(MOCK_COURTS.length);
  });

  it.each([
    ["tan binh", "Sân Cầu Lông Tân Bình Sports"],
    ["Đỗ Xuân Hợp", "Sân Cầu Lông Quận 9 Champion"],
    ["elite", "Cầu Lông Phú Mỹ Hưng Elite"],
  ])("tìm “%s” theo tên hoặc khu vực, không cần gõ dấu", async (query, expected) => {
    const user = open();
    await user.type(screen.getByLabelText("Khu vực hoặc tên sân"), `${query}{Enter}`);
    expect(names()).toEqual([expected]);
  });

  it("không tìm ra thì có nút xóa bộ lọc", async () => {
    const user = open("/courts?q=khong-co-san-nay");
    expect(screen.getByText("Không tìm thấy sân nào")).toBeDefined();
    await user.click(screen.getByRole("button", { name: "Xóa bộ lọc" }));
    expect(names()).toHaveLength(MOCK_COURTS.length);
    expect(screen.getByLabelText("Khu vực hoặc tên sân")).toHaveProperty("value", "");
  });

  it("ảnh lỗi thì thay bằng hình sân", () => {
    open("/courts?q=elite");
    fireEvent.error(document.querySelector("img[loading=lazy]")!);
    expect(document.querySelector("img[loading=lazy]")).toBeNull();
    expect(screen.getByTestId("court-drawing")).toBeDefined();
  });
});
