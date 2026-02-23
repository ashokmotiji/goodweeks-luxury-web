"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import EscapeCard, { Escape } from '@/components/common/EscapeCard';

const escapes: Escape[] = [
  {
    id: 1,
    title: "Weekend Gateways",
    description: "Private beaches & oceanfront stays",
    image: "/curated/curated-escap-1.png",
    alt: "Weekend Gateways - Luxury villa at night",
  },
  {
    id: 2,
    title: "Beach Retreats",
    description: "Private beaches & oceanfront stays",
    image: "/curated/curated-escap-2.png",
    alt: "Beach Retreats - Aerial view of coastal resort",
  },
  {
    id: 3,
    title: "Hill Station Stays",
    description: "Scenic views & cool climates",
    image: "/curated/curated-escap-3.png",
    alt: "Hill Station Stays - Mountain resort in mist",
  },
  {
    id: 4,
    title: "Desert Escapes",
    description: "Luxury tents & starlit skies",
    image: "/curated/curated-escap-1.png",
    alt: "Desert Escapes - Luxury desert camp",
  },
  {
    id: 5,
    title: "Forest Retreats",
    description: "Treehouse stays & jungle trails",
    image: "/curated/curated-escap-2.png",
    alt: "Forest Retreats - Treehouse in lush forest",
  },
];

const CuratedEscapes = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Scroll to a specific card by index
  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[index] as HTMLElement | null;
    if (!card) return;
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: "smooth" });
  }, []);

  const prev = () => scrollToIndex(Math.max(0, activeIndex - 1));
  const next = () => scrollToIndex(Math.min(escapes.length - 1, activeIndex + 1));

  // Track which card is currently snapped via IntersectionObserver
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Array.from(track.children).indexOf(entry.target as HTMLElement);
            if (index !== -1) setActiveIndex(index);
          }
        });
      },
      { root: track, threshold: 0.6 }
    );

    Array.from(track.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, []);

  const isAtStart = activeIndex === 0;
  const isAtEnd = activeIndex === escapes.length - 1;

  return (
    <section className="w-full px-4 sm:px-8 lg:px-7 py-10 lg:py-16 bg-white select-none">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
            Curated Escapes for Every Mood
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-gray-500">
            Hand-picked accommodations that redefine comfort and elegance
          </p>
        </div>

        {/* Nav Arrows */}
        <div className="flex items-center gap-2 mt-1 shrink-0 ml-4">
          <button
            onClick={prev}
            disabled={isAtStart}
            aria-label="Previous"
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-300 flex items-center justify-center transition-all duration-200 ${
              isAtStart
                ? "opacity-30 cursor-not-allowed"
                : "hover:bg-gray-100 hover:border-gray-400 cursor-pointer"
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <button
            onClick={next}
            disabled={isAtEnd}
            aria-label="Next"
            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-300 flex items-center justify-center transition-all duration-200 ${
              isAtEnd
                ? "opacity-30 cursor-not-allowed"
                : "hover:bg-gray-100 hover:border-gray-400 cursor-pointer"
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Slider Track — scroll-snap handles all movement */}
      <div
        ref={trackRef}
        className="
          flex gap-4 sm:gap-4
          overflow-x-auto scroll-smooth
          snap-x snap-mandatory
          scrollbar-hide
          pb-1
        "
        // Hide scrollbar cross-browser via inline style (Tailwind `scrollbar-hide` needs the plugin)
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {escapes.map((item) => (
          <EscapeCard key={item.id} item={item} />
        ))}
      </div>

      {/* Dot indicators — mobile only */}
      <div className="flex justify-center gap-1.5 mt-6 sm:hidden">
        {escapes.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === activeIndex ? "w-6 bg-gray-800" : "w-1.5 bg-gray-300"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default CuratedEscapes;