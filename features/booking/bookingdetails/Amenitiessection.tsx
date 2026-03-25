"use client";

import { useState } from "react";
import { Wifi, UtensilsCrossed, Dumbbell, Waves, ParkingCircle, HeadphonesIcon } from "lucide-react";
import { amenityIcon } from "@/features/booking/utils/Booking.utils";

const DEFAULT_AMENITIES = [
    { label: "Free WiFi", icon: Wifi },
    { label: "Restaurant", icon: UtensilsCrossed },
    { label: "Fitness Center", icon: Dumbbell },
    { label: "Infinity Pool", icon: Waves },
    { label: "Free Parking", icon: ParkingCircle },
    { label: "24/7 Concierge", icon: HeadphonesIcon },
];

interface AmenitiesSectionProps {
    amenities: string[];
}

const AmenitiesSection = ({ amenities }: AmenitiesSectionProps) => {
    const [showAll, setShowAll] = useState(false);

    const displayList = amenities.length > 0
        ? (showAll ? amenities : amenities.slice(0, 6)).map(a => ({ label: a, icon: amenityIcon(a) }))
        : DEFAULT_AMENITIES;

    return (
        <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Amenities</h2>
            <div className="grid grid-cols-3 gap-2">
                {displayList.map(({ label, icon: Icon }) => (
                    <div
                        key={label}
                        className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700"
                    >
                        <Icon className="w-4 h-4 text-gray-500 shrink-0" />
                        {label}
                    </div>
                ))}
            </div>
            {amenities.length > 6 && (
                <button
                    onClick={() => setShowAll(v => !v)}
                    className="mt-3 text-sm text-blue-600 hover:underline"
                >
                    {showAll ? "Show fewer" : `+${amenities.length - 6} more amenities`}
                </button>
            )}
        </section>
    );
};

export default AmenitiesSection;