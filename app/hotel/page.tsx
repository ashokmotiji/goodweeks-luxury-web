"use client";

import { useState, useMemo } from "react";
import FilterSidebar, {
  FilterState,
  defaultFilters,
} from "@/components/common/filters";
import HotelGrid from "@/app/hotel/componenets/Hotelgrid";
import { HotelCardProps } from "@/app/hotel/componenets/Hotelcard";
import HeroSection from "@/components/sections/HeroSection";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_HOTELS: HotelCardProps[] = [
  {
    id: 1,
    name: "Burj Al Arab in Dubai",
    location: "Dubai, UAE",
    rating: 4.9,
    reviewCount: 328,
    pricePerNight: 6500,
    imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80",
    amenities: ["Concierge", "WiFi", "Bar"],
    href: "/hotels/1",
  },
  {
    id: 2,
    name: "Burj Al Arab in Dubai",
    location: "Dubai, UAE",
    rating: 4.9,
    reviewCount: 328,
    pricePerNight: 6500,
    imageUrl: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80",
    amenities: ["Concierge", "WiFi", "Bar"],
    href: "/hotels/2",
  },
  {
    id: 3,
    name: "Burj Al Arab in Dubai",
    location: "Dubai, UAE",
    rating: 4.9,
    reviewCount: 328,
    pricePerNight: 6500,
    imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
    amenities: ["Concierge", "WiFi", "Bar"],
    href: "/hotels/3",
  },
  {
    id: 4,
    name: "Burj Al Arab in Dubai",
    location: "Dubai, UAE",
    rating: 4.8,
    reviewCount: 328,
    pricePerNight: 6500,
    imageUrl: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&q=80",
    amenities: ["Concierge", "WiFi", "Bar"],
    href: "/hotels/4",
  },
  {
    id: 5,
    name: "Burj Al Arab in Dubai",
    location: "Dubai, UAE",
    rating: 4.8,
    reviewCount: 328,
    pricePerNight: 6500,
    imageUrl: "https://images.unsplash.com/photo-1615460549969-36fa19521a4f?w=600&q=80",
    amenities: ["Concierge", "WiFi", "Bar"],
    href: "/hotels/5",
  },
  {
    id: 6,
    name: "Burj Al Arab in Dubai",
    location: "Dubai, UAE",
    rating: 4.9,
    reviewCount: 328,
    pricePerNight: 6500,
    imageUrl: "https://images.unsplash.com/photo-1563911302283-d2bc129e7570?w=600&q=80",
    amenities: ["Concierge", "WiFi", "Bar"],
    href: "/hotels/6",
  },
  {
    id: 7,
    name: "Burj Al Arab in Dubai",
    location: "Dubai, UAE",
    rating: 4.9,
    reviewCount: 328,
    pricePerNight: 6500,
    imageUrl: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80",
    amenities: ["Concierge", "WiFi", "Bar"],
    href: "/hotels/7",
  },
  {
    id: 8,
    name: "Burj Al Arab in Dubai",
    location: "Dubai, UAE",
    rating: 4.9,
    reviewCount: 328,
    pricePerNight: 6500,
    imageUrl: "https://images.unsplash.com/photo-1455587734955-081b22074882?w=600&q=80",
    amenities: ["Concierge", "WiFi", "Bar"],
    href: "/hotels/8",
  },
  {
    id: 9,
    name: "Burj Al Arab in Dubai",
    location: "Dubai, UAE",
    rating: 4.9,
    reviewCount: 328,
    pricePerNight: 6500,
    imageUrl: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80",
    amenities: ["Concierge", "WiFi", "Bar"],
    href: "/hotels/9",
  },
];

// ─── Sort options ─────────────────────────────────────────────────────────────

type SortOption = "recommended" | "price_asc" | "price_desc" | "rating";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

const HotelsPage = () => {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [sortBy, setSortBy] = useState<SortOption>("recommended");
  const [sortOpen, setSortOpen] = useState(false);

  // Client-side filtering + sorting (replace with API call in production)
  const filteredHotels = useMemo(() => {
    let results = MOCK_HOTELS.filter(
      (h) => h.pricePerNight <= filters.priceRange
    );

    switch (sortBy) {
      case "price_asc":
        results = [...results].sort((a, b) => a.pricePerNight - b.pricePerNight);
        break;
      case "price_desc":
        results = [...results].sort((a, b) => b.pricePerNight - a.pricePerNight);
        break;
      case "rating":
        results = [...results].sort((a, b) => b.rating - a.rating);
        break;
    }

    return results;
  }, [filters, sortBy]);

  const handleBook = (id: string | number) => {
    alert(`Booking hotel #${id}`);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <HeroSection slides={[]} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-gray-600">
            <span className="font-semibold text-gray-900">
              {filteredHotels.length}
            </span>{" "}
            properties found
          </p>

          {/* Sort dropdown */}
          <div className="relative">
            <button
              onClick={() => setSortOpen((v) => !v)}
              className="flex items-center gap-2 border border-gray-200 bg-white rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:border-gray-400 transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"
                />
              </svg>
              Sort
            </button>
            {sortOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setSortOpen(false)}
                />
                <div className="absolute right-0 top-full mt-1 z-20 bg-white border border-gray-200 rounded-xl shadow-lg py-1 w-48">
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => {
                        setSortBy(opt.value);
                        setSortOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                        sortBy === opt.value
                          ? "font-semibold text-gray-900"
                          : "text-gray-700"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Layout */}
        <div className="flex gap-6 items-start">
          {/* Filter Sidebar */}
          <FilterSidebar filters={filters} onChange={setFilters} />

          {/* Hotel Grid */}
          <div className="flex-1 min-w-0">
            <HotelGrid hotels={filteredHotels} onBook={handleBook} />
          </div>
        </div>
      </div>
    </main>
  );
}

export default HotelsPage;

