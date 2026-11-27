import React from "react";

interface BrushProps {
  children: React.ReactNode;
  full?: boolean;
  thin?: boolean;
}

export function Brush({ children, full = false, thin = false }: BrushProps) {
  return (
    <span className="relative inline-block pb-[0.08em] rtl:pb-[0.12em]">
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 400 40"
        preserveAspectRatio="none"
        className={`brush-underline pointer-events-none absolute z-0 start-[0.02em] text-accent ${
          thin
            ? "-bottom-[0.06em] rtl:-bottom-[0.14em] h-[0.36em] min-h-[9px]"
            : "-bottom-[0.04em] rtl:-bottom-[0.16em] h-[0.3em] min-h-[8px]"
        } ${full ? "w-[calc(100%-0.04em)]" : "w-[86%]"}`}
      >
        <path
          d="M16 13 C100 9 220 6.5 320 7.5 C352 8 374 10.5 388 14 C397 16.4 400 22 396.5 27 C393.4 31.2 387 32 380 31 C350 27.6 320 27.4 290 28 C200 30 110 33 18 36 C8 36.3 1 31 1 24.6 C1 18.4 7.6 13.4 16 13 Z"
          fill="currentColor"
          opacity="0.9"
        />
      </svg>
    </span>
  );
}
