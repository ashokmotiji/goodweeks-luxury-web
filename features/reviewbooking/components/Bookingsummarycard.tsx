import React from "react";
import Image from "next/image";
import { BookingSummaryData } from "@/features/reviewbooking/types/reviewbooking.types";
import { formatPrice } from "@/lib/helpers";
import { Star, Loader2, Shirt } from "lucide-react";
import Button from "@/components/ui/Button";


interface SummaryRowProps {
  label: string;
  value: string;
  onChangeAction?: () => void;
}

const SummaryRow: React.FC<SummaryRowProps> = ({ label, value, onChangeAction }) => (
  <div className="flex items-start justify-between py-3 border-b border-gray-100 last:border-0">
    <div>
      <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">{label}</p>
      <p className="text-sm text-gray-800 font-semibold mt-0.5">{value}</p>
    </div>
    {onChangeAction && (
      <button
        onClick={onChangeAction}
        className="text-xs font-semibold text-gray-700 border border-gray-300 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition flex-shrink-0 ml-4"
      >
        Change
      </button>
    )}
  </div>
);

// ─── Main Component ───────────────────────────────────────────────────────────

const BookingSummaryCard: React.FC<BookingSummaryData> = ({
  imageUrl,
  hotelName,
  rating,
  reviewCount,
  cancellationNote,
  cancellationPolicy,
  checkIn,
  checkOut,
  guests,
  rooms,
  currency,
  priceBreakdown,
  onChangeDates,
  onChangeGuests,
  onChangeRooms,
  onPayNow,
  isPrebooking = false,
}) => {
  const total = priceBreakdown.find((p) => p.isTotal);
  const lineItems = priceBreakdown.filter((p) => !p.isTotal);

  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden sticky top-6">
      {/* ── Hotel Image ── */}
      <div className="relative w-full h-44">
        <Image
          src={imageUrl}
          alt={hotelName}
          fill
          sizes="400px"
          className="object-cover"
          priority
        />
      </div>

      <div className="p-5 space-y-4">
        {/* ── Hotel Name + Rating ── */}
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-bold text-gray-900 leading-tight">{hotelName}</h3>
          <span className="flex items-center gap-1 flex-shrink-0 text-sm text-gray-700 font-medium">
            <Star size={13} fill="currentColor" className="text-amber-400" />
            {rating.toFixed(1)}
            <span className="text-gray-400 font-normal">({reviewCount})</span>
          </span>
        </div>

        {/* ── Cancellation Note ── */}
        <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-2.5 text-xs text-gray-600 leading-relaxed">
          <span className="font-semibold text-green-700">Free cancellation: </span>
          {cancellationNote}{" "}
          <button className="underline font-semibold text-gray-700 hover:text-gray-900">
            {cancellationPolicy}
          </button>
        </div>

        {/* ── Booking Summary Rows ── */}
        <div className="divide-y divide-gray-100">
          <SummaryRow
            label="Dates"
            value={`${checkIn} – ${checkOut}`}
            onChangeAction={onChangeDates}
          />
          <SummaryRow
            label="Guests"
            value={`${guests} guest${guests !== 1 ? "s" : ""}`}
            onChangeAction={onChangeGuests}
          />
          <SummaryRow
            label="Rooms"
            value={`${rooms} Room${rooms !== 1 ? "s" : ""}`}
            onChangeAction={onChangeRooms}
          />
        </div>

        {/* ── Price Breakdown ── */}
        <div>
          <p className="text-sm font-bold text-gray-800 mb-2">Price Details</p>
          <div className="space-y-1.5">
            {lineItems.map((item, i) => (
              <div key={i} className="flex justify-between text-sm text-gray-600">
                <span>{item.label}</span>
                <span>{formatPrice(item.value, currency)}</span>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 mt-3 pt-3 flex justify-between text-sm font-bold text-gray-900">
            <span>Total</span>
            <span>{total ? formatPrice(total.value, currency) : "—"}</span>
          </div>
        </div>

        {/* ── Book Room Button ── */}
        <Button
          size="lg"
          onClick={onPayNow}
          className="w-full flex items-center justify-center gap-2 px-6 py-3"
          disabled={isPrebooking}
        >
          {isPrebooking && <Loader2 className="w-4 h-4 animate-spin" />}
          {isPrebooking ? "Booking Room..." : "Book Room"}
        </Button>
      </div>
    </div>
  );
};

export default BookingSummaryCard;