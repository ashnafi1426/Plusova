import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill font-bold tracking-[0.02em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-gold-500 text-ink-900 hover:bg-gold-400 active:bg-gold-600",
        secondary:
          "border border-ink-200 bg-white text-ink-900 hover:border-ink-900 hover:bg-ink-50",
        ghost: "bg-transparent text-ink-900 hover:bg-ink-50",
        dark: "bg-ink-900 text-white hover:bg-ink-700",
      },
      size: {
        md: "min-h-[48px] h-12 px-6 text-small",
        lg: "min-h-[48px] h-14 px-8 text-body",
        icon: "h-12 w-12 min-h-[48px] min-w-[48px] p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
