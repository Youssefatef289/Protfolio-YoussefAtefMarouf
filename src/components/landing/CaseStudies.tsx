import React from "react";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { siteContent } from "@/content/site";
import { getImgPath } from "@/utils/image";
import { Eyebrow } from "./Eyebrow";
import { Brush } from "./Brush";

export function CaseStudies() {
  const { caseStudies } = siteContent;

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

        <p className="mb-10 max-w-4xl text-lg font-medium leading-[1.7] text-muted-foreground">
          {caseStudies.description}
        </p>

        <Eyebrow text={caseStudies.subEyebrow} />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {caseStudies.items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="yt-card group flex flex-col justify-between overflow-hidden transition-[transform,box-shadow] duration-150 hover:-translate-x-px hover:-translate-y-px hover:shadow-brutal"
            >
              <div>
                {/* Thumbnail */}
                <div className="relative aspect-video w-full overflow-hidden border-b-2 border-border bg-[#F7F7F5]">
                  <Image
                    src={getImgPath(item.image)}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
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
                  <p className="mt-2 text-sm font-normal leading-[1.65] text-muted-foreground">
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
      </div>
    </section>
  );
}
