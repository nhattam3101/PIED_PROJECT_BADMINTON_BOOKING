import { useState, type ComponentProps } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/shared/components/motion/FadeIn";

interface FormFieldProps extends ComponentProps<"input"> {
  id: string;
  label: string;
  error?: string;
}

export function FormField({ id, label, error, type, className, ...props }: FormFieldProps) {
  const [shown, setShown] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="grid gap-2">
      <Label htmlFor={id} className="text-[17px] font-medium text-foreground">
        {label}
      </Label>
      <div className="relative">
        <Input
          {...props}
          id={id}
          type={isPassword && shown ? "text" : type}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn("h-[54px] rounded-xl px-4 text-[17px] md:text-[17px]", isPassword && "pr-12", error && "border-destructive", className)}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShown(!shown)}
            aria-label={`${shown ? "Ẩn" : "Hiện"} ${label.toLowerCase()}`}
            className="absolute right-0 top-0 flex h-[54px] w-12 items-center justify-center rounded-xl text-muted-foreground hover:text-foreground "
          >
            {shown ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        )}
      </div>
      {error && (
        <FadeIn>
          <p id={`${id}-error`} className="text-sm font-medium text-destructive">
            {error}
          </p>
        </FadeIn>
      )}
    </div>
  );
}
