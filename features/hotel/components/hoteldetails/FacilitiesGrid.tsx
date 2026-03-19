"use client";

import { useState } from "react";

export interface FacilitiesGridProps {
    facilities: string[];
}

const FacilitiesGrid = ({ facilities }: FacilitiesGridProps) => {
    const [showAll, setShowAll] = useState(false);
    const visible = showAll ? facilities : facilities.slice(0, 6);

    return (
        <div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {visible.map((fac) => (
                    <div key={fac} className="flex items-center gap-2 text-sm p-4 rounded-lg bg-[#F0F0F0] text-[#4A5565]">
                        <span className="truncate">{fac}</span>
                    </div>
                ))}
            </div>
            {facilities.length > 6 && (
                <button
                    onClick={() => setShowAll(!showAll)}
                    className="mt-3 text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                    {showAll ? 'Show less' : `Show all ${facilities.length} facilities`}
                </button>
            )}
        </div>
    );
};

export default FacilitiesGrid;
