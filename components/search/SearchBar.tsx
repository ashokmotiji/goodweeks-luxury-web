"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { MapPin, Hotel, Navigation } from "lucide-react";
import { SearchBarProps } from "@/types/common";
import {
  fetchDiscoverySuggestions,
  type DiscoverySuggestion,
  type DestinationSuggestion,
  type HotelSuggestion,
} from "@/features/hotel/services/discovery.service";

const DEBOUNCE_MS = 400;

const SearchBar = ({
  placeholder = "Where are you going?",
  label = "Location",
  className = "flex flex-col gap-1.5 relative w-full max-w-md",
  inputClassName = "w-full px-4 py-2 rounded-xl border border-black bg-white hover:border-gray-800 focus:border-black transition-all duration-200 text-left shadow-sm",
  suggestionsClassName = "absolute w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-60 overflow-y-auto",
  onLocationSelect,
  onInputChange,
  disabled = false,
  showIcon = true,
  iconPosition = "left",
  value: controlledValue,
}: SearchBarProps & { value?: string }) => {

  const [input, setInput] = useState(controlledValue || "");
  const [suggestions, setSuggestions] = useState<DiscoverySuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Sync controlled value
  useEffect(() => {
    if (controlledValue !== undefined) setInput(controlledValue);
  }, [controlledValue]);

  // Close dropdown outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchSuggestions = useCallback(async (query: string) => {

    if (query.length < 2) {
      setSuggestions([]);
      setIsOpen(false);
      return;
    }

    setLoading(true);
    setIsOpen(true);

    try {
      const results = await fetchDiscoverySuggestions(query);
      setSuggestions(results || []);
    } catch {
      setSuggestions([]);
    } finally {
      setLoading(false);
    }

  }, []);

  const handleChange = (value: string) => {

    setInput(value);
    onInputChange?.(value);

    if (disabled) return;

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      fetchSuggestions(value);
    }, DEBOUNCE_MS);

  };

  const handleSelect = (suggestion: DiscoverySuggestion) => {

    if (suggestion.type === "destination") {

      const dest = suggestion as DestinationSuggestion;

      setInput(dest.name);

      onLocationSelect?.({
        name: dest.name,
        city: dest.city,
        country: dest.country,
        state: dest.state,
        description: dest.name,
      });

    } else {

      const hotel = suggestion as HotelSuggestion;

      setInput(hotel.hotel_name);

      onLocationSelect?.({
        name: hotel.hotel_name,
        city: hotel.city || "",
        country: hotel.country || "",
        state: "",
        description: hotel.hotel_name,
        hotelCode: hotel.hotel_id,
      });

    }

    setSuggestions([]);
    setIsOpen(false);

  };

  const iconClasses = showIcon
    ? iconPosition === "left"
      ? "pl-12"
      : "pr-12"
    : "px-4";

  const finalInputClassName = `${inputClassName} ${iconClasses}`;

  return (
    <div ref={containerRef} className={className}>

      {label && (
        <label className="text-sm font-semibold">
          {label}
        </label>
      )}

      <div className="relative">

        {showIcon && iconPosition === "left" && (
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        )}

        <input
          type="text"
          value={input}
          onChange={(e) => handleChange(e.target.value)}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          disabled={disabled}
          className={finalInputClassName}
        />

        {showIcon && iconPosition === "right" && (
          <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        )}

        {isOpen && (
          <div className={suggestionsClassName}>

            {loading && (
              <div className="px-4 py-3 text-sm text-gray-500">
                Searching locations...
              </div>
            )}

            {!loading && suggestions.length === 0 && (
              <div className="px-4 py-3 text-sm text-gray-500">
                No results found
              </div>
            )}

            {!loading &&
              suggestions.map((suggestion, index) => {

                const isDestination = suggestion.type === "destination";
                const dest = suggestion as DestinationSuggestion;
                const hotel = suggestion as HotelSuggestion;

                return (
                  <div
                    key={`${suggestion.type}-${isDestination ? dest.name : hotel.hotel_id}-${index}`}
                    onClick={() => handleSelect(suggestion)}
                    className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors"
                  >

                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${isDestination
                        ? "bg-blue-50 text-blue-500"
                        : "bg-amber-50 text-amber-500"
                        }`}
                    >
                      {isDestination ? (
                        <Navigation size={14} />
                      ) : (
                        <Hotel size={14} />
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {isDestination ? dest.name : hotel.hotel_name}
                      </p>

                      <p className="text-xs text-gray-500 truncate">
                        {isDestination
                          ? dest.destination_type
                          : `${hotel.star_rating}★ · ${hotel.address}`}
                      </p>
                    </div>

                  </div>
                );

              })}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;