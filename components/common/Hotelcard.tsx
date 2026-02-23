import Image from "next/image";
import { Hotel } from "../sections/Featuredhotels";

interface HotelCardProps {
  hotel: Hotel;
}

export default function HotelCard({ hotel }: HotelCardProps) {
  return (
    <div className="flex-shrink-0 w-full sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)] bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* Image */}
      <div className="relative w-full h-56 sm:h-60 lg:h-64 overflow-hidden">
        <Image
          src={hotel.imageUrl}
          alt={hotel.name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Name */}
        <h3 className="text-lg font-bold text-gray-900 mb-1">{hotel.name}</h3>

        {/* Location & Rating Row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1 text-gray-500 text-sm">
            <svg
              className="w-3.5 h-3.5 flex-shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            <span>{hotel.location}</span>
          </div>

          <div className="flex items-center gap-1 text-sm">
            <svg
              className="w-4 h-4 text-yellow-400 flex-shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            <span className="font-medium text-gray-800">{hotel.rating}</span>
            <span className="text-gray-400">({hotel.reviews} reviews)</span>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">
              ₹{hotel.price.toLocaleString("en-IN")}
            </span>
            <span className="text-sm text-gray-400 ml-1">/ night</span>
          </div>

          <button className="bg-gray-900 hover:bg-gray-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors duration-200 cursor-pointer">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}