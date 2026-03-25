"use client";

import { useState, useMemo, useEffect, Suspense, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import FilterSidebar, {
    FilterState,
    defaultFilters,
} from "@/features/hotel/components/FilterSidebar";
import HotelGrid from "@/features/hotel/components/HotelGrid";
import { HotelCardProps } from "@/features/hotel/components/HotelCard";
import { ArrowDownUp, Building2, AlertCircle, RefreshCw } from "lucide-react";
import { DateRange } from "@/components/form/DateRangePicker";
import HotelSearch from "@/components/ui/HotelSearch";
import { LocationData } from "@/types/common";
import { GuestCounts, Room } from "@/components/form/GuestSection";
import { searchHotels } from "@/features/hotel/services/search.service";
import { SearchRequest, HotelResultItem } from "@/features/hotel/types/search.types";
import { useSearchStore } from "@/features/hotel/store/search.store";
import Button from "@/components/ui/Button";
import notify from "@/components/toastnotification/Notify";

// ─── Sort options ─────────────────────────────────────────────────────────────

type SortOption = "recommended" | "price_asc" | "price_desc" | "rating";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
    { value: "recommended", label: "Recommended" },
    { value: "price_asc", label: "Price: Low to High" },
    { value: "price_desc", label: "Price: High to Low" },
    { value: "rating", label: "Top Rated" },
];

// ─── Param validation ─────────────────────────────────────────────────────────

// interface SearchParams {
//     city?: string;
//     country?: string;
//     checkIn?: string;
//     checkOut?: string;
//     adults?: string;
//     children?: string;
//     childrenAges?: string;
//     rooms?: string;
//     roomsData?: string;
//     hotelCode?: string;
//     priceMin?: string;
//     priceMax?: string;
//     starRating?: string;
//     mealPlan?: string;
//     refundable?: string;
// }

interface ParsedSearchParams {
    city: string;
    country: string;
    checkIn: string;
    checkOut: string;
    adults: number;
    children: number;
    childrenAges: number[];
    rooms: Room[];
    hotelCode?: string;
    priceMin?: number;
    priceMax?: number;
    starRating?: string;
    mealPlan?: string;
    refundable?: boolean;
}

function parseSearchParams(params: URLSearchParams): ParsedSearchParams | null {
    const city = params.get('city');
    const country = params.get('country');
    const checkIn = params.get('checkIn');
    const checkOut = params.get('checkOut');
    const adults = params.get('adults');

    // We require city, checkIn, checkOut, and adults. Country is ideal but allow empty if hotelCode is present
    if (!city || !checkIn || !checkOut || !adults) {
        return null;
    }

    const children = parseInt(params.get('children') || '0', 10);
    const childrenAgesStr = params.get('childrenAges');
    let childrenAges: number[] = [];
    
    if (childrenAgesStr) {
        childrenAges = childrenAgesStr.split(',').map(age => parseInt(age, 10));
    } else if (children > 0) {
        // Fallback for older URLs or manual entry without ages
        childrenAges = Array(children).fill(5);
    }

    // Parse room-based structure
    const roomsDataStr = params.get('roomsData');
    let rooms: Room[] = [];
    
    if (roomsDataStr) {
        try {
            rooms = JSON.parse(roomsDataStr);
        } catch (e) {
            console.error('Error parsing rooms data:', e);
            // Fallback to single room
            rooms = [{
                id: '1',
                adults: parseInt(adults, 10) || 1,
                children: children,
                childrenAges: childrenAges
            }];
        }
    } else {
        // Fallback for older URLs - create single room
        rooms = [{
            id: '1',
            adults: parseInt(adults, 10) || 1,
            children: children,
            childrenAges: childrenAges
        }];
    }

    return {
        city: city || '',
        country: country || '',
        checkIn: checkIn || '',
        checkOut: checkOut || '',
        adults: parseInt(adults, 10) || 2,
        children: children,
        childrenAges: childrenAges,
        rooms: rooms,
        hotelCode: params.get('hotelCode') || undefined,
        priceMin: parseInt(params.get('priceMin') || '0', 10),
        priceMax: parseInt(params.get('priceMax') || '50000', 10),
        starRating: params.get('starRating') || undefined,
        mealPlan: params.get('mealPlan') || undefined,
        refundable: params.get('refundable') === 'true',
    };
}

