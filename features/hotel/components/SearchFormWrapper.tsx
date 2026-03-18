"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import SearchBar from "@/components/search/SearchBar";
import DateRangePicker, { DateRange } from "@/components/form/DateRangePicker";
import GuestSection, { GuestCounts } from "@/components/form/GuestSection";
import Button from "@/components/ui/Button";
import { LocationData } from "@/types/common";

interface SearchFormWrapperProps {
    initialCity?: string;
    initialCountry?: string;
    initialHotelCode?: string;
    initialCheckIn?: string;
    initialCheckOut?: string;
    initialAdults?: number;
    initialChildren?: number;
    initialChildrenAges?: number[];
    initialRooms?: number;
    isLoading?: boolean;
    onSearch?: () => void; // Optional callback for actions before navigate
}

export default function SearchFormWrapper({
    initialCity = "",
    initialCountry = "",
    initialHotelCode,
    initialCheckIn,
    initialCheckOut,
    initialAdults = 2,
    initialChildren = 0,
    initialChildrenAges = [],
    initialRooms = 1,
    isLoading = false,
    onSearch,
}: SearchFormWrapperProps) {
    const router = useRouter();
    const searchParamsParams = useSearchParams();

    const [dates, setDates] = useState<DateRange | undefined>(() => {
        if (initialCheckIn && initialCheckOut) {
            return {
                from: new Date(initialCheckIn),
                to: new Date(initialCheckOut),
            };
        }
        return undefined;
    });

    const [guests, setGuests] = useState<GuestCounts>({
        adults: initialAdults,
        children: initialChildren,
        infants: 0,
        childrenAges: initialChildrenAges,
    });

    const [selectedLocation, setSelectedLocation] = useState<LocationData | null>({
        city: initialCity,
        country: initialCountry,
        state: "",
        description: initialHotelCode && initialCity ? initialCity : `${initialCity}${initialCountry ? `, ${initialCountry}` : ""}`,
        hotelCode: initialHotelCode || undefined,
    });

    const handleSearchClick = () => {
        if (!selectedLocation || !dates?.from || !dates?.to) return;

        if (onSearch) onSearch();

        const params = new URLSearchParams(searchParamsParams.toString());

        // Update params with new values
        params.set("city", selectedLocation.city || selectedLocation.description.split(",")[0].trim());
        params.set("country", selectedLocation.country || "");
        params.set("checkIn", dates.from.toISOString().split("T")[0]);
        params.set("checkOut", dates.to.toISOString().split("T")[0]);
        params.set("adults", String(guests.adults));
        params.set("children", String(guests.children));
        if (guests.children > 0) {
            params.set("childrenAges", guests.childrenAges.join(","));
        } else {
            params.delete("childrenAges");
        }
        params.set("rooms", String(initialRooms)); // Keep rooms parameter if applicable

        if (selectedLocation.hotelCode) {
            params.set("hotelCode", selectedLocation.hotelCode);
            router.push(`/hotel/${selectedLocation.hotelCode}?${params.toString()}`);
        } else {
            params.delete("hotelCode");
            router.push(`/hotel?${params.toString()}`);
        }
    };


    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end'>
            <div className="w-full">
                <SearchBar
                    onLocationSelect={setSelectedLocation}
                    value={selectedLocation?.description || initialCity}
                />
            </div>
            <div className="w-full">
                <DateRangePicker
                    value={dates}
                    onChange={setDates}
                    label="Dates"
                    numberOfMonths={2}
                />
            </div>
            <div className="w-full">
                <GuestSection
                    label="Guests"
                    value={guests}
                    onChange={setGuests}
                />
            </div>
            <div className="w-full">
                <Button
                    size="md"
                    className="w-full !rounded-full px-4 py-2"
                    icon={<Search size={16} />}
                    onClick={handleSearchClick}
                    disabled={isLoading}
                >
                    {isLoading ? "Searching..." : "Update Search"}
                </Button>
            </div>
        </div>
    );
}
