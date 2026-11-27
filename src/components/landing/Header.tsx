"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowLeft } from "lucide-react";
import { siteContent } from "@/content/site";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-30 h-20 w-full border-b-2 border-border bg-background">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6">
          {/* Logo - Start (Right in RTL) */}
          <Link
            href="#hero"
            className="flex h-12 items-center gap-2 focus-visible:outline-2"
            aria-label={siteContent.brand.name}
          >
            <span className="flex h-11 items-center border-2 border-border bg-brand-yellow px-3 font-display text-xl font-black tracking-tight text-black shadow-brutal-sm">
              <span dir="ltr" className="inline-block">
                {siteContent.brand.logoText}
              </span>
            </span>
          </Link>

          {/* Desktop Navigation - Center */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="التنقل الرئيسي"
          >
            {siteContent.header.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="border-2 border-transparent px-3 py-2 text-sm font-bold text-foreground transition-colors duration-150 hover:border-border hover:bg-muted"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA & Mobile Hamburger - End (Left in RTL) */}
          <div className="flex items-center gap-3">
            <a
              href={siteContent.header.ctaHref}
              className="yt-btn hidden items-center gap-2 bg-brand-yellow px-5 py-2.5 text-sm font-black text-black sm:inline-flex"
            >
              {siteContent.header.ctaLabel}
              <ArrowLeft className="size-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="yt-btn inline-flex h-11 w-11 items-center justify-center bg-card text-foreground lg:hidden"
              aria-label="فتح القائمة"
              aria-expanded={mobileOpen}
            >
              <Menu className="size-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Black Menu with Yellow Border */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between border-4 border-brand-yellow bg-surface-inverse p-6 text-surface-inverse-foreground lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="قائمة الموبايل"
        >
          <div className="flex items-center justify-between">
            <span className="border-2 border-brand-yellow bg-brand-yellow px-3 py-1.5 font-display text-lg font-black text-black">
              <span dir="ltr" className="inline-block">
                {siteContent.brand.logoText}
              </span>
            </span>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center border-2 border-brand-yellow bg-surface-inverse text-brand-yellow"
              aria-label="إغلاق القائمة"
            >
              <X className="size-6" />
            </button>
          </div>

          <nav className="flex flex-col gap-3">
            {siteContent.header.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-white/15 py-3 text-2xl font-black tracking-tight text-white transition-colors hover:text-brand-yellow"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-4">
            <a
              href={siteContent.header.ctaHref}
              onClick={() => setMobileOpen(false)}
              className="yt-btn-lg flex w-full items-center justify-center gap-2 border-brand-yellow bg-brand-yellow px-6 py-4 text-lg font-black text-black"
            >
              {siteContent.header.ctaLabel}
              <ArrowLeft className="size-5" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
