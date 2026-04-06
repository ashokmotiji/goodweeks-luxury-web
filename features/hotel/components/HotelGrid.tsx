"use client";

import { forwardRef } from "react";
import HotelCard, { HotelCardProps } from "./HotelCard";

interface HotelGridProps {
  hotels: HotelCardProps[];
  loading?: boolean;
  loadingMore?: boolean;
  onBook?: (id: string | number) => void;
  className?: string;
  totalItems?: number;
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────
const HotelCardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-gray-100 animate-pulse">
      <div className="w-full aspect-[4/3] bg-gray-200" />
      <div className="p-3 space-y-2">
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="h-3 bg-gray-200 rounded w-1/2" />
        <div className="flex gap-1">
          <div className="h-5 bg-gray-200 rounded w-16" />
          <div className="h-5 bg-gray-200 rounded w-12" />
          <div className="h-5 bg-gray-200 rounded w-10" />
        </div>
        <div className="flex justify-between items-center pt-1">
          <div className="h-5 bg-gray-200 rounded w-20" />
          <div className="h-7 bg-gray-200 rounded w-20" />
        </div>
      </div>
    </div>
  );
};

// ─── HotelGrid ────────────────────────────────────────────────────────────────

const HotelGrid = forwardRef<HTMLDivElement, HotelGridProps>(
  ({ hotels, loading = false, loadingMore = false, onBook, className = "", totalItems }, ref) => {
    if (loading) {
      return (
        <div
          ref={ref}
          className={`grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 ${className}`}
        >
          {Array.from({ length: 9 }).map((_, i) => (
            <HotelCardSkeleton key={i} />
          ))}
        </div>
      );
    }

    if (hotels.length === 0) {
      return (
        <div ref={ref} className="flex flex-col items-center justify-center py-20 text-center">
          <svg
            className="w-12 h-12 text-gray-300 mb-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            />
          </svg>
          <p className="text-gray-500 font-medium">No hotels found</p>
          <p className="text-gray-400 text-sm mt-1">
            Try adjusting your filters
          </p>
        </div>
      );
    }

    return (
      <div ref={ref} className={className}>
          <div className="flex items-center justify-between mb-4 text-3xl">
            <div>
              <h3>{`${hotels[0]?.location}: ${totalItems} properties found`}</h3>
            </div>
           
          </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {hotels.map((hotel) => (
            <HotelCard key={hotel.id} {...hotel} onBook={onBook} />
          ))}
          {/* Render skeletons in the same grid to fill remaining space */}
          {loadingMore && Array.from({ length: 3 }).map((_, i) => (
            <HotelCardSkeleton key={`skeleton-${i}`} />
          ))}
        </div>
      </div>
    );
  }
);

HotelGrid.displayName = "HotelGrid";

export default HotelGrid;
