"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { SearchBarProps } from "@/types/common";
import { useGooglePlaces } from "@/hooks/useGooglePlaces";
import { useGoogleMaps } from "@/components/providers/GoogleMapsProvider";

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
  iconPosition = 'left',
}: SearchBarProps) => {
  const { isLoaded } = useGoogleMaps();
  const { suggestions, handleInputChange, handleSelect } = useGooglePlaces(onLocationSelect);

  const [input, setInput] = useState("");

  const handleChange = (value: string) => {
    setInput(value);
    onInputChange?.(value);

    if (!isLoaded || disabled) return;
    handleInputChange(value);
  };

  const onSelect = (placeId: string, description: string) => {
    handleSelect(placeId, description);
    setInput(description);
  };

  if (!isLoaded) return null;

  const iconClasses = showIcon ? (iconPosition === 'left' ? "pl-12" : "pr-12") : "px-4";
  const finalInputClassName = `${inputClassName} ${iconClasses}`;

  return (
    <div className={className}>
      {label && <label className="text-sm font-semibold">{label}</label>}

      <div className="relative">
        {showIcon && iconPosition === 'left' && (
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        )}

        <input
          type="text"
          value={input}
          onChange={(e) => handleChange(e.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          className={finalInputClassName}
        />

        {showIcon && iconPosition === 'right' && (
          <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        )}

        {suggestions.length > 0 && (
          <div className={suggestionsClassName}>
            {suggestions.map((suggestion) => (
              <div
                key={suggestion.place_id}
                onClick={() =>
                  onSelect(
                    suggestion.place_id,
                    suggestion.description
                  )
                }
                className="px-4 py-3 cursor-pointer hover:bg-gray-100 text-sm"
              >
                {suggestion.description}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;