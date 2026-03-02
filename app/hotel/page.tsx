"use client";

import { useState, useMemo } from "react";
import FilterSidebar, {
  FilterState,
  defaultFilters,
} from "@/components/common/filters";
import HotelGrid from "@/app/hotel/componenets/Hotelgrid";
import { HotelCardProps } from "@/app/hotel/componenets/Hotelcard";
import {ArrowDownUp} from "lucide-react"
import HeroSection from "@/components/sections/HeroSection";
import SearchBar from "@/components/common/Search/SearchBar";
import DateRangePicker, { DateRange } from "@/components/common/DatePicker/Daterangepicker";
import GuestSection from "@/components/common/Guest/GuestSection";
import { LocationData } from "@/types/page.types";
import { GuestCounts } from "@/components/common/Guest/GuestSection";
import Button from "@/components/ui/Button";
import { Search } from "lucide-react";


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
  const [dates, setDates] = useState<DateRange | undefined>(undefined);
  const [guests, setGuests] = useState<GuestCounts>({ adults: 2, children: 0, infants: 0 });
  const [isLoading, setIsLoading] = useState(false);

  const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null);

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

  const handleSearch = () => {
    console.log("Search clicked");
  } 

  return (
    <main className="min-h-screen bg-gray-50">
      {/* ───────── Hero Wrapper ───────── */}
      <div className="relative bg-gradient-to-br from-[#0A0A0A] via-[#1A1A1A] to-[#2A2A2A]">
        <div className="w-full h-[60vh] max-w-7xl pt-[70px] pb-[70px] flex flex-col items-center">

            {/* Search Card */}
            <div className="w-full max-w-5xl xl:max-w-6xl pointer-events-auto">
              <div className="bg-white/95 backdrop-blur-lg rounded-3xl 
                p-5 sm:p-6 md:p-8 transition-all">

                {/* ✅ Responsive Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-6">

                  {/* Location */}
                  <div className="w-full">
                    <SearchBar 
                      onLocationSelect={setSelectedLocation}
                    />
                  </div>

                  {/* Dates */}
                  <div className="w-full">
                    <p className="text-sm mb-1.5 font-medium">Dates</p>
                    <DateRangePicker
                      value={dates}
                      onChange={setDates}
                      label="Dates"
                      numberOfMonths={2}
                    />
                  </div>

                  {/* Guests */}
                  <div className="w-full sm:col-span-2 lg:col-span-1">
                    <GuestSection 
                      label="Guests" 
                      value={guests}
                      onChange={setGuests}
                    />
                  </div>

                </div>
                <Button 
                  variant="primary" 
                  size="lg" 
                  className="w-full rounded-[140px]" 
                  icon={<Search size={20} />}
                  onClick={handleSearch}
                  disabled={isLoading}
                >
                  {isLoading ? 'Searching...' : 'Search'}
                </Button>
              </div>
            </div>
          </div>
      </div>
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
              <ArrowDownUp size={20} />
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

