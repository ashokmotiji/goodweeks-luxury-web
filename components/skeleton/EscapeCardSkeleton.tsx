const EscapeCardSkeleton = () => (
  <div className="relative rounded-2xl overflow-hidden shrink-0 snap-start w-64 sm:w-72 lg:w-80 h-80 sm:h-96 lg:h-[420px] bg-gray-100 animate-pulse">
    {/* Image skeleton */}
    <div className="absolute inset-0 bg-gray-200" />
    
    {/* Gradient overlay skeleton */}
    <div className="absolute inset-0 bg-gradient-to-t from-gray-300/75 via-gray-200/20 to-transparent" />
    
    {/* Content skeleton */}
    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
      {/* Explore pill skeleton */}
      <div className="mb-3 h-8 w-20 bg-gray-300 rounded-full" />
      
      {/* Title skeleton */}
      <div className="h-8 w-3/4 bg-gray-300 rounded mb-2" />
      
      {/* Address skeleton */}
      <div className="h-4 w-1/2 bg-gray-300 rounded" />
    </div>
  </div>
);

export default EscapeCardSkeleton;
