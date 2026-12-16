import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "dark";
  size?: "sm" | "md" | "lg";
}

export function buttonVariants({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
} = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
    {
      "bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-white shadow-[0_10px_30px_-10px_rgba(59,130,246,0.55)] hover:brightness-110 hover:-translate-y-0.5":
        variant === "primary",
      "bg-[#111B35] text-white border border-white/15 hover:bg-[#18264A] hover:border-white/25":
        variant === "secondary",
      "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50 hover:border-slate-400":
        variant === "outline",
      "text-slate-300 hover:text-white hover:bg-white/10": variant === "ghost",
      "bg-[#080D1B] text-white border border-white/15 hover:bg-[#111B35]":
        variant === "dark",
    },
    {
      "h-9 px-3.5 text-sm": size === "sm",
      "h-11 px-5 text-sm": size === "md",
      "h-12 px-6 text-base": size === "lg",
    },
    className
  );
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={buttonVariants({ variant, size, className })}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
