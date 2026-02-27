"use client";

import { useState, useEffect } from "react";

export interface HeroSlide {
  id: number;
  image: string;
}

export interface HeroSliderProps {
  slides: HeroSlide[];
  interval?: number;
  className?: string;
}

const HeroSection = ({
  slides,
  interval = 2000,
  className = "",
}: HeroSliderProps) => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, interval);
    return () => clearInterval(timer);
  }, [slides.length, interval]);

  return (
    <div className={`px-4 sm:px-6 lg:px-8 py-6 ${className}`}>
      <section className="relative mx-auto w-full max-w-7xl h-[85vh] min-h-[700px] max-h-[780px] rounded-3xl flex items-center justify-center shadow-xl">

        {/* Background Slides */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 bg-cover bg-center transition-all duration-[2000ms] ease-in-out ${
                index === activeSlide ? "opacity-100 scale-100" : "opacity-0 scale-110"
              }`}
              style={{ backgroundImage: `url(${slide.image})` }}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/35 to-black/50" />
        </div>
      </section>
    </div>
  );
};

export default HeroSection;