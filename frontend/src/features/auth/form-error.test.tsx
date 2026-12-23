import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";

import { FormError } from "./components/FormError";

describe("FormError", () => {
  it("khi có lỗi thì cuộn tới, để bàn phím di động không che", () => {
    const scroll = vi.fn();
    Element.prototype.scrollIntoView = scroll;
    const view = render(<FormError />, { wrapper: MemoryRouter });
    expect(scroll).not.toHaveBeenCalled();
    view.rerender(<FormError message="Email hoặc mật khẩu không đúng." />);
    expect(scroll).toHaveBeenCalledWith({ block: "start" });
  });
});
