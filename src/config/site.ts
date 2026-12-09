/**
 * Central site and contact configuration for Tech Solution.
 * Update contact channels here—no need to edit individual components.
 * Leave optional contact fields empty ("") if not yet verified.
 */
export const siteConfig = {
  brandName: "Tech Solution",
  tagline: "WEB • APP • SOFTWARE",
  defaultLanguage: "bn" as const,
  social: {
    facebookUrl: "https://www.facebook.com/techbdaisolution/",
  },
  contact: {
    // Enter international digits only without '+' (e.g. "8801XXXXXXXXX") to enable direct WhatsApp chat.
    whatsappNumber: "",
    // Enter verified business email (e.g. "hello@techsolution.com") to display direct email contact.
    email: "",
    // Enter verified business phone number to display direct phone contact.
    phone: "",
    // Enter verified office location if applicable.
    locationBn: "",
    locationEn: "",
  },
} as const;

export function getWhatsAppUrl(message?: string): string | null {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, "");
  if (!digits) return null;
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${query}`;
}
