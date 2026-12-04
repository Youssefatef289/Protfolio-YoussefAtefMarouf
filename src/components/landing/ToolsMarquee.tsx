import React from "react";
import type { IconType } from "react-icons";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiFramer,
  SiRedux,
  SiVite,
  SiNodedotjs,
  SiOpenapiinitiative,
  SiMongodb,
  SiFirebase,
  SiSupabase,
  SiPrisma,
  SiGit,
  SiGithub,
  SiVercel,
  SiNpm,
  SiFigma,
  SiWordpress,
  SiWoocommerce,
  SiGoogleanalytics,
  SiGooglesearchconsole,
  SiMeta,
  SiPostman,
} from "react-icons/si";
import { siteContent } from "@/content/site";
import { Eyebrow } from "./Eyebrow";
import { Brush } from "./Brush";

const iconMap: Record<string, IconType> = {
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  javascript: SiJavascript,
  tailwindcss: SiTailwindcss,
  html5: SiHtml5,
  css: SiCss,
  framer: SiFramer,
  redux: SiRedux,
  vite: SiVite,
  nodejs: SiNodedotjs,
  openapi: SiOpenapiinitiative,
  mongodb: SiMongodb,
  firebase: SiFirebase,
  supabase: SiSupabase,
  prisma: SiPrisma,
  git: SiGit,
  github: SiGithub,
  vercel: SiVercel,
  npm: SiNpm,
  figma: SiFigma,
  wordpress: SiWordpress,
  woocommerce: SiWoocommerce,
  ga: SiGoogleanalytics,
  gsc: SiGooglesearchconsole,
  meta: SiMeta,
  postman: SiPostman,
};

function ToolChip({ name, iconKey }: { name: string; iconKey: string }) {
  const Icon = iconMap[iconKey];

  return (
    <div className="flex h-14 shrink-0 items-center gap-3 border-2 border-border bg-card px-5 shadow-brutal-sm">
      {Icon ? (
        <Icon className="size-5 shrink-0 text-brand-blue" aria-hidden="true" />
      ) : (
        <span
          aria-hidden="true"
          className="block size-5 shrink-0 border-2 border-border bg-brand-yellow"
        />
      )}
      <span className="whitespace-nowrap text-sm font-black text-foreground">
        {name}
      </span>
    </div>
  );
}

function MarqueeRow({
  items,
  reverse = false,
}: {
  items: { name: string; iconKey: string }[];
  reverse?: boolean;
}) {
  const sequence = [...items, ...items];

  return (
    <div className="marquee-container relative overflow-hidden">
      <div className={reverse ? "marquee-track-reverse gap-3" : "marquee-track-slow gap-3"}>
        {sequence.map((item, idx) => (
          <ToolChip key={`${item.name}-${idx}`} {...item} />
        ))}
      </div>
    </div>
  );
}

export function ToolsMarquee() {
  const { tools } = siteContent;

  return (
    <section id="tools" className="border-t-2 border-border bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Eyebrow text={tools.eyebrow} />

        <h2 className="mb-4 text-[26.4px] font-black leading-[1.55] tracking-[-0.05em] text-foreground sm:text-[36px] md:text-[48px] md:leading-[1.45]">
          {tools.headingPrefix}{" "}
          <Brush>{tools.headingHighlight}</Brush>
        </h2>

        <p className="mb-10 max-w-3xl text-lg font-medium leading-[1.7] text-muted-foreground">
          {tools.description}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <MarqueeRow items={tools.rows[0]} />
        <MarqueeRow items={tools.rows[1]} reverse />
        <MarqueeRow items={tools.rows[2]} />
      </div>
    </section>
  );
}
