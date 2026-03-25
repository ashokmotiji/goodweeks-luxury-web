import { MapPin, Star } from "lucide-react";
import { BookingDetailResponse } from "@/features/booking/types/bookingdetail.types";

interface PropertyOverviewProps {
    data: NonNullable<BookingDetailResponse["data"]>;
}

const PropertyOverview = ({ data }: PropertyOverviewProps) => (
    <>
        {/* Header */}
        <div className="mb-5">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
                {data.HotelInfo?.HotelName ?? data.HotelName}
            </h1>
            <p className="flex items-start gap-1.5 text-sm text-gray-500 mt-1">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-gray-400" />
                {data.HotelInfo?.Address ?? data.AddressLine1}
            </p>
        </div>

        {/* About */}
        <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">About Property</h2>
            <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-sm text-gray-500">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" />
                    {data.City ?? "Mumbai, Maharashtra"}
                </span>
                {data.HotelInfo?.StarRating && (
                    <>
                        <span className="text-gray-300">·</span>
                        <span className="flex items-center gap-1 text-sm font-semibold text-gray-800">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            {data.HotelInfo.StarRating}
                        </span>
                    </>
                )}
            </div>
        </section>
    </>
);

export default PropertyOverview;