"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Compass,
  Eye,
  ExternalLink,
  Globe,
  Layers,
  LayoutDashboard,
  MessageCircle,
  Quote,
  Smartphone,
} from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { siteAssets } from "@/data/assets";
import { founderContent, type FounderCapability } from "@/data/founder";
import type { Language } from "@/data/portfolio";
import { translations } from "@/data/translations";
import { Footer } from "./footer";
import { Header } from "./header";
import { Reveal, StaggerContainer, StaggerItem } from "./motion-primitives";
import { SiteBackground } from "./site-background";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";

const capabilityIcons: Record<FounderCapability["id"], typeof Globe> = {
  websites: Globe,
  webApps: LayoutDashboard,
  mobileApps: Smartphone,
  customSoftware: Code2,
};

export function FounderPageView() {
  const [language, setLanguage] = useState<Language>(siteConfig.defaultLanguage);
  const t = translations[language];
  const founder = founderContent[language];
  const whatsappUrl = getWhatsAppUrl(
    "Hello Habibur Rahman / Tech Solution, I would like to discuss a project."
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-screen flex-col">
        <SiteBackground />

        <Header
          language={language}
          onLanguageChange={setLanguage}
          content={t.nav}
        />

        <main className="flex-1">
          {/* 1. Founder Hero Section */}
          <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="lg:col-span-7"
                >
                  <Badge className="mb-4 px-3.5 py-1.5 text-xs tracking-wide uppercase">
                    <span className="h-2 w-2 rounded-full bg-[#06D6FF]" />
                    {founder.badge}
                  </Badge>

                  <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <p className="text-xl font-bold text-[#0B1F44] sm:text-2xl">
                      {founder.name}
                    </p>
                    <span className="text-sm font-semibold text-[#0F6FFF]">
                      • {founder.designation}
                    </span>
                  </div>

                  <h1 className="text-3xl font-extrabold leading-[1.16] tracking-tight text-[#0B1F44] sm:text-4xl lg:text-[2.9rem] lg:leading-[1.15]">
                    {founder.mainHeading}
                  </h1>

                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#334155] sm:text-lg">
                    {founder.heroSummary}
                  </p>

                  <div className="mt-6 inline-flex items-center gap-2.5 rounded-2xl border border-[#0F6FFF]/20 bg-white/85 px-4 py-2.5 text-sm font-semibold text-[#0B1F44] shadow-xs backdrop-blur-sm">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0F6FFF]" />
                    <span>{founder.tagline}</span>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3.5">
                    <Link
                      href="/#contact"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#0F6FFF] px-7 text-base font-semibold text-white shadow-[0_8px_24px_-6px_rgba(15,111,255,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B5AD4]"
                    >
                      <span>{founder.primaryCta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <Link
                      href="/#services"
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#0B1F44]/15 bg-white/85 px-7 text-base font-semibold text-[#0B1F44] backdrop-blur-sm transition-all duration-200 hover:border-[#0F6FFF]/40 hover:bg-[#EEF6FF]"
                    >
                      <Layers
                        className="h-4 w-4 text-[#0F6FFF]"
                        aria-hidden="true"
                      />
                      <span>{founder.secondaryCta}</span>
                    </Link>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.97, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative mx-auto w-full max-w-[430px] lg:col-span-5 lg:ml-auto"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-[#0F6FFF]/22 via-[#06D6FF]/16 to-transparent blur-2xl"
                  />

                  <div className="relative overflow-hidden rounded-3xl border border-[#0B1F44]/12 bg-white/85 p-3 shadow-[0_24px_64px_-18px_rgba(11,31,68,0.25)] backdrop-blur-md">
                    <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#0B1F44]">
                      <Image
                        src={siteAssets.founderPortrait}
                        alt="Habibur Rahman — Founder & CEO of Tech Solution"
                        fill
                        priority
                        quality={90}
                        sizes="(max-width: 1024px) 92vw, 420px"
                        className="object-cover object-top"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B1F44]/75 via-[#0B1F44]/20 to-transparent" />
                      <div className="absolute right-4 bottom-4 left-4 rounded-xl border border-white/15 bg-[#0B1F44]/80 px-4 py-3 text-white backdrop-blur-md">
                        <p className="text-base font-bold leading-tight">
                          {founder.name}
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-[#06D6FF]">
                          {founder.designation}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* 2. About the Founder Section */}
          <section className="py-12 sm:py-16">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <Reveal>
                <Card className="overflow-hidden border-[#0B1F44]/12 bg-white/88 shadow-[0_22px_60px_-24px_rgba(11,31,68,0.16)]">
                  <div className="h-1.5 w-full bg-gradient-to-r from-[#0B1F44] via-[#0F6FFF] to-[#06D6FF]" />
                  <CardContent className="p-6 sm:p-10 lg:p-12">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <Badge variant="navy">{founder.aboutSection.badge}</Badge>
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF6FF] text-[#0F6FFF]">
                        <Quote className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>

                    <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0B1F44] sm:text-3xl">
                      {founder.aboutSection.title}
                    </h2>

                    <div className="mt-6 space-y-4 text-base leading-[1.85] text-[#1E293B] sm:text-[1.0625rem]">
                      {founder.aboutSection.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#0B1F44]/10 pt-6 sm:flex-row sm:items-center">
                      <p className="text-sm font-bold text-[#0B1F44]">
                        {founder.aboutSection.quoteLabel}
                      </p>
                      <p className="text-sm font-semibold text-[#0F6FFF]">
                        {founder.tagline}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Reveal>
            </div>
          </section>

          {/* 3. Vision & Mission Section */}
          <section className="py-12 sm:py-18">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <Reveal>
                <div className="mx-auto max-w-3xl text-center">
                  <Badge className="mb-3">{founder.visionMission.badge}</Badge>
                  <h2 className="text-2xl font-bold tracking-tight text-[#0B1F44] sm:text-3xl">
                    {founder.visionMission.title}
                  </h2>
                </div>
              </Reveal>

              <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-2">
                <StaggerItem>
                  <Card className="h-full border-t-2 border-t-[#0F6FFF] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_-18px_rgba(15,111,255,0.2)]">
                    <CardContent className="p-7 sm:p-8">
                      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF6FF] text-[#0F6FFF]">
                        <Eye className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="text-xl font-bold text-[#0B1F44]">
                        {founder.visionMission.visionTitle}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-[#475569]">
                        {founder.visionMission.visionText}
                      </p>
                    </CardContent>
                  </Card>
                </StaggerItem>

                <StaggerItem>
                  <Card className="h-full border-t-2 border-t-[#0B1F44] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_-18px_rgba(11,31,68,0.18)]">
                    <CardContent className="p-7 sm:p-8">
                      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B1F44]/8 text-[#0B1F44]">
                        <Compass className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <h3 className="text-xl font-bold text-[#0B1F44]">
                        {founder.visionMission.missionTitle}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-[#475569]">
                        {founder.visionMission.missionText}
                      </p>
                    </CardContent>
                  </Card>
                </StaggerItem>
              </StaggerContainer>
            </div>
          </section>

          {/* 4. What We Do Section */}
          <section className="py-12 sm:py-18">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <Reveal>
                <div className="mx-auto max-w-3xl text-center">
                  <Badge variant="navy" className="mb-3">
                    {founder.whatWeDo.badge}
                  </Badge>
                  <h2 className="text-2xl font-bold tracking-tight text-[#0B1F44] sm:text-3xl">
                    {founder.whatWeDo.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#475569]">
                    {founder.whatWeDo.description}
                  </p>
                </div>
              </Reveal>

              <StaggerContainer className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {founder.whatWeDo.items.map((item) => {
                  const Icon = capabilityIcons[item.id];
                  return (
                    <StaggerItem key={item.id} className="h-full">
                      <Card className="group flex h-full flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0F6FFF]/35 hover:shadow-[0_20px_48px_-18px_rgba(15,111,255,0.22)]">
                        <CardContent className="flex flex-1 flex-col p-6">
                          <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF6FF] text-[#0F6FFF] transition-colors group-hover:bg-[#0F6FFF] group-hover:text-white">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <h3 className="text-lg font-bold leading-snug text-[#0B1F44]">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs font-semibold text-[#0F6FFF]">
                            {item.subtitle}
                          </p>
                          <p className="mt-3 flex-1 text-sm leading-relaxed text-[#475569]">
                            {item.description}
                          </p>
                          <div className="mt-5 border-t border-[#0B1F44]/8 pt-4">
                            <Link
                              href="/#services"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F6FFF] transition-colors hover:text-[#0B1F44]"
                            >
                              <span>{founder.whatWeDo.exploreLink}</span>
                              <ArrowRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    </StaggerItem>
                  );
                })}
              </StaggerContainer>
            </div>
          </section>

          {/* 5. Closing CTA Section */}
          <section className="py-12 pb-20 sm:py-16 sm:pb-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <Reveal>
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1F44] via-[#0F2A5C] to-[#0B1F44] px-6 py-12 text-center text-white shadow-[0_26px_70px_-20px_rgba(11,31,68,0.45)] sm:px-12 sm:py-16">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 right-8 h-64 w-64 rounded-full bg-[#06D6FF]/16 blur-3xl"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 left-8 h-64 w-64 rounded-full bg-[#0F6FFF]/22 blur-3xl"
                  />

                  <div className="relative mx-auto max-w-2xl">
                    <Badge className="mb-4 border-white/15 bg-white/10 text-[#06D6FF]">
                      {founder.closing.tagline}
                    </Badge>

                    <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                      {founder.closing.heading}
                    </h2>

                    <p className="mt-4 text-sm leading-relaxed text-slate-200/90 sm:text-base">
                      {founder.closing.description}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                      <Link
                        href="/#contact"
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#0F6FFF] px-7 text-base font-semibold text-white shadow-[0_10px_28px_-6px_rgba(15,111,255,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E7BFF]"
                      >
                        <span>{founder.closing.contactButton}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>

                      <a
                        href={siteConfig.social.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-[#06D6FF]/50 hover:bg-white/16"
                      >
                        <span>{founder.closing.facebookButton}</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>

                      {whatsappUrl && (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-[#06D6FF]/50 hover:bg-white/16"
                        >
                          <MessageCircle
                            className="h-4 w-4 text-[#06D6FF]"
                            aria-hidden="true"
                          />
                          <span>WhatsApp</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        </main>

        <Footer
          nav={t.nav}
          services={t.services.items}
          content={t.footer}
        />
      </div>
    </MotionConfig>
  );
}
