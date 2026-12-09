"use client";

import Image from "next/image";
import { ArrowRight, FolderKanban, Info } from "lucide-react";
import { siteAssets } from "@/data/assets";
import { portfolioProjects, type Language } from "@/data/portfolio";
import type { SiteContent } from "@/data/translations";
import { Reveal, StaggerContainer, StaggerItem } from "./motion-primitives";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

interface PortfolioSectionProps {
  language: Language;
  content: SiteContent["portfolio"];
}

export function PortfolioSection({ language, content }: PortfolioSectionProps) {
  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="portfolio" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-3">{content.badge}</Badge>
            <h2 className="text-2xl font-bold tracking-tight text-[#0B1F44] sm:text-3xl lg:text-4xl">
              {content.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              {content.description}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-8">
          <div className="mx-auto flex max-w-3xl items-start gap-3 rounded-2xl border border-[#0F6FFF]/25 bg-[#EEF6FF]/90 px-4 py-3.5 text-sm text-[#0B1F44] shadow-xs">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#0F6FFF]"
              aria-hidden="true"
            />
            <p className="leading-relaxed">{content.placeholderNotice}</p>
          </div>
        </Reveal>

        <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolioProjects.map((project) => (
            <StaggerItem key={project.id} className="h-full">
              <Card className="group flex h-full flex-col overflow-hidden border-dashed border-[#0B1F44]/20 transition-all duration-300 hover:-translate-y-1 hover:border-solid hover:border-[#0F6FFF]/35">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EEF6FF]">
                  <Image
                    src={siteAssets.services[project.visualKey]}
                    alt={project.title[language]}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {project.isPlaceholder && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-[#0B1F44]/15 bg-white/92 px-3 py-1 text-xs font-semibold text-[#0B1F44] shadow-xs backdrop-blur-sm">
                      <FolderKanban
                        className="h-3.5 w-3.5 text-[#0F6FFF]"
                        aria-hidden="true"
                      />
                      {content.slotTag}
                    </span>
                  )}
                </div>

                <CardContent className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold tracking-wide text-[#0F6FFF]">
                    {project.category[language]}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-[#0B1F44]">
                    {project.title[language]}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#475569]">
                    {project.summary[language]}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-[#0B1F44]/8 pt-4">
                    {project.deliverables[language].map((tag) => (
                      <Badge key={tag} variant="outline" className="text-[11px]">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Reveal delay={0.12} className="mt-10 text-center">
          <Button variant="primaryDark" size="lg" onClick={scrollToContact}>
            <span>{content.cta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
