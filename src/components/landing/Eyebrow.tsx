import React from "react";

interface EyebrowProps {
  text: string;
  inverse?: boolean;
  centered?: boolean;
}

export function Eyebrow({ text, inverse = false, centered = false }: EyebrowProps) {
  return (
    <div
      className={`mb-3 flex items-center gap-2.5 ${
        centered ? "justify-center" : ""
      }`}
    >
      <span
        aria-hidden="true"
        className="h-3.5 w-11 shrink-0 border-2 border-border bg-accent"
      />
      <p
        className={`text-xs font-black tracking-tight sm:text-sm ${
          inverse ? "text-surface-inverse-foreground" : "text-foreground"
        }`}
      >
        {text}
      </p>
    </div>
  );
}
