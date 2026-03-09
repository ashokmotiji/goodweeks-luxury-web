"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import HeroSection from "@/features/home/components/HeroSection";
import CuratedEscapes from "@/features/home/components/CuratedEscapes";
import FeaturedHotels from "@/features/home/components/FeaturedHotels";
import ExploreFlightSection from "@/features/home/components/ExploreFlightSection";
import WhychooseSection from "@/features/home/components/WhyChooseSection";
import SearchBar from "@/components/search/SearchBar";
import GuestSection from "@/components/form/GuestSection";
import DateRangePicker, { DateRange } from "@/components/form/DateRangePicker";
import { Search, Building2, Plane } from "lucide-react";
import { getDashboardData } from "@/services/dashboard/dashboard.service";
import { ApiResponse } from "@/types/dashboard/dashboard.types";
import { LocationData } from "@/types/common";
import { GuestCounts } from "@/components/form/GuestSection";
import Button from "@/components/ui/Button";
import notify from "@/components/toastnotification/Notify";

type ActiveModule = 'hotels' | 'flights';

const HomePage = () => {
  const router = useRouter();

  // ─── Module State ────────────────────────────────────────────────────────────
  const [activeModule, setActiveModule] = useState<ActiveModule>('hotels');

  // ─── Hotel Search State ──────────────────────────────────────────────────────
  const [dates, setDates] = useState<DateRange | undefined>(undefined);
  const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null);
  const [guests, setGuests] = useState<GuestCounts>({ adults: 2, children: 0, infants: 0 });
  const [isSearching, setIsSearching] = useState(false);

  // ─── Dashboard Data ──────────────────────────────────────────────────────────
  const [dashboardData, setDashboardData] = useState<ApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // ─── Listen for Navbar module switch events ──────────────────────────────────
  useEffect(() => {
    const handleSwitch = (e: CustomEvent<ActiveModule>) => {
      setActiveModule(e.detail);
    };
    window.addEventListener('switchModule', handleSwitch as EventListener);
    return () => window.removeEventListener('switchModule', handleSwitch as EventListener);
  }, []);

  // ─── Hotel Search → Navigate to /hotel with params ───────────────────────────
  const handleHotelSearch = () => {
    if (!selectedLocation || !dates?.from || !dates?.to) {
      // TODO: Show validation toast
      return;
    }

    setIsSearching(true);

    const params = new URLSearchParams({
      city: selectedLocation.city || selectedLocation.description.split(',')[0].trim(),
      country: selectedLocation.country || '',
      checkIn: dates.from.toISOString().split('T')[0],
      checkOut: dates.to.toISOString().split('T')[0],
      adults: String(guests.adults),
      children: String(guests.children),
      rooms: '1',
    });

    if (selectedLocation.hotelCode) {
      params.set('hotelCode', selectedLocation.hotelCode);
    }

    router.push(`/hotel?${params.toString()}`);
  };

  // ─── Flight Search (placeholder) ────────────────────────────────────────────
  const handleFlightSearch = () => {
    // Placeholder — will be implemented when flight API is ready
    router.push('/flight');
  };

  // ─── Dashboard data for curated sections ─────────────────────────────────────
  const escapes = dashboardData?.data?.hotels?.map((hotel, index) => {
    const addressParts = hotel.hotel_details.address.split(',');
    const city = addressParts[addressParts.length - 2]?.trim() || '';
    const country = addressParts[addressParts.length - 1]?.trim() || '';
    const lowestPrice = hotel.Rooms?.[0]?.TotalFare || 0;

    return {
      id: index + 1,
      title: hotel.hotel_details.hotel_name,
      address: hotel.hotel_details.address,
      country,
      city,
      rating: hotel.hotel_details.star_rating,
      price: lowestPrice,
      currency: hotel.Currency,
      image: hotel.hotel_details.image_url,
      alt: `${hotel.hotel_details.hotel_name} - Luxury hotel`
    };
  }) || [];

  const featuredHotels = dashboardData?.data?.hotels?.map((hotel, index) => {
    const addressParts = hotel.hotel_details.address.split(',');
    const city = addressParts[addressParts.length - 2]?.trim() || '';
    const country = addressParts[addressParts.length - 1]?.trim() || '';

    return {
      id: index + 1,
      name: hotel.hotel_details.hotel_name,
      location: hotel.hotel_details.address,
      country,
      city,
      rating: parseFloat(hotel.hotel_details.star_rating) || 0,
      reviews: 0,
      price: hotel.Rooms?.[0]?.TotalFare || 0,
      imageUrl: hotel.hotel_details.image_url
    };
  }) || [];

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setIsLoading(true);
        const data = await getDashboardData();
        setDashboardData(data);
      } catch (error) {
        console.error('Error fetching dashboard data ---------->>', error);
        notify('Error fetching dashboard data', 'error', error)
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const slides = [
    { id: 1, image: "/images/sliderimage-1.png" },
    { id: 2, image: "/images/sliderimage-2.png" },
    { id: 3, image: "/images/sliderimage-3.png" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* ───────── Hero Wrapper ───────── */}
      <div className="relative ">

        <HeroSection slides={slides} />

        {/* Overlay */}
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none px-4 sm:px-6 lg:px-8">

          <div className="w-full max-w-7xl p-4 sm:p-6 lg:p-[30px] flex flex-col items-center">

            {/* Hero Text */}
            <div className="text-center mb-6 sm:mb-8 lg:mb-10">
              <h1 className="text-white font-bold leading-tight drop-shadow-lg
                text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl
                max-w-xs sm:max-w-md md:max-w-lg lg:max-w-2xl xl:max-w-3xl mx-auto">
                Book Luxury Hotels & Flights Seamlessly
              </h1>

              <p className="mt-3 sm:mt-4 text-white/85
                text-xs sm:text-sm md:text-base lg:text-lg
                max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl mx-auto">
                Experience premium travel with curated stays and effortless flight booking
              </p>
            </div>

            {/* Search Card */}
            <div id="search-section" className="w-full max-w-4xl sm:max-w-5xl lg:max-w-6xl xl:max-w-7xl pointer-events-auto">
              <div className="bg-white/95 backdrop-blur-lg rounded-3xl 
                shadow-[0_30px_70px_-15px_rgba(0,0,0,0.3)] 
                p-5 sm:p-6 md:p-8 transition-all">

                {/* ─── Module Toggle Tabs ─── */}
                <div className="flex items-center gap-1 mb-6 bg-gray-100 rounded-full p-1 w-fit">
                  <button
                    onClick={() => setActiveModule('hotels')}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${activeModule === 'hotels'
                      ? 'bg-[#0A0A0A] text-white shadow-md'
                      : 'text-gray-600 hover:text-gray-900'
                      }`}
                  >
                    <Building2 size={16} />
                    Hotels
                  </button>
                  <button
                    onClick={() => setActiveModule('flights')}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${activeModule === 'flights'
                      ? 'bg-[#0A0A0A] text-white shadow-md'
                      : 'text-gray-600 hover:text-gray-900'
                      }`}
                  >
                    <Plane size={16} />
                    Flights
                  </button>
                </div>

                {/* ─── Hotel Search Form ─── */}
                {activeModule === 'hotels' && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-6">
                      <div className="w-full">
                        <SearchBar onLocationSelect={setSelectedLocation} />
                      </div>
                      <div className="w-full">
                        <p className="text-sm mb-1.5 font-medium">Dates</p>
                        <DateRangePicker
                          value={dates}
                          onChange={setDates}
                          label="Dates"
                          numberOfMonths={2}
                        />
                      </div>
                      <div className="w-full sm:col-span-2 lg:col-span-1">
                        <GuestSection
                          label="Guests"
                          value={guests}
                          onChange={setGuests}
                        />
                      </div>
                    </div>
                    <Button
                      size="lg"
                      className="w-full py-4 !rounded-full"
                      icon={<Search size={20} />}
                      onClick={handleHotelSearch}
                      disabled={isSearching}
                    >
                      {isSearching ? 'Searching...' : 'Search Hotels'}
                    </Button>
                  </>
                )}

                {/* ─── Flight Search Form (Placeholder) ─── */}
                {activeModule === 'flights' && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6">
                      <div className="w-full">
                        <label className="text-sm font-semibold block mb-1.5">From</label>
                        <input
                          type="text"
                          placeholder="Departure city"
                          className="w-full px-4 py-2 rounded-xl border border-black bg-white hover:border-gray-800 focus:border-black transition-all duration-200 text-left shadow-sm"
                          disabled
                        />
                      </div>
                      <div className="w-full">
                        <label className="text-sm font-semibold block mb-1.5">To</label>
                        <input
                          type="text"
                          placeholder="Arrival city"
                          className="w-full px-4 py-2 rounded-xl border border-black bg-white hover:border-gray-800 focus:border-black transition-all duration-200 text-left shadow-sm"
                          disabled
                        />
                      </div>
                      <div className="w-full">
                        <p className="text-sm mb-1.5 font-medium">Travel Dates</p>
                        <DateRangePicker
                          value={dates}
                          onChange={setDates}
                          label="Dates"
                          numberOfMonths={2}
                        />
                      </div>
                      <div className="w-full">
                        <GuestSection
                          label="Passengers"
                          value={guests}
                          onChange={setGuests}
                        />
                      </div>
                    </div>
                    <Button
                      size="lg"
                      className="w-full py-4 !rounded-full"
                      icon={<Search size={20} />}
                      onClick={handleFlightSearch}
                      disabled
                    >
                      Search Flights — Coming Soon
                    </Button>
                  </>
                )}

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ───────── Rest of Page ───────── */}
      <div className="">
        <CuratedEscapes escapes={escapes} loading={isLoading} />
        <FeaturedHotels hotels={featuredHotels} loading={isLoading} />
        <ExploreFlightSection />
        <WhychooseSection />
      </div>

    </div>
  );
};

export default HomePage;