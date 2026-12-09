"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import type { ServiceId, SiteContent } from "@/data/translations";
import { Reveal } from "./motion-primitives";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input, Select, Textarea } from "./ui/input";

export type ContactServiceValue = ServiceId | "general" | "";

interface ContactSectionProps {
  content: SiteContent["contact"];
  services: SiteContent["services"]["items"];
  selectedService: ContactServiceValue;
  onSelectedServiceChange: (service: ContactServiceValue) => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({
  content,
  services,
  selectedService,
  onSelectedServiceChange,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [showWhatsappNote, setShowWhatsappNote] = useState(false);

  const whatsappUrl = getWhatsAppUrl(
    selectedService
      ? `Hello Tech Solution, I am interested in: ${selectedService}`
      : undefined
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (
      name.trim().length < 2 ||
      !EMAIL_PATTERN.test(email.trim()) ||
      details.trim().length < 10
    ) {
      setError(content.validationError);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          service: selectedService || "general",
          details: details.trim(),
        }),
      });
      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
      };
      if (!response.ok || !data.ok) {
        setError(content.validationError);
        return;
      }
      setSubmittedRef(data.referenceId ?? "TS-INQUIRY");
      setName("");
      setEmail("");
      setDetails("");
    } catch {
      setError(content.validationError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5">
            <Badge className="mb-3">{content.badge}</Badge>
            <h2 className="text-2xl font-bold leading-snug tracking-tight text-[#0B1F44] sm:text-3xl lg:text-4xl">
              {content.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              {content.description}
            </p>

            <Card className="mt-8">
              <CardContent className="space-y-5 p-6">
                <div>
                  <h3 className="text-base font-bold text-[#0B1F44]">
                    {content.directTitle}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    {content.directDescription}
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0F6FFF] px-5 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(15,111,255,0.45)] transition-all hover:bg-[#0B5AD4]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>{content.whatsappButton}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setShowWhatsappNote((prev) => !prev)}
                      aria-expanded={showWhatsappNote}
                      className="w-full justify-center"
                    >
                      <MessageCircle
                        className="h-4 w-4 text-[#0F6FFF]"
                        aria-hidden="true"
                      />
                      <span>{content.whatsappButton}</span>
                    </Button>
                  )}

                  {showWhatsappNote && !whatsappUrl && (
                    <div
                      role="status"
                      className="rounded-xl border border-[#0F6FFF]/25 bg-[#EEF6FF] p-3.5 text-xs leading-relaxed text-[#0B1F44]"
                    >
                      {content.whatsappUnconfiguredNote}
                    </div>
                  )}

                  <a
                    href={siteConfig.social.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0B1F44] px-5 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(11,31,68,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#132E5E]"
                  >
                    <span>{content.facebookButton}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                {(siteConfig.contact.email || siteConfig.contact.phone) && (
                  <div className="space-y-2.5 border-t border-[#0B1F44]/10 pt-4 text-sm">
                    {siteConfig.contact.email && (
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="flex items-center gap-2.5 text-[#0F172A] hover:text-[#0F6FFF]"
                      >
                        <Mail className="h-4 w-4 text-[#0F6FFF]" aria-hidden="true" />
                        <span className="font-medium">{content.emailLabelText}:</span>
                        <span>{siteConfig.contact.email}</span>
                      </a>
                    )}
                    {siteConfig.contact.phone && (
                      <a
                        href={`tel:${siteConfig.contact.phone}`}
                        className="flex items-center gap-2.5 text-[#0F172A] hover:text-[#0F6FFF]"
                      >
                        <Phone className="h-4 w-4 text-[#0F6FFF]" aria-hidden="true" />
                        <span className="font-medium">{content.phoneLabelText}:</span>
                        <span>{siteConfig.contact.phone}</span>
                      </a>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <Card className="border-[#0B1F44]/12 bg-white/92 shadow-[0_24px_64px_-22px_rgba(11,31,68,0.18)]">
              <CardContent className="p-6 sm:p-8">
                <h3 className="text-xl font-bold text-[#0B1F44]">
                  {content.formTitle}
                </h3>

                {submittedRef ? (
                  <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-6 text-center">
                    <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h4 className="text-lg font-bold text-[#0B1F44]">
                      {content.successTitle}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                      {content.successMessage}
                    </p>
                    <p className="mt-3 text-xs font-semibold text-[#0F6FFF]">
                      Ref: {submittedRef}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setSubmittedRef(null)}
                      >
                        {content.sendAnother}
                      </Button>
                      <a
                        href={siteConfig.social.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#0F6FFF] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0B5AD4]"
                      >
                        <span>{content.facebookButton}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-sm font-semibold text-[#0B1F44]"
                        >
                          {content.nameLabel}
                        </label>
                        <Input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={content.namePlaceholder}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-sm font-semibold text-[#0B1F44]"
                        >
                          {content.emailLabel}
                        </label>
                        <Input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={content.emailPlaceholder}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="mb-1.5 block text-sm font-semibold text-[#0B1F44]"
                      >
                        {content.serviceLabel}
                      </label>
                      <Select
                        id="contact-service"
                        name="service"
                        value={selectedService}
                        onChange={(e) =>
                          onSelectedServiceChange(
                            e.target.value as ContactServiceValue
                          )
                        }
                      >
                        <option value="">{content.servicePlaceholder}</option>
                        {services.map((item) => (
                          <option key={item.id} value={item.id}>
                            {item.title}
                          </option>
                        ))}
                        <option value="general">{content.generalOption}</option>
                      </Select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-details"
                        className="mb-1.5 block text-sm font-semibold text-[#0B1F44]"
                      >
                        {content.detailsLabel}
                      </label>
                      <Textarea
                        id="contact-details"
                        name="details"
                        required
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder={content.detailsPlaceholder}
                      />
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700"
                      >
                        {error}
                      </p>
                    )}

                    <Button
                      type="submit"
                      size="lg"
                      disabled={submitting}
                      className="w-full sm:w-auto"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {submitting
                          ? content.submittingButton
                          : content.submitButton}
                      </span>
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
