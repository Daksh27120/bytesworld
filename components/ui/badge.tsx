import * as React from "react";
import { cn } from "@/lib/utils/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "blue" | "purple" | "neutral" | "success" | "warning" | "danger" | "dark";
}

export function Badge({
  className,
  variant = "blue",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide",
        {
          "bg-blue-500/10 text-blue-400 border border-blue-500/25":
            variant === "blue",
          "bg-purple-500/10 text-purple-300 border border-purple-500/25":
            variant === "purple",
          "bg-slate-100 text-slate-700 border border-slate-200":
            variant === "neutral",
          "bg-emerald-500/10 text-emerald-600 border border-emerald-500/25":
            variant === "success",
          "bg-amber-500/10 text-amber-600 border border-amber-500/25":
            variant === "warning",
          "bg-rose-500/10 text-rose-600 border border-rose-500/25":
            variant === "danger",
          "bg-white/10 text-slate-200 border border-white/15":
            variant === "dark",
        },
        className
      )}
      {...props}
    />
  );
}
