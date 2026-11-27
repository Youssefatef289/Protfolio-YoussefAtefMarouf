import React from "react";
import { siteContent } from "@/content/site";

export function Ticker() {
  const items = siteContent.ticker.items;

  const renderSequence = (keyPrefix: string) => (
    <div className="flex shrink-0 items-center gap-6 px-3">
      {items.map((item, idx) => (
        <React.Fragment key={`${keyPrefix}-${idx}`}>
          <span className="whitespace-nowrap text-[12px] font-bold text-black sm:text-[13px]">
            {item}
          </span>
          <span aria-hidden="true" className="text-xs font-black text-black">
            •
          </span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div
      className="marquee-container relative z-40 flex h-10 w-full items-center overflow-hidden border-b-2 border-border bg-brand-yellow"
      aria-label="شريط الإعلانات"
    >
      <div className="marquee-track items-center">
        {renderSequence("a")}
        {renderSequence("b")}
        {renderSequence("c")}
        {renderSequence("d")}
      </div>
    </div>
  );
}
