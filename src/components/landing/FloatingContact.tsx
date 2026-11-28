import React from "react";
import { Phone } from "lucide-react";
import { siteContent } from "@/content/site";

function WhatsappIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
    >
      <path d="M16.002 2.667C8.64 2.667 2.668 8.638 2.668 16c0 2.356.615 4.655 1.784 6.681L2.56 29.6l7.094-1.86a13.28 13.28 0 0 0 6.348 1.613h.006c7.36 0 13.332-5.971 13.332-13.333 0-3.562-1.387-6.911-3.906-9.43a13.24 13.24 0 0 0-9.432-3.923Zm0 24.433h-.005a11.06 11.06 0 0 1-5.638-1.544l-.404-.24-4.21 1.104 1.124-4.104-.263-.419a11.052 11.052 0 0 1-1.694-5.897c0-6.113 4.974-11.086 11.092-11.086 2.961 0 5.744 1.154 7.837 3.249a11.015 11.015 0 0 1 3.247 7.84c0 6.114-4.975 11.097-11.086 11.097Zm6.082-8.308c-.333-.167-1.972-.973-2.278-1.084-.305-.111-.528-.167-.75.167-.222.333-.861 1.084-1.055 1.306-.195.222-.389.25-.722.083-.333-.167-1.407-.519-2.68-1.654-.991-.884-1.66-1.975-1.855-2.309-.194-.333-.021-.513.146-.68.15-.149.333-.389.5-.583.167-.195.222-.334.333-.556.111-.222.056-.417-.028-.583-.083-.167-.75-1.807-1.028-2.474-.271-.65-.546-.562-.75-.572-.194-.01-.416-.012-.639-.012-.222 0-.583.083-.889.417-.305.333-1.167 1.14-1.167 2.779 0 1.64 1.194 3.224 1.361 3.446.167.222 2.35 3.588 5.693 5.031.795.343 1.416.548 1.9.701.798.254 1.525.218 2.1.132.641-.096 1.972-.806 2.25-1.584.278-.778.278-1.445.195-1.584-.083-.139-.306-.222-.639-.389Z" />
    </svg>
  );
}

export function FloatingContact() {
  const { brand } = siteContent;

  return (
    <aside
      aria-label="تواصل سريع"
      className="fixed bottom-5 right-4 z-40 flex flex-col gap-3 sm:bottom-6 sm:right-6"
    >
      {/* WhatsApp Button */}
      <a
        href={brand.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل عبر واتساب"
        className="yt-btn group relative flex h-12 w-12 items-center justify-center bg-[#25D366] text-white transition-all duration-150 hover:bg-[#1EBE5D]"
      >
        <WhatsappIcon className="size-6 transition-transform duration-150 group-hover:scale-110" />
        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap border-2 border-border bg-brand-yellow px-3 py-1.5 text-xs font-black text-black opacity-0 shadow-brutal-sm transition-all duration-150 group-hover:-translate-x-1 group-hover:opacity-100">
          واتساب
        </span>
      </a>

      {/* Phone Call Button */}
      <a
        href={`tel:${brand.phone}`}
        aria-label="اتصال هاتفي"
        className="yt-btn group relative flex h-12 w-12 items-center justify-center bg-brand-yellow text-black transition-all duration-150 hover:bg-brand-blue hover:text-white"
      >
        <Phone className="size-5 transition-transform duration-150 group-hover:scale-110" />
        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap border-2 border-border bg-panel px-3 py-1.5 text-xs font-black text-foreground opacity-0 shadow-brutal-sm transition-all duration-150 group-hover:-translate-x-1 group-hover:opacity-100">
          اتصال
        </span>
      </a>
    </aside>
  );
}
