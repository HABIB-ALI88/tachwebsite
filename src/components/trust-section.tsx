"use client";

import { Code2, MessageSquareCheck, Target } from "lucide-react";
import type { SiteContent } from "@/data/translations";
import { Reveal, StaggerContainer, StaggerItem } from "./motion-primitives";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";

interface TrustSectionProps {
  content: SiteContent["trust"];
}

const pillarIcons = [Target, Code2, MessageSquareCheck];

export function TrustSection({ content }: TrustSectionProps) {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="navy" className="mb-3">
              {content.badge}
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight text-[#0B1F44] sm:text-3xl">
              {content.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              {content.description}
            </p>
          </div>
        </Reveal>

        <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-3">
          {content.pillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx % pillarIcons.length];
            return (
              <StaggerItem key={pillar.title}>
                <Card className="group h-full border-t-2 border-t-[#0F6FFF]/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_-16px_rgba(15,111,255,0.2)]">
                  <CardContent className="p-6">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF6FF] text-[#0F6FFF] transition-colors group-hover:bg-[#0F6FFF] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-[#0B1F44]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {pillar.description}
                    </p>
                  </CardContent>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
