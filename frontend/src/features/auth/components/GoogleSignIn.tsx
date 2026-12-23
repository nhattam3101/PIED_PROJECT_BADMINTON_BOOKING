import { useEffect, useRef, useState } from "react";
import { loadGoogle, onGoogleToken } from "../google";

/** Dòng "hoặc" và nút chính thức của Google. Không có client id hoặc script lỗi thì ẩn cả khối. */
export function GoogleSignIn({ busy, onToken }: { busy: boolean; onToken: (idToken: string) => void }) {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  const box = useRef<HTMLDivElement>(null);
  const latest = useRef(onToken);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    latest.current = onToken;
  });

  useEffect(() => {
    if (!clientId) {
      if (import.meta.env.DEV) console.warn("Thiếu VITE_GOOGLE_CLIENT_ID: ẩn đăng nhập Google.");
      return;
    }
    let cancelled = false;
    let cleanup = () => {};
    loadGoogle(clientId).then(
      (google) => {
        if (cancelled) return;
        let width = -1;
        // Nút Google nhận độ rộng cố định: vẽ lại khi khung form đổi để không tràn ngang.
        const draw = () => {
          const el = box.current;
          if (!el || width === Math.min(400, el.offsetWidth)) return;
          width = Math.min(400, el.offsetWidth);
          el.replaceChildren();
          google.renderButton(el, {
            type: "standard",
            theme: "outline",
            size: "large",
            shape: "pill",
            text: "continue_with",
            locale: "vi",
            width,
          });
        };
        const off = onGoogleToken((idToken) => latest.current(idToken));
        window.addEventListener("resize", draw);
        draw();
        cleanup = () => {
          off();
          window.removeEventListener("resize", draw);
        };
      },
      () => {
        if (!cancelled) setFailed(true);
      },
    );
    return () => {
      cancelled = true;
      cleanup();
    };
  }, [clientId]);

  if (!clientId || failed) return null;

  return (
    <div className="space-y-5">
      <p className="flex items-center gap-3 text-sm text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
        hoặc
      </p>
      {/* Giữ sẵn 40px; contain để iframe không giữ form không co lại được; color-scheme light tránh nền trắng ở dark mode. */}
      <div ref={box} inert={busy} className="flex h-10 justify-center [color-scheme:light] [contain:inline-size] inert:opacity-60" />
    </div>
  );
}
