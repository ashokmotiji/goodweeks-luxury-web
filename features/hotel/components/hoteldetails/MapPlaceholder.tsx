import React from "react";
import { MapPin } from "lucide-react";

interface MapPlaceholderProps {
  location?: string;
  className?: string;
}

const MapPlaceholder = ({ 
  location = "Maldives, Indian Ocean", 
  className = "mt-4 rounded-xl overflow-hidden border border-gray-200 h-52 bg-gray-100 relative flex items-center justify-center" 
}: MapPlaceholderProps) => {
  return (
    <div className={className}>
      {/* Simple static map-like placeholder */}
      <svg
        className="absolute inset-0 w-full h-full opacity-30"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#9ca3af" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        {/* Roads */}
        <line x1="0" y1="100" x2="100%" y2="100" stroke="#d1d5db" strokeWidth="8" />
        <line x1="0" y1="160" x2="100%" y2="160" stroke="#d1d5db" strokeWidth="4" />
        <line x1="200" y1="0" x2="200" y2="100%" stroke="#d1d5db" strokeWidth="6" />
        <line x1="400" y1="0" x2="400" y2="100%" stroke="#d1d5db" strokeWidth="4" />
        {/* Green areas */}
        <rect x="50" y="20" width="80" height="60" fill="#bbf7d0" rx="4" />
        <rect x="300" y="110" width="60" height="40" fill="#bbf7d0" rx="4" />
      </svg>
      {/* Pin */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="bg-white rounded-full p-1.5 shadow-lg border border-gray-200">
          <MapPin className="w-5 h-5 text-gray-800" />
        </div>
        <div className="mt-1.5 bg-white/90 text-xs text-gray-600 px-2 py-0.5 rounded shadow text-center">
          Map view<br />{location}
        </div>
      </div>
    </div>
  );
};

export default MapPlaceholder;
