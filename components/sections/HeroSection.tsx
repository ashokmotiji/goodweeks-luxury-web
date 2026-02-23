"use client";

import { useState, useEffect } from "react";
import SearchPanel from '@/components/common/SearchPanel';

const slides = [
  { id: 1, image: "/images/sliderimage-1.png" },
  { id: 2, image: "/images/sliderimage-2.png" },
  { id: 3, image: "/images/sliderimage-3.png" },
];

const HeroSection = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 2000); // change every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6" >
      <section className="relative mx-auto w-full max-w-7xl h-[85vh] min-h-[700px] max-h-[780px] rounded-3xl overflow-hidden flex items-center justify-center shadow-xl">

        {/* Background Slides */}
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 bg-cover bg-center transition-all duration-[2000ms] ease-in-out ${index === activeSlide
                ? "opacity-100 scale-100"
                : "opacity-0 scale-110"
              }`}
            style={{
              backgroundImage: `url(${slide.image})`,
              backgroundColor: "#1f2937",
            }}
          />
        ))}

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/35 to-black/50" />

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-5 w-full max-w-4xl">

          <h1 className="text-white font-bold text-3xl sm:text-4xl md:text-5xl leading-tight tracking-tight mb-4 drop-shadow-lg max-w-2xl">
            Book Luxury Hotels &amp; Flights Seamlessly
          </h1>

          <p className="text-white/90 text-sm sm:text-base md:text-lg mb-9 drop-shadow">
            Experience premium travel with curated stays and effortless flight booking
          </p>

          {/* Search Card */}
          <SearchPanel />
        </div>

        {/* Slide Indicators */}
        {/* <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex gap-2.5 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              aria-label={`Slide ${index + 1}`}
              className={`w-2.5 h-2.5 rounded-full border-none cursor-pointer transition-all duration-200 ${index === activeSlide
                  ? "bg-white scale-110"
                  : "bg-white/50 hover:bg-white/75"
                }`}
            />
          ))}
        </div> */}
      </section>
    </div>
  );
}

export default HeroSection;