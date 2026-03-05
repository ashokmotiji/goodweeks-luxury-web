"use client";

import { createContext, useContext, ReactNode } from "react";
import { useJsApiLoader } from "@react-google-maps/api";
import { config } from "@/lib/config";

const libraries: ("places")[] = ["places"];

interface GoogleMapsContextValue {
    isLoaded: boolean;
}

const GoogleMapsContext = createContext<GoogleMapsContextValue>({ isLoaded: false });

export function useGoogleMaps() {
    return useContext(GoogleMapsContext);
}

/**
 * Provider that loads the Google Maps script once at the app level.
 * Wrap your layout with this so all SearchBar instances share the same script load.
 */
export default function GoogleMapsProvider({
    children,
    apiKey,
}: {
    children: ReactNode;
    apiKey?: string;
}) {
    const { isLoaded } = useJsApiLoader({
        googleMapsApiKey: apiKey || config.googleMapsApiKey,
        libraries,
    });

    return (
        <GoogleMapsContext.Provider value={{ isLoaded }}>
            {children}
        </GoogleMapsContext.Provider>
    );
}
