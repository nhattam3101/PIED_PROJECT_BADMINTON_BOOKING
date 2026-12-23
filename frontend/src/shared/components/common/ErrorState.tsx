import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/shared/components/ui/button";

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({ message = "Đã có lỗi xảy ra.", onRetry, className }: ErrorStateProps) {
  return (
    <div role="alert" className={cn("flex min-h-[60vh] flex-col items-center justify-center p-6 text-center", className)}>
      <AlertCircle aria-hidden className="mb-4 h-12 w-12 text-destructive" />
      <p className="mb-6 text-base text-foreground">{message}</p>
      <Button size="lg" onClick={onRetry ?? (() => window.location.reload())}>
        Thử lại
      </Button>
    </div>
  );
}
