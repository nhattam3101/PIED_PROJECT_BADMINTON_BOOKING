import { Link } from "react-router-dom";

import { Button } from "@/shared/components/ui/button";
import { MessagePage } from "./MessagePage";

export function UnauthorizedPage() {
  return (
    <MessagePage
      title="Không có quyền truy cập"
      text="Tài khoản của bạn không xem được trang này."
      action={
        <Button asChild size="pill">
          <Link to="/">Về trang chủ</Link>
        </Button>
      }
    />
  );
}
