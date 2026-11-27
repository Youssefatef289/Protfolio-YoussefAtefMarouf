import React from "react";
import { Star } from "lucide-react";
import { siteContent, TestimonialItem } from "@/content/site";
import { Brush } from "./Brush";

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="yt-card flex min-h-[300px] w-[320px] shrink-0 flex-col justify-between px-[22px] pt-[23px] pb-[21px] sm:min-h-[280px] sm:w-[390px] sm:px-[28px] sm:pt-[27px] sm:pb-[24px]">
      <div>
        <div
          className="mb-4 flex items-center gap-1"
          aria-label="تقييم 5 من 5"
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className="size-[23px] fill-brand-yellow text-black"
              aria-hidden="true"
            />
          ))}
        </div>

        <p className="text-base font-normal leading-[1.7] text-foreground">
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>

      <div className="mt-5 border-t border-border pt-4">
        <p className="text-base font-black text-foreground">{item.name}</p>
        <p className="text-sm font-normal text-muted-foreground">
          {item.role}
        </p>
      </div>
    </article>
  );
}

export function Testimonials() {
  const { testimonials } = siteContent;
  const row1 = testimonials.items;
  const row2 = [...testimonials.items].reverse();

  return (
    <section
      id="testimonials"
      className="overflow-hidden border-t-2 border-border bg-background py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="mb-12 text-center text-[clamp(34px,10vw,52px)] font-black leading-[1.15] tracking-[-0.04em] text-foreground lg:text-[clamp(42px,5.8vw,78px)]">
          {testimonials.headingPrefix}{" "}
          <Brush>{testimonials.headingName}</Brush>
        </h2>
      </div>

      {/* Marquee Row 1 */}
      <div className="marquee-container mb-5 w-full overflow-hidden py-1">
        <div className="marquee-track-slow gap-5 px-2.5">
          {row1.map((item, idx) => (
            <TestimonialCard key={`r1-a-${idx}`} item={item} />
          ))}
          {row1.map((item, idx) => (
            <TestimonialCard key={`r1-b-${idx}`} item={item} />
          ))}
        </div>
      </div>

      {/* Marquee Row 2 (Reverse) */}
      <div className="marquee-container w-full overflow-hidden py-1">
        <div className="marquee-track-reverse gap-5 px-2.5">
          {row2.map((item, idx) => (
            <TestimonialCard key={`r2-a-${idx}`} item={item} />
          ))}
          {row2.map((item, idx) => (
            <TestimonialCard key={`r2-b-${idx}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
