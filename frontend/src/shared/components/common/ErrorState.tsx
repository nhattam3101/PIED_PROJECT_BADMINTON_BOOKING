import { MessagePage } from "@/shared/pages/MessagePage";
import { Button } from "@/shared/components/ui/button";

/** Không kiểm tra được đăng nhập (mạng, 5xx). Cùng kiểu với ErrorPage. */
export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div role="alert">
      <MessagePage
        title="Có lỗi xảy ra"
        text={message}
        action={
          <Button size="pill" className="text-[17px]" onClick={onRetry}>
            Thử lại
          </Button>
        }
      />
    </div>
  );
}
