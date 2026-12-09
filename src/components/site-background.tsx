import Image from "next/image";
import { siteAssets } from "@/data/assets";

export function SiteBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#F8FAFC]"
    >
      <Image
        src={siteAssets.background}
        alt=""
        fill
        priority
        quality={85}
        sizes="100vw"
        className="object-cover object-center opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#F8FAFC]/82 via-[#EEF6FF]/72 to-[#F8FAFC]/88" />
      <div className="absolute -top-32 right-[-10%] h-[460px] w-[460px] rounded-full bg-[#06D6FF]/10 blur-3xl" />
      <div className="absolute bottom-[-140px] left-[-8%] h-[420px] w-[420px] rounded-full bg-[#0F6FFF]/8 blur-3xl" />
    </div>
  );
}
