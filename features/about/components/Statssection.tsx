import StatsCard from "@/features/about/components/Statscard";
import { stats } from "../constants/statssection.constants";

const StatsSection = () => {
  return (
    <section className="w-full bg-gray-100 rounded-xl overflow-hidden">
      {/* Mobile: 2-column grid */}
      <div className="grid grid-cols-2 sm:hidden divide-x divide-y divide-gray-200">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-start justify-center px-5 py-7"
          >
            <span className="text-2xl font-black text-gray-900 tracking-tight leading-none">
              {stat.value}
            </span>
            <span className="mt-1.5 text-sm text-gray-500">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Tablet and up: single row */}
      <div className="hidden sm:flex divide-x divide-gray-200">
        {stats.map((stat) => (
          <StatsCard key={stat.label} value={stat.value} label={stat.label} />
        ))}
      </div>
    </section>
  );
}

export default StatsSection;