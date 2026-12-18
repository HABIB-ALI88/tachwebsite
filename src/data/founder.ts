import type { Language } from "./portfolio";

export interface FounderCapability {
  id: "websites" | "webApps" | "mobileApps" | "customSoftware";
  title: string;
  subtitle: string;
  description: string;
}

export interface FounderContent {
  badge: string;
  name: string;
  designation: string;
  mainHeading: string;
  tagline: string;
  heroSummary: string;
  primaryCta: string;
  secondaryCta: string;
  aboutSection: {
    badge: string;
    title: string;
    quoteLabel: string;
    paragraphs: string[];
  };
  visionMission: {
    badge: string;
    title: string;
    visionTitle: string;
    visionText: string;
    missionTitle: string;
    missionText: string;
  };
  whatWeDo: {
    badge: string;
    title: string;
    description: string;
    exploreLink: string;
    items: FounderCapability[];
  };
  closing: {
    tagline: string;
    heading: string;
    description: string;
    contactButton: string;
    facebookButton: string;
  };
}

export const founderIntroductionBn: string[] = [
  "প্রযুক্তি শুধু একটি ব্যবসার প্রয়োজনীয়তা নয়, বরং একটি ব্যবসাকে আরও সহজ, গতিশীল ও সম্ভাবনাময় করে তোলার শক্তিশালী মাধ্যম।",
  "আমি হাবিবুর রহমান, Tech Solution-এর প্রতিষ্ঠাতা। আমার লক্ষ্য হলো আধুনিক প্রযুক্তির ব্যবহার করে ব্যক্তি ও ব্যবসাপ্রতিষ্ঠানকে তাদের ডিজিটাল যাত্রায় সহযোগিতা করা।",
  "আমি বিশ্বাস করি, প্রতিটি ব্যবসারই একটি শক্তিশালী ডিজিটাল পরিচিতি থাকা প্রয়োজন। সেই লক্ষ্য থেকেই Tech Solution-এর যাত্রা।",
  "আমরা ওয়েবসাইট, ওয়েব অ্যাপ্লিকেশন, মোবাইল অ্যাপ এবং কাস্টম সফটওয়্যার সলিউশনের মাধ্যমে ব্যবসাপ্রতিষ্ঠানগুলোকে প্রযুক্তিনির্ভর করে গড়ে তুলতে কাজ করছি।",
  "আমাদের লক্ষ্য শুধু প্রযুক্তিগত সেবা দেওয়া নয়, বরং গ্রাহকদের দীর্ঘমেয়াদি প্রযুক্তিগত সহযোগী হয়ে ওঠা।",
];

export const founderIntroductionEn: string[] = [
  "Technology is not just a business necessity—it is a powerful catalyst that makes every organization simpler, faster, and full of new possibilities.",
  "I am Habibur Rahman, Founder of Tech Solution. My goal is to support individuals and businesses across their digital journey through practical, modern technology.",
  "I believe every business deserves a strong, credible digital identity—and Tech Solution was started with that exact purpose.",
  "Through websites, web applications, mobile apps, and custom software solutions, we work to empower businesses with reliable, technology-driven systems.",
  "Our aim is not merely to deliver a one-time technical service, but to become a dependable long-term technology partner for every client.",
];

