"use client";

import { useRef, useState, useEffect } from "react";
import HotelCard from "../common/Hotelcard";

export interface Hotel {
    id: number;
    name: string;
    location: string;
    rating: number;
    reviews: number;
    price: number;
    imageUrl: string;
}

const FeaturedHotels = () => {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const hotels: Hotel[] = [
        {
            id: 1,
            name: "Burj Al Arab in Dubai",
            location: "Dubai, UAE",
            rating: 4.9,
            reviews: 328,
            price: 6500,
            imageUrl:
                "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
        },
        {
            id: 2,
            name: "Azure Paradise Resort",
            location: "Maldives",
            rating: 4.9,
            reviews: 328,
            price: 6500,
            imageUrl:
                "https://images.unsplash.com/photo-1540202404-a2f29016b523?w=800&q=80",
        },
        {
            id: 3,
            name: "Azure Paradise Resort",
            location: "Maldives",
            rating: 4.9,
            reviews: 328,
            price: 6500,
            imageUrl:
                "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&q=80",
        },
        {
            id: 4,
            name: "The Grand Palazzo",
            location: "Venice, Italy",
            rating: 4.8,
            reviews: 214,
            price: 8900,
            imageUrl:
                "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800&q=80",
        },
        {
            id: 5,
            name: "Santorini Cliffside Villa",
            location: "Santorini, Greece",
            rating: 4.9,
            reviews: 412,
            price: 7200,
            imageUrl:
                "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80",
        },
        {
            id: 6,
            name: "Bali Jungle Retreat",
            location: "Ubud, Bali",
            rating: 4.7,
            reviews: 189,
            price: 4500,
            imageUrl:
                "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=800&q=80",
        },
    ];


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
        <section className="w-full max-w-6.5xl mx-auto px-4 sm:px-6 py-10">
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
                {hotels.map((hotel) => (
                    <HotelCard key={hotel.id} hotel={hotel} />
                ))}
            </div>
        </section>
    );
}

export default FeaturedHotels;