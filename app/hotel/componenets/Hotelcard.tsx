"use client";

import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface HotelCardProps {
  id: string | number;
  name: string;
  location: string;
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  imageUrl: string;
  amenities?: string[];
  href?: string;
  onBook?: (id: string | number) => void;
  className?: string;
}

// ─── Star Rating ──────────────────────────────────────────────────────────────

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex items-center gap-1">
      <svg
        className="w-3.5 h-3.5 text-amber-400 fill-amber-400"
        viewBox="0 0 24 24"
      >
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
      <span className="text-xs font-semibold text-gray-800">{rating}</span>
    </div>
  );
}

// ─── Amenity Badge ────────────────────────────────────────────────────────────

const AmenityBadge = ({ label }: { label: string }) => {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-gray-100 text-gray-600 text-[11px] font-medium">
      {label}
    </span>
  );
}

// ─── HotelCard ────────────────────────────────────────────────────────────────

const HotelCard = ({
  id,
  name,
  location,
  rating,
  reviewCount,
  pricePerNight,
  imageUrl,
  amenities = ["Concierge", "WiFi", "Bar"],
  href,
  onBook,
  className = "",
}: HotelCardProps) => {
  const cardContent = (
    <div
      className={`bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-gray-300 hover:shadow-md transition-all duration-200 group ${className}`}
    >
      {/* Image */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      {/* Info */}
      <div className="p-3">
        {/* Name */}
        <h3 className="text-sm font-semibold text-gray-900 truncate leading-snug">
          {name}
        </h3>

        {/* Location + Rating */}
        <div className="flex items-center justify-between mt-1">
          <div className="flex items-center gap-1 text-gray-500 min-w-0">
            <svg
              className="w-3 h-3 flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span className="text-xs truncate">{location}</span>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            <StarRating rating={rating} />
            <span className="text-xs text-gray-400">({reviewCount})</span>
          </div>
        </div>

        {/* Amenities */}
        {amenities.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {amenities.slice(0, 3).map((a) => (
              <AmenityBadge key={a} label={a} />
            ))}
          </div>
        )}

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-3">
          <div>
            <span className="text-base font-bold text-gray-900">
              ₹{pricePerNight.toLocaleString()}
            </span>
            <span className="text-xs text-gray-400"> / night</span>
          </div>
          <Button
            variant="secondary"
            // size="sm"
            onClick={(e) => {
              e.preventDefault();
              onBook?.(id);
            }}
            className="bg-gray-900 hover:bg-gray-700 active:scale-95 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition-all duration-150"
          >
            Book Now
          </Button>
        </div>
      </div>
    </div>
  );

  // Always wrap with Link for navigation to hotel detail page
  return <Link href={`/hotel/${id}`}>{cardContent}</Link>;
}

export default HotelCard;