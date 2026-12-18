import type { Metadata } from "next";
import { FounderPageView } from "@/components/founder-page";

export const metadata: Metadata = {
  title: "Habibur Rahman — Founder & CEO of Tech Solution",
  description:
    "Meet Habibur Rahman, Founder & CEO of Tech Solution. Building digital solutions—business websites, web applications, mobile apps, and custom software—that empower businesses.",
  openGraph: {
    title: "Habibur Rahman — Founder & CEO of Tech Solution",
    description:
      "Building Digital Solutions That Empower Businesses. Tech Solution — Your Technology Partner.",
    type: "profile",
    siteName: "Tech Solution",
  },
};

export default function FounderPage() {
  return <FounderPageView />;
}
