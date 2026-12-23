import React from "react";
import { Timer } from "lucide-react";
import { Button } from "@/shared/components/ui/button";

interface OtpTimerProps {
  timer: number;
  onResend: () => void;
}

export const OtpTimer: React.FC<OtpTimerProps> = ({ timer, onResend }) => {
  return (
    <div className="text-center">
      {timer > 0 ? (
        <p className="text-muted-foreground text-sm font-medium flex items-center justify-center gap-2">
          <Timer size={16} />
          Gửi lại mã sau <span className="text-primary font-bold">{timer}s</span>
        </p>
      ) : (
        <Button 
          variant="link"
          onClick={onResend}
          className="text-primary font-black text-sm hover:underline hover:text-primary transition-all p-0 h-auto"
        >
          Gửi lại mã OTP
        </Button>
      )}
    </div>
  );
};
