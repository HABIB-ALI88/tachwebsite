import Image from "next/image";
import { siteAssets } from "@/data/assets";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md";
}

export function BrandLogo({ className, size = "md" }: BrandLogoProps) {
  return (
    <span
      className={cn(
        "relative inline-flex items-center overflow-hidden rounded-xl bg-white px-2.5 py-1 shadow-xs ring-1 ring-[#0B1F44]/10",
        size === "sm" ? "h-10 w-[164px]" : "h-11 w-[184px]",
        className
      )}
    >
      <Image
        src={siteAssets.logo}
        alt="Tech Solution — Web, App, Software"
        priority
        className="h-full w-full scale-[1.24] object-contain object-center"
      />
    </span>
  );
}
