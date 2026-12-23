import { afterEach, describe, expect, it, vi } from "vitest";
import { clearPending, cooldownLeft, getPending, setPending } from "./pending";

afterEach(() => {
  clearPending();
  vi.useRealTimers();
});

describe("pending verification", () => {
  it("chỉ đếm ngược khi vừa gửi mã; login không gửi mã nên bấm được ngay", () => {
    vi.useFakeTimers();
    setPending({ email: "a@b.com", password: "p" });
    expect(cooldownLeft()).toBe(0);
    setPending({ email: "a@b.com", password: "p", sentAt: Date.now() });
    expect(cooldownLeft()).toBe(60);
    vi.advanceTimersByTime(45_000);
    expect(cooldownLeft()).toBe(15);
    vi.advanceTimersByTime(60_000);
    expect(cooldownLeft()).toBe(0);
  });

  it("clear xóa email và password", () => {
    setPending({ email: "a@b.com", password: "p" });
    clearPending();
    expect(getPending()).toBeNull();
  });
});
