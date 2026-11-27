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

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {trustedBy.brands.map((brand) => (
            <div
              key={brand.name}
              className="flex h-[88px] min-w-0 items-center justify-between gap-3 border-2 border-border bg-card px-3.5 text-foreground shadow-brutal-sm transition-[transform,box-shadow] duration-150 hover:-translate-y-px hover:shadow-brutal sm:h-[96px] sm:px-4"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-black text-foreground">
                  {brand.name}
                </p>
                <p className="mt-0.5 truncate text-xs font-medium text-muted-foreground">
                  {brand.category}
                </p>
              </div>

              <div
                style={{
                  backgroundColor: brand.color,
                }}
                className="relative flex h-14 w-16 shrink-0 items-center justify-center overflow-hidden border-2 border-border p-1.5 sm:h-16 sm:w-20"
              >
                <Image
                  src={getImgPath(brand.logo)}
                  alt={brand.name}
                  width={80}
                  height={64}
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
