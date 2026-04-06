import React from "react";
import Image from "next/image";
import { HeroBannerProps } from "@/features/about/types/about.types";
import { ArrowRightIcon } from "lucide-react";

// ─── Component ────────────────────────────────────────────────────────────────

const HeroBanner: React.FC<HeroBannerProps> = ({
  imageUrl,
  imageAlt = "Hero background",
  title,
  subtitle,
  ctaLabel,
  onCtaClick,
  className = "",
}) => {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl ${className}`}
      style={{ minHeight: 320 }}
    >
      {/* ── Background Image ── */}
      <Image
        src={imageUrl}
        alt={imageAlt}
        fill
        sizes="100vw"
        className="object-cover"
        priority
      />

      {/* ── Dark overlay for text readability ── */}
      <div className="absolute inset-0 bg-black/35" />

      {/* ── Content ── */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center h-full px-6 py-16 gap-4">
        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight max-w-2xl">
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p className="text-sm sm:text-base text-white/85 max-w-md leading-relaxed">
            {subtitle}
          </p>
        )}

        {/* CTA Button */}
        {ctaLabel && (
          <button
            onClick={onCtaClick}
            className="mt-2 inline-flex items-center gap-2 bg-white text-gray-900 text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-gray-100 active:bg-gray-200 transition focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent"
          >
            {ctaLabel}
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default HeroBanner;

// ─── Usage Example ────────────────────────────────────────────────────────────
//
// <HeroBanner
//   imageUrl="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80"
//   title="Redefining the Way You Stay"
//   subtitle="At Goodweeks, we connect travelers with exceptional stays that combine comfort, elegance, and unforgettable experiences."
//   ctaLabel="Explore Stays"
//   onCtaClick={() => router.push("/hotels")}
// />