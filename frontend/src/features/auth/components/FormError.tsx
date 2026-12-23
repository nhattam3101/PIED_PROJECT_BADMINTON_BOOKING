import { Link, useLocation } from "react-router-dom";

/** Lỗi chung của form. `loginEmail`: kèm link sang đăng nhập với email điền sẵn. */
export function FormError({ message, loginEmail }: { message?: string; loginEmail?: string }) {
  const { search } = useLocation();
  if (!message) return null;

  return (
    <div className="rounded-xl bg-destructive/10 p-3 text-sm font-medium text-destructive">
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
  );
}
