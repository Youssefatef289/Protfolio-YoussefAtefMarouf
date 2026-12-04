"use client";

import React from "react";
import Image from "next/image";
import { ArrowLeft, Maximize2 } from "lucide-react";
import { siteContent } from "@/content/site";
import { getImgPath } from "@/utils/image";
import { useProjectModal } from "@/components/projects/ProjectModalContext";
import { Eyebrow } from "./Eyebrow";
import { Brush } from "./Brush";

const SLUG_MAP: Record<string, string> = {
  "01": "el-geheny",
  "02": "lithioo-for-perfumes",
  "03": "anakeed",
  "04": "oramtec",
};

export function ContentGrid() {
  const { contentGrid } = siteContent;
  const { openProject } = useProjectModal();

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

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {contentGrid.items.map((item) => {
            const slug = SLUG_MAP[item.number] ?? "el-geheny";
            return (
              <article
                key={item.number}
                className="yt-card group flex flex-col justify-between p-4 transition-[transform,box-shadow] duration-150 hover:-translate-x-px hover:-translate-y-px hover:shadow-brutal sm:p-5"
              >
                <div className="flex flex-1 flex-col">
                  <div className="mb-2.5 flex min-h-[3rem] items-start gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-border bg-accent font-display text-sm font-black text-black shadow-brutal-sm">
                      {item.number}
                    </span>
                    <h3 className="line-clamp-2 border-b-2 border-accent pb-1 text-base font-black leading-[1.35] tracking-[-0.025em] text-foreground">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mb-4 line-clamp-2 min-h-[2.85rem] text-sm font-normal leading-[1.6] text-muted-foreground">
                    {item.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => openProject(slug)}
                    aria-label={`عرض تفاصيل مشروع ${item.title}`}
                    className="relative mt-auto block aspect-video w-full cursor-zoom-in overflow-hidden border-2 border-border bg-[#F7F7F5] dark:bg-panel"
                  >
                    <Image
                      src={getImgPath(item.image)}
                      alt={item.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute end-2 top-2 flex size-8 items-center justify-center border-2 border-border bg-panel text-black opacity-0 shadow-[2px_2px_0_0_var(--shadow-color)] transition-opacity group-hover:opacity-100">
                      <Maximize2 className="size-4" />
                    </span>
                    <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-brand-yellow px-3 py-1.5 text-xs font-black text-black transition-transform duration-200 group-hover:translate-y-0">
                      عرض المشروع
                      <ArrowLeft className="size-3.5" />
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => openProject(slug)}
                  className="mt-5 flex w-full cursor-pointer items-center justify-between border-t border-border pt-4 text-sm font-black text-foreground"
                >
                  <span>{item.ctaLabel}</span>
                  <span className="flex h-10 w-10 items-center justify-center border-2 border-border bg-accent text-black shadow-brutal-sm transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:shadow-brutal">
                    <ArrowLeft className="size-4" />
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
