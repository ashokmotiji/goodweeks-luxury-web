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
    compact?: boolean;
    initialCity?: string;
    initialCountry?: string;
    initialHotelCode?: string;
    initialCheckIn?: string;
    initialCheckOut?: string;
    initialAdults?: number;
    initialChildren?: number;
    initialRooms?: number;
    isLoading?: boolean;
    onSearch?: () => void; // Optional callback for actions before navigate
}

export default function SearchFormWrapper({
    compact = false,
    initialCity = "",
    initialCountry = "",
    initialHotelCode,
    initialCheckIn,
    initialCheckOut,
    initialAdults = 2,
    initialChildren = 0,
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
        infants: 0, // Not used by TBO API currently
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
        params.set("rooms", String(initialRooms)); // Keep rooms parameter if applicable

        if (selectedLocation.hotelCode) {
            params.set("hotelCode", selectedLocation.hotelCode);
            router.push(`/hotel/${selectedLocation.hotelCode}?${params.toString()}`);
        } else {
            params.delete("hotelCode");
            router.push(`/hotel?${params.toString()}`);
        }
    };

    const showLocation = !initialHotelCode;

    return (
        <>
            <div className={`grid grid-cols-1 sm:grid-cols-2 ${compact ? (showLocation ? "lg:grid-cols-4" : "lg:grid-cols-3") + " gap-3 items-end" : "lg:grid-cols-3 gap-4 lg:gap-6 mb-6"}`}>
                {showLocation && (
                    <div className="w-full">
                        <SearchBar
                            onLocationSelect={setSelectedLocation}
                            value={selectedLocation?.city || ""}
                        />
                    </div>
                )}
                <div className="w-full">
                    <p className="text-sm mb-1.5 font-medium">Dates</p>
                    <DateRangePicker
                        value={dates}
                        onChange={setDates}
                        label="Dates"
                        numberOfMonths={2}
                    />
                </div>
                <div className={`w-full ${compact ? "" : "sm:col-span-2 lg:col-span-1"}`}>
                    <GuestSection
                        label="Guests"
                        value={guests}
                        onChange={setGuests}
                    />
                </div>
                {compact && (
                    <Button
                        size="md"
                        className="w-full !rounded-full"
                        icon={<Search size={16} />}
                        onClick={handleSearchClick}
                        disabled={isLoading}
                    >
                        {isLoading ? "Searching..." : "Update Search"}
                    </Button>
                )}
            </div>
            {!compact && (
                <Button
                    size="lg"
                    className="w-full py-4 !rounded-full"
                    icon={<Search size={20} />}
                    onClick={handleSearchClick}
                >
                    Search Hotels
                </Button>
            )}
        </>
    );
}