// ─── Transform API result to card props ───────────────────────────────────────

function transformHotelResult(hotel: HotelResultItem, city: string, country: string): HotelCardProps {
    return {
        id: hotel.HotelCode,
        name: hotel.hotel_details?.hotel_name || 'Hotel',
        location: `${city}, ${country}`,
        rating: parseFloat(hotel.hotel_details?.star_rating || '0') || 0,
        reviewCount: 0,
        pricePerNight: hotel.Rooms?.[0]?.TotalFare || 0,
        currency: hotel.Currency || 'INR',
        imageUrl: hotel.hotel_details?.image_url || '',
        amenities: hotel.hotel_details?.hotel_facilities || [],
        href: `/hotel/${hotel.HotelCode}`,
    };
}

// ─── Error Banner ─────────────────────────────────────────────────────────────

function ErrorBanner({ message, onRetry }: { message: string; onRetry?: () => void }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-14 h-14 rounded-full bg-red-50 flex items-center justify-center mb-4">
                <AlertCircle className="w-7 h-7 text-red-500" />
            </div>
            <p className="text-gray-800 font-medium mb-1">Search failed</p>
            <p className="text-sm text-gray-500 mb-4 max-w-md">{message}</p>
            {onRetry && (
                <button
                    onClick={onRetry}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-700 transition-colors"
                >
                    <RefreshCw size={14} />
                    Try Again
                </button>
            )}
        </div>
    );
}

// ─── Hotel Page Content ───────────────────────────────────────────────────────

