"use client";

import React, { useRef, useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { siteContent } from "@/content/site";
import { getImgPath } from "@/utils/image";
import { Eyebrow } from "./Eyebrow";
import { Brush } from "./Brush";

export function CaseStudies() {
  const { caseStudies } = siteContent;
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const total = caseStudies.items.length;

  const updateActiveIndex = useCallback(() => {
    const el = trackRef.current;
    if (!el || !el.firstElementChild) return;
    const cardWidth =
      (el.firstElementChild as HTMLElement).offsetWidth + 24;
    if (cardWidth <= 0) return;
    const idx = Math.round(Math.abs(el.scrollLeft) / cardWidth);
    setActiveIndex(Math.min(Math.max(idx, 0), total - 1));
  }, [total]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateActiveIndex, { passive: true });
    return () => el.removeEventListener("scroll", updateActiveIndex);
  }, [updateActiveIndex]);

  const scrollByCard = (direction: "next" | "prev") => {
    const el = trackRef.current;
    if (!el || !el.firstElementChild) return;
    const cardWidth =
      (el.firstElementChild as HTMLElement).offsetWidth + 24;
    // In RTL, scrolling forward (next) moves scrollLeft negatively
    const delta = direction === "next" ? -cardWidth : cardWidth;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  const scrollToCard = (index: number) => {
    const el = trackRef.current;
    if (!el || !el.firstElementChild) return;
    const cardWidth =
      (el.firstElementChild as HTMLElement).offsetWidth + 24;
    el.scrollTo({ left: -index * cardWidth, behavior: "smooth" });
  };

  return (
    <section
      id="work"
      className="border-t-2 border-border bg-background py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Eyebrow text={caseStudies.eyebrow} />

        <h2 className="mb-6 text-[26.4px] font-black leading-[1.55] tracking-[-0.05em] text-foreground sm:text-[36px] md:text-[48px] md:leading-[1.45]">
          {caseStudies.headingPrefix}{" "}
          <Brush>{caseStudies.headingHighlight}</Brush>
        </h2>

        <p className="mb-8 max-w-4xl text-lg font-medium leading-[1.7] text-muted-foreground">
          {caseStudies.description}
        </p>

        {/* Sub-eyebrow + Slider Controls Row */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-3.5 w-11 shrink-0 border-2 border-border bg-accent"
            />
            <p className="text-xs font-black tracking-tight text-foreground sm:text-sm">
              {caseStudies.subEyebrow}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span
              dir="ltr"
              className="border-2 border-border bg-card px-3 py-1.5 font-display text-xs font-black text-foreground shadow-brutal-sm"
            >
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>

            <button
              type="button"
              onClick={() => scrollByCard("prev")}
              aria-label="المشروع السابق"
              className="yt-btn flex h-10 w-10 items-center justify-center bg-card text-foreground hover:bg-brand-yellow"
            >
              <ArrowRight className="size-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollByCard("next")}
              aria-label="المشروع التالي"
              className="yt-btn flex h-10 w-10 items-center justify-center bg-brand-yellow text-black"
            >
              <ArrowLeft className="size-4" />
            </button>
          </div>
        </div>

        {/* Smooth Horizontal Snap Slider */}
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scroll-smooth [scrollbar-width:none] sm:gap-6 [&::-webkit-scrollbar]:hidden"
        >
          {caseStudies.items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="yt-card group flex w-[84vw] shrink-0 snap-start flex-col justify-between overflow-hidden transition-[transform,box-shadow] duration-150 hover:-translate-x-px hover:-translate-y-px hover:shadow-brutal sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]"
            >
              <div>
                {/* Thumbnail */}
                <div className="relative aspect-video w-full overflow-hidden border-b-2 border-border bg-[#F7F7F5]">
                  <Image
                    src={getImgPath(item.image)}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 84vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6">
                  <div className="mb-2.5 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-muted-foreground">
                      {item.tag}
                    </span>
                    <span className="border border-border bg-accent px-2 py-0.5 font-display text-[11px] font-black text-black">
                      <span dir="ltr">{item.result}</span>
                    </span>
                  </div>
                  <h3 className="text-lg font-black leading-[1.35] tracking-[-0.025em] text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm font-normal leading-[1.65] text-muted-foreground">
                    {item.summary}
                  </p>
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="mx-5 mb-5 flex items-center justify-between border-t border-border pt-4 sm:mx-6 sm:mb-6">
                <span className="text-sm font-black text-foreground">
                  معاينة المشروع
                </span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-border bg-accent text-black shadow-brutal-sm transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:shadow-brutal">
                  <ArrowLeft className="size-4" />
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Square Pagination Indicators */}
        <div
          className="mt-4 flex items-center justify-center gap-2"
          aria-label="مؤشرات المشاريع"
        >
          {caseStudies.items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToCard(idx)}
              aria-label={`الانتقال إلى ${item.title}`}
              className={`h-3 border-2 border-border transition-all duration-200 ${
                activeIndex === idx
                  ? "w-8 bg-brand-yellow shadow-brutal-sm"
                  : "w-3 bg-card hover:bg-muted"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
