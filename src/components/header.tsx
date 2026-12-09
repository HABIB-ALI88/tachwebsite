"use client";

import React, { useEffect, useState } from "react";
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: content.home },
    { href: "#services", label: content.services },
    { href: "#about", label: content.about },
    { href: "#portfolio", label: content.portfolio },
    { href: "#contact", label: content.contact },
  ];

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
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
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6FFF] rounded-xl"
          aria-label="Tech Solution Home"
        >
          <BrandLogo size="sm" />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#0F172A]/85 transition-colors hover:bg-[#EEF6FF] hover:text-[#0F6FFF]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div
            role="group"
            aria-label={content.langLabel}
            className="inline-flex items-center rounded-xl border border-[#0B1F44]/12 bg-[#EEF6FF]/80 p-1"
          >
            <Globe className="ml-2 mr-1.5 h-3.5 w-3.5 text-[#0F6FFF]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onLanguageChange("bn")}
              aria-pressed={language === "bn"}
              className={cn(
                "rounded-lg px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer",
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
                "rounded-lg px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer",
                language === "en"
                  ? "bg-[#0B1F44] text-white shadow-xs"
                  : "text-[#334155] hover:text-[#0B1F44]"
              )}
            >
              EN
            </button>
          </div>

          <Button
            size="default"
            onClick={() => handleNavClick("#contact")}
          >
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
                "rounded-md px-2 py-1 text-xs font-semibold transition-all cursor-pointer",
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
                "rounded-md px-2 py-1 text-xs font-semibold transition-all cursor-pointer",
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#0B1F44]/12 bg-white text-[#0B1F44] transition-colors hover:bg-[#EEF6FF] cursor-pointer"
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
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="rounded-xl px-4 py-3 text-base font-medium text-[#0B1F44] transition-colors hover:bg-[#EEF6FF] hover:text-[#0F6FFF]"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2">
                <Button
                  className="w-full"
                  size="lg"
                  onClick={() => handleNavClick("#contact")}
                >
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
