/* eslint-disable react-refresh/only-export-components */
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Button as PressButton } from "@animate-ui/react/primitives/buttons/button";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm",
        shuttle: "bg-shuttle text-ink motion-safe:hover:-translate-y-0.5",
        ink: "bg-ink text-cream motion-safe:hover:-translate-y-0.5",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        destructive_outline:
          "bg-destructive/10 text-destructive border-[1.5px] border-destructive/30 hover:bg-destructive/10",
        outline:
          "border border-border bg-card hover:bg-muted text-foreground shadow-sm",
        secondary:
          "bg-muted text-foreground hover:bg-border",
        ghost: "hover:bg-muted text-muted-foreground",
        ghost_primary: "text-primary hover:bg-primary/10 font-semibold",
        link: "text-primary underline-offset-4 hover:underline",
        gradient: "bg-primary text-primary-foreground hover:opacity-90 hover:shadow-lg hover:scale-[1.02] transition-all duration-200",
        gradient_dark: "bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/40 active:scale-[0.98] transition-all duration-300",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3 text-xs",
        lg: "h-11 rounded-md px-8",
        xl: "h-12 md:h-[52px] rounded-xl px-8 text-base md:text-lg",
        icon: "h-9 w-9",
        pill: "min-h-14 gap-3 rounded-full px-[30px] text-lg font-bold [&_svg]:size-6",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  /** Co lại khi nhấn. Mặc định chỉ nút `pill` (trang người chơi), dashboard không đổi. */
  press?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, press = size === "pill", ...props }, ref) => {
    if (press) {
      return (
        <PressButton
          className={cn(buttonVariants({ variant, size, className }))}
          ref={ref}
          // Cast: Motion khai báo lại onDrag, onAnimationStart... và `asChild` là union.
          {...({ ...props, asChild } as React.ComponentProps<typeof PressButton>)}
        />
      );
    }
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button };
export { buttonVariants };
export type { ButtonProps };
