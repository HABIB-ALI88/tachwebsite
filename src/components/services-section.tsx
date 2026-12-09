"use client";

import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Check,
  Cloud,
  Code2,
  Globe,
  Headphones,
  LayoutDashboard,
  Smartphone,
} from "lucide-react";
import { siteAssets } from "@/data/assets";
import type { ServiceId, SiteContent } from "@/data/translations";
import { Reveal, StaggerContainer, StaggerItem } from "./motion-primitives";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

interface ServicesSectionProps {
  content: SiteContent["services"];
  onSelectService: (serviceId: ServiceId) => void;
}

const serviceIconMap: Record<ServiceId, typeof Globe> = {
  website: Globe,
  webApp: LayoutDashboard,
  mobileApp: Smartphone,
  customSoftware: Code2,
  cloudHosting: Cloud,
  digitalMarketing: BarChart3,
  maintenanceSupport: Headphones,
};

export function ServicesSection({
  content,
  onSelectService,
}: ServicesSectionProps) {
  const primaryServices = content.items.slice(0, 6);
  const supportService = content.items[6];
  const SupportIcon = serviceIconMap[supportService.id];

  return (
    <section id="services" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-3">{content.badge}</Badge>
            <h2 className="text-2xl font-bold tracking-tight text-[#0B1F44] sm:text-3xl lg:text-4xl">
              {content.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
              {content.description}
            </p>
          </div>
        </Reveal>

        <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {primaryServices.map((service) => {
            const Icon = serviceIconMap[service.id];
            return (
              <StaggerItem key={service.id} className="h-full">
                <Card className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0F6FFF]/30 hover:shadow-[0_22px_48px_-18px_rgba(15,111,255,0.22)]">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EEF6FF]">
                    <Image
                      src={siteAssets.services[service.imageKey]}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white/75 to-transparent" />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-3 flex items-center gap-3">
                      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF6FF] text-[#0F6FFF] ring-1 ring-[#0F6FFF]/15">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold leading-snug text-[#0B1F44]">
                          {service.title}
                        </h3>
                        <p className="text-xs font-medium text-[#0F6FFF]">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-[#475569]">
                      {service.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-[#0B1F44]/8 pt-4">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs font-medium text-[#334155]"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F6FFF]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full justify-between"
                        onClick={() => onSelectService(service.id)}
                      >
                        <span>{content.requestCta}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {supportService && (
          <Reveal delay={0.1} className="mt-6">
            <Card className="group overflow-hidden transition-all duration-300 hover:border-[#0F6FFF]/30 hover:shadow-[0_22px_48px_-18px_rgba(15,111,255,0.22)]">
              <div className="grid items-center lg:grid-cols-12">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EEF6FF] lg:col-span-5 lg:aspect-auto lg:h-full lg:min-h-[290px]">
                  <Image
                    src={siteAssets.services[supportService.imageKey]}
                    alt={supportService.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6 sm:p-8 lg:col-span-7">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF6FF] text-[#0F6FFF] ring-1 ring-[#0F6FFF]/15">
                      <SupportIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#0B1F44]">
                        {supportService.title}
                      </h3>
                      <p className="text-xs font-medium text-[#0F6FFF]">
                        {supportService.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base">
                    {supportService.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    {supportService.highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#0B1F44]/10 bg-[#EEF6FF]/75 px-3 py-1.5 text-xs font-medium text-[#0B1F44]"
                      >
                        <Check
                          className="h-3.5 w-3.5 text-[#0F6FFF]"
                          aria-hidden="true"
                        />
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6">
                    <Button onClick={() => onSelectService(supportService.id)}>
                      <span>{content.requestCta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>
        )}
      </div>
    </section>
  );
}
