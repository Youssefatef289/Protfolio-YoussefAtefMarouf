import React from "react";
import Image from "next/image";
import { siteContent } from "@/content/site";
import { getImgPath } from "@/utils/image";
import { Eyebrow } from "./Eyebrow";
import { Brush } from "./Brush";

export function TrustedBy() {
  const { trustedBy } = siteContent;

  return (
    <section
      id="trusted"
      className="border-t-2 border-border bg-surface-inverse py-16 text-surface-inverse-foreground sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Eyebrow text={trustedBy.eyebrow} inverse />

        <h2 className="mb-10 text-[26.4px] font-black leading-[1.55] tracking-[-0.05em] text-white sm:text-[36px] md:text-[48px] md:leading-[1.4]">
          {trustedBy.headingLine1}
          <br />
          {trustedBy.headingLine2Prefix}{" "}
          <Brush>{trustedBy.headingName}</Brush>
        </h2>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {trustedBy.brands.map((brand) => (
            <div
              key={brand.name}
              className="flex h-[76px] min-w-0 items-center justify-between gap-2 border-2 border-border bg-card px-3 text-foreground shadow-brutal-sm transition-[transform,box-shadow] duration-150 hover:-translate-y-px hover:shadow-brutal sm:h-[88px] sm:px-4"
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-black text-foreground sm:text-sm">
                  {brand.name}
                </p>
                <p className="truncate text-[11px] font-medium text-muted-foreground sm:text-xs">
                  {brand.category}
                </p>
              </div>

              <div
                style={{
                  backgroundColor: brand.color,
                }}
                className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden border-2 border-border p-1 sm:h-14 sm:w-14"
              >
                <Image
                  src={getImgPath(brand.logo)}
                  alt={brand.name}
                  width={56}
                  height={56}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
