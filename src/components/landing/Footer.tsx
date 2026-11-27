import React from "react";
import { MessageCircle } from "lucide-react";
import { siteContent } from "@/content/site";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function Footer() {
  const { brand, footer } = siteContent;

  const socials = [
    {
      label: "GitHub",
      href: brand.githubUrl,
      icon: GithubIcon,
    },
    {
      label: "LinkedIn",
      href: brand.linkedinUrl,
      icon: LinkedinIcon,
    },
    {
      label: "WhatsApp",
      href: brand.whatsappUrl,
      icon: MessageCircle,
    },
  ];

  return (
    <footer className="border-t-4 border-brand-yellow bg-surface-inverse py-14 text-surface-inverse-foreground sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-6">
          {/* Brand Column (2 cols on lg) */}
          <div className="lg:col-span-2">
            <span className="mb-4 inline-block border-2 border-brand-yellow bg-brand-yellow px-3 py-1.5 font-display text-xl font-black text-black">
              <span dir="ltr">{brand.logoText}</span>
            </span>

            <p className="mb-6 max-w-xs text-sm font-medium leading-[1.7] text-white/75">
              {brand.tagline}
            </p>

            {/* 3 Square Social Buttons */}
            <div className="flex items-center gap-3">
              {socials.map((item) => {
                const IconComp = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="flex h-10 w-10 items-center justify-center border-2 border-white/40 text-white transition-colors duration-150 hover:border-brand-yellow hover:bg-brand-yellow hover:text-black"
                  >
                    <IconComp className="size-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* 4 Link Columns */}
          {footer.columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-xs font-black text-white/60">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => {
                  const isExternal =
                    link.href.startsWith("http") ||
                    link.href.startsWith("mailto:") ||
                    link.href.startsWith("tel:");
                  return (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="text-sm font-bold text-white transition-colors hover:text-brand-yellow"
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 border-t border-white/15 pt-8 text-center text-xs font-normal text-white/60">
          {footer.copyright}
        </div>
      </div>
    </footer>
  );
}
