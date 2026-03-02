"use client";

import { useState } from "react";
import { useJsApiLoader } from "@react-google-maps/api";
import { MapPin } from "lucide-react";
import { SearchBarProps, LocationData } from "@/types/page.types";

const libraries: ("places")[] = ["places"];

type Suggestion = google.maps.places.AutocompletePrediction;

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
  apiKey
}: SearchBarProps) => {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: apiKey || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
    libraries,
  });

  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [service, setService] =
    useState<google.maps.places.AutocompleteService | null>(null);
  const [placesService, setPlacesService] =
    useState<google.maps.places.PlacesService | null>(null);

  // Initialize services once script is loaded
  const initializeServices = () => {
    if (!service && window.google) {
      const autoService = new google.maps.places.AutocompleteService();
      setService(autoService);

      const dummyMap = new google.maps.Map(
        document.createElement("div")
      );

      const placeService =
        new google.maps.places.PlacesService(dummyMap);

      setPlacesService(placeService);
    }
  };

  const handleChange = (value: string) => {
    setInput(value);
    onInputChange?.(value);

    if (!isLoaded || disabled) return;

    initializeServices();

    if (!service || !value) {
      setSuggestions([]);
      return;
    }

    service.getPlacePredictions(
      { input: value },
      (predictions) => {
        setSuggestions(predictions || []);
      }
    );
  };

  const handleSelect = (placeId: string, description: string) => {
    if (!placesService) return;

    placesService.getDetails(
      {
        placeId,
        fields: ["address_components", "geometry"],
      },
      (place) => {
        if (!place) return;

        let country = "";
        let state = "";
        let city = "";

        place.address_components?.forEach((component) => {
          const types = component.types;

          if (types.includes("country"))
            country = component.long_name;

          if (types.includes("administrative_area_level_1"))
            state = component.long_name;

          if (
            types.includes("locality") ||
            types.includes("administrative_area_level_2")
          )
            city = component.long_name;
        });

        const lat = place.geometry?.location?.lat();
        const lng = place.geometry?.location?.lng();

        const locationData: LocationData = {
          country,
          state,
          city,
          lat,
          lng,
          description,
          placeId,
        };

        console.log(locationData);
        onLocationSelect?.(locationData);
      }
    );

    setInput(description);
    setSuggestions([]);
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
                  handleSelect(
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