import React from "react";
import { ArrowLeft } from "lucide-react";
import { siteContent } from "@/content/site";
import { Eyebrow } from "./Eyebrow";
import { Brush } from "./Brush";

function ServiceIllustration({
  type,
}: {
  type: "web" | "ecommerce" | "uiux" | "wordpress";
}) {
  if (type === "web") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 240 160"
        className="h-40 w-full max-w-[220px]"
        fill="none"
      >
        <rect x="30" y="22" width="180" height="104" fill="#FFFFFF" stroke="#000" strokeWidth="3" />
        <rect x="30" y="22" width="180" height="22" fill="#FACC14" stroke="#000" strokeWidth="3" />
        <rect x="42" y="29" width="8" height="8" fill="#000" />
        <rect x="55" y="29" width="8" height="8" fill="#000" />
        <rect x="68" y="29" width="8" height="8" fill="#000" />
        <path d="M54 72 L42 84 L54 96" stroke="#000" strokeWidth="3.5" strokeLinecap="square" />
        <path d="M96 72 L108 84 L96 96" stroke="#000" strokeWidth="3.5" strokeLinecap="square" />
        <path d="M82 66 L68 102" stroke="#314EF2" strokeWidth="3.5" strokeLinecap="square" />
        <rect x="128" y="66" width="62" height="12" fill="#FACC14" stroke="#000" strokeWidth="2" />
        <rect x="128" y="86" width="46" height="8" fill="#000" />
        <rect x="128" y="100" width="54" height="8" fill="#E8E8E8" stroke="#000" strokeWidth="2" />
        <rect x="18" y="126" width="204" height="12" fill="#000" />
      </svg>
    );
  }

  if (type === "ecommerce") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 240 160"
        className="h-40 w-full max-w-[220px]"
        fill="none"
      >
        <rect x="48" y="34" width="144" height="96" fill="#FFFFFF" stroke="#000" strokeWidth="3" />
        <rect x="64" y="50" width="52" height="52" fill="#FACC14" stroke="#000" strokeWidth="2.5" />
        <rect x="128" y="52" width="48" height="10" fill="#000" />
        <rect x="128" y="70" width="36" height="8" fill="#E8E8E8" stroke="#000" strokeWidth="2" />
        <rect x="128" y="88" width="48" height="14" fill="#314EF2" stroke="#000" strokeWidth="2" />
        <rect x="166" y="18" width="40" height="32" fill="#FACC14" stroke="#000" strokeWidth="2.5" />
        <path d="M178 34 L184 40 L196 28" stroke="#000" strokeWidth="3" strokeLinecap="square" />
      </svg>
    );
  }

  if (type === "wordpress") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 240 160"
        className="h-40 w-full max-w-[220px]"
        fill="none"
      >
        <rect x="26" y="22" width="188" height="116" fill="#FFFFFF" stroke="#000" strokeWidth="3" />
        <rect x="26" y="22" width="44" height="116" fill="#0D0D0D" stroke="#000" strokeWidth="3" />
        <rect x="34" y="34" width="28" height="8" fill="#FACC14" />
        <rect x="34" y="50" width="24" height="6" fill="#FFFFFF" opacity="0.7" />
        <rect x="34" y="64" width="24" height="6" fill="#FFFFFF" opacity="0.7" />
        <rect x="34" y="78" width="24" height="6" fill="#FFFFFF" opacity="0.7" />
        <rect x="82" y="34" width="118" height="36" fill="#FACC14" stroke="#000" strokeWidth="2.5" />
        <path
          d="M98 44 L104 60 L110 47 L116 60 L122 44"
          stroke="#000"
          strokeWidth="3"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <rect x="132" y="46" width="56" height="10" fill="#000" />
        <rect x="82" y="82" width="54" height="42" fill="#E8E8E8" stroke="#000" strokeWidth="2" />
        <rect x="146" y="82" width="54" height="42" fill="#314EF2" stroke="#000" strokeWidth="2" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 160"
      className="h-40 w-full max-w-[220px]"
      fill="none"
    >
      <rect x="34" y="24" width="110" height="112" fill="#FFFFFF" stroke="#000" strokeWidth="3" />
      <rect x="46" y="38" width="86" height="28" fill="#FACC14" stroke="#000" strokeWidth="2.5" />
      <rect x="46" y="76" width="38" height="44" fill="#E8E8E8" stroke="#000" strokeWidth="2" />
      <rect x="94" y="76" width="38" height="44" fill="#FFFFFF" stroke="#000" strokeWidth="2" />
      <rect x="158" y="36" width="50" height="92" fill="#FFFFFF" stroke="#000" strokeWidth="3" />
      <rect x="168" y="48" width="30" height="20" fill="#314EF2" stroke="#000" strokeWidth="2" />
      <rect x="168" y="76" width="30" height="8" fill="#000" />
      <rect x="168" y="92" width="30" height="22" fill="#FACC14" stroke="#000" strokeWidth="2" />
    </svg>
  );
}

export function Services() {
  const { services } = siteContent;

  return (
    <section id="services" className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Eyebrow text={services.eyebrow} />

        <h2 className="mb-10 text-[26.4px] font-black leading-[1.55] tracking-[-0.05em] text-foreground sm:text-[36px] md:text-[48px] md:leading-[1.45]">
          {services.headingLine1}
          <br />
          {services.headingLine2}
          <br />
          <Brush>{services.headingLine3}</Brush>
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {services.pillars.map((pillar) => (
            <article
              key={pillar.number}
              className="yt-card group flex flex-col justify-between p-5 transition-[transform,box-shadow] duration-150 hover:-translate-x-px hover:-translate-y-px hover:shadow-brutal sm:p-6"
            >
              <div>
                {/* Header: Number Chip + Title */}
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-border bg-accent font-display text-sm font-black text-black shadow-brutal-sm">
                    {pillar.number}
                  </span>
                  <h3 className="border-b-2 border-accent pb-1 text-xl font-black leading-[1.35] tracking-[-0.025em] text-foreground">
                    {pillar.title}
                  </h3>
                </div>

                {/* Illustration Box */}
                <div className="my-5 flex h-[200px] items-center justify-center border-2 border-border bg-[#F7F7F5] p-4 sm:h-[220px]">
                  <ServiceIllustration type={pillar.illustrationType} />
                </div>

                <p className="text-base font-normal leading-[1.7] text-foreground">
                  {pillar.description}
                </p>
              </div>

              {/* Bottom Bar */}
              <a
                href={pillar.ctaHref}
                className="mt-6 flex items-center justify-between border-t border-border pt-4 text-sm font-black text-foreground"
              >
                <span>{pillar.ctaLabel}</span>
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
