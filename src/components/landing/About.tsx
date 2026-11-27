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

        {/* 4-column colored logo tiles (without cards) */}
        <div className="mb-14 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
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

        {/* Large Photo with Yellow Brush Shape + Anton Sticker + Black Hand-drawn Lines */}
        <div className="relative mx-auto max-w-4xl pt-6">
          {/* Yellow Brush Backdrop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 320"
            preserveAspectRatio="none"
            className="pointer-events-none absolute -top-4 start-0 z-0 h-full w-full text-accent"
          >
            <path
              d="M32 48 C180 12, 460 8, 740 36 C785 41, 796 110, 782 180 C768 250, 740 296, 680 302 C460 322, 180 310, 44 286 C12 280, 4 210, 10 140 C14 90, 18 52, 32 48 Z"
              fill="currentColor"
            />
          </svg>

          {/* Tilted Anton Sticker */}
          <div
            dir="ltr"
            style={{ fontFamily: "var(--font-sticker)" }}
            className="relative z-20 -mb-6 ms-4 inline-block -rotate-3 border-3 border-border bg-brand-yellow px-4 py-2 text-2xl uppercase tracking-wide text-black shadow-brutal sm:ms-8 sm:text-4xl"
          >
            {about.stickerTop}{" "}
            <span className="bg-black px-2 text-brand-yellow">
              {about.stickerBottom}
            </span>
          </div>

          {/* Hand-drawn Black Accent Lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 90 90"
            className="pointer-events-none absolute -end-3 top-12 z-20 hidden h-16 w-16 text-foreground sm:block"
            fill="none"
          >
            <path
              d="M15 20 L65 10 M22 45 L78 38 M18 70 L68 72"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="square"
            />
          </svg>

          <div className="relative z-10 overflow-hidden border-3 border-border bg-panel shadow-brutal">
            <Image
              src={getImgPath(brand.aboutPhoto)}
              alt={brand.name}
              width={960}
              height={540}
              sizes="(max-width: 1024px) 100vw, 896px"
              className="aspect-video w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
