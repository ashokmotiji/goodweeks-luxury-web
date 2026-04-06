
import Image from "next/image";
import { Hotel } from "./FeaturedHotels";
import { MapPin } from "lucide-react";
import Button from "@/components/ui/Button";
import Link from "next/link";

interface HotelCardProps {
    hotel: Hotel;
}

const HotelCard = ({ hotel }: HotelCardProps) => {
    return (
        <div className="flex flex-col h-full flex-shrink-0 w-full sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)] bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">

            {/* Image */}
            <div className="relative w-full h-56 sm:h-60 lg:h-64 overflow-hidden">
                {hotel.imageUrl ? (
                    <Image
                        src={hotel.imageUrl}
                        alt={hotel.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        loading="lazy"
                    />
                ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                        <div className="text-gray-400 text-center">
                            <div className="text-3xl mb-2">🏨</div>
                            <div className="text-sm">No Image</div>
                        </div>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-1">

                {/* Hotel Name */}
                <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1">
                    {hotel.name}
                </h3>

                {/* Location & Rating */}
                <div className="flex items-center justify-between gap-2 mb-4">

                    {/* Location */}
                    <div className="flex items-center gap-1 text-gray-500 text-sm max-w-[65%]">
                        <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                        <span className="truncate">{hotel.location}</span>
                    </div>

                    {/* Rating + Reviews */}
                    <div className="flex items-center gap-1 text-sm flex-shrink-0">
                        <svg
                            className="w-4 h-4 text-yellow-400"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                        >
                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 
              9.24l-7.19-.61L12 2 9.19 8.63 
              2 9.24l5.46 4.73L5.82 21z" />
                        </svg>

                        <span className="font-medium text-gray-800">
                            {hotel.rating}
                        </span>

                        <span className="text-gray-400">
                            ({hotel.reviews ?? 0})
                        </span>
                    </div>

                </div>

                {/* Price & Button */}
                <div className="mt-auto border-t border-gray-100 pt-4 flex items-center justify-between gap-3">

                    <div>
                        <span className="text-2xl font-bold text-gray-900">
                            {hotel.price.toLocaleString("en-IN", {
                                style: "currency",
                                currency: "INR",
                                maximumFractionDigits: 0,
                            })}
                        </span>
                        <span className="text-sm text-gray-400 ml-1">/ night</span>
                    </div>

                    <Link href={`/hotel/${hotel.id}`}>
                        <Button size="md" className="px-4 py-2 whitespace-nowrap">
                            Book Now
                        </Button>
                    </Link>

                </div>

            </div>
        </div>
    );
};

export default HotelCard;