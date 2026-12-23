import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { FadeIn } from "@/shared/components/motion/FadeIn";

/** Lỗi chung của form. `loginEmail`: kèm link sang đăng nhập với email điền sẵn. */
export function FormError({ message, loginEmail }: { message?: string; loginEmail?: string }) {
  const { search } = useLocation();
  const box = useRef<HTMLDivElement>(null);

  // Lỗi nằm đầu form: bấm nút ở cuối khi bàn phím mở thì lỗi ở ngoài màn hình.
  useEffect(() => {
    if (message) box.current?.scrollIntoView?.({ block: "start" });
  }, [message]);

  if (!message) return null;

  return (
    <FadeIn>
      <div ref={box} className="scroll-mt-4 rounded-xl bg-destructive/10 p-3 text-sm font-medium text-destructive">
        <p role="alert">{message}</p>
        {loginEmail !== undefined && (
          <Link
            to={{ pathname: "/login", search }}
            state={{ email: loginEmail }}
            className="inline-flex min-h-11 items-center font-bold underline"
          >
            Đăng nhập với email này
          </Link>
        )}
      </div>
    </FadeIn>
  );
}
