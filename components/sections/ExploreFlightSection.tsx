import React from "react";
import Image from "next/image";
import { ArrowRight, SendHorizontal } from "lucide-react";
import Button from "../common/Button/Button";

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
      <div className="relative z-10 flex flex-col justify-start h-full container mx-auto px-[70px] py-[40px]">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs font-medium px-4 py-1.5 rounded-full w-fit mb-5">
          <SendHorizontal className="w-4 h-4" />
          Premium Flight Booking
        </div>

        {/* Headline */}
        <h1 className="text-white text-3xl sm:text-4xl md:text-4xl font-extrabold leading-tight max-w-md mb-8 drop-shadow-md">
          Seamless Flight Booking
          <br />
          for Your Journey
        </h1>

        {/* CTA Button */}
        <Button className="inline-flex items-center gap-2 bg-gray-900 hover:bg-gray-800 active:scale-95 text-white text-sm font-semibold px-6 py-3 rounded-lg transition-all duration-200 w-fit">
          Explore Flights
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </section>
  );
};

export default ExploreFlightSection;