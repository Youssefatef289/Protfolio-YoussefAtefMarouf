import React from "react";
import Image from "next/image";
import { ArrowLeft, Star } from "lucide-react";
import { siteContent } from "@/content/site";
import { getImgPath } from "@/utils/image";
import { Brush } from "./Brush";

export function Hero() {
  const { hero, brand } = siteContent;

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100dvh-5rem)] items-center overflow-hidden bg-background py-12 sm:py-16 lg:py-20"
    >
      {/* 4x4 Black Dot Grid Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 start-6 hidden grid-cols-4 gap-2.5 opacity-80 lg:grid"
      >
        {Array.from({ length: 16 }).map((_, i) => (
          <span key={i} className="h-1.5 w-1.5 bg-foreground" />
        ))}
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        {/* Portrait Column — First on mobile, Second (Left in RTL) on desktop */}
        <div className="hero-portrait relative order-1 flex items-center justify-center lg:order-2">
          <div className="relative flex items-center justify-center">
            {/* Large Yellow Circle Behind Portrait */}
            <div
              aria-hidden="true"
              style={{ borderRadius: "9999px" }}
              className="absolute h-[230px] w-[230px] border-3 border-border bg-brand-yellow shadow-brutal sm:h-[290px] sm:w-[290px] lg:h-[380px] lg:w-[380px]"
            />

            {/* Hand-drawn Black Scribble Top-Right */}
            <svg
              aria-hidden="true"
              viewBox="0 0 80 80"
              className="pointer-events-none absolute -top-6 -end-6 z-20 h-14 w-14 text-foreground sm:-top-8 sm:-end-8 sm:h-16 sm:w-16"
              fill="none"
            >
              <path
                d="M14 58 C20 34, 34 22, 52 14 M28 66 C42 46, 54 36, 68 30 M10 38 C22 24, 32 16, 44 8"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="square"
              />
            </svg>

            {/* Hand-drawn Black Scribble Bottom-Left */}
            <svg
              aria-hidden="true"
              viewBox="0 0 90 50"
              className="pointer-events-none absolute -bottom-4 -start-6 z-20 h-10 w-20 text-foreground sm:-bottom-5 sm:-start-8 sm:h-12 sm:w-24"
              fill="none"
            >
              <path
                d="M6 34 Q 20 8, 34 30 T 62 24 T 84 18"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="square"
              />
            </svg>

            {/* Free-standing Portrait Image with Float Animation */}
            <div className="animate-float relative z-10 w-[min(56vw,216px)] sm:w-[min(48vw,272px)] lg:w-[min(100%,380px)]">
              <Image
                src={getImgPath(brand.heroPortrait)}
                alt={brand.name}
                width={420}
                height={480}
                priority
                sizes="(max-width: 640px) 216px, (max-width: 1024px) 272px, 380px"
                className="h-auto w-full border-3 border-border object-cover shadow-brutal"
              />
            </div>
          </div>
        </div>

        {/* Copy Column — Second on mobile, First (Right in RTL) on desktop */}
        <div className="hero-copy order-2 flex flex-col items-start text-start lg:order-1">
          <h1 className="hero-h1-stroke mb-6 text-[36px] font-black leading-[1.12] tracking-[-0.05em] text-foreground sm:text-[48px] lg:text-[60px] xl:text-[72px]">
            {hero.greeting}{" "}
            <Brush>{hero.name}</Brush>
          </h1>

          <p className="mb-10 max-w-[36rem] text-[20px] font-medium leading-[1.6] text-foreground xl:text-[24px] xl:leading-[1.55]">
            {hero.bioBefore}{" "}
            <Brush thin full>
              {hero.roles[0]}
            </Brush>
            ،{" "}
            <Brush thin full>
              {hero.roles[1]}
            </Brush>
            ، و
            <Brush thin full>
              {hero.roles[2]}
            </Brush>{" "}
            {hero.bioAfter}
          </p>

          <a
            href={hero.ctaHref}
            className="yt-btn-lg mb-6 inline-flex w-full items-center justify-center gap-2.5 bg-brand-yellow px-8 py-4 text-base font-black text-black sm:w-auto sm:px-10 sm:py-3.5 sm:text-lg"
          >
            {hero.ctaLabel}
            <ArrowLeft className="size-5" />
          </a>

          {/* Rating Line */}
          <div className="mb-8 flex items-center gap-2 text-sm font-bold text-foreground">
            <span dir="ltr" className="inline-block font-display font-black">
              {hero.rating}
            </span>
            <Star
              className="size-4 fill-brand-yellow text-black"
              aria-hidden="true"
            />
            <span>{hero.ratingLabel}</span>
          </div>

          {/* Stats Row */}
          <div className="grid w-full grid-cols-3 border-t-2 border-border pt-6 lg:flex lg:w-auto lg:items-center lg:gap-8 lg:border-t-0 lg:pt-0">
            {hero.stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex flex-col gap-1.5 ${
                  index > 0
                    ? "border-s-2 border-border ps-3 sm:ps-5 lg:border-s-2 lg:ps-8"
                    : "pe-3 sm:pe-5 lg:pe-0"
                }`}
              >
                <span
                  dir="ltr"
                  className="inline-block text-start font-display text-[30px] font-black leading-none text-foreground xl:text-[36px]"
                >
                  {stat.value}
                </span>
                <span className="text-xs font-medium text-muted-foreground sm:text-sm">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
