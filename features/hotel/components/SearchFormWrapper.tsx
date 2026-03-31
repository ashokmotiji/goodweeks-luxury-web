"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import SearchBar from "@/components/search/SearchBar";
import DateRangePicker, { DateRange } from "@/components/form/DateRangePicker";
import GuestSection, { GuestCounts } from "@/components/form/GuestSection";
import Button from "@/components/ui/Button";
import { LocationData } from "@/types/common";
import { useSearchStore } from "@/features/hotel/store/search.store";

interface SearchFormWrapperProps {
    initialDescription?: string;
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

const SearchFormWrapper = ({
    initialDescription = '',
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
}: SearchFormWrapperProps) => {
    const router = useRouter();
    const searchParamsParams = useSearchParams();
    const { setSearchParams } = useSearchStore();

    const [dates, setDates] = useState<DateRange | undefined>(() => {
        if (initialCheckIn && initialCheckOut) {
            return {
                from: new Date(initialCheckIn),
                to: new Date(initialCheckOut),
            };
        }
        return undefined;
    });

    const [guests, setGuests] = useState<GuestCounts>(() => {
        // Try to get detailed room data from URL parameters first
        const roomsDataStr = searchParamsParams.get('roomsData');

        if (roomsDataStr) {
            try {
                const roomsData = JSON.parse(roomsDataStr);
                return { rooms: roomsData };
            } catch (e) {
                console.error('Failed to parse roomsData:', e);
            }
        }

        // Fallback to aggregated data (backward compatibility)
        // Distribute guests evenly across rooms
        const rooms: any[] = [];
        let remainingAdults = initialAdults;
        let remainingChildren = initialChildren;
        let childrenAgeIndex = 0;

        for (let i = 0; i < initialRooms; i++) {
            const adultsInRoom = i === initialRooms - 1 ? remainingAdults : Math.ceil(remainingAdults / (initialRooms - i));
            remainingAdults -= adultsInRoom;

            const childrenInRoom = i === initialRooms - 1 ? remainingChildren : Math.ceil(remainingChildren / (initialRooms - i));
            remainingChildren -= childrenInRoom;

            const childrenAges: number[] = [];
            for (let j = 0; j < childrenInRoom; j++) {
                childrenAges.push(initialChildrenAges[childrenAgeIndex] || 5);
                childrenAgeIndex++;
            }

            rooms.push({
                id: (i + 1).toString(),
                adults: Math.max(1, adultsInRoom), // Ensure at least 1 adult per room
                children: childrenInRoom,
                childrenAges: childrenAges
            });
        }

        return { rooms };
    });

    const [selectedLocation, setSelectedLocation] = useState<LocationData | null>({
        name: "",
        city: initialCity,
        country: initialCountry,
        state: "",
        description: initialDescription,
        hotelCode: initialHotelCode || undefined,
    });

    const handleSearchClick = () => {
        if (!selectedLocation || !dates?.from || !dates?.to) return;

        if (onSearch) onSearch();

        const params = new URLSearchParams(searchParamsParams.toString());
        // Update params with new values
        params.set("name", selectedLocation.name || "");
        params.set("city", selectedLocation.city || selectedLocation.description.split(",")[0].trim());
        params.set("country", selectedLocation.country || "");
        params.set("checkIn", dates.from.toISOString().split("T")[0]);
        params.set("checkOut", dates.to.toISOString().split("T")[0]);

        // Convert room-based structure to URL parameters
        const totalAdults = guests.rooms.reduce((sum, room) => sum + room.adults, 0);
        const totalChildren = guests.rooms.reduce((sum, room) => sum + room.children, 0);
        const roomsParam = JSON.stringify(guests.rooms);

        params.set("adults", String(totalAdults));
        params.set("children", String(totalChildren));
        params.set("rooms", String(guests.rooms.length));
        params.set("roomsData", roomsParam);
        params.set("roomData", roomsParam);


        if (totalChildren > 0) {
            const allChildrenAges: number[] = [];
            guests.rooms.forEach(room => {
                allChildrenAges.push(...room.childrenAges);
            });
            params.set("childrenAges", allChildrenAges.join(","));
        } else {
            params.delete("childrenAges");
        }

        // Update search store with current search params
        setSearchParams({
            name: selectedLocation.name || "",
            city: selectedLocation.city || selectedLocation.description.split(",")[0].trim(),
            country: selectedLocation.country || "",
            checkIn: dates.from.toISOString().split("T")[0],
            checkOut: dates.to.toISOString().split("T")[0],
            adults: totalAdults,
            children: totalChildren,
            childrenAges: totalChildren > 0
                ? guests.rooms.flatMap(room => room.childrenAges)
                : [],
            rooms: guests.rooms.length,
            hotelCode: selectedLocation.hotelCode,
            roomData: guests.rooms,
        });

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
                    label="Rooms & Guests"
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


export default SearchFormWrapper;
