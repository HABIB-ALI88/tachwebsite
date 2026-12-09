"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { siteAssets } from "@/data/assets";
import type { SiteContent } from "@/data/translations";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

interface HeroSectionProps {
  content: SiteContent["hero"];
}

export function HeroSection({ content }: HeroSectionProps) {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <Badge className="mb-5 px-3.5 py-1.5 text-xs tracking-wide uppercase">
              <span className="h-2 w-2 rounded-full bg-[#06D6FF]" />
              {content.eyebrow}
            </Badge>

            <h1 className="text-3xl font-extrabold leading-[1.18] tracking-tight text-[#0B1F44] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.16]">
              {content.headlineStart}
              <span className="bg-gradient-to-r from-[#0F6FFF] to-[#06B6D4] bg-clip-text text-transparent">
                {content.headlineAccent}
              </span>
              {content.headlineEnd}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg">
              {content.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button size="lg" onClick={() => scrollTo("#contact")}>
                <span>{content.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollTo("#services")}
              >
                <Layers className="h-4 w-4 text-[#0F6FFF]" aria-hidden="true" />
                <span>{content.secondaryCta}</span>
              </Button>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#0B1F44]/10 pt-6">
              {content.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm font-medium text-[#0B1F44]"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#0F6FFF]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-[#0F6FFF]/18 via-[#06D6FF]/15 to-transparent blur-2xl"
            />
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative overflow-hidden rounded-3xl border border-white/80 bg-white/80 p-2.5 shadow-[0_24px_64px_-18px_rgba(11,31,68,0.22)] backdrop-blur-md"
            >
              <div className="relative aspect-[1672/941] w-full overflow-hidden rounded-2xl bg-[#EEF6FF]">
                <Image
                  src={siteAssets.hero}
                  alt="Tech Solution connected workspace with web, mobile, and cloud development"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
