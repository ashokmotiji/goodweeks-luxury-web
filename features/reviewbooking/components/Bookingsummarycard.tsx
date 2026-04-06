import React from "react";
import Image from "next/image";
import { BookingSummaryData } from "@/features/reviewbooking/types/reviewbooking.types";
import { formatPrice } from "@/lib/helpers";
import { Star, Loader2 } from "lucide-react";
import Button from "@/components/ui/Button";


interface SummaryRowProps {
  label: string;
  value: string;
  onChangeAction?: () => void;
}

const SummaryRow: React.FC<SummaryRowProps> = ({ label, value, onChangeAction }) => (
  <div className="w-full flex justify-between items-center">
    <div className="inline-flex flex-col justify-start items-start gap-2.5">
      <div className="justify-start text-black text-lg font-semibold font-['Inter']">{label}</div>
      <div className="justify-start text-neutral-950 text-base font-normal font-['Inter']">{value}</div>
    </div>
    {onChangeAction && (
      <button
        onClick={onChangeAction}
        className="px-5 py-0.5 bg-gray-100 rounded-lg outline outline-1 outline-offset-[-1px] outline-gray-200 flex justify-start items-center hover:bg-gray-200 transition"
      >
        <div className="px-3.5 py-2.5 border-b-2 flex justify-center items-center gap-2.5">
          <div className="justify-start text-neutral-950 text-base font-medium font-['Inter'] leading-5">Change</div>
        </div>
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
  onPayNow,
  isPrebooking = false,
}) => {
  const total = priceBreakdown.find((p) => p.isTotal);
  const lineItems = priceBreakdown.filter((p) => !p.isTotal);

  return (
    <div className="w-96 inline-flex flex-col justify-start items-start gap-5 sticky top-6">
      {/* ── Main Card ── */}
      <div className="self-stretch relative bg-white rounded-2xl shadow-[0px_4px_6px_-4px_rgba(0,0,0,0.10)] shadow-lg outline outline-1 outline-offset-[-1px] outline-neutral-200">
        {/* ── Hotel Image ── */}
        <div className="px-4 pt-4">
          <div className="w-full h-44 rounded-lg overflow-hidden relative">
            <Image
              src={imageUrl}
              alt={hotelName}
              fill
              sizes="384px"
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* ── Hotel Name + Rating ── */}
        <div className="px-4 pt-4 pb-3.5">
          <div className="flex justify-between items-end">
            <div className="justify-start text-black text-lg font-bold font-['Montserrat']">{hotelName}</div>
            <div className="h-5 flex justify-start items-center gap-1">
              <div className="w-11 h-5 flex justify-start items-center gap-1">
                <div className="w-4 h-4 relative overflow-hidden">
                  <Star size={14} fill="currentColor" className="text-neutral-950" />
                </div>
                <div className="flex-1 h-5 relative">
                  <div className="left-0 top-[0.50px] absolute justify-start text-neutral-400 text-sm font-normal font-['Inter'] leading-5">{rating.toFixed(1)}</div>
                </div>
              </div>
              <div className="justify-start text-neutral-400 text-sm font-normal font-['Inter'] leading-5">({reviewCount})</div>
            </div>
          </div>
        </div>

        {/* ── Cancellation Note ── */}
        <div className="px-4 pb-4">
          <div className="flex justify-between items-start">
            <div className="justify-start text-black text-sm font-medium font-['Inter']">Free cancellation:</div>
            <div className="w-64 justify-start">
              <span className="text-neutral-400 text-sm font-normal font-['Inter']">{cancellationNote} </span>
              <button className="text-neutral-950 text-sm font-semibold font-['Inter'] underline hover:text-gray-700">
                {cancellationPolicy}
              </button>
            </div>
          </div>
        </div>

        {/* ── Divider ── */}
        <hr className="w-full border-neutral-200" />

        {/* ── Booking Details (Dates, Guests, Rooms) ── */}
        <div className="px-4 py-5 flex flex-col justify-start items-center gap-5">
          <div className="self-stretch flex flex-col justify-start items-center gap-5">
            {/* Dates */}
            <div className="self-stretch flex flex-col justify-start items-center gap-5">
              <SummaryRow
                label="Dates"
                value={`${checkIn} to ${checkOut}`}
              // onChangeAction={onChangeDates}
              />
              <hr className="w-full border-neutral-200" />
            </div>

            {/* Guests */}
            <div className="self-stretch flex flex-col justify-start items-center gap-5">
              <SummaryRow
                label="Guests"
                value={`${guests} guest${guests !== 1 ? "s" : ""}`}
              // onChangeAction={onChangeGuests}
              />
              <hr className="w-full border-neutral-200" />
            </div>

            {/* Rooms */}
            <div className="self-stretch flex flex-col justify-start items-center gap-5">
              <SummaryRow
                label="Rooms"
                value={`${rooms} Room${rooms !== 1 ? "s" : ""}`}
              // onChangeAction={onChangeRooms}
              />
              <hr className="w-full border-neutral-200" />
            </div>
          </div>

          {/* ── Price Details ── */}
          <div className="w-full flex flex-col justify-start items-start gap-2.5">
            <div className="justify-start text-black text-lg font-semibold font-['Inter']">Price Details</div>
            <div className="w-full flex flex-col justify-start items-start gap-3.5">
              <div className="self-stretch border-b border-neutral-200 flex flex-col justify-start items-start gap-3 pb-3">
                {lineItems.map((item, i) => (
                  <div key={i} className="w-full h-6 inline-flex justify-between items-start">
                    <div className="justify-start text-neutral-950 text-base font-normal font-['Inter'] leading-6">{item.label}</div>
                    <div className="justify-start text-neutral-950 text-base font-normal font-['Inter'] leading-6">{formatPrice(item.value, currency)}</div>
                  </div>
                ))}
              </div>
              <div className="self-stretch inline-flex justify-between items-center">
                <div className="justify-start text-neutral-950 text-base font-semibold font-['Inter']">Total</div>
                <div className="justify-start text-neutral-950 text-base font-semibold font-['Inter']">{total ? formatPrice(total.value, currency) : "—"}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Pay Now Button ── */}
      <Button
        size="lg"
        onClick={onPayNow}
        className="self-stretch h-14 bg-neutral-950 hover:bg-neutral-800 rounded-[10px] text-white text-lg font-semibold font-['Inter'] flex items-center justify-center"
        disabled={isPrebooking}
      >
        {isPrebooking && <Loader2 className="w-5 h-5 animate-spin mr-2" />}
        {isPrebooking ? "Processing..." : "Pay Now"}
      </Button>
    </div>
  );
};

export default BookingSummaryCard;