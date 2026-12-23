import { cleanup } from "@testing-library/react";
import { setupServer } from "msw/node";
import { afterAll, afterEach, beforeAll } from "vitest";

export const server = setupServer();

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => {
  cleanup();
  server.resetHandlers();
});
afterAll(() => server.close());

// jsdom chưa có scrollTo; ScrollRestoration của router gọi nó.
window.scrollTo = () => {};

// jsdom không có matchMedia và IntersectionObserver; motion cần cả hai. Test đổi `media.reducedMotion` để giả lập.
export const media = { reducedMotion: false };
window.matchMedia = (query: string) =>
  ({
    media: query,
    get matches() {
      return media.reducedMotion && query.includes("reduce");
    },
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
  }) as unknown as MediaQueryList;
window.IntersectionObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
} as unknown as typeof IntersectionObserver;
