import React from "react";
import Image from "next/image";
import { siteContent } from "@/content/site";
import { getImgPath } from "@/utils/image";
import { Brush } from "./Brush";

export function About() {
  const { about, trustedBy, brand } = siteContent;

  return (
    <section
      id="about"
      className="border-t-2 border-border bg-panel py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="mb-6 text-[36px] font-black leading-[1.2] tracking-[-0.05em] text-foreground sm:text-[48px]">
          {about.headingPrefix} <Brush>{about.headingName}</Brush> ؟
        </h2>

        <p className="max-w-3xl text-lg font-medium leading-[1.7] text-foreground">
          {about.bio}
        </p>

        <div className="my-10 border-t border-border" />

        <h3 className="mb-1 text-2xl font-black tracking-[-0.025em] text-foreground">
          {about.trustedTitlePrefix} {brand.shortName}
        </h3>
        <p className="mb-6 text-sm font-medium text-muted-foreground">
          {about.trustedSubtitle}
        </p>

        {/* 5-column colored logo tiles (without cards) */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {trustedBy.brands.map((item) => (
            <div
              key={item.name}
              style={{
                backgroundColor: item.color,
                color: item.textColor || "#0D0D0D",
              }}
              className="flex h-20 items-center justify-between gap-3 border-2 border-border px-4 shadow-brutal-sm"
            >
              <div className="min-w-0">
                <span className="block truncate text-sm font-black">
                  {item.name}
                </span>
                <span className="block truncate text-[11px] font-medium opacity-75">
                  {item.category}
                </span>
              </div>
              <div className="relative flex h-14 w-16 shrink-0 items-center justify-center overflow-hidden p-1">
                <Image
                  src={getImgPath(item.logo)}
                  alt={item.name}
                  width={64}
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