export const founderContent: Record<Language, FounderContent> = {
  bn: {
    badge: "প্রতিষ্ঠাতা ও প্রধান নির্বাহী",
    name: "Habibur Rahman",
    designation: "Founder & CEO, Tech Solution",
    mainHeading: "Building Digital Solutions That Empower Businesses.",
    tagline: "Tech Solution — Your Technology Partner.",
    heroSummary:
      "আধুনিক ওয়েবসাইট, ওয়েব অ্যাপ্লিকেশন, মোবাইল অ্যাপ এবং কাস্টম সফটওয়্যার সলিউশনের মাধ্যমে ব্যক্তি ও ব্যবসাপ্রতিষ্ঠানের ডিজিটাল যাত্রায় দীর্ঘমেয়াদি প্রযুক্তিগত সহযোগী হয়ে ওঠাই আমাদের মূল লক্ষ্য।",
    primaryCta: "যোগাযোগ করুন",
    secondaryCta: "আমাদের সার্ভিস দেখুন",
    aboutSection: {
      badge: "প্রতিষ্ঠাতার বার্তা",
      title: "প্রযুক্তির মাধ্যমে ব্যবসার টেকসই সম্ভাবনা তৈরি",
      quoteLabel: "Habibur Rahman — Founder & CEO, Tech Solution",
      paragraphs: founderIntroductionBn,
    },
    visionMission: {
      badge: "ভিশন ও মিশন",
      title: "আমাদের দিকনির্দেশনা ও অঙ্গীকার",
      visionTitle: "আমাদের ভিশন (Vision)",
      visionText:
        "প্রতিটি ব্যক্তি ও ব্যবসাপ্রতিষ্ঠানের জন্য আধুনিক, নির্ভরযোগ্য এবং সহজলভ্য ডিজিটাল পরিচিতি ও প্রযুক্তিনির্ভর কাজের পরিবেশ নিশ্চিত করা।",
      missionTitle: "আমাদের মিশন (Mission)",
      missionText:
        "গুণগত মানসম্পন্ন ওয়েবসাইট, ওয়েব অ্যাপ্লিকেশন, মোবাইল অ্যাপ এবং কাস্টম সফটওয়্যার তৈরি করে গ্রাহকদের দীর্ঘমেয়াদি ও বিশ্বস্ত প্রযুক্তিগত সহযোগী হিসেবে পাশে থাকা।",
    },
    whatWeDo: {
      badge: "আমরা যা তৈরি করি",
      title: "ব্যবসার প্রয়োজন অনুযায়ী আধুনিক ডিজিটাল সমাধান",
      description:
        "ব্যবসার ধরন ও লক্ষ্য অনুযায়ী প্রতিটি প্রজেক্টে পরিচ্ছন্ন ডিজাইন, নির্ভরযোগ্য কোড এবং ব্যবহারবান্ধব অভিজ্ঞতা নিশ্চিত করা হয়।",
      exploreLink: "সার্ভিস বিস্তারিত দেখুন",
      items: [
        {
          id: "websites",
          title: "Business & E-commerce Websites",
          subtitle: "বিজনেস ও ই-কমার্স ওয়েবসাইট",
          description:
            "প্রতিষ্ঠানের ব্র্যান্ড পরিচিতি ও অনলাইন বিক্রয় বাড়াতে দ্রুতগতির, মোবাইল-রেসপন্সিভ এবং SEO-বান্ধব ওয়েবসাইট।",
        },
        {
          id: "webApps",
          title: "Web Applications",
          subtitle: "আধুনিক ওয়েব অ্যাপ্লিকেশন",
          description:
            "ব্যবসায়িক কার্যক্রম, ড্যাশবোর্ড অ্যানালিটিক্স এবং ক্লায়েন্ট পোর্টালের জন্য নিরাপদ ও ইন্টারঅ্যাক্টিভ ওয়েব সিস্টেম।",
        },
        {
          id: "mobileApps",
          title: "Mobile Applications",
          subtitle: "Android ও iOS মোবাইল অ্যাপ",
          description:
            "গ্রাহকদের হাতের নাগালে আপনার সেবা পৌঁছে দিতে মসৃণ পারফরম্যান্স ও আধুনিক ইন্টারফেস-যুক্ত মোবাইল অ্যাপ।",
        },
        {
          id: "customSoftware",
          title: "Custom Software Solutions",
          subtitle: "কাস্টম সফটওয়্যার সমাধান",
          description:
            "আপনার প্রতিষ্ঠানের নিজস্ব ওয়ার্কফ্লো, বিলিং, ইনভেন্টরি এবং অটোমেশন চাহিদা অনুযায়ী নির্মিত নির্ভরযোগ্য সফটওয়্যার।",
        },
      ],
    },
    closing: {
      tagline: "Tech Solution — Your Technology Partner.",
      heading: "Let's Build Something Together.",
      description:
        "আপনার ব্যবসায়িক আইডিয়া বা চলমান প্রজেক্ট নিয়ে আলোচনা করতে চান? সরাসরি আমাদের সাথে যোগাযোগ করুন।",
      contactButton: "প্রজেক্ট নিয়ে কথা বলুন",
      facebookButton: "Facebook পেজে যোগাযোগ",
    },
  },
  en: {
    badge: "Founder & Chief Executive",
    name: "Habibur Rahman",
    designation: "Founder & CEO, Tech Solution",
    mainHeading: "Building Digital Solutions That Empower Businesses.",
    tagline: "Tech Solution — Your Technology Partner.",
    heroSummary:
      "Dedicated to empowering individuals and businesses across their digital journey through dependable websites, web applications, mobile apps, and custom software solutions.",
    primaryCta: "Contact Us",
    secondaryCta: "Explore Services",
    aboutSection: {
      badge: "About the Founder",
      title: "Building Practical Digital Foundations for Growing Businesses",
      quoteLabel: "Habibur Rahman — Founder & CEO, Tech Solution",
      paragraphs: founderIntroductionEn,
    },
    visionMission: {
      badge: "Vision & Mission",
      title: "Our Direction & Long-Term Commitment",
      visionTitle: "Our Vision",
      visionText:
        "To enable individuals and businesses of every size to establish a strong digital presence and operate with simple, modern, and dependable technology.",
      missionTitle: "Our Mission",
      missionText:
        "To craft practical websites, web applications, mobile apps, and custom software while serving as a trustworthy, long-term technology partner for our clients.",
    },
    whatWeDo: {
      badge: "What We Do",
      title: "Purpose-Built Digital Solutions Across Four Core Areas",
      description:
        "Every engagement focuses on clear business goals, clean architecture, responsive usability, and dependable post-launch support.",
      exploreLink: "View Services",
      items: [
        {
          id: "websites",
          title: "Business & E-commerce Websites",
          subtitle: "Brand Presence & Online Storefronts",
          description:
            "Fast, mobile-responsive, and search-ready websites built to present your business clearly and convert visitors into customers.",
        },
        {
          id: "webApps",
          title: "Web Applications",
          subtitle: "Dashboards, Portals & SaaS",
          description:
            "Interactive web systems, operational dashboards, and client portals designed for everyday reliability and smooth workflows.",
        },
        {
          id: "mobileApps",
          title: "Mobile Applications",
          subtitle: "Android & iOS Solutions",
          description:
            "Intuitive, high-performing mobile applications that bring your services directly to users with seamless backend sync.",
        },
        {
          id: "customSoftware",
          title: "Custom Software Solutions",
          subtitle: "Tailored Business Automation",
          description:
            "Custom-engineered software systems matched to your organization's workflows, billing, inventory, and reporting needs.",
        },
      ],
    },
    closing: {
      tagline: "Tech Solution — Your Technology Partner.",
      heading: "Let's Build Something Together.",
      description:
        "Have an idea to launch or a business workflow to modernize? Reach out directly and let's discuss the right solution.",
      contactButton: "Get in Touch",
      facebookButton: "Message on Facebook",
    },
  },
};
