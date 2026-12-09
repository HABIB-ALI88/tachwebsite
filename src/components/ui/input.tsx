import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-xl border border-[#0B1F44]/15 bg-white/90 px-4 py-2 text-sm text-[#0F172A] shadow-xs transition-colors placeholder:text-[#64748B] focus-visible:border-[#0F6FFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6FFF]/20 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[120px] w-full rounded-xl border border-[#0B1F44]/15 bg-white/90 px-4 py-3 text-sm text-[#0F172A] shadow-xs transition-colors placeholder:text-[#64748B] focus-visible:border-[#0F6FFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6FFF]/20 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => {
  return (
    <select
      className={cn(
        "flex h-11 w-full rounded-xl border border-[#0B1F44]/15 bg-white/90 px-4 py-2 text-sm text-[#0F172A] shadow-xs transition-colors focus-visible:border-[#0F6FFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6FFF]/20 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    >
      {children}
    </select>
  );
});
Select.displayName = "Select";

export { Input, Textarea, Select };
