import React from "react";
import Image from "next/image";
import { Calendar, Users, Star, Bed } from "lucide-react";
import { HotelBookingCardProps } from "../types/hotelbookingcard.types";
import { formatDate as formateDate, formatPrice } from "@/lib/helpers";
import Button from "@/components/ui/Button";

const HotelBookingCard: React.FC<HotelBookingCardProps> = ({
  id,
  imageUrl,
  imageAlt,
  hotelName,
  location,
  checkIn,
  checkOut,
  guests,
  roomType,
  rating,
  reviewCount,
  bookingId,
  bookedOn,
  price,
  currency = "INR",
  status,
  priceNote = "Including all tax and fees",
  onViewDetails,
  onCancelBooking,
    ctaLabel = "View Details",
  className = "",
}) => {
  const formattedCheckIn = formateDate(checkIn.toString());
  const formattedCheckOut = formateDate(checkOut.toString());
  const formattedBookedOn = formateDate(bookedOn.toString());
  const formattedPrice = formatPrice(price, currency);

  return (
    <div
      className={`flex items-center gap-5 rounded-2xl border border-gray-200 bg-[#FFFFFF] p-4 shadow-[0_10px_25px_rgba(0,0,0,0.15)] hover:shadow-[0_12px_28px_rgba(0,0,0,0.18)] transition ${className}`}
      style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}
    >

      {/* ── Hotel Image ── */}
      <div className="relative w-[170px] h-[120px] flex-shrink-0 rounded-xl overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={imageAlt ?? hotelName}
            fill
            sizes="170px"
            className="object-cover"
            priority
          />
        ) : (
          <div className="w-full h-full bg-gray-200 flex items-center justify-center">
            <div className="text-gray-400 text-center">
              <div className="text-2xl mb-1">🏨</div>
              <div className="text-xs">No Image</div>
            </div>
          </div>
        )}
      </div>

      {/* ── Card Body ── */}
      <div className="flex flex-1 flex-col justify-between">
        {/* Top row */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900">{hotelName}</h2>
          <p className="text-sm text-gray-500">{location}</p>
        </div>

        {/* Meta pills row */}
        <div className="flex flex-wrap items-center gap-5 text-sm text-gray-600 mt-1">
          <span className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            {formattedCheckIn} – {formattedCheckOut}
          </span>

          <span className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            {guests} Guests
          </span>

          <span className="flex items-center gap-2">
            <Bed className="w-4 h-4" />
            {roomType}
          </span>

          <span className="flex items-center gap-1 text-amber-500">
            <Star className="w-4 h-4" />
            <span className="text-gray-700">
              {rating.toFixed(1)}
              <span className="text-gray-500">({reviewCount})</span>
            </span>
          </span>
        </div>

        {/* Booking meta */}
        <div className="flex gap-8 text-sm text-gray-700 mt-1">
          <span>
            <span className="font-semibold">Booking ID:</span>{" "}
            <span className="text-gray-500">{bookingId}</span>
          </span>

          <span>
            <span className="font-semibold">Booked on:</span>{" "}
            <span className="text-gray-500">{formattedBookedOn}</span>
          </span>
        </div>

        {/* Price row */}
        <div className="flex items-center gap-3 mt-1">
          <span className="text-2xl font-bold text-gray-900">
            {formattedPrice}
          </span>

          <span className="text-sm text-gray-500">
            {priceNote}
          </span>
        </div>
      </div>

      {/* ── CTA Button ── */}
      <div className="flex items-center gap-2">
        {/* {status === "confirmed" && onCancelBooking && (
          <Button
            onClick={onCancelBooking}
            className="bg-red-800 text-red-50 text-sm font-medium px-4 py-3 rounded-xl hover:bg-red-900"
          >
            Cancel Booking
          </Button>
        )} */}
        <Button
          onClick={onViewDetails}
          className="bg-black text-white text-sm font-medium px-6 py-3 rounded-xl hover:bg-gray-800"
        >
          {ctaLabel}
        </Button>
      </div>
    </div>
  );
};

export default HotelBookingCard;