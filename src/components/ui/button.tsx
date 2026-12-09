import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6FFF] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-[#0F6FFF] text-white shadow-[0_8px_24px_-6px_rgba(15,111,255,0.45)] hover:bg-[#0B5AD4] hover:-translate-y-0.5 active:translate-y-0",
        primaryDark:
          "bg-[#0B1F44] text-white shadow-[0_8px_24px_-6px_rgba(11,31,68,0.35)] hover:bg-[#132E5E] hover:-translate-y-0.5 active:translate-y-0",
        outline:
          "border border-[#0B1F44]/15 bg-white/85 text-[#0B1F44] backdrop-blur-sm hover:bg-[#EEF6FF] hover:border-[#0F6FFF]/40",
        ghost:
          "text-[#0B1F44] hover:bg-[#EEF6FF]/80 hover:text-[#0F6FFF]",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 px-3.5 text-xs rounded-lg",
        lg: "h-12 px-7 text-base rounded-xl",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
