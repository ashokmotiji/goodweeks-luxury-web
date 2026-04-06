"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import GuestSection, { GuestCounts } from "@/components/form/GuestSection";
import DateRangePicker, { DateRange } from "@/components/form/DateRangePicker";
import Button from "./Button";

interface FlightSearchProps {
  dates?: DateRange;
  onDatesChange?: (dates: DateRange) => void;
  guests?: GuestCounts;
  onGuestsChange?: (guests: GuestCounts) => void;
  onSearch?: () => void;
  buttonText?: string;
  isLoading?: boolean;
  disabled?: boolean;
  showComingSoonNotice?: boolean;
  inputClassName?: string;
  className?: string;
}

const defaultGuests: GuestCounts = { 
  rooms: [
    { id: '1', adults: 1, children: 0, childrenAges: [] }
  ] 
};

const FlightSearch = ({
  dates,
  onDatesChange,
  guests: controlledGuests,
  onGuestsChange,
  onSearch,
  buttonText = "Search Flights",
  isLoading = false,
  disabled = true,
  showComingSoonNotice = false,
  inputClassName = "w-full px-4 py-2 rounded-xl border border-gray-300 bg-gray-50 text-gray-400 cursor-not-allowed",
  className = "",
}: FlightSearchProps) => {
  const [internalDates, setInternalDates] = useState<DateRange | undefined>(undefined);
  const [internalGuests, setInternalGuests] = useState<GuestCounts>(defaultGuests);

  // Use controlled values if provided, otherwise use internal state
  const datesValue = dates !== undefined ? dates : internalDates;
  const guestsValue = controlledGuests !== undefined ? controlledGuests : internalGuests;

  const handleDatesChange = (newDates: DateRange) => {
    if (onDatesChange) {
      onDatesChange(newDates);
    } else {
      setInternalDates(newDates);
    }
  };

  const handleGuestsChange = (newGuests: GuestCounts) => {
    if (onGuestsChange) {
      onGuestsChange(newGuests);
    } else {
      setInternalGuests(newGuests);
    }
  };

  const handleSearch = () => {
    if (onSearch && !disabled) {
      onSearch();
    }
  };

  return (
    <div className={className}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6">
        <div className="w-full">
          <label className="text-sm font-semibold block mb-1.5">From</label>
          <input
            type="text"
            placeholder="Departure city"
            className={inputClassName}
            disabled
          />
        </div>
        <div className="w-full">
          <label className="text-sm font-semibold block mb-1.5">To</label>
          <input
            type="text"
            placeholder="Arrival city"
            className={inputClassName}
            disabled
          />
        </div>
        <div className="w-full">
          <DateRangePicker
            value={datesValue}
            onChange={handleDatesChange}
            label="Travel Dates"
            placeholder="Select dates"
            numberOfMonths={2}
          />
        </div>
        <div className="w-full">
          <GuestSection
            label="Passengers"
            value={guestsValue}
            onChange={handleGuestsChange}
          />
        </div>
      </div>
      <Button
        size="lg"
        className={`w-full py-4 !rounded-full ${disabled ? "opacity-60 cursor-not-allowed" : ""}`}
        icon={<Search size={20} />}
        onClick={handleSearch}
        disabled={disabled || isLoading}
      >
        {buttonText}
      </Button>

      {showComingSoonNotice && (
        <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-center">
          <p className="text-sm text-amber-800 font-medium">
            ✈️ Flight booking is coming soon!
          </p>
          <p className="text-xs text-amber-600 mt-1">
            We&apos;re integrating with top airlines to bring you the best flight deals.
          </p>
        </div>
      )}
    </div>
  );
};

export default FlightSearch;
