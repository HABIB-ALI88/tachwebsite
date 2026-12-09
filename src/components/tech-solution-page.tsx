"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { siteConfig } from "@/config/site";
import type { Language } from "@/data/portfolio";
import { translations, type ServiceId } from "@/data/translations";
import { AboutSection } from "./about-section";
import { ContactSection, type ContactServiceValue } from "./contact-section";
import { Footer } from "./footer";
import { Header } from "./header";
import { HeroSection } from "./hero-section";
import { PortfolioSection } from "./portfolio-section";
import { ProcessSection } from "./process-section";
import { ServicesSection } from "./services-section";
import { SiteBackground } from "./site-background";
import { TrustSection } from "./trust-section";
import { WhyChooseUsSection } from "./why-choose-us-section";

export function TechSolutionPage() {
  const [language, setLanguage] = useState<Language>(siteConfig.defaultLanguage);
  const [selectedService, setSelectedService] =
    useState<ContactServiceValue>("");

  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.meta.title;
  }, [language, t.meta.title]);

  const handleSelectService = (serviceId: ServiceId) => {
    setSelectedService(serviceId);
    const contactEl = document.querySelector("#contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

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
          <HeroSection content={t.hero} />
          <TrustSection content={t.trust} />
          <ServicesSection
            content={t.services}
            onSelectService={handleSelectService}
          />
          <AboutSection content={t.about} />
          <WhyChooseUsSection content={t.whyChooseUs} />
          <PortfolioSection language={language} content={t.portfolio} />
          <ProcessSection content={t.process} />
          <ContactSection
            content={t.contact}
            services={t.services.items}
            selectedService={selectedService}
            onSelectedServiceChange={setSelectedService}
          />
        </main>

        <Footer
          nav={t.nav}
          services={t.services.items}
          content={t.footer}
          onSelectService={handleSelectService}
        />
      </div>
    </MotionConfig>
  );
}
