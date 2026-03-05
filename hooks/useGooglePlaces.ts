"use client";

import { useState, useCallback } from "react";
import { config } from "@/lib/config";
import { LocationData } from "@/types/common";

type Suggestion = google.maps.places.AutocompletePrediction;

interface UseGooglePlacesOptions {
    apiKey?: string;
}

interface UseGooglePlacesReturn {
    suggestions: Suggestion[];
    isLoaded: boolean;
    handleInputChange: (value: string) => void;
    handleSelect: (placeId: string, description: string) => LocationData | void;
    clearSuggestions: () => void;
}

/**
 * Custom hook that encapsulates all Google Maps Places API logic:
 * - AutocompleteService for location suggestions
 * - PlacesService for geocoding (place details → country/state/city/lat/lng)
 *
 * This keeps the SearchBar component purely presentational and makes
 * the Google Maps logic reusable for flight search or any location picker.
 */
export function useGooglePlaces(
    onLocationSelect?: (location: LocationData) => void,
    options: UseGooglePlacesOptions = {}
): UseGooglePlacesReturn {
    const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
    const [service, setService] =
        useState<google.maps.places.AutocompleteService | null>(null);
    const [placesService, setPlacesService] =
        useState<google.maps.places.PlacesService | null>(null);

    // Check if Google Maps script is loaded
    const isLoaded = typeof window !== "undefined" && !!window.google?.maps?.places;

    const initializeServices = useCallback(() => {
        if (!service && window.google) {
            const autoService = new google.maps.places.AutocompleteService();
            setService(autoService);

            const dummyMap = new google.maps.Map(
                document.createElement("div")
            );
            const placeService = new google.maps.places.PlacesService(dummyMap);
            setPlacesService(placeService);
        }
    }, [service]);

    const handleInputChange = useCallback(
        (value: string) => {
            if (!isLoaded) return;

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
        },
        [isLoaded, service, initializeServices]
    );

    const handleSelect = useCallback(
        (placeId: string, description: string) => {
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
                    onLocationSelect?.(locationData);
                }
            );

            setSuggestions([]);
        },
        [placesService, onLocationSelect]
    );

    const clearSuggestions = useCallback(() => {
        setSuggestions([]);
    }, []);

    return {
        suggestions,
        isLoaded,
        handleInputChange,
        handleSelect,
        clearSuggestions,
    };
}
