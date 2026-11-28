import React from "react";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { siteContent } from "@/content/site";
import { getImgPath } from "@/utils/image";
import { Eyebrow } from "./Eyebrow";
import { Brush } from "./Brush";

export function ContentGrid() {
  const { contentGrid } = siteContent;

  return (
    <section
      id="content"
      className="border-t-2 border-border bg-background py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Eyebrow text={contentGrid.eyebrow} centered />

        <h2 className="mb-4 text-center text-[26.4px] font-black leading-[1.55] tracking-[-0.05em] text-foreground sm:text-[36px] md:text-[48px] md:leading-[1.45]">
          {contentGrid.headingPrefix}{" "}
          <Brush>{contentGrid.headingHighlight}</Brush>
        </h2>

        <p className="mx-auto mb-12 max-w-2xl text-center text-lg font-medium leading-[1.7] text-muted-foreground">
          {contentGrid.description}
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {contentGrid.items.map((item) => (
            <article
              key={item.number}
              className="yt-card group flex flex-col justify-between p-5 transition-[transform,box-shadow] duration-150 hover:-translate-x-px hover:-translate-y-px hover:shadow-brutal sm:p-6"
            >
              <div>
                <div className="mb-3 flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-border bg-accent font-display text-sm font-black text-black shadow-brutal-sm">
                    {item.number}
                  </span>
                  <h3 className="border-b-2 border-accent pb-1 text-lg font-black leading-[1.35] tracking-[-0.025em] text-foreground">
                    {item.title}
                  </h3>
                </div>

                <p className="mb-4 text-sm font-normal leading-[1.7] text-muted-foreground">
                  {item.description}
                </p>

                <div className="relative aspect-video w-full overflow-hidden border-2 border-border bg-[#F7F7F5]">
                  <Image
                    src={getImgPath(item.image)}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex items-center justify-between border-t border-border pt-4 text-sm font-black text-foreground"
              >
                <span>{item.ctaLabel}</span>
                <span className="flex h-10 w-10 items-center justify-center border-2 border-border bg-accent text-black shadow-brutal-sm transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:shadow-brutal">
                  <ArrowLeft className="size-4" />
                </span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
