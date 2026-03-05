"use client";

import { useRef, useState, useEffect } from "react";
import HotelCard from "./HotelCard";
import { HotelCardSkeleton } from '@/components/skeleton';

export interface Hotel {
    id: number;
    name: string;
    location: string;
    country: string;
    city: string;
    rating: number;
    reviews: number;
    price: number;
    imageUrl: string;
}

interface FeaturedHotelsProps {
    hotels?: Hotel[];
    loading?: boolean;
}

const FeaturedHotels = ({ hotels = [], loading = false }: FeaturedHotelsProps) => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const checkScroll = () => {
        const el = scrollRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 0);
        setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
    };

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;
        checkScroll();
        el.addEventListener("scroll", checkScroll);
        window.addEventListener("resize", checkScroll);
        return () => {
            el.removeEventListener("scroll", checkScroll);
            window.removeEventListener("resize", checkScroll);
        };
    }, []);

    const scroll = (direction: "left" | "right") => {
        const el = scrollRef.current;
        if (!el) return;
        const cardWidth = el.clientWidth / (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);
        el.scrollBy({ left: direction === "left" ? -cardWidth : cardWidth, behavior: "smooth" });
    };

    return (
        <section className="container px-[70px] py-[40px]">
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
                <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                        Featured Luxury Hotels
                    </h2>
                    <p className="text-gray-400 text-sm sm:text-base mt-1">
                        Hand-picked accommodations that redefine comfort and elegance
                    </p>
                </div>

                {/* Nav Arrows */}
                <div className="flex items-center gap-2 mt-1 flex-shrink-0">
                    <button
                        onClick={() => scroll("left")}
                        disabled={!canScrollLeft}
                        className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer"
                        aria-label="Scroll left"
                    >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button
                        onClick={() => scroll("right")}
                        disabled={!canScrollRight}
                        className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer"
                        aria-label="Scroll right"
                    >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Cards Carousel */}
            <div
                ref={scrollRef}
                className="flex gap-4 overflow-x-auto scroll-smooth pb-2"
                style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
                {loading ? (
                    // Show 3 skeleton cards during loading
                    Array.from({ length: 3 }).map((_, index) => (
                        <HotelCardSkeleton key={index} />
                    ))
                ) : (
                    hotels.map((hotel) => (
                        <HotelCard key={hotel.id} hotel={hotel} />
                    ))
                )}
            </div>
        </section>
    );
}

export default FeaturedHotels;