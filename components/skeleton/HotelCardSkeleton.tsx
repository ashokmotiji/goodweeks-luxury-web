const HotelCardSkeleton = () => (
  <div className="flex flex-col h-full flex-shrink-0 w-full sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)] bg-white rounded-2xl overflow-hidden border border-gray-100 animate-pulse">
    {/* Image skeleton */}
    <div className="relative w-full h-56 sm:h-60 lg:h-64 overflow-hidden">
      <div className="absolute inset-0 bg-gray-200" />
    </div>

    {/* Content skeleton */}
    <div className="p-4 flex flex-col flex-1">
      {/* Name skeleton */}
      <div className="h-6 w-3/4 bg-gray-200 rounded mb-4" />

      {/* Location & Rating skeleton */}
      <div className="flex items-center justify-between mb-4">
        <div className="h-4 w-20 bg-gray-200 rounded" />
        <div className="h-4 w-12 bg-gray-200 rounded" />
      </div>

      {/* Spacer to push button bottom */}
      <div className="mt-auto border-t border-gray-100 pt-4 flex justify-between items-center">
        <div>
          <div className="h-8 w-20 bg-gray-200 rounded mb-1" />
          <div className="h-4 w-12 bg-gray-200 rounded" />
        </div>

        <div className="h-10 w-24 bg-gray-200 rounded-lg" />
      </div>
    </div>
  </div>
);

export default HotelCardSkeleton;
