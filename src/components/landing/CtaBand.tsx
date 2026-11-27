import React from "react";
import { ArrowLeft } from "lucide-react";
import { siteContent } from "@/content/site";

export function CtaBand() {
  const { ctaBand } = siteContent;

  return (
    <section
      id="contact-cta"
      className="border-t-2 border-border bg-surface-inverse py-20 text-surface-inverse-foreground"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start text-start">
          <h3 className="mb-4 text-[36px] font-black leading-[1.2] tracking-[-0.04em] text-white md:text-[48px]">
            {ctaBand.headingLine1}
            <br />
            {ctaBand.headingLine2}
          </h3>

          <p className="mb-8 max-w-2xl text-lg font-medium leading-[1.7] text-white/85">
            {ctaBand.description}
          </p>

          <a
            href={ctaBand.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="yt-btn-lg inline-flex w-full items-center justify-center gap-2.5 border-brand-yellow bg-brand-yellow px-8 py-4 text-lg font-black text-black sm:w-auto sm:px-10"
          >
            {ctaBand.ctaLabel}
            <ArrowLeft className="size-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