const HotelPageContent = () => {
    const searchParams = useSearchParams();
    const router = useRouter();
    const parsedParams = parseSearchParams(searchParams);
    const hasValidParams = parsedParams !== null;

    // Zustand store
    const setSearchId = useSearchStore((s) => s.setSearchId);
    const setStoreSearchParams = useSearchStore((s) => s.setSearchParams);

    // ─── State ────────────────────────────────────────────────────────────────
    const [filters, setFilters] = useState<FilterState>(() => ({
        priceRange: [parsedParams?.priceMin ?? 0, parsedParams?.priceMax ?? 50000] as [number, number],
        propertyRating: parsedParams?.starRating ? [parsedParams.starRating] : [],
        mealPlan: parsedParams?.mealPlan ? [parsedParams.mealPlan] : [],
        refundable: parsedParams?.refundable ?? false,
    }));
    const [sortBy, setSortBy] = useState<SortOption>("recommended");
    const [sortOpen, setSortOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [hotels, setHotels] = useState<HotelCardProps[]>([]);
    const [searchError, setSearchError] = useState<string | null>(null);
    const [maxPrice, setMaxPrice] = useState(50000);

    // Search bar state — prefilled from URL params
    const [dates, setDates] = useState<DateRange | undefined>(() => {
        if (parsedParams) {
            return {
                from: new Date(parsedParams.checkIn),
                to: new Date(parsedParams.checkOut),
            };
        }
        return undefined;
    });
    const [guests, setGuests] = useState<GuestCounts>(() => ({
        rooms: parsedParams?.rooms || [{ id: '1', adults: 1, children: 0, childrenAges: [] }],
    }));
    const [selectedLocation, setSelectedLocation] = useState<LocationData | null>(
        parsedParams ? {
            city: parsedParams.hotelCode
                ? ``
                : `${parsedParams.city}`
            ,
            country: parsedParams.country || '',
            state: '',
            hotel_name: parsedParams.hotelCode
                ? `${parsedParams.city}`
                : ''
            ,
            hotelCode: parsedParams.hotelCode,
            description: parsedParams.hotelCode
                ? `${parsedParams.city}` // If it's a specific hotel, just show city or name
                : `${parsedParams.city}${parsedParams.country ? `, ${parsedParams.country}` : ''}`,
        } : null
    );

    // ─── Fetch hotels when valid params exist ─────────────────────────────────

    const updateUrlWithFilters = useCallback((newFilters: FilterState) => {
        const params = new URLSearchParams(searchParams.toString());

        // Update filter params
        params.set('priceMin', String(newFilters.priceRange[0]));
        params.set('priceMax', String(newFilters.priceRange[1]));

        if (newFilters.propertyRating.length > 0) {
            params.set('starRating', newFilters.propertyRating[0]);
        } else {
            params.delete('starRating');
        }

        if (newFilters.mealPlan.length > 0) {
            params.set('mealPlan', newFilters.mealPlan[0]);
        } else {
            params.delete('mealPlan');
        }

        if (newFilters.refundable) {
            params.set('refundable', 'true');
        } else {
            params.delete('refundable');
        }

        router.replace(`/hotel?${params.toString()}`, { scroll: false });
    }, [searchParams, router]);

    const handleFilterChange = useCallback((newFilters: FilterState) => {
        setFilters(newFilters);
        updateUrlWithFilters(newFilters);
    }, [updateUrlWithFilters]);

    const fetchHotels = async () => {
        if (!parsedParams) return;

        setIsLoading(true);
        setSearchError(null);

        try {
            // Create PaxRooms array from room-based structure
            const createPaxRooms = () => {
                return parsedParams.rooms.map(room => ({
                    Adults: room.adults || 1,
                    Children: room.children || 0,
                    ChildrenAges: room.childrenAges || []
                }));
            };

            const paxRooms = createPaxRooms();

            const searchRequest: SearchRequest = {
                CheckIn: parsedParams.checkIn,
                CheckOut: parsedParams.checkOut,
                HotelCodes: parsedParams.hotelCode || '',
                NoOfRooms: parsedParams.rooms.length,
                PaxRooms: paxRooms,
                ResponseTime: 23,
                IsDetailedResponse: true,
                startPrice: filters.priceRange[0],
                endPrice: filters.priceRange[1],
                starRating: filters.propertyRating.length > 0
                    ? filters.propertyRating[0].split(' ')[0] + '.0'
                    : undefined,
                Filters: {
                    Refundable: filters.refundable,
                    NoOfRooms: parsedParams.rooms.length,
                    MealType: filters.mealPlan.length > 0 ? filters.mealPlan[0] : "All"
                }
            };

            // Handle selected location from HotelSearch
            if (selectedLocation?.hotelCode) {
                // For hotel type: use hotel_id for HotelCodes, clear city, pass hotel_name to q
                if (selectedLocation.hotelCode) {
                    searchRequest.HotelCodes = selectedLocation.hotelCode;
                }
                if (selectedLocation.hotel_name) {
                    searchRequest.q = selectedLocation.hotel_name;
                }
            } else if (selectedLocation?.city) {
                // For destination type, use the destination data
                if (selectedLocation.city) {
                    searchRequest.city = selectedLocation.city;
                }
                if (selectedLocation.country) {
                    searchRequest.country = selectedLocation.country;
                }
            }

            const results = await searchHotels(searchRequest);

            // Store searchId in Zustand
            if (results?.searchId) {
                setSearchId(results.searchId);
                setStoreSearchParams({
                    ...parsedParams,
                    rooms: parsedParams.rooms.length
                });
            }

            if (results?.HotelResult && results.HotelResult.length > 0) {
                const transformed = results.HotelResult.map((hotel) =>
                    transformHotelResult(hotel, parsedParams.city, parsedParams.country)
                );
                setHotels(transformed);

                // Dynamic max price for filter slider
                const highest = Math.max(...transformed.map(h => h.pricePerNight));
                const roundedMax = Math.ceil(highest / 5000) * 5000;
                if (maxPrice < roundedMax) {
                    setMaxPrice(Math.max(roundedMax, 10000));
                    setFilters(prev => ({ ...prev, priceRange: [0, Math.max(roundedMax, 10000)] }));
                }
            } else {
                setHotels([]);
            }
        } catch (error: any) {
            console.error('Hotel search failed:', error);
            notify('Hotel search failed', error?.message || error?.body?.message || 'Something went wrong. Please try again.');   
            const message = error?.message || error?.body?.message || 'Something went wrong. Please try again.';
            setSearchError(message);
            setHotels([]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (!hasValidParams) return;
        fetchHotels();
    }, [searchParams.toString()]);

    // ─── Client-side filtering + sorting ──────────────────────────────────────
    const filteredHotels = useMemo(() => {
        let results = hotels.filter(
            (h) => h.pricePerNight >= filters.priceRange[0] && h.pricePerNight <= filters.priceRange[1]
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
    }, [hotels, filters, sortBy]);

    const handleBook = (id: string | number) => {
        router.push(`/hotel/${id}`);
    };

    // ─── Re-search: navigate with new params ─────────────────────────────────
    const handleSearch = ({ location, dates, guests }: {
        location: LocationData | null;
        dates: DateRange | undefined;
        guests: GuestCounts;
    }) => {
        if (!location || !dates?.from || !dates?.to) {
            // TODO: Show validation toast
            return;
        }

        setIsLoading(true);

        // Convert room-based structure to URL parameters
        const totalAdults = guests.rooms.reduce((sum, room) => sum + room.adults, 0);
        const totalChildren = guests.rooms.reduce((sum, room) => sum + room.children, 0);
        const roomsParam = JSON.stringify(guests.rooms);
        
        const paramsArr: Record<string, string> = {
            city: location.city || location.description.split(',')[0].trim(),
            country: location.country || '',
            checkIn: dates.from.toISOString().split('T')[0],
            checkOut: dates.to.toISOString().split('T')[0],
            adults: String(totalAdults),
            children: String(totalChildren),
            rooms: String(guests.rooms.length),
            roomsData: roomsParam,
        };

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
    };


    // ─── SEARCH-FIRST VIEW (no valid params) ──────────────────────────────────
    if (!hasValidParams) {
        return (
            <main className="min-h-screen bg-gray-50">
                <div className="relative bg-gradient-to-br from-[#0A0A0A] via-[#1A1A1A] to-[#2A2A2A]">
                    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 flex flex-col items-center">
                        <div className="text-center mb-10 sm:mb-12">
                            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-medium px-4 py-1.5 rounded-full mb-6">
                                <Building2 size={14} />
                                Hotel Search
                            </div>
                            <h1 className="text-white font-bold leading-tight drop-shadow-lg
                                text-3xl sm:text-4xl md:text-5xl
                                max-w-xl md:max-w-3xl mx-auto">
                                Find Your Perfect Stay
                            </h1>
                            <p className="mt-4 text-white/70
                                text-sm sm:text-base
                                max-w-md md:max-w-xl mx-auto">
                                Search for hotels by destination, dates, and guests to find the best deals
                            </p>
                        </div>

                        <div className="w-full max-w-5xl xl:max-w-6xl">
                            <div className="bg-white/95 backdrop-blur-lg rounded-3xl 
                                shadow-[0_30px_70px_-15px_rgba(0,0,0,0.3)]
                                p-5 sm:p-6 md:p-8 transition-all">
                                <HotelSearch
                                    onSearch={handleSearch}
                                    buttonText="Search Hotels"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        );
    }

    // ─── RESULTS VIEW (valid params) ──────────────────────────────────────────
    return (
        <main className="min-h-screen bg-gray-50">
            {/* ───────── Compact Search Header ───────── */}
            <div className="relative z-30 bg-gradient-to-br from-[#0A0A0A] via-[#1A1A1A] to-[#2A2A2A]">
                <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col items-center">

                    <div className="text-center mb-6">
                        <h1 className="text-white font-bold text-xl sm:text-2xl md:text-3xl">
                            Hotels in {parsedParams.city}
                        </h1>
                        <p className="mt-1 text-white/60 text-sm">
                            {parsedParams.checkIn} → {parsedParams.checkOut} · {parsedParams.adults} adult{parsedParams.adults !== 1 ? 's' : ''}
                            {parsedParams.children > 0 ? `, ${parsedParams.children} children` : ''}
                        </p>
                    </div>

                    <div className="w-full max-w-5xl xl:max-w-6xl">
                        <div className="bg-white/95 backdrop-blur-lg rounded-2xl 
                            shadow-[0_20px_50px_-15px_rgba(0,0,0,0.3)]
                            p-4 sm:p-5 transition-all">
                            <HotelSearch
                                onSearch={({ location, dates, guests }) => {
                                    if (!location || !dates?.from || !dates?.to) return;
                                    // Convert room-based structure to URL parameters
                                    const totalAdults = guests.rooms.reduce((sum, room) => sum + room.adults, 0);
                                    const totalChildren = guests.rooms.reduce((sum, room) => sum + room.children, 0);
                                    const roomsParam = JSON.stringify(guests.rooms);
                                    
                                    const paramsArr: Record<string, string> = {
                                        city: location.city || location.description.split(',')[0].trim(),
                                        country: location.country || '',
                                        checkIn: dates.from.toISOString().split('T')[0],
                                        checkOut: dates.to.toISOString().split('T')[0],
                                        adults: String(totalAdults),
                                        children: String(totalChildren),
                                        rooms: String(guests.rooms.length),
                                        roomsData: roomsParam,
                                    };

                                    if (totalChildren > 0) {
                                        const allChildrenAges: number[] = [];
                                        guests.rooms.forEach(room => {
                                            allChildrenAges.push(...room.childrenAges);
                                        });
                                        paramsArr.childrenAges = allChildrenAges.join(',');
                                    }

                                    const params = new URLSearchParams(paramsArr);
                                    router.push(`/hotel?${params.toString()}`);
                                }}
                                location={selectedLocation}
                                onLocationChange={setSelectedLocation}
                                dates={dates}
                                onDatesChange={setDates}
                                guests={guests}
                                onGuestsChange={setGuests}
                                buttonText="Update Search"
                                loadingText="Searching..."
                                isLoading={isLoading}

                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* ───────── Results Section ───────── */}
            <div className="container pt-4 pb-4 md:pt-[30px] md:pb-[30px]">
                {/* Top bar */}
                <div className="flex items-center justify-between mb-5">
                    <div>
                        {searchError ? (
                            <p className="text-sm text-red-500 font-medium">{searchError}</p>
                        ) : (
                            <p className="text-sm text-gray-600">
                                {isLoading ? (
                                    <span className="text-gray-400">Searching hotels...</span>
                                ) : (
                                    <>
                                        <span className="font-semibold text-gray-900">
                                            {filteredHotels.length}
                                        </span>{" "}
                                        properties found in {parsedParams.city}
                                    </>
                                )}
                            </p>
                        )}
                    </div>

                    {/* Sort dropdown */}
                    <div className="relative">
                        <Button
                            onClick={() => setSortOpen((v) => !v)}
                            size="md"
                            icon={<ArrowDownUp size={16} />}
                            className="!flex !items-center !gap-2 !border !border-gray-200 !bg-white !rounded-lg !px-3 !py-2 !text-sm !font-medium !text-gray-700 hover:!border-gray-400 transition-colors"
                        >
                            Sort
                        </Button>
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
                                            className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer ${sortBy === opt.value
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

                {/* Error state */}
                {searchError && !isLoading && (
                    <ErrorBanner message={searchError} onRetry={fetchHotels} />
                )}

                {/* Results layout */}
                {!searchError && (
                    <div className="flex gap-6 items-start">
                        <FilterSidebar
                            filters={filters}
                            onChange={handleFilterChange}
                            maxPrice={maxPrice}
                        />
                        <div className="flex-1 min-w-0">
                            <HotelGrid hotels={filteredHotels} loading={isLoading} onBook={handleBook} />
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}

// ─── Page Wrapper (Suspense boundary for useSearchParams) ─────────────────────

const HotelsPage = () => {
    return (
        <Suspense fallback={
            <main className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-gray-400">Loading...</div>
            </main>
        }>
            <HotelPageContent />
        </Suspense>
    );
}

export default HotelsPage;
