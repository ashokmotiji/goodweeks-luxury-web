import React from "react";
import Image from "next/image";

const ExploreFlightSection: React.FC = () => {
  return (
    <section className="relative w-full h-[340px] sm:h-[350px] md:h-[350px] overflow-hidden rounded-b-none">
      {/* Background Image — place your image at /public/hero-flight.jpg */}
      <div className="absolute inset-0">
        <Image
          src="/images/sliderimage-1.png"
          alt="Premium flight booking hero"
          fill
          className="object-cover object-center"
          priority  
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-start h-full px-6 sm:px-6 md:px-6 pt-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs font-medium px-4 py-1.5 rounded-full w-fit mb-5">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
            />
          </svg>
          Premium Flight Booking
        </div>

        {/* Headline */}
        <h1 className="text-white text-3xl sm:text-4xl md:text-4xl font-extrabold leading-tight max-w-md mb-8 drop-shadow-md">
          Seamless Flight Booking
          <br />
          for Your Journey
        </h1>

        {/* CTA Button */}
        <button className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 active:scale-95 text-white text-sm font-semibold px-6 py-3 rounded-lg transition-all duration-200 w-fit">
          Explore Flights
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
            />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default ExploreFlightSection;