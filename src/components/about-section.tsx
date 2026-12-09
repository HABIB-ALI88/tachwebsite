"use client";

import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteAssets } from "@/data/assets";
import type { SiteContent } from "@/data/translations";
import { Reveal } from "./motion-primitives";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

interface AboutSectionProps {
  content: SiteContent["about"];
}

export function AboutSection({ content }: AboutSectionProps) {
  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 rounded-3xl border border-[#0B1F44]/10 bg-white/82 p-6 shadow-[0_20px_60px_-24px_rgba(11,31,68,0.16)] backdrop-blur-md sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
          <Reveal className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#0B1F44]/10 bg-[#EEF6FF] p-2 shadow-sm">
              <div className="relative aspect-[1671/941] w-full overflow-hidden rounded-xl">
                <Image
                  src={siteAssets.about}
                  alt="Tech Solution dedicated support and software engineering"
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <Badge className="mb-3">{content.badge}</Badge>
            <h2 className="text-2xl font-bold leading-snug tracking-tight text-[#0B1F44] sm:text-3xl">
              {content.title}
            </h2>

            <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#475569] sm:text-base">
              {content.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-[#0F6FFF]/15 bg-[#EEF6FF]/75 p-5">
              <h3 className="text-sm font-bold text-[#0B1F44]">
                {content.focusTitle}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {content.focusPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-[#1E293B]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0F6FFF]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7">
              <Button size="lg" onClick={scrollToContact}>
                <span>{content.cta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
