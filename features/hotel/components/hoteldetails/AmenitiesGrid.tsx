import React from "react";

interface Amenity {
  icon: React.ReactNode;
  label: string;
}

interface AmenitiesGridProps {
  amenities: Amenity[];
  className?: string;
}

const AmenitiesGrid = ({ amenities, className = "grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4" }: AmenitiesGridProps) => {
  return (
    <div className={className}>
      {amenities.map((amenity, i) => (
        <div
          key={i}
          className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700"
        >
          <span className="text-gray-500">{amenity.icon}</span>
          {amenity.label}
        </div>
      ))}
    </div>
  );
};

export default AmenitiesGrid;
