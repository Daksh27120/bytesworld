import React from "react";
import { cn } from "@/lib/utils/cn";

interface BytesWorldLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BytesWorldLogo({
  variant = "light",
  size = "md",
  className,
}: BytesWorldLogoProps) {
  const iconSizes = {
    sm: "h-8 w-8",
    md: "h-9 w-9",
    lg: "h-11 w-11",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  const uniqueId = React.useId();
  const gradId = `bw-grad-${uniqueId.replace(/:/g, "")}`;

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(iconSizes[size], "shrink-0")}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>
        <rect
          x="2"
          y="2"
          width="36"
          height="36"
          rx="10"
          fill="#111B35"
          stroke={`url(#${gradId})`}
          strokeWidth="1.75"
        />
        <path
          d="M12.5 12H20.5C23.5 12 25.5 13.5 25.5 16C25.5 17.8 24.4 19 22.8 19.6C24.8 20.2 26.2 21.7 26.2 24C26.2 26.7 24 28.5 20.6 28.5H12.5V12Z"
          stroke="white"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M12.5 19.8H20.8" stroke={`url(#${gradId})`} strokeWidth="2" strokeLinecap="round" />
        <circle cx="29" cy="12" r="2.2" fill="#3B82F6" />
        <circle cx="29" cy="28" r="2.2" fill="#8B5CF6" />
        <path d="M29 14.2V25.8" stroke={`url(#${gradId})`} strokeWidth="1.5" strokeDasharray="2 2" />
      </svg>
      <span
        className={cn(
          "font-bold tracking-tight leading-none",
          textSizes[size],
          variant === "light" ? "text-white" : "text-slate-900"
        )}
      >
        Bytes
        <span className="bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-clip-text text-transparent">
          World
        </span>
      </span>
    </span>
  );
}
