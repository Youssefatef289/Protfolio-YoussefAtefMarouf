import React from "react";

interface LogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
}

export function Logo({ variant = "light", compact = false }: LogoProps) {
  const isDark = variant === "dark";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      {/* Neo-Brutalist Monogram Emblem */}
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className="h-11 w-11 shrink-0"
        fill="none"
      >
        <rect
          x="7"
          y="7"
          width="54"
          height="54"
          fill={isDark ? "#FACC14" : "#000000"}
        />
        <rect
          x="3"
          y="3"
          width="54"
          height="54"
          fill="#FACC14"
          stroke="#000000"
          strokeWidth="4"
        />
        <rect
          x="43"
          y="3"
          width="14"
          height="14"
          fill="#314EF2"
          stroke="#000000"
          strokeWidth="3"
        />
        <path
          d="M16 18 L30 35 L44 18 M30 35 L30 48"
          stroke="#0D0D0D"
          strokeWidth="6.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>

      {/* Wordmark */}
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            dir="ltr"
            className={`font-display text-xl font-black tracking-[-0.04em] ${
              isDark ? "text-white" : "text-foreground"
            }`}
          >
            YOUSSEF<span className="text-brand-blue">.</span>
          </span>
          <span
            className={`mt-0.5 text-[11px] font-bold ${
              isDark ? "text-white/70" : "text-muted-foreground"
            }`}
          >
            يوسف عاطف
          </span>
        </span>
      )}
    </span>
  );
}
