import { Button } from "@/shared/components/ui/button";
import { MessagePage } from "./MessagePage";

/** errorElement của router: lỗi render hoặc không tải được chunk. */
export function ErrorPage() {
  return (
    <MessagePage
      title="Có lỗi xảy ra"
      text="Trang không hiển thị được. Tải lại để thử tiếp."
      action={
        <Button size="pill" onClick={() => window.location.reload()}>
          Tải lại trang
        </Button>
      }
    />
  );
}
