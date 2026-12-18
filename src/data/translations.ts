import type { Language } from "./portfolio";

export type ServiceId =
  | "website"
  | "webApp"
  | "mobileApp"
  | "customSoftware"
  | "cloudHosting"
  | "digitalMarketing"
  | "maintenanceSupport";

export interface ServiceItem {
  id: ServiceId;
  imageKey: ServiceId;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    services: string;
    about: string;
    portfolio: string;
    founder: string;
    contact: string;
    getQuote: string;
    langLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    headlineStart: string;
    headlineAccent: string;
    headlineEnd: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    highlights: string[];
  };
  trust: {
    badge: string;
    title: string;
    description: string;
    pillars: {
      title: string;
      description: string;
    }[];
  };
  services: {
    badge: string;
    title: string;
    description: string;
    requestCta: string;
    items: ServiceItem[];
  };
  about: {
    badge: string;
    title: string;
    paragraphs: string[];
    focusTitle: string;
    focusPoints: string[];
    cta: string;
  };
  whyChooseUs: {
    badge: string;
    title: string;
    description: string;
    items: {
      id: string;
      title: string;
      description: string;
    }[];
  };
  portfolio: {
    badge: string;
    placeholderNotice: string;
    title: string;
    description: string;
    slotTag: string;
    cta: string;
  };
  process: {
    badge: string;
    title: string;
    description: string;
    steps: {
      stepNumber: string;
      title: string;
      description: string;
    }[];
  };
  contact: {
    badge: string;
    title: string;
    description: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    serviceLabel: string;
    servicePlaceholder: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    submitButton: string;
    submittingButton: string;
    generalOption: string;
    directTitle: string;
    directDescription: string;
    whatsappButton: string;
    whatsappUnconfiguredNote: string;
    facebookButton: string;
    emailLabelText: string;
    phoneLabelText: string;
    successTitle: string;
    successMessage: string;
    sendAnother: string;
    validationError: string;
  };
  footer: {
    description: string;
    quickLinksTitle: string;
    servicesTitle: string;
    connectTitle: string;
    facebookLabel: string;
    copyright: string;
  };
}

