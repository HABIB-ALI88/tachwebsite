"use client";

import {
  Code2,
  Compass,
  MessageSquare,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import type { SiteContent } from "@/data/translations";
import { Reveal, StaggerContainer, StaggerItem } from "./motion-primitives";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";

interface ProcessSectionProps {
  content: SiteContent["process"];
}

const stepIcons = [MessageSquare, Compass, Code2, ShieldCheck, Rocket];

export function ProcessSection({ content }: ProcessSectionProps) {
  return (
    <section id="process" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="navy" className="mb-3">
              {content.badge}
            </Badge>
            <h2 className="text-2xl font-bold tracking-tight text-[#0B1F44] sm:text-3xl lg:text-4xl">
              {content.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              {content.description}
            </p>
          </div>
        </Reveal>

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-12 left-12 hidden h-0.5 bg-gradient-to-r from-[#0F6FFF]/20 via-[#06D6FF]/50 to-[#0F6FFF]/20 lg:block"
          />

          <StaggerContainer className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {content.steps.map((step, index) => {
              const Icon = stepIcons[index % stepIcons.length];
              return (
                <StaggerItem key={step.stepNumber} className="h-full">
                  <Card className="group relative h-full transition-all duration-300 hover:-translate-y-1 hover:border-[#0F6FFF]/35">
                    <CardContent className="flex h-full flex-col p-5">
                      <div className="mb-4 flex items-center justify-between">
                        <div className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F6FFF] text-white shadow-[0_8px_20px_-6px_rgba(15,111,255,0.55)] transition-transform duration-300 group-hover:scale-105">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="text-2xl font-extrabold tracking-tight text-[#0B1F44]/15">
                          {step.stepNumber}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-[#0B1F44]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {step.description}
                      </p>
                    </CardContent>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
