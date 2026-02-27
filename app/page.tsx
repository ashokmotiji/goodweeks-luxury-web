"use client";

import { useEffect, useState } from "react";
import HeroSection from "@/components/sections/HeroSection";
import CuratedEscapes from "@/components/sections/Curatedescaps";
import FeaturedHotels from "@/components/sections/Featuredhotels";
import ExploreFlightSection from "@/components/sections/ExploreFlightSection";
import WhychooseSection from "@/components/sections/WhychooseSection";
import SearchBar from "@/components/common/Search/SearchBar";
import GuestSection from "@/components/common/Guest/GuestSection";
import DateRangePicker, { DateRange } from "@/components/common/DatePicker/Daterangepicker";
import { Search } from "lucide-react";
import Button from "@/components/ui/Button";
import { getDashboardData } from "@/services/dashboard/dashboard.service";
import { ApiResponse } from "@/types/dashboard/dashboard.types";
import { searchHotels } from "@/services/search/search.service";
import { SearchRequest } from "@/types/search/search.types";
import { LocationData } from "@/types/page.types";
import { GuestCounts } from "@/components/common/Guest/GuestSection";

const HomePage = () => {
  const [dates, setDates] = useState<DateRange | undefined>(undefined);
  const [dashboardData, setDashboardData] = useState<ApiResponse | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(null);
  const [guests, setGuests] = useState<GuestCounts>({ adults: 2, children: 0, infants: 0 });
  const [isLoading, setIsLoading] = useState(false);

  // Country name to country code mapping
  const getCountryCode = (countryName: string): string => {
    const countryCodes: Record<string, string> = {
      'United Arab Emirates': 'AE',
      'UAE': 'AE',
      'United States': 'US',
      'USA': 'US',
      'United Kingdom': 'GB',
      'UK': 'GB',
      'India': 'IN',
      'Canada': 'CA',
      'Australia': 'AU',
      'Germany': 'DE',
      'France': 'FR',
      'Italy': 'IT',
      'Spain': 'ES',
      'Japan': 'JP',
      'China': 'CN',
      'Singapore': 'SG',
      'Malaysia': 'MY',
      'Thailand': 'TH',
      'Indonesia': 'ID',
      'Philippines': 'PH'
    };
    
    return countryCodes[countryName] || countryName.slice(0, 2).toUpperCase();
  };

  const handleSearch = async () => {
    if (!selectedLocation || !dates) {
      alert('Please select location and dates');
      return;
    }

    setIsLoading(true);
    
    try {
      const searchRequest: SearchRequest = {
        CheckIn: dates?.from?.toISOString().split('T')[0] || '',
        CheckOut: dates?.to?.toISOString().split('T')[0] || '',
        // HotelCodes: '', // Provide empty string instead of undefined to avoid validation error
        NoOfRooms: 1,
        PaxRooms: [{
          Adults: guests.adults,
          Children: guests.children,
          ChildrenAges: guests.children > 0 ? Array(guests.children).fill(5) : []
        }],
        ResponseTime: 23,
        IsDetailedResponse: true,
        city: selectedLocation.city,
        country: getCountryCode(selectedLocation.country),
        Filters: {
          Refundable: false,
          NoOfRooms: 1,
          MealType: "All"
        }
      };

      const results = await searchHotels(searchRequest);
      console.log('Search results:', results);
      // TODO: Navigate to results page or display results
      
    } catch (error) {
      console.error('Search failed:', error);
      alert('Search failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Transform hotel data into Escape format for CuratedEscapes
  const escapes = dashboardData?.data?.hotels?.map((hotel, index) => {

    const addressParts = hotel.hotel_details.address.split(',');
    const city = addressParts[addressParts.length - 2]?.trim() || '';
    const country = addressParts[addressParts.length - 1]?.trim() || '';
    
    // Get lowest price from available rooms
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

  // Transform hotel data for FeaturedHotels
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
        const data = await getDashboardData();
        setDashboardData(data);
        console.log('Dashboard data:', data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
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
      <div className="relative">

        <HeroSection slides={slides} />

        {/* Overlay */}
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">

          <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center">

            {/* Hero Text */}
            <div className="text-center mb-10">
              <h1 className="text-white font-bold leading-tight drop-shadow-lg
                text-3xl sm:text-4xl md:text-5xl lg:text-6xl
                max-w-xl md:max-w-3xl mx-auto">
                Book Luxury Hotels & Flights Seamlessly
              </h1>

              <p className="mt-4 text-white/85
                text-sm sm:text-base md:text-lg
                max-w-md md:max-w-xl mx-auto">
                Experience premium travel with curated stays and effortless flight booking
              </p>
            </div>

            {/* Search Card */}
            <div className="w-full max-w-5xl xl:max-w-6xl pointer-events-auto">
              <div className="bg-white/95 backdrop-blur-lg rounded-3xl 
                shadow-[0_30px_70px_-15px_rgba(0,0,0,0.3)] 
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
                  variant="secondary" 
                  size="lg" 
                  className="w-full" 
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
      </div>

      {/* ───────── Rest of Page ───────── */}
      <div className="">
        <CuratedEscapes escapes={escapes} />
        <FeaturedHotels hotels={featuredHotels} />
        <ExploreFlightSection />
        <WhychooseSection />
      </div>

    </div>
  );
};

export default HomePage;