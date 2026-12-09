import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-[#0F6FFF]/20 bg-[#EEF6FF] text-[#0F6FFF]",
        navy:
          "border-[#0B1F44]/15 bg-[#0B1F44]/5 text-[#0B1F44]",
        accent:
          "border-[#06D6FF]/35 bg-[#06D6FF]/10 text-[#0B1F44]",
        outline:
          "border-[#0B1F44]/15 bg-white/80 text-[#334155]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
