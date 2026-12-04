import React from "react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { siteContent } from "@/content/site";
import { Logo } from "./Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-30 h-20 w-full border-b-2 border-border bg-background">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* اللوجو فقط */}
        <Link
          href="#hero"
          className="flex h-12 items-center focus-visible:outline-2"
          aria-label={siteContent.brand.name}
        >
          <Logo variant="light" />
        </Link>

        {/* الأدوات: الوضع الليلي + واتساب */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <a
            href={siteContent.brand.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="تواصل مباشر على واتساب"
            title="واتساب مباشر"
            className="yt-btn flex h-11 w-11 items-center justify-center bg-brand-yellow text-black hover:bg-brand-blue hover:text-white"
          >
            <FaWhatsapp className="size-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
