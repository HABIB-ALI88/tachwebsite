"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Globe, Menu, X } from "lucide-react";
import { BrandLogo } from "./brand-logo";
import { Button } from "./ui/button";
import type { Language } from "@/data/portfolio";
import type { SiteContent } from "@/data/translations";
import { cn } from "@/lib/utils";

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  content: SiteContent["nav"];
}

export function Header({ language, onLanguageChange, content }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#home", routeHref: "/#home", label: content.home, isRoute: false },
    { href: "#services", routeHref: "/#services", label: content.services, isRoute: false },
    { href: "#about", routeHref: "/#about", label: content.about, isRoute: false },
    { href: "#portfolio", routeHref: "/#portfolio", label: content.portfolio, isRoute: false },
    { href: "/founder", routeHref: "/founder", label: content.founder, isRoute: true },
    { href: "#contact", routeHref: "/#contact", label: content.contact, isRoute: false },
  ];

  const handleHashClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    hash: string
  ) => {
    setMobileOpen(false);
    if (isHome) {
      e.preventDefault();
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleQuoteClick = () => {
    setMobileOpen(false);
    if (isHome) {
      const target = document.querySelector("#contact");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }
    router.push("/#contact");
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-[#0B1F44]/10 bg-white/88 shadow-[0_8px_30px_-12px_rgba(11,31,68,0.12)] backdrop-blur-lg"
          : "border-b border-transparent bg-white/65 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href={isHome ? "#home" : "/"}
          onClick={(e) => handleHashClick(e, "#home")}
          className="shrink-0 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6FFF]"
          aria-label="Tech Solution Home"
        >
          <BrandLogo size="sm" />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {navLinks.map((link) => {
            const isActiveRoute = link.isRoute && pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.isRoute ? link.href : isHome ? link.href : link.routeHref}
                onClick={(e) => {
                  if (link.isRoute) {
                    setMobileOpen(false);
                    return;
                  }
                  handleHashClick(e, link.href);
                }}
                aria-current={isActiveRoute ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-[#EEF6FF] hover:text-[#0F6FFF]",
                  isActiveRoute
                    ? "bg-[#EEF6FF] font-semibold text-[#0F6FFF]"
                    : "text-[#0F172A]/85"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div
            role="group"
            aria-label={content.langLabel}
            className="inline-flex items-center rounded-xl border border-[#0B1F44]/12 bg-[#EEF6FF]/80 p-1"
          >
            <Globe className="mr-1.5 ml-2 h-3.5 w-3.5 text-[#0F6FFF]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onLanguageChange("bn")}
              aria-pressed={language === "bn"}
              className={cn(
                "cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold transition-all",
                language === "bn"
                  ? "bg-[#0B1F44] text-white shadow-xs"
                  : "text-[#334155] hover:text-[#0B1F44]"
              )}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange("en")}
              aria-pressed={language === "en"}
              className={cn(
                "cursor-pointer rounded-lg px-2.5 py-1 text-xs font-semibold transition-all",
                language === "en"
                  ? "bg-[#0B1F44] text-white shadow-xs"
                  : "text-[#334155] hover:text-[#0B1F44]"
              )}
            >
              EN
            </button>
          </div>

          <Button size="default" onClick={handleQuoteClick}>
            <span>{content.getQuote}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <div
            role="group"
            aria-label={content.langLabel}
            className="inline-flex items-center rounded-lg border border-[#0B1F44]/12 bg-[#EEF6FF]/80 p-0.5"
          >
            <button
              type="button"
              onClick={() => onLanguageChange("bn")}
              aria-pressed={language === "bn"}
              className={cn(
                "cursor-pointer rounded-md px-2 py-1 text-xs font-semibold transition-all",
                language === "bn"
                  ? "bg-[#0B1F44] text-white"
                  : "text-[#334155]"
              )}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange("en")}
              aria-pressed={language === "en"}
              className={cn(
                "cursor-pointer rounded-md px-2 py-1 text-xs font-semibold transition-all",
                language === "en"
                  ? "bg-[#0B1F44] text-white"
                  : "text-[#334155]"
              )}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? content.closeMenu : content.openMenu}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#0B1F44]/12 bg-white text-[#0B1F44] transition-colors hover:bg-[#EEF6FF]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#0B1F44]/10 bg-white/95 backdrop-blur-lg lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {navLinks.map((link) => {
                const isActiveRoute = link.isRoute && pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.isRoute ? link.href : isHome ? link.href : link.routeHref}
                    onClick={(e) => {
                      if (link.isRoute) {
                        setMobileOpen(false);
                        return;
                      }
                      handleHashClick(e, link.href);
                    }}
                    aria-current={isActiveRoute ? "page" : undefined}
                    className={cn(
                      "rounded-xl px-4 py-3 text-base font-medium transition-colors hover:bg-[#EEF6FF] hover:text-[#0F6FFF]",
                      isActiveRoute
                        ? "bg-[#EEF6FF] font-semibold text-[#0F6FFF]"
                        : "text-[#0B1F44]"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-2">
                <Button className="w-full" size="lg" onClick={handleQuoteClick}>
                  <span>{content.getQuote}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
