"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Wifi,
  Car,
  ArrowUpDown,
  Shirt,
  Luggage,
  Users,
  Dumbbell,
  Waves,
  Utensils,
  Coffee,
  Wind,
  Check,
  type LucideIcon,
} from "lucide-react";
import Button from "@/components/ui/Button";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface HotelCardProps {
  id: string | number;
  name: string;
  location: string;
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  currency?: string;
  imageUrl: string;
  amenities?: string[];
  href?: string;
  onBook?: (id: string | number) => void;
  className?: string;
  latitude?: number;
  longitude?: number;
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

// ─── Amenity Icon Mapper ─────────────────────────────────────────────────────

const getAmenityIcon = (amenity: string): LucideIcon => {
  const lower = amenity.toLowerCase();
  if (lower.includes("wifi") || lower.includes("internet")) return Wifi;
  if (lower.includes("parking") || lower.includes("valet")) return Car;
  if (lower.includes("elevator") || lower.includes("lift")) return ArrowUpDown;
  if (lower.includes("laundry") || lower.includes("washing")) return Shirt;
  if (lower.includes("luggage") || lower.includes("storage")) return Luggage;
  if (lower.includes("meeting") || lower.includes("conference")) return Users;
  if (lower.includes("gym") || lower.includes("fitness")) return Dumbbell;
  if (lower.includes("pool") || lower.includes("swimming")) return Waves;
  if (lower.includes("restaurant") || lower.includes("dining")) return Utensils;
  if (lower.includes("cafe") || lower.includes("coffee")) return Coffee;
  if (lower.includes("ac") || lower.includes("air conditioning") || lower.includes("climate")) return Wind;
  return Check;
};

// ─── Amenity Badge ────────────────────────────────────────────────────────────

const AmenityBadge = ({ label, Icon }: { label: string; Icon: LucideIcon }) => {
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-gray-100 text-gray-600 text-[11px] leading-[15px] font-medium">
      <Icon className="w-3 h-3 flex-shrink-0" />
      <span className="truncate">{label}</span>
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
  currency = "INR",
  imageUrl,
  amenities = ["Concierge", "WiFi", "Bar"],
  onBook,
  className = "",
}: HotelCardProps) => {
  const cardContent = (
    <div
      data-hotel-id={id}
      className={`bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-gray-300 hover:shadow-md transition-all duration-200 group flex flex-col h-full ${className}`}
    >
      {/* Image */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-gray-100 flex-shrink-0">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3 flex-1 flex flex-col">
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

        {/* Amenities - Fixed height container */}
        <div className="flex flex-wrap gap-1.5 mt-2 min-h-[28px]">
          {amenities.slice(0, 3).map((a, i) => {
            const Icon = getAmenityIcon(a);
            return <AmenityBadge key={i} label={a} Icon={Icon} />;
          })}
          {amenities.length > 3 && (
            <span className="inline-flex items-center px-2 py-1 rounded-md bg-gray-100 text-gray-600 text-[11px] leading-[15px] font-medium">
              +{amenities.length}
            </span>
          )}
        </div>

        {/* Price + CTA - Pushed to bottom */}
        <div className="flex items-center justify-between mt-auto pt-3">
          <div>
            <span className="text-base font-bold text-gray-900">
              {currency === 'INR' ? '₹' : currency}{pricePerNight.toLocaleString()}
            </span>
            <span className="text-xs text-gray-400"> total</span>
          </div>
          <Button
            onClick={() => {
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