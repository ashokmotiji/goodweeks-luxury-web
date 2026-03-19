"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import SearchBar from "@/components/search/SearchBar";
import GuestSection, { GuestCounts } from "@/components/form/GuestSection";
import DateRangePicker, { DateRange } from "@/components/form/DateRangePicker";
import Button from "./Button";
import { LocationData } from "@/types/common";

interface HotelSearchProps {
  onSearch: (params: {
    location: LocationData | null;
    dates: DateRange | undefined;
    guests: GuestCounts;
  }) => void;
  initialLocation?: string;
  location?: LocationData | null;
  onLocationChange?: (location: LocationData | null) => void;
  dates?: DateRange;
  onDatesChange?: (dates: DateRange) => void;
  guests?: GuestCounts;
  onGuestsChange?: (guests: GuestCounts) => void;
  buttonText?: string;
  loadingText?: string;
  isLoading?: boolean;
  className?: string;
}

const defaultGuests: GuestCounts = { 
  rooms: [
    { id: '1', adults: 1, children: 0, childrenAges: [] }
  ] 
};

const HotelSearch = ({
  onSearch,
  initialLocation = "",
  location: controlledLocation,
  onLocationChange,
  dates: controlledDates,
  onDatesChange,
  guests: controlledGuests,
  onGuestsChange,
  buttonText = "Search Hotels",
  loadingText = "Searching...",
  isLoading = false,
  className = "",
}: HotelSearchProps) => {
  // Internal state for uncontrolled mode
  const [internalLocation, setInternalLocation] = useState<LocationData | null>(
    initialLocation ? { description: initialLocation, city: initialLocation } as LocationData : null
  );
  const [internalDates, setInternalDates] = useState<DateRange | undefined>(undefined);
  const [internalGuests, setInternalGuests] = useState<GuestCounts>(defaultGuests);

  // Use controlled values if provided, otherwise use internal state
  const selectedLocation = controlledLocation !== undefined ? controlledLocation : internalLocation;
  const dates = controlledDates !== undefined ? controlledDates : internalDates;
  const guests = controlledGuests !== undefined ? controlledGuests : internalGuests;

  // State setters that work for both controlled and uncontrolled modes
  const setSelectedLocation = (location: LocationData | null) => {
    if (onLocationChange) {
      onLocationChange(location);
    } else {
      setInternalLocation(location);
    }
  };

  const setDates = (newDates: DateRange) => {
    if (onDatesChange) {
      onDatesChange(newDates);
    } else {
      setInternalDates(newDates);
    }
  };

  const setGuests = (newGuests: GuestCounts) => {
    if (onGuestsChange) {
      onGuestsChange(newGuests);
    } else {
      setInternalGuests(newGuests);
    }
  };

  const handleSearch = () => {
    onSearch({
      location: selectedLocation,
      dates,
      guests,
    });
  };


  return (
    <div className={className}>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mb-6">
        <div className="w-full">
          <SearchBar
            onLocationSelect={setSelectedLocation}
            value={selectedLocation?.description || initialLocation}
          />
        </div>
        <div className="w-full">
          <DateRangePicker
            value={dates}
            onChange={setDates}
            label="Dates"
            placeholder="Check-in → Check-out"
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

      </div>

      <Button
        size="lg"
        className="w-full py-4 !rounded-full"
        icon={<Search size={20} />}
        onClick={handleSearch}
        disabled={isLoading}
      >
        {isLoading ? loadingText : buttonText}
      </Button>
    </div>
  );
};

export default HotelSearch;
