"use client";

import { useMemo } from "react";
import { GoogleMap, useJsApiLoader, Marker } from "@react-google-maps/api";
import { config } from "@/lib/config";

interface Location {
    lat: number;
    lng: number;
    title?: string;
}

interface GoogleMapProps {
    latitude?: number;
    longitude?: number;
    locations?: Location[];
    zoom?: number;
    className?: string;
}

const mapContainerStyle = {
    width: "100%",
    height: "300px",
    borderRadius: "8px",
};

const defaultCenter = {
    lat: 0,
    lng: 0,
};

const GoogleMapComponent = ({
    latitude,
    longitude,
    locations,
    zoom = 15,
    className = "",
}: GoogleMapProps) => {
    const { isLoaded } = useJsApiLoader({
        googleMapsApiKey: config.googleMapsApiKey || "",
    });

    // Normalize locations array
    const normalizedLocations = useMemo(() => {
        if (locations && locations.length > 0) {
            return locations;
        }
        if (latitude !== undefined && longitude !== undefined) {
            return [{ lat: latitude, lng: longitude, title: "Location" }];
        }
        return [];
    }, [locations, latitude, longitude]);

    // Calculate center based on locations or single point
    const center = useMemo(() => {
        if (normalizedLocations.length === 0) {
            return defaultCenter;
        }
        if (normalizedLocations.length === 1) {
            return {
                lat: normalizedLocations[0].lat,
                lng: normalizedLocations[0].lng,
            };
        }
        // For multiple markers, calculate average center
        const avgLat =
            normalizedLocations.reduce((sum, loc) => sum + loc.lat, 0) /
            normalizedLocations.length;
        const avgLng =
            normalizedLocations.reduce((sum, loc) => sum + loc.lng, 0) /
            normalizedLocations.length;
        return { lat: avgLat, lng: avgLng };
    }, [normalizedLocations]);

    const mapOptions = {
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true,
        zoomControl: true,
    };

    if (!isLoaded) {
        return (
            <div
                className={`w-full h-[300px] rounded-lg bg-gray-200 animate-pulse ${className}`}
            />
        );
    }

    return (
        <div className={className}>
            <GoogleMap
                mapContainerStyle={mapContainerStyle}
                center={center}
                zoom={zoom}
                options={mapOptions}
            >
                {normalizedLocations.map((location, index) => (
                    <Marker
                        key={index}
                        position={{ lat: location.lat, lng: location.lng }}
                        title={location.title || `Location ${index + 1}`}
                    />
                ))}
            </GoogleMap>
        </div>
    );
};

export default GoogleMapComponent;
