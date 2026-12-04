import React from "react";
import { FaEnvelope, FaFacebookF, FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { siteContent } from "@/content/site";
import { Logo } from "./Logo";

export function Footer() {
  const { brand, footer } = siteContent;

  const socials = [
    {
      label: "GitHub",
      href: brand.githubUrl,
      icon: FaGithub,
    },
    {
      label: "LinkedIn",
      href: brand.linkedinUrl,
      icon: FaLinkedinIn,
    },
    {
      label: "Facebook",
      href: brand.facebookUrl,
      icon: FaFacebookF,
    },
    {
      label: "WhatsApp",
      href: brand.whatsappUrl,
      icon: FaWhatsapp,
    },
    {
      label: "البريد الإلكتروني",
      href: `mailto:${brand.email}`,
      icon: FaEnvelope,
    },
  ];

  return (
    <footer className="border-t-4 border-brand-yellow bg-surface-inverse py-14 text-surface-inverse-foreground sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-6">
          {/* Brand Column (2 cols on lg) */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <Logo variant="dark" />
            </div>

            <p className="mb-6 max-w-xs text-sm font-medium leading-[1.7] text-white/75">
              {brand.tagline}
            </p>

            {/* Official Brand Social Icons */}
            <div className="flex flex-wrap items-center gap-3">
              {socials.map((item) => {
                const IconComp = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={
                      item.href.startsWith("mailto:")
                        ? undefined
                        : "noopener noreferrer"
                    }
                    aria-label={item.label}
                    title={item.label}
                    className="flex h-10 w-10 items-center justify-center border-2 border-white/40 text-white transition-colors duration-150 hover:border-brand-yellow hover:bg-brand-yellow hover:text-black"
                  >
                    <IconComp className="size-4" aria-hidden="true" />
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
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-center text-xs font-normal text-white/60 sm:flex-row sm:text-start">
          <span>{footer.copyright}</span>
          <a
            href="#hero"
            className="font-bold text-white transition-colors hover:text-brand-yellow"
          >
            العودة للأعلى ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