export const translations: Record<Language, SiteContent> = {
  bn: {
    meta: {
      title: "Tech Solution | ওয়েব, অ্যাপ ও কাস্টম সফটওয়্যার সমাধান",
      description:
        "Tech Solution আপনার ব্যবসার জন্য আধুনিক ওয়েবসাইট, ওয়েব অ্যাপ্লিকেশন, মোবাইল অ্যাপ, কাস্টম সফটওয়্যার, ক্লাউড হোস্টিং এবং ডিজিটাল মার্কেটিং সমাধান তৈরি করে।",
    },
    nav: {
      home: "হোম",
      services: "সার্ভিস",
      about: "আমাদের সম্পর্কে",
      portfolio: "পোর্টফোলিও",
      founder: "প্রতিষ্ঠাতা",
      contact: "যোগাযোগ",
      getQuote: "কোটেশন নিন",
      langLabel: "ভাষা পরিবর্তন",
      openMenu: "মেনু খুলুন",
      closeMenu: "মেনু বন্ধ করুন",
    },
    hero: {
      eyebrow: "ওয়েব • অ্যাপ • সফটওয়্যার স্টুডিও",
      headlineStart: "আপনার ",
      headlineAccent: "আইডিয়াকে বাস্তব",
      headlineEnd: " ডিজিটাল সমাধানে রূপান্তর করুন",
      description:
        "Tech Solution আধুনিক প্রযুক্তি ও সুচিন্তিত ডিজাইনের সমন্বয়ে এমন ওয়েবসাইট, মোবাইল অ্যাপ এবং কাস্টম সফটওয়্যার তৈরি করে যা আপনার ব্যবসার দৈনন্দিন কাজ সহজ করে এবং টেকসই প্রবৃদ্ধি নিশ্চিত করে।",
      primaryCta: "আমাদের সাথে কথা বলুন",
      secondaryCta: "সার্ভিস দেখুন",
      highlights: [
        "কাস্টম-বিল্ট আর্কিটেকচার",
        "মোবাইল-প্রথম রেসপন্সিভ ডিজাইন",
        "নির্ভরযোগ্য সাপোর্ট ও রক্ষণাবেক্ষণ",
      ],
    },
    trust: {
      badge: "আমাদের কাজের ধরন",
      title: "গ্রাহক-কেন্দ্রিক চিন্তা ও মানসম্মত প্রকৌশল",
      description:
        "প্রতিটি ব্যবসার প্রয়োজন আলাদা। তাই আমরা রেডিমেড সমাধান চাপিয়ে না দিয়ে প্রথমে আপনার লক্ষ্য বুঝি, তারপর পরিচ্ছন্ন কোড, ব্যবহারবান্ধব ইন্টারফেস এবং নির্ভরযোগ্য প্রযুক্তির মাধ্যমে সঠিক সমাধান গড়ে তুলি।",
      pillars: [
        {
          title: "প্রয়োজন-ভিত্তিক পরিকল্পনা",
          description:
            "আপনার ব্যবসার প্রকৃত চাহিদা ও বাজেট অনুযায়ী বাস্তবসম্মত টেকনিক্যাল রোডম্যাপ তৈরি করা হয়।",
        },
        {
          title: "পরিচ্ছন্ন ও স্কেলেবল কোড",
          description:
            "ভবিষ্যতে সহজে নতুন ফিচার যোগ করা ও রক্ষণাবেক্ষণ করার উপযোগী আধুনিক আর্কিটেকচার।",
        },
        {
          title: "স্বচ্ছ যোগাযোগ ও সহায়তা",
          description:
            "পরিকল্পনা থেকে ডেলিভারি এবং লঞ্চ-পরবর্তী সাপোর্ট—প্রতিটি ধাপে পরিষ্কার আপডেট ও দায়িত্বশীলতা।",
        },
      ],
    },
    services: {
      badge: "আমাদের সার্ভিসসমূহ",
      title: "ব্যবসার প্রতিটি ধাপের জন্য পূর্ণাঙ্গ টেকনোলজি সমাধান",
      description:
        "ওয়েব উপস্থিতি তৈরি থেকে শুরু করে কাস্টম সফটওয়্যার, ক্লাউড অবকাঠামো ও চলমান সাপোর্ট—সবকিছু এক জায়গায়।",
      requestCta: "এই সার্ভিসটি সম্পর্কে কথা বলুন",
      items: [
        {
          id: "website",
          imageKey: "website",
          title: "ওয়েবসাইট ডেভেলপমেন্ট",
          subtitle: "Website Development",
          description:
            "আপনার ব্র্যান্ডের পরিচয় তুলে ধরতে দ্রুতগতির, সার্চ-ইঞ্জিন উপযোগী এবং সব ডিভাইসে নিখুঁতভাবে কাজ করে এমন আধুনিক ওয়েবসাইট।",
          highlights: [
            "কর্পোরেট ও বিজনেস ওয়েবসাইট",
            "দ্রুত লোডিং ও SEO স্ট্রাকচার",
            "সহজ কনটেন্ট ম্যানেজমেন্ট",
          ],
        },
        {
          id: "webApp",
          imageKey: "webApp",
          title: "ওয়েব অ্যাপ্লিকেশন ডেভেলপমেন্ট",
          subtitle: "Web Application Development",
          description:
            "ব্যবসায়িক কার্যক্রম পরিচালনা, ড্যাশবোর্ড অ্যানালিটিক্স এবং ক্লায়েন্ট পোর্টালের জন্য শক্তিশালী ও ইন্টারঅ্যাক্টিভ ওয়েব অ্যাপ।",
          highlights: [
            "রিয়েল-টাইম ড্যাশবোর্ড ও পোর্টাল",
            "নিরাপদ অথেনটিকেশন ও API",
            "আধুনিক React / Next.js স্ট্যাক",
          ],
        },
        {
          id: "mobileApp",
          imageKey: "mobileApp",
          title: "মোবাইল অ্যাপ ডেভেলপমেন্ট",
          subtitle: "Mobile App Development",
          description:
            "Android ও iOS ব্যবহারকারীদের জন্য মসৃণ পারফরম্যান্স ও আকর্ষণীয় UI-যুক্ত নেটিভ এবং ক্রস-প্ল্যাটফর্ম মোবাইল অ্যাপ্লিকেশন।",
          highlights: [
            "Android ও iOS সাপোর্ট",
            "ইউজার-ফ্রেন্ডলি ইন্টারফেস",
            "নিরাপদ ব্যাকএন্ড ইন্টিগ্রেশন",
          ],
        },
        {
          id: "customSoftware",
          imageKey: "customSoftware",
          title: "কাস্টম সফটওয়্যার ডেভেলপমেন্ট",
          subtitle: "Custom Software Development",
          description:
            "আপনার প্রতিষ্ঠানের নিজস্ব ওয়ার্কফ্লো, ইনভেন্টরি, বিলিং বা অটোমেশনের চাহিদা অনুযায়ী সম্পূর্ণ কাস্টমাইজড সফটওয়্যার সমাধান।",
          highlights: [
            "বিজনেস ওয়ার্কফ্লো অটোমেশন",
            "কাস্টম ERP, CRM ও POS সিস্টেম",
            "ডাটা সিকিউরিটি ও রোল কন্ট্রোল",
          ],
        },
        {
          id: "cloudHosting",
          imageKey: "cloudHosting",
          title: "ক্লাউড ও হোস্টিং সমাধান",
          subtitle: "Cloud & Hosting Solutions",
          description:
            "উচ্চ আপটাইম, নির্ভরযোগ্য সার্ভার সেটআপ, SSL নিরাপত্তা এবং নিয়মিত ব্যাকআপসহ আধুনিক ক্লাউড ডেপ্লয়মেন্ট ও ম্যানেজমেন্ট।",
          highlights: [
            "ক্লাউড সার্ভার সেটআপ ও মাইগ্রেশন",
            "সিকিউরিটি ও SSL কনফিগারেশন",
            "অটোমেটেড ব্যাকআপ ও মনিটরিং",
          ],
        },
        {
          id: "digitalMarketing",
          imageKey: "digitalMarketing",
          title: "ডিজিটাল মার্কেটিং ও অ্যানালিটিক্স",
          subtitle: "Digital Marketing & Analytics",
          description:
            "ডাটা-ভিত্তিক ক্যাম্পেইন, Meta ও Google Ads পরিচালনা এবং পারফরম্যান্স ট্র্যাকিংয়ের মাধ্যমে সঠিক গ্রাহকের কাছে পৌঁছানো।",
          highlights: [
            "Meta ও Google Ads ক্যাম্পেইন",
            "কনভার্শন ট্র্যাকিং ও অ্যানালিটিক্স",
            "লক্ষ্যভিত্তিক গ্রোথ স্ট্র্যাটেজি",
          ],
        },
        {
          id: "maintenanceSupport",
          imageKey: "maintenanceSupport",
          title: "রক্ষণাবেক্ষণ ও টেকনিক্যাল সাপোর্ট",
          subtitle: "Maintenance & Technical Support",
          description:
            "সফটওয়্যার বা ওয়েবসাইট চালু হওয়ার পর নিয়মিত আপডেট, বাগ সমাধান, সিকিউরিটি চেক এবং দ্রুত টেকনিক্যাল সহায়তা।",
          highlights: [
            "নিয়মিত সিকিউরিটি ও ভার্সন আপডেট",
            "দ্রুত বাগ ফিক্স ও পারফরম্যান্স টিউনিং",
            "নির্ভরযোগ্য টেকনিক্যাল সহায়তা",
          ],
        },
      ],
    },
    about: {
      badge: "Tech Solution সম্পর্কে",
      title: "ব্যবহারযোগ্য ডিজিটাল পণ্য তৈরিতে প্রতিশ্রুতিবদ্ধ একটি টেকনোলজি পার্টনার",
      paragraphs: [
        "Tech Solution এমন ব্যবসা ও উদ্যোক্তাদের সাথে কাজ করে যারা জটিলতা ছাড়াই নির্ভরযোগ্য ও আধুনিক ডিজিটাল সিস্টেম গড়ে তুলতে চান। আমাদের লক্ষ্য শুধু কোড লেখা নয়—বরং এমন সমাধান তৈরি করা যা বাস্তব ব্যবসায়িক সমস্যার সমাধান দেয়।",
        "নতুন ওয়েবসাইট চালু করা, অভ্যন্তরীণ কাজের জন্য কাস্টম সফটওয়্যার তৈরি, কিংবা বিদ্যমান সিস্টেমকে ক্লাউডে উন্নত করা—প্রতিটি প্রজেক্টে আমরা গুণগত মান, নিরাপত্তা এবং সহজ ব্যবহারযোগ্যতাকে সর্বোচ্চ গুরুত্ব দিই।",
      ],
      focusTitle: "যেভাবে আমরা ব্যবসাকে সহায়তা করি",
      focusPoints: [
        "ব্যবসার চাহিদা বুঝে সুনির্দিষ্ট ফিচার ও সমাধান নির্ধারণ",
        "আধুনিক ওয়েব, মোবাইল ও ক্লাউড প্রযুক্তির সঠিক প্রয়োগ",
        "লঞ্চের পরও দীর্ঘমেয়াদী টেকনিক্যাল সহায়তা ও আপডেট",
      ],
      cta: "প্রজেক্ট নিয়ে আলোচনা করুন",
    },
    whyChooseUs: {
      badge: "কেন Tech Solution",
      title: "গুণগত মান, ব্যবহারযোগ্যতা ও নির্ভরযোগ্যতার সমন্বয়",
      description:
        "আমাদের প্রতিটি প্রজেক্টে পাঁচটি মূল নীতির প্রতিফলন থাকে, যাতে আপনার ডিজিটাল ইনভেস্টমেন্ট দীর্ঘমেয়াদে কার্যকর থাকে।",
      items: [
        {
          id: "custom",
          title: "কাস্টম সমাধান",
          description:
            "একই টেমপ্লেট সবার জন্য নয়—আপনার ব্যবসার ধরন, গ্রাহক ও কাজের প্রক্রিয়া অনুযায়ী আলাদাভাবে নির্মিত সমাধান।",
        },
        {
          id: "modern-tech",
          title: "আধুনিক প্রযুক্তি",
          description:
            "দ্রুতগতির পারফরম্যান্স, নিরাপত্তা ও দীর্ঘমেয়াদী স্কেলেবিলিটির জন্য সময়োপযোগী ফ্রেমওয়ার্ক ও টুলস ব্যবহার।",
        },
        {
          id: "responsive",
          title: "রেসপন্সিভ ডিজাইন",
          description:
            "ডেস্কটপ, ট্যাবলেট এবং স্মার্টফোন—প্রতিটি স্ক্রিনে সমানভাবে পরিচ্ছন্ন ও ব্যবহারবান্ধব অভিজ্ঞতা।",
        },
        {
          id: "support",
          title: "নির্ভরযোগ্য সাপোর্ট",
          description:
            "প্রজেক্ট হস্তান্তরের পরও নিয়মিত রক্ষণাবেক্ষণ, সমস্যা সমাধান ও প্রয়োজনীয় আপডেটে আমাদের সক্রিয় সহায়তা।",
        },
        {
          id: "quality",
          title: "মান ও ব্যবহারযোগ্যতায় গুরুত্ব",
          description:
            "সহজ নেভিগেশন, পরিষ্কার UI এবং পুঙ্খানুপুঙ্খ টেস্টিংয়ের মাধ্যমে নির্ভরযোগ্য ব্যবহারকারীর অভিজ্ঞতা নিশ্চিত করা।",
        },
      ],
    },
    portfolio: {
      badge: "আমাদের কাজ / পোর্টফোলিও",
      placeholderNotice:
        "দ্রষ্টব্য: এই সেকশনে নমুনা কাঠামো প্রদর্শিত হচ্ছে। বাস্তব ক্লায়েন্ট প্রজেক্ট ও লাইভ কেস স্টাডি অনুমোদন সাপেক্ষে এখানে যুক্ত করা হবে।",
      title: "প্রজেক্ট শোকস কাঠামো",
      description:
        "ভবিষ্যতে সম্পন্ন হওয়া ওয়েবসাইট, ওয়েব অ্যাপ ও মোবাইল অ্যাপ প্রজেক্টগুলো বিস্তারিতভাবে উপস্থাপনের জন্য প্রস্তুত লেআউট।",
      slotTag: "নমুনা প্লেসহোল্ডার",
      cta: "আপনার প্রজেক্টের ডেমো আলোচনা করুন",
    },
    process: {
      badge: "আমাদের কাজের প্রক্রিয়া",
      title: "আইডিয়া থেকে লাইভ সাপোর্ট পর্যন্ত সুশৃঙ্খল ৫টি ধাপ",
      description:
        "প্রতিটি প্রজেক্ট সময়মতো ও মানসম্মতভাবে সম্পন্ন করতে আমরা একটি স্বচ্ছ ও ধাপে ধাপে পরিচালিত প্রক্রিয়া অনুসরণ করি।",
      steps: [
        {
          stepNumber: "০১",
          title: "আলোচনা (Discussion)",
          description:
            "আপনার ব্যবসার লক্ষ্য, ব্যবহারকারীর চাহিদা এবং প্রজেক্টের মূল উদ্দেশ্যগুলো বিস্তারিতভাবে বোঝা।",
        },
        {
          stepNumber: "০২",
          title: "পরিকল্পনা (Planning)",
          description:
            "ফিচার তালিকা, টেকনিক্যাল আর্কিটেকচার, সময়সীমা এবং স্পষ্ট রোডম্যাপ নির্ধারণ করা।",
        },
        {
          stepNumber: "০৩",
          title: "ডিজাইন ও ডেভেলপমেন্ট",
          description:
            "ব্যবহারবান্ধব UI/UX ডিজাইন এবং পরিচ্ছন্ন কোডে পূর্ণাঙ্গ সিস্টেম তৈরি করা।",
        },
        {
          stepNumber: "০৪",
          title: "টেস্টিং (Testing)",
          description:
            "সব ডিভাইস, ব্রাউজার, নিরাপত্তা ও পারফরম্যান্স যাচাই করে নিখুঁত মান নিশ্চিত করা।",
        },
        {
          stepNumber: "০৫",
          title: "ডেলিভারি ও সাপোর্ট",
          description:
            "সফলভাবে লাইভ ডেপ্লয়মেন্ট, ব্যবহারের নির্দেশনা এবং লঞ্চ-পরবর্তী নির্ভরযোগ্য সাপোর্ট প্রদান।",
        },
      ],
    },
    contact: {
      badge: "যোগাযোগ করুন",
      title: "আপনার পরবর্তী ডিজিটাল প্রজেক্ট শুরু করতে প্রস্তুত?",
      description:
        "আপনার প্রয়োজন সম্পর্কে আমাদের জানান। আমরা আপনার প্রজেক্টের চাহিদা পর্যালোচনা করে উপযুক্ত সমাধান ও পরবর্তী ধাপ নিয়ে যোগাযোগ করব।",
      formTitle: "প্রজেক্ট অনুসন্ধান ফর্ম",
      nameLabel: "আপনার নাম",
      namePlaceholder: "আপনার পূর্ণ নাম লিখুন",
      emailLabel: "ইমেইল ঠিকানা",
      emailPlaceholder: "name@company.com",
      serviceLabel: "প্রয়োজনীয় সার্ভিস নির্বাচন করুন",
      servicePlaceholder: "একটি সার্ভিস বেছে নিন",
      detailsLabel: "প্রজেক্টের বিবরণ",
      detailsPlaceholder:
        "আপনি কী ধরনের ওয়েবসাইট, অ্যাপ বা সফটওয়্যার তৈরি করতে চান এবং সম্ভাব্য সময়সীমা সংক্ষেপে লিখুন...",
      submitButton: "বার্তা পাঠান",
      submittingButton: "পাঠানো হচ্ছে...",
      generalOption: "সাধারণ পরামর্শ / অন্যান্য",
      directTitle: "সরাসরি যোগাযোগ মাধ্যম",
      directDescription:
        "তাৎক্ষণিক আলোচনার জন্য আমাদের অফিসিয়াল ফেসবুক পেজে বার্তা পাঠান অথবা নিচের অপশন ব্যবহার করুন।",
      whatsappButton: "WhatsApp-এ কথা বলুন",
      whatsappUnconfiguredNote:
        "যাচাইকৃত WhatsApp নম্বর এখনো `src/config/site.ts` ফাইলে যুক্ত করা হয়নি। সরাসরি বার্তার জন্য অনুগ্রহ করে আমাদের অফিসিয়াল Facebook পেজ বা প্রজেক্ট ফর্ম ব্যবহার করুন।",
      facebookButton: "Facebook পেজে মেসেজ করুন",
      emailLabelText: "ইমেইল",
      phoneLabelText: "ফোন",
      successTitle: "আপনার বার্তা সফলভাবে গ্রহণ করা হয়েছে",
      successMessage:
        "ধন্যবাদ! আপনার প্রজেক্টের তথ্য আমাদের সিস্টেমে রেকর্ড হয়েছে। দ্রুত যোগাযোগের জন্য আপনি চাইলে আমাদের অফিসিয়াল Facebook পেজেও সরাসরি মেসেজ পাঠাতে পারেন।",
      sendAnother: "নতুন বার্তা পাঠান",
      validationError:
        "অনুগ্রহ করে নাম, সঠিক ইমেইল ঠিকানা এবং প্রজেক্টের বিবরণ সঠিকভাবে পূরণ করুন।",
    },
    footer: {
      description:
        "আধুনিক ওয়েবসাইট, ওয়েব অ্যাপ্লিকেশন, মোবাইল অ্যাপ, কাস্টম সফটওয়্যার এবং ক্লাউড সমাধানের নির্ভরযোগ্য প্রযুক্তি সহযোগী।",
      quickLinksTitle: "দ্রুত লিংক",
      servicesTitle: "সার্ভিসসমূহ",
      connectTitle: "যুক্ত থাকুন",
      facebookLabel: "Tech Solution Facebook পেজ",
      copyright: "© ২০২৬ Tech Solution. সর্বস্বত্ব সংরক্ষিত।",
    },
  },
  en: {
    meta: {
      title: "Tech Solution | Web, App & Custom Software Solutions",
      description:
        "Tech Solution builds modern websites, web applications, mobile apps, custom software, cloud hosting, and digital analytics solutions for growing businesses.",
    },
    nav: {
      home: "Home",
      services: "Services",
      about: "About",
      portfolio: "Portfolio",
      founder: "Founder",
      contact: "Contact",
      getQuote: "Get a Quote",
      langLabel: "Switch language",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    hero: {
      eyebrow: "WEB • APP • SOFTWARE STUDIO",
      headlineStart: "Turning Your ",
      headlineAccent: "Ideas Into Reliable",
      headlineEnd: " Digital Solutions",
      description:
        "Tech Solution combines modern engineering with thoughtful design to build websites, mobile applications, and custom software that simplify operations and help your business grow.",
      primaryCta: "Talk With Us",
      secondaryCta: "Explore Services",
      highlights: [
        "Custom-Built Architecture",
        "Mobile-First Responsive Design",
        "Dedicated Post-Launch Support",
      ],
    },
    trust: {
      badge: "Our Approach",
      title: "Customer-Focused Thinking & Quality-Driven Engineering",
      description:
        "Every business has distinct requirements. Instead of forcing one-size-fits-all templates, we start by understanding your goals and delivering clean architecture, intuitive interfaces, and dependable technology.",
      pillars: [
        {
          title: "Goal-Oriented Planning",
          description:
            "Practical technical roadmaps tailored around your real business workflows, priorities, and budget.",
        },
        {
          title: "Clean & Scalable Code",
          description:
            "Maintainable modern foundations designed so your software can evolve smoothly as your needs expand.",
        },
        {
          title: "Transparent Communication",
          description:
            "Clear milestones, honest guidance, and responsive communication from initial discovery through post-launch care.",
        },
      ],
    },
    services: {
      badge: "Our Services",
      title: "End-to-End Technology Solutions Built Around Your Business",
      description:
        "From establishing a fast web presence to engineering custom software, cloud infrastructure, and ongoing technical care.",
      requestCta: "Discuss This Service",
      items: [
        {
          id: "website",
          imageKey: "website",
          title: "Website Development",
          subtitle: "Responsive & SEO-Ready",
          description:
            "Fast, search-ready, and visually refined websites engineered to represent your brand cleanly across desktop, tablet, and mobile screens.",
          highlights: [
            "Corporate & Business Websites",
            "Performance & SEO Best Practices",
            "Clean Content Management",
          ],
        },
        {
          id: "webApp",
          imageKey: "webApp",
          title: "Web Application Development",
          subtitle: "Interactive Dashboards & Portals",
          description:
            "Interactive web applications, customer portals, and analytics dashboards built for daily operational reliability and smooth user workflows.",
          highlights: [
            "Real-Time Dashboards & Portals",
            "Secure Authentication & APIs",
            "Modern React / Next.js Stack",
          ],
        },
        {
          id: "mobileApp",
          imageKey: "mobileApp",
          title: "Mobile App Development",
          subtitle: "Android & iOS Experiences",
          description:
            "Intuitive native and cross-platform mobile applications designed for responsive performance, offline resilience, and seamless API sync.",
          highlights: [
            "Android & iOS Support",
            "Clean User-Friendly Interfaces",
            "Reliable Backend Integration",
          ],
        },
        {
          id: "customSoftware",
          imageKey: "customSoftware",
          title: "Custom Software Development",
          subtitle: "Tailored Business Systems",
          description:
            "Purpose-built software systems tailored to your internal workflows, inventory, billing, reporting, and operational automation needs.",
          highlights: [
            "Workflow & Process Automation",
            "Custom ERP, CRM & Billing Tools",
            "Role-Based Access & Security",
          ],
        },
        {
          id: "cloudHosting",
          imageKey: "cloudHosting",
          title: "Cloud & Hosting Solutions",
          subtitle: "Deployment & Infrastructure",
          description:
            "Reliable cloud infrastructure setup, server hardening, SSL security, automated backups, and performance optimization for continuous uptime.",
          highlights: [
            "Cloud Server Setup & Migration",
            "SSL & Infrastructure Security",
            "Automated Backups & Monitoring",
          ],
        },
        {
          id: "digitalMarketing",
          imageKey: "digitalMarketing",
          title: "Digital Marketing & Analytics",
          subtitle: "Data-Backed Growth",
          description:
            "Targeted digital campaigns, Meta & Google Ads management, and conversion analytics that help connect your product with the right audience.",
          highlights: [
            "Meta & Google Ads Management",
            "Conversion & Event Analytics",
            "Measurable Growth Strategy",
          ],
        },
        {
          id: "maintenanceSupport",
          imageKey: "maintenanceSupport",
          title: "Maintenance & Technical Support",
          subtitle: "Ongoing Care & Reliability",
          description:
            "Continuous system monitoring, dependency updates, bug resolution, security checks, and dependable technical assistance after launch.",
          highlights: [
            "Routine Security & Core Updates",
            "Fast Bug Fixes & Tuning",
            "Reliable Technical Assistance",
          ],
        },
      ],
    },
    about: {
      badge: "About Tech Solution",
      title: "A Focused Technology Partner Committed to Practical, High-Quality Digital Products",
      paragraphs: [
        "Tech Solution partners with businesses and entrepreneurs who want dependable, modern digital systems without unnecessary complexity. Our focus goes beyond writing code—we build practical solutions that solve real operational challenges.",
        "Whether you are launching a new website, automating internal workflows with custom software, or strengthening your cloud setup, we prioritize code quality, security, and everyday usability in every project.",
      ],
      focusTitle: "How We Help Businesses Succeed",
      focusPoints: [
        "Translating business requirements into clear, actionable software scope",
        "Applying modern web, mobile, and cloud technologies responsibly",
        "Supporting your systems continuously after launch",
      ],
      cta: "Discuss Your Project",
    },
    whyChooseUs: {
      badge: "Why Choose Us",
      title: "Built on Craft, Usability, and Dependable Execution",
      description:
        "Five core commitments guide every product we design, engineer, and support.",
      items: [
        {
          id: "custom",
          title: "Custom Solutions",
          description:
            "Built around your specific workflow, audience, and business objectives—never forced into rigid generic molds.",
        },
        {
          id: "modern-tech",
          title: "Modern Technology",
          description:
            "Proven frameworks, TypeScript-first engineering, and modern cloud tooling for speed and long-term maintainability.",
        },
        {
          id: "responsive",
          title: "Responsive Design",
          description:
            "Every screen size—desktop, tablet, and mobile—receives careful layout polish and effortless navigation.",
        },
        {
          id: "support",
          title: "Reliable Support",
          description:
            "Dependable technical assistance, proactive updates, and responsive troubleshooting beyond the initial launch.",
        },
        {
          id: "quality",
          title: "Focus on Quality & Usability",
          description:
            "Clean visual hierarchy, accessible interfaces, and thorough testing before anything reaches your users.",
        },
      ],
    },
    portfolio: {
      badge: "Our Work / Portfolio",
      placeholderNotice:
        "Note: Sample placeholder layout shown below. Verified client projects and live case studies will be added here as they are published.",
      title: "Project Showcase Framework",
      description:
        "A clean, structured showcase section ready to be updated with verified websites, web applications, and mobile projects.",
      slotTag: "Placeholder Layout",
      cta: "Request a Consultation",
    },
    process: {
      badge: "Work Process",
      title: "Five Clear Steps From Idea to Reliable Launch",
      description:
        "A structured, transparent delivery workflow designed to keep timelines predictable and quality consistent.",
      steps: [
        {
          stepNumber: "01",
          title: "Discussion",
          description:
            "Understanding your business goals, target users, functional requirements, and constraints in detail.",
        },
        {
          stepNumber: "02",
          title: "Planning",
          description:
            "Defining the feature scope, technical architecture, milestones, and a clear delivery roadmap.",
        },
        {
          stepNumber: "03",
          title: "Design & Development",
          description:
            "Crafting intuitive user interfaces and writing clean, modular, maintainable production code.",
        },
        {
          stepNumber: "04",
          title: "Testing",
          description:
            "Verifying responsiveness, cross-browser behavior, performance, and security across key flows.",
        },
        {
          stepNumber: "05",
          title: "Delivery & Support",
          description:
            "Deploying smoothly to production, handing over clear guidance, and providing ongoing technical care.",
        },
      ],
    },
    contact: {
      badge: "Contact Us",
      title: "Ready to Build Your Next Digital Solution?",
      description:
        "Share your project requirements with us. We will review your goals and reach back out with practical next steps.",
      formTitle: "Project Inquiry Form",
      nameLabel: "Your Name",
      namePlaceholder: "Enter your full name",
      emailLabel: "Email Address",
      emailPlaceholder: "name@company.com",
      serviceLabel: "Select Service",
      servicePlaceholder: "Choose a service",
      detailsLabel: "Project Details",
      detailsPlaceholder:
        "Briefly describe the website, app, or custom software you need and your target timeline...",
      submitButton: "Send Inquiry",
      submittingButton: "Sending...",
      generalOption: "General Consultation / Other",
      directTitle: "Direct Channels",
      directDescription:
        "Prefer messaging directly? Reach out through our official Facebook page or configure direct channels centrally.",
      whatsappButton: "Chat on WhatsApp",
      whatsappUnconfiguredNote:
        "A verified WhatsApp number has not been added to `src/config/site.ts` yet. Please reach us through our official Facebook page or submit the inquiry form.",
      facebookButton: "Message on Facebook",
      emailLabelText: "Email",
      phoneLabelText: "Phone",
      successTitle: "Your Inquiry Has Been Received",
      successMessage:
        "Thank you! Your project details have been submitted. For immediate messaging, you can also reach us directly on our official Facebook page.",
      sendAnother: "Submit Another Inquiry",
      validationError:
        "Please provide your name, a valid email address, and brief project details.",
    },
    footer: {
      description:
        "Technology partner for modern websites, web applications, mobile apps, custom software, and cloud solutions.",
      quickLinksTitle: "Quick Links",
      servicesTitle: "Services",
      connectTitle: "Connect",
      facebookLabel: "Tech Solution on Facebook",
      copyright: "© 2026 Tech Solution. All rights reserved.",
    },
  },
};
