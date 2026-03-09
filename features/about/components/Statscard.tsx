// components/StatsCard.tsx

interface StatsCardProps {
  value: string;
  label: string;
}

const StatsCard = ({ value, label }: StatsCardProps) => {
  return (
    <div className="flex flex-col items-start justify-center px-6 py-8 sm:px-8 sm:py-10 border-r border-gray-200 last:border-r-0 flex-1 min-w-0">
      <span className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 tracking-tight leading-none">
        {value}
      </span>
      <span className="mt-2 text-sm sm:text-base text-gray-500 font-normal whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}

export default StatsCard;