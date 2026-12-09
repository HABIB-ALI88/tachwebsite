"use client";

import {
  Cpu,
  LifeBuoy,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
} from "lucide-react";
import type { SiteContent } from "@/data/translations";
import { Reveal, StaggerContainer, StaggerItem } from "./motion-primitives";
import { Badge } from "./ui/badge";

interface WhyChooseUsSectionProps {
  content: SiteContent["whyChooseUs"];
}

const iconMap: Record<string, typeof Cpu> = {
  custom: SlidersHorizontal,
  "modern-tech": Cpu,
  responsive: Smartphone,
  support: LifeBuoy,
  quality: ShieldCheck,
};

export function WhyChooseUsSection({ content }: WhyChooseUsSectionProps) {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1F44] via-[#0F2A5C] to-[#0B1F44] px-6 py-12 text-white shadow-[0_26px_70px_-20px_rgba(11,31,68,0.45)] sm:px-10 sm:py-16 lg:px-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#06D6FF]/14 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-[#0F6FFF]/20 blur-3xl"
          />

          <Reveal>
            <div className="relative max-w-2xl">
              <Badge className="mb-3 border-white/15 bg-white/10 text-[#06D6FF]">
                {content.badge}
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                {content.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-200/90 sm:text-base">
                {content.description}
              </p>
            </div>
          </Reveal>

          <StaggerContainer className="relative mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {content.items.map((item) => {
              const Icon = iconMap[item.id] ?? ShieldCheck;
              return (
                <StaggerItem key={item.id}>
                  <div className="group h-full rounded-2xl border border-white/12 bg-white/[0.06] p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#06D6FF]/40 hover:bg-white/[0.1]">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F6FFF]/25 text-[#06D6FF] ring-1 ring-[#06D6FF]/30 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200/85">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
