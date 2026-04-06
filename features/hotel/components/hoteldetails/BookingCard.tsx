"use client";

import { useState } from "react";
import { Calendar, Users } from "lucide-react";
import Button from "@/components/ui/Button";

interface BookingState {
  checkIn: string;
  checkOut: string;
  guests: number;
}

interface PriceBreakdown {
  pricePerNight: number;
  nights: number;
  serviceFee: number;
  taxes: number;
}

interface BookingCardProps {
  hotelName: string;
  pricePerNight: number;
  initialBooking?: Partial<BookingState>;
  onBookingChange?: (booking: BookingState) => void;
  onBookNow?: (booking: BookingState) => void;
  className?: string;
}

const BookingCard = ({
  hotelName,
  pricePerNight,
  initialBooking = {},
  onBookingChange,
  onBookNow,
  className = "border border-gray-200 rounded-2xl p-5 shadow-lg sticky top-4 bg-white"
}: BookingCardProps) => {
  const [booking, setBooking] = useState<BookingState>({
    checkIn: initialBooking.checkIn || "2026-03-01",
    checkOut: initialBooking.checkOut || "2026-03-05",
    guests: initialBooking.guests || 2,
  });

  const nights = 4;
  const subtotal = pricePerNight * nights;
  const serviceFee = 213;
  const taxes = 340;
  const total = subtotal + serviceFee + taxes;

  const handleBookingChange = (newBooking: BookingState) => {
    setBooking(newBooking);
    onBookingChange?.(newBooking);
  };

  const handleBookNow = () => {
    onBookNow?.(booking);
  };

  return (
    <div className={className}>
      {/* Price */}
      <div className="flex items-baseline gap-1 mb-1">
        <span className="text-2xl font-bold text-gray-900">₹{pricePerNight.toLocaleString()}</span>
        <span className="text-gray-500 text-sm">/ night</span>
      </div>
      <p className="text-xs text-gray-500 mb-4">
        {nights} nights • Mar 1 – Mar 5, 2026
      </p>

      {/* Check-in */}
      <div className="mb-3">
        <label className="block text-xs font-semibold text-gray-700 mb-1">Check-in</label>
        <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2.5 bg-white">
          <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <input
            type="date"
            value={booking.checkIn}
            onChange={(e) => handleBookingChange({ ...booking, checkIn: e.target.value })}
            className="text-sm text-gray-700 outline-none bg-transparent w-full"
          />
        </div>
      </div>

      {/* Check-out */}
      <div className="mb-3">
        <label className="block text-xs font-semibold text-gray-700 mb-1">Check-out</label>
        <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2.5 bg-white">
          <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <input
            type="date"
            value={booking.checkOut}
            onChange={(e) => handleBookingChange({ ...booking, checkOut: e.target.value })}
            className="text-sm text-gray-700 outline-none bg-transparent w-full"
          />
        </div>
      </div>

      {/* Guests */}
      <div className="mb-5">
        <label className="block text-xs font-semibold text-gray-700 mb-1">Guests</label>
        <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2.5 bg-white">
          <Users className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <select
            value={booking.guests}
            onChange={(e) => handleBookingChange({ ...booking, guests: Number(e.target.value) })}
            className="text-sm text-gray-700 outline-none bg-transparent w-full"
          >
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>{n} guests</option>
            ))}
          </select>
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="space-y-2 mb-4 border-t border-gray-100 pt-4">
        <div className="flex justify-between text-sm text-gray-600">
          <span>₹{pricePerNight.toLocaleString()} × {nights} nights</span>
          <span>₹{subtotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Service fee</span>
          <span>${serviceFee}</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Taxes</span>
          <span>${taxes}</span>
        </div>
      </div>

      {/* Total */}
      <div className="flex justify-between items-center font-bold text-gray-900 border-t border-gray-200 pt-3 mb-4">
        <span>Total</span>
        <span>₹{total.toLocaleString()}</span>
      </div>

      {/* Book Button */}
      <Button
        onClick={handleBookNow}
        size="md"
        className="!w-full !bg-gray-900 hover:!bg-gray-700 !text-white !font-semibold !py-3 !rounded-xl transition-colors !text-sm !tracking-wide"
      >
        Book Now
      </Button>
      <p className="text-center text-xs text-gray-400 mt-2">You won't be charged yet</p>
    </div>
  );
};

export default BookingCard;
