import React from "react";
import Image from "next/image";
import { Download } from "lucide-react";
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
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* النص */}
          <div className="order-2 lg:order-1">
            <h2 className="mb-4 text-[36px] font-black leading-[1.2] tracking-[-0.05em] text-foreground sm:text-[48px]">
              {about.headingPrefix} <Brush>{about.headingName}</Brush> ؟
            </h2>

            <p className="mb-4 text-lg font-medium leading-[1.7] text-foreground">
              {about.bio}
            </p>

            <p className="mb-8 text-base font-medium leading-[1.7] text-muted-foreground">
              {brand.role} — بشتغل على بناء مواقع ومنصات ومتاجر إلكترونية سريعة
              ومتجاوبة، وبحوّل المتطلبات المعقدة لمنتجات ويب بسيطة وسهلة الاستخدام.
            </p>

            <a
              href={brand.cvUrl}
              download="Youssef-Atef-Maarouf-CV.pdf"
              className="yt-btn-lg inline-flex items-center justify-center gap-2.5 bg-brand-yellow px-7 py-3.5 text-base font-black text-black hover:bg-brand-blue hover:text-white"
            >
              <Download className="size-5" aria-hidden="true" />
              تحميل السيرة الذاتية (CV)
            </a>
          </div>

          {/* الصورة */}
          <div className="order-1 flex justify-center lg:order-2">
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -bottom-4 -start-4 h-full w-full border-3 border-border bg-brand-blue"
              />
              <div className="relative w-[min(72vw,320px)] border-3 border-border bg-brand-yellow shadow-brutal sm:w-[360px]">
                <Image
                  src={getImgPath(brand.aboutPhoto)}
                  alt={brand.name}
                  width={480}
                  height={560}
                  sizes="(max-width: 640px) 72vw, 360px"
                  className="h-auto w-full object-cover"
                />
              </div>

              {/* ملصق */}
              <span className="absolute -end-3 -top-3 flex h-16 w-16 rotate-6 flex-col items-center justify-center border-2 border-border bg-brand-yellow text-center font-display text-[10px] font-black leading-[1.1] text-black shadow-brutal-sm">
                MAKE
                <br />
                WEB
                <br />
                SIMPLE
              </span>
            </div>
          </div>
        </div>

        <div className="my-12 border-t-2 border-border" />

        <h3 className="mb-1 text-2xl font-black tracking-[-0.025em] text-foreground">
          {about.trustedTitlePrefix} {brand.shortName}
        </h3>
        <p className="mb-6 text-sm font-medium text-muted-foreground">
          {about.trustedSubtitle}
        </p>

        {/* شعارات الشركات */}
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
