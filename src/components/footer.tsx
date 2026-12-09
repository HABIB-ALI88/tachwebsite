"use client";

import { ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { ServiceId, SiteContent } from "@/data/translations";
import { BrandLogo } from "./brand-logo";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.3-.04-1.3-.14-2.48-.14-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V22h3.32Z" />
    </svg>
  );
}

interface FooterProps {
  nav: SiteContent["nav"];
  services: SiteContent["services"]["items"];
  content: SiteContent["footer"];
  onSelectService: (serviceId: ServiceId) => void;
}

export function Footer({
  nav,
  services,
  content,
  onSelectService,
}: FooterProps) {
  const quickLinks = [
    { href: "#home", label: nav.home },
    { href: "#services", label: nav.services },
    { href: "#about", label: nav.about },
    { href: "#portfolio", label: nav.portfolio },
    { href: "#contact", label: nav.contact },
  ];

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#0B1F44]/12 bg-[#0B1F44] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#home");
              }}
              aria-label="Tech Solution Home"
            >
              <BrandLogo />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {content.description}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wide text-white">
              {content.quickLinksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-slate-300 transition-colors hover:text-[#06D6FF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold tracking-wide text-white">
              {content.servicesTitle}
            </h3>
            <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-1">
              {services.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="text-left text-slate-300 transition-colors hover:text-[#06D6FF] cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wide text-white">
              {content.connectTitle}
            </h3>
            <div className="mt-4">
              <a
                href={siteConfig.social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-3.5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#06D6FF]/50 hover:bg-white/14"
              >
                <FacebookIcon className="h-4 w-4 text-[#06D6FF]" />
                <span>Facebook</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-75" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/12 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>{content.copyright}</p>
          <p className="font-medium tracking-wider text-slate-300">
            {siteConfig.brandName} • {siteConfig.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
