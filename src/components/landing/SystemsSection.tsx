import React from "react";
import { siteContent, type SystemPillar } from "@/content/site";
import { Eyebrow } from "./Eyebrow";
import { Brush } from "./Brush";

function CrmArt() {
  return (
    <div className="flex w-full max-w-[240px] flex-col gap-2">
      {["عميل", "صفقة", "فاتورة"].map((label, idx) => (
        <div key={label} className="flex items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center border-2 border-border bg-brand-yellow font-display text-[11px] font-black text-black">
            {idx + 1}
          </span>
          <span className="flex-1 border-2 border-border bg-panel px-2 py-1 text-[11px] font-black text-foreground">
            {label}
          </span>
          <span className="h-2 w-10 border border-border bg-brand-blue" />
        </div>
      ))}
    </div>
  );
}

function SaasArt() {
  return (
    <div className="flex w-full max-w-[240px] flex-col gap-2">
      <div className="flex items-center justify-between border-2 border-border bg-brand-yellow px-2 py-1.5">
        <span className="text-[10px] font-black text-black">UPTIME</span>
        <span dir="ltr" className="font-display text-sm font-black text-black">
          99.9%
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {["إدارة", "فرق", "دفع"].map((label) => (
          <span
            key={label}
            className="border-2 border-border bg-panel py-2 text-center text-[10px] font-black text-foreground"
          >
            {label}
          </span>
        ))}
      </div>
      <span className="border-2 border-border bg-brand-blue py-1 text-center font-display text-[10px] font-black text-white">
        API
      </span>
    </div>
  );
}

function DashboardArt() {
  const bars = [40, 68, 52, 84, 60, 92];
  return (
    <div className="flex w-full max-w-[240px] flex-col gap-2">
      <div className="grid grid-cols-3 gap-2">
        {[
          { value: "24", label: "KPI" },
          { value: "1.8k", label: "طلب" },
          { value: "96%", label: "أداء" },
        ].map((item) => (
          <span
            key={item.label}
            className="border-2 border-border bg-panel py-1 text-center"
          >
            <span dir="ltr" className="block font-display text-xs font-black text-foreground">
              {item.value}
            </span>
            <span className="block text-[9px] font-bold text-muted-foreground">{item.label}</span>
          </span>
        ))}
      </div>
      <div className="flex h-16 items-end gap-1.5 border-2 border-border bg-panel p-1.5">
        {bars.map((h, i) => (
          <span
            key={i}
            style={{ height: `${h}%` }}
            className={i === bars.length - 1 ? "flex-1 bg-brand-blue" : "flex-1 bg-brand-yellow"}
          />
        ))}
      </div>
    </div>
  );
}

function BilingualArt() {
  return (
    <div className="flex w-full max-w-[240px] flex-col gap-2">
      <div className="flex items-center justify-between border-2 border-border bg-panel px-2 py-1.5">
        <span className="text-[10px] font-black text-foreground">RTL</span>
        <span className="flex h-6 w-10 items-center border-2 border-border bg-brand-yellow p-0.5">
          <span className="ms-auto block h-full w-1/2 bg-black" />
        </span>
        <span className="text-[10px] font-black text-foreground">LTR</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <span className="border-2 border-border bg-brand-blue py-2 text-center text-[10px] font-black text-white">
          عربي
        </span>
        <span className="border-2 border-border bg-panel py-2 text-center font-display text-[10px] font-black text-foreground">
          EN
        </span>
      </div>
    </div>
  );
}

function SystemArt({ type }: { type: SystemPillar["illustration"] }) {
  if (type === "crm") return <CrmArt />;
  if (type === "saas") return <SaasArt />;
  if (type === "dashboard") return <DashboardArt />;
  return <BilingualArt />;
}

export function SystemsSection() {
  const { systems } = siteContent;

  return (
    <section id="systems" className="border-t-2 border-border bg-muted py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Eyebrow text={systems.eyebrow} />

        <h2 className="mb-4 text-[26.4px] font-black leading-[1.55] tracking-[-0.05em] text-foreground sm:text-[36px] md:text-[48px] md:leading-[1.45]">
          {systems.headingLine1}
          <br />
          {systems.headingLine2Prefix} <Brush>{systems.headingHighlight}</Brush>
        </h2>

        <p className="mb-10 max-w-4xl text-lg font-medium leading-[1.7] text-muted-foreground">
          {systems.description}
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
          {systems.items.map((item) => (
            <article
              key={item.number}
              className="yt-card flex flex-col p-5 transition-[transform,box-shadow] duration-150 hover:-translate-x-px hover:-translate-y-px hover:shadow-brutal sm:p-6"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <span className="border-2 border-border bg-brand-yellow px-2.5 py-1 text-[11px] font-black text-black">
                  {item.category}
                </span>
                <span className="font-display text-2xl font-black text-brand-blue">
                  {item.number}
                </span>
              </div>

              <div className="mb-5 flex min-h-[150px] items-center justify-center border-2 border-border bg-[#F7F7F5] p-4 dark:bg-panel">
                <SystemArt type={item.illustration} />
              </div>

              <h3 className="mb-2 text-xl font-black leading-[1.35] tracking-[-0.025em] text-foreground">
                {item.title}
              </h3>
              <p className="text-base font-normal leading-[1.7] text-foreground">
                {item.description}
              </p>
              <p className="mt-4 border-t border-border pt-3 font-display text-[11px] font-bold tracking-wide text-muted-foreground">
                {item.techLine}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
