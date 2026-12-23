import { Link } from "react-router-dom";

import { Button } from "@/shared/components/ui/button";
import { MessagePage } from "./MessagePage";

export function NotFoundPage() {
  return (
    <MessagePage
      title="Lạc đường rồi!"
      text="Trang bạn tìm không tồn tại hoặc đã được chuyển đi."
      action={
        <Button asChild size="pill">
          <Link to="/">Về trang chủ</Link>
        </Button>
      }
    />
  );
}
