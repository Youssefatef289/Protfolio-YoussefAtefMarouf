"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowLeft, Check, Star } from "lucide-react";
import { siteContent } from "@/content/site";
import { getImgPath } from "@/utils/image";
import { Eyebrow } from "./Eyebrow";
import { Brush } from "./Brush";

function CountdownBar({ title }: { title: string }) {
  const [secondsLeft, setSecondsLeft] = useState(2 * 86400 + 14 * 3600 + 35 * 60 + 42);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  const boxes = [
    { label: "أيام", value: String(days).padStart(2, "0") },
    { label: "ساعات", value: String(hours).padStart(2, "0") },
    { label: "دقائق", value: String(minutes).padStart(2, "0") },
    { label: "ثواني", value: String(seconds).padStart(2, "0") },
  ];

  return (
    <div className="mb-10 max-w-md border-2 border-border bg-panel p-4 shadow-brutal-sm">
      <p className="mb-3 text-center text-sm font-bold text-foreground">
        {title}
      </p>
      <div dir="ltr" className="flex items-center justify-between gap-2">
        {boxes.map((box, idx) => (
          <React.Fragment key={box.label}>
            <div className="flex flex-1 flex-col items-center justify-center border-2 border-border bg-brand-yellow py-2 shadow-brutal-sm">
              <span className="font-display text-2xl font-black leading-none text-black">
                {box.value}
              </span>
              <span className="mt-1 text-[10px] font-bold text-black">
                {box.label}
              </span>
            </div>
            {idx < boxes.length - 1 && (
              <span
                aria-hidden="true"
                className="font-display text-xl font-black text-black"
              >
                :
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export function Packages() {
  const { packages } = siteContent;

  return (
    <section
      id="packages"
      className="border-t-2 border-border bg-muted py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Eyebrow text={packages.eyebrow} />

        <h2 className="mb-8 text-[26.4px] font-black leading-[1.55] tracking-[-0.05em] text-foreground sm:text-[36px] md:text-[48px] md:leading-[1.45]">
          {packages.headingPrefix}{" "}
          <Brush>{packages.headingHighlight}</Brush>
        </h2>

        <CountdownBar title={packages.countdownTitle} />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
          {packages.items.map((pkg) => (
            <article
              key={pkg.id}
              className="yt-card flex flex-col justify-between p-5 transition-[transform,box-shadow] duration-150 hover:-translate-x-px hover:-translate-y-px hover:shadow-brutal sm:p-6"
            >
              <div>
                {/* Header: Info + 96px Square Image */}
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <span className="mb-1 block text-[11px] font-bold text-muted-foreground">
                      {pkg.category}
                    </span>
                    <h3 className="mb-2 text-lg font-black leading-[1.35] tracking-[-0.025em] text-foreground">
                      {pkg.name}
                    </h3>
                    <div
                      className="mb-3 flex items-center gap-0.5"
                      aria-label={`تقييم ${pkg.rating} من 5`}
                    >
                      {Array.from({ length: pkg.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="size-4 fill-brand-yellow text-black"
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    {/* Price Row */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xl font-black text-foreground">
                        {pkg.price}
                      </span>
                      <span className="text-xs font-medium text-muted-foreground line-through">
                        {pkg.oldPrice}
                      </span>
                      <span className="border border-border bg-brand-yellow px-1.5 py-0.5 text-[11px] font-black text-black">
                        {pkg.discount}
                      </span>
                    </div>
                  </div>

                  {/* 96px Square Image */}
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden border-2 border-border bg-panel">
                    <Image
                      src={getImgPath(pkg.image)}
                      alt={pkg.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Divider */}
                <div className="my-5 border-t border-border" />

                {/* Features */}
                <ul className="space-y-2.5">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm font-medium leading-[1.5] text-foreground"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-border bg-brand-yellow text-black">
                        <Check className="size-3.5 stroke-[3]" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Full-Width CTA */}
              <a
                href={pkg.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="yt-btn mt-6 flex w-full items-center justify-center gap-2 bg-brand-yellow py-3 text-base font-black text-black"
              >
                {pkg.ctaLabel}
                <ArrowLeft className="size-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
