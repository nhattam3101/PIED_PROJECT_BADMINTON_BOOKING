/** Google Identity Services: tải script một lần, `initialize` một lần. */
const SRC = "https://accounts.google.com/gsi/client";

interface GoogleId {
  initialize(config: { client_id: string; callback: (response: { credential: string }) => void }): void;
  renderButton(parent: HTMLElement, options: Record<string, string | number>): void;
}

declare global {
  interface Window {
    google?: { accounts: { id: GoogleId } };
  }
}

let loading: Promise<GoogleId> | null = null;
let handler: (idToken: string) => void = () => {};

function load(clientId: string) {
  return new Promise<GoogleId>((resolve, reject) => {
    const script = document.createElement("script");
    const done = () => {
      const id = window.google?.accounts.id;
      if (!id) {
        script.remove();
        return reject(new Error("Google script"));
      }
      // Callback cố định từ lúc initialize, nên chuyển tiếp tới form đang mở.
      id.initialize({ client_id: clientId, callback: ({ credential }) => handler(credential) });
      resolve(id);
    };
    if (window.google) return done();
    script.src = SRC;
    script.async = true;
    script.onload = done;
    script.onerror = done;
    document.head.append(script);
  });
}

export function loadGoogle(clientId: string) {
  // Lỗi thì bỏ cache để lần vào trang sau thử lại.
  loading ??= load(clientId).catch((error: unknown) => {
    loading = null;
    throw error;
  });
  return loading;
}

/** Đăng ký nơi nhận idToken, trả về hàm gỡ. */
export function onGoogleToken(next: (idToken: string) => void) {
  handler = next;
  return () => {
    handler = () => {};
  };
}

/** Chỉ cho test. */
export function resetGoogle() {
  loading = null;
  handler = () => {};
  document.querySelector(`script[src="${SRC}"]`)?.remove();
}
