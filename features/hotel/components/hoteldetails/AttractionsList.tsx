"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";

export interface AttractionsListProps {
    attractions: { [key: string]: string };
}

const AttractionsList = ({ attractions }: AttractionsListProps) => {
    const entries = Object.entries(attractions);
    if (entries.length === 0) return null;
    const [showAll, setShowAll] = useState(false);
    const visible = showAll ? entries : entries.slice(0, 6);

    return (
        <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {visible.map(([key, value]) => (
                    <div key={key} className="flex items-center gap-2 text-sm text-gray-700 py-1">
                        <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        <span className="text-base text-[#4A5565]">{value}</span>
                    </div>
                ))}
            </div>
            {entries.length > 6 && (
                <button
                    onClick={() => setShowAll(!showAll)}
                    className="mt-3 text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                    {showAll ? 'Show less' : `Show all ${entries.length} Attractions`}
                </button>
            )}
        </div>
    );
};

export default AttractionsList;
