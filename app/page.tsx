"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import HeroSection from "@/features/home/components/HeroSection";
import CuratedEscapes from "@/features/home/components/CuratedEscapes";
import FeaturedHotels from "@/features/home/components/FeaturedHotels";
import ExploreFlightSection from "@/features/home/components/ExploreFlightSection";
import WhychooseSection from "@/features/home/components/WhyChooseSection";
import HotelSearch from "@/components/ui/HotelSearch";
import FlightSearch from "@/components/ui/FlightSearch";
import { DateRange } from "@/components/form/DateRangePicker";
import { Building2, Plane } from "lucide-react";
import { getDashboardData } from "@/services/dashboard/dashboard.service";
import { ApiResponse } from "@/types/dashboard/dashboard.types";
import { LocationData } from "@/types/common";
import { GuestCounts } from "@/components/form/GuestSection";
import Button from "@/components/ui/Button";
import notify from "@/components/toastnotification/Notify";
import { formatDateForISO } from "@/lib/helpers";

type ActiveModule = 'hotels' | 'flights';

const HomePage = () => {
  const router = useRouter();

  // ─── Module State ────────────────────────────────────────────────────────────
  const [activeModule, setActiveModule] = useState<ActiveModule>('hotels');

  // ─── Dashboard Data ──────────────────────────────────────────────────────────
  const [dashboardData, setDashboardData] = useState<ApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // ─── Flight Search State (for placeholder) ───────────────────────────────────
  const [flightDates, setFlightDates] = useState<DateRange | undefined>(undefined);
  const [flightGuests, setFlightGuests] = useState<GuestCounts>({
    rooms: [
      { id: '1', adults: 1, children: 0, childrenAges: [] }
    ]
  });

  // ─── Listen for Navbar module switch events ──────────────────────────────────
  useEffect(() => {
    const handleSwitch = (e: CustomEvent<ActiveModule>) => {
      setActiveModule(e.detail);
    };
    window.addEventListener('switchModule', handleSwitch as EventListener);
    return () => window.removeEventListener('switchModule', handleSwitch as EventListener);
  }, []);

  // ─── Hotel Search ────────────────────────────────────────────────────────────
  const handleHotelSearch = ({ location, dates, guests }: {
    location: LocationData | null;
    dates: DateRange | undefined;
    guests: GuestCounts;
  }) => {
    if (!location || !dates?.from || !dates?.to) {
      // TODO: Show validation toast
      return;
    }
    setIsSearching(true);

    // Convert room-based structure to URL parameters
    const roomsParam = JSON.stringify(guests.rooms);

    const paramsArr: Record<string, string> = {
      name: location.name || '',
      city: location.city || location.description.split(',')[0].trim(),
      country: location.country || '',
      checkIn: formatDateForISO(dates.from),
      checkOut: formatDateForISO(dates.to),
      adults: String(guests.rooms.reduce((sum, room) => sum + room.adults, 0)),
      children: String(guests.rooms.reduce((sum, room) => sum + room.children, 0)),
      rooms: String(guests.rooms.length),
      roomsData: roomsParam,
    };
    // Calculate total children and their ages
    const totalChildren = guests.rooms.reduce((sum, room) => sum + room.children, 0);
    if (totalChildren > 0) {
      const allChildrenAges: number[] = [];
      guests.rooms.forEach(room => {
        allChildrenAges.push(...room.childrenAges);
      });
      paramsArr.childrenAges = allChildrenAges.join(',');
    }

    const params = new URLSearchParams(paramsArr);

    if (location.hotelCode) {
      params.set('hotelCode', location.hotelCode);
    }
    router.push(`/hotel?${params.toString()}`);
    setIsSearching(false);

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
      id: hotel.HotelCode,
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
      id: hotel.HotelCode,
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
              <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-[0_30px_70px_-15px_rgba(0,0,0,0.3)] p-5 sm:p-6 md:p-8 transition-all">

                {/* ─── Module Toggle Tabs ─── */}
                <div className="flex items-center gap-1 mb-6 bg-gray-100 rounded-full p-1 w-fit">
                  <Button
                    onClick={() => setActiveModule('hotels')}
                    size="md"
                    icon={<Building2 size={16} />}
                    className={`!flex !items-center !gap-2 !px-5 !py-2.5 !rounded-full !text-sm !font-semibold transition-all duration-200 ${activeModule === 'hotels'
                      ? '!bg-[#0A0A0A] !text-white shadow-md'
                      : '!bg-transparent !text-gray-600 hover:!text-gray-900'
                      }`}
                  >
                    Hotels
                  </Button>
                  <Button
                    onClick={() => setActiveModule('flights')}
                    size="md"
                    icon={<Plane size={16} />}
                    className={`!flex !items-center !gap-2 !px-5 !py-2.5 !rounded-full !text-sm !font-semibold transition-all duration-200 ${activeModule === 'flights'
                      ? '!bg-[#0A0A0A] !text-white shadow-md'
                      : '!bg-transparent !text-gray-600 hover:!text-gray-900'
                      }`}
                  >
                    Flights
                  </Button>
                </div>

                {/* ─── Hotel Search Form ─── */}
                {activeModule === 'hotels' && (
                  <HotelSearch
                    onSearch={handleHotelSearch}
                    isLoading={isSearching}
                    buttonText="Search Hotels"
                    loadingText="Searching..."
                  />
                )}

                {/* ─── Flight Search Form ─── */}
                {activeModule === 'flights' && (
                  <FlightSearch
                    dates={flightDates}
                    onDatesChange={setFlightDates}
                    guests={flightGuests}
                    onGuestsChange={setFlightGuests}
                    onSearch={handleFlightSearch}
                    buttonText="Search Flights — Coming Soon"
                    disabled
                    inputClassName="w-full px-4 py-2 rounded-xl border border-black bg-white hover:border-gray-800 focus:border-black transition-all duration-200 text-left shadow-sm"
                  />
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