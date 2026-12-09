export type Language = "bn" | "en";

export interface PortfolioProject {
  id: string;
  isPlaceholder: boolean;
  category: Record<Language, string>;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  deliverables: Record<Language, string[]>;
  visualKey: "website" | "webApp" | "mobileApp";
}

/**
 * Portfolio items configuration.
 * Currently marked as placeholder layout slots because no verified client projects
 * exist yet. Replace entries below with verified project case studies when ready.
 */
export const portfolioProjects: PortfolioProject[] = [
  {
    id: "slot-web-platform",
    isPlaceholder: true,
    visualKey: "website",
    category: {
      bn: "নমুনা লেআউট • ওয়েবসাইট",
      en: "Sample Layout • Website",
    },
    title: {
      bn: "কর্পোরেট ও বিজনেস ওয়েবসাইট শোকস",
      en: "Corporate & Business Website Showcase",
    },
    summary: {
      bn: "আপনার ভবিষ্যৎ ওয়েব ডেভেলপমেন্ট প্রজেক্টের লাইভ প্রিভিউ, ব্যবহৃত প্রযুক্তি এবং ফিচার বিবরণ এখানে যুক্ত করার জন্য প্রস্তুত একটি কাঠামো।",
      en: "A structured slot ready to showcase your live website project, deliverables, and technical architecture once published.",
    },
    deliverables: {
      bn: ["রেসপন্সিভ UI", "SEO রেডি স্ট্রাকচার", "দ্রুত লোডিং"],
      en: ["Responsive UI", "SEO-Ready Structure", "Fast Loading"],
    },
  },
  {
    id: "slot-saas-dashboard",
    isPlaceholder: true,
    visualKey: "webApp",
    category: {
      bn: "নমুনা লেআউট • ওয়েব অ্যাপ ও সফটওয়্যার",
      en: "Sample Layout • Web App & Software",
    },
    title: {
      bn: "বিজনেস ড্যাশবোর্ড ও ম্যানেজমেন্ট সিস্টেম",
      en: "Business Dashboard & Management System",
    },
    summary: {
      bn: "কাস্টম ওয়েব অ্যাপ্লিকেশন, ইনভেন্টরি বা ERP/CRM পোর্টালের বাস্তব প্রজেক্ট তথ্য ও স্ক্রিনশট পরবর্তীতে এখানে আপডেট করা যাবে।",
      en: "Ready to display verified web application or custom software implementations with architecture notes and live links.",
    },
    deliverables: {
      bn: ["রোল-বেসড অ্যাক্সেস", "ডাটা অ্যানালিটিক্স", "সুরক্ষিত API"],
      en: ["Role-Based Access", "Data Analytics", "Secure API"],
    },
  },
  {
    id: "slot-mobile-app",
    isPlaceholder: true,
    visualKey: "mobileApp",
    category: {
      bn: "নমুনা লেআউট • মোবাইল অ্যাপ",
      en: "Sample Layout • Mobile App",
    },
    title: {
      bn: "ক্রস-প্ল্যাটফর্ম মোবাইল অ্যাপ্লিকেশন",
      en: "Cross-Platform Mobile Application",
    },
    summary: {
      bn: "অ্যান্ড্রয়েড ও আইওএস অ্যাপ প্রজেক্ট সম্পন্ন হলে ক্লায়েন্টের অনুমতিক্রমে অ্যাপ স্টোর লিংক ও কেস স্টাডি এখানে যুক্ত হবে।",
      en: "Prepared for verified Android & iOS project launches with app capabilities and store links added when available.",
    },
    deliverables: {
      bn: ["Android ও iOS", "মসৃণ ইউজার ফ্লো", "ক্লাউড সিঙ্ক"],
      en: ["Android & iOS", "Smooth User Flow", "Cloud Sync"],
    },
  },
];
