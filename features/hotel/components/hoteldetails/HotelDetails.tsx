import React from "react";
import {Hotel} from "lucide-react"

// ─── InfoRow ──────────────────────────────────────────────────────────────────

interface InfoRowProps {
  label: string;
  value: string;
  highlight?: boolean;
  className?: string;
}

const InfoRow = ({ label, value, highlight = false, className = "" }: InfoRowProps) => {
  return (
    <div className={`flex items-center justify-between py-1.5 border-b border-gray-100 last:border-0 ${className}`}>
      <span className="text-sm text-gray-500">{label}</span>
      <span className={`text-sm font-medium ${highlight ? "text-red-500" : "text-gray-800"}`}>
        {value}
      </span>
    </div>
  );
};

// ─── Types ────────────────────────────────────────────────────────────────────

interface HotelInfo {
  bookingRecordId: string;
  hotelCode: string;
  currency: string;
}

interface CancellationPolicy {
  freeCancellationUntil: string;
  lastCancellationDeadline: string;
  chargeAfterDeadline: string;
}

interface RoomAmenities {
  left: string[];
  right: string[];
}

interface BookingValidation {
  panMandatory: string;
  passportMandatory: string;
  corporateBookingAllowed: string;
  sameNameAllowed: string;
  specialCharactersAllowed: string;
  nameLength: string;
  pets: string;
}

interface HotelPolicy {
  checkIn: string;
  checkOut: string;
  minimumCheckInAge: string;
  acceptedId: string;
  cardsAccepted: string;
  cashDebitCards: string;
  pets: string;
}

interface HotelDetailsProps {
  hotelInfo: HotelInfo;
  cancellationPolicy: CancellationPolicy;
  roomAmenities: RoomAmenities;
  bookingValidation: BookingValidation;
  hotelPolicy: HotelPolicy;
  className?: string;
}

// ─── Section Header ───────────────────────────────────────────────────────────

const SectionHeader = ({ icon, label }: { icon: string; label: string }) => (
  <div className="flex items-center gap-2 mb-3">
    <span className="text-base">{icon}</span>
    <span className="text-xs font-bold text-gray-700 uppercase tracking-widest">{label}</span>
  </div>
);

// ─── Main Component ───────────────────────────────────────────────────────────

const HotelDetails = ({
  hotelInfo,
  cancellationPolicy,
  roomAmenities,
  bookingValidation,
  hotelPolicy,
  className = "mt-8",
}: HotelDetailsProps) => {
  return (
    <div className={className}>
      <h2 className="text-xl font-bold text-gray-900 mb-6">Hotel Details</h2>

      {/* Row 1: Hotel Information + Cancellation Policy */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

        {/* Hotel Information */}
        <div>
          <SectionHeader icon="🏨" label="Hotel Information" />
          <div className="border border-gray-200 rounded-xl px-4 py-2">
            <InfoRow label="Booking Record ID" value={hotelInfo.bookingRecordId} />
            <InfoRow label="Hotel Code" value={hotelInfo.hotelCode} />
            <InfoRow label="Currency" value={hotelInfo.currency} />
          </div>
        </div>

        {/* Cancellation Policy */}
        <div>
          <SectionHeader icon="📋" label="Cancellation Policy" />
          <div className="border border-gray-200 rounded-xl px-4 py-2">
            <InfoRow label="Free Cancellation Until" value={cancellationPolicy.freeCancellationUntil} />
            <InfoRow label="Last Cancellation Deadline" value={cancellationPolicy.lastCancellationDeadline} />
            <InfoRow
              label={`Cancellation After ${cancellationPolicy.lastCancellationDeadline}`}
              value={cancellationPolicy.chargeAfterDeadline}
              highlight
            />
          </div>
        </div>
      </div>

      {/* Row 2: Room Amenities — full width */}
      <div className="mb-6">
        <SectionHeader icon="🛏" label="Room Amenities" />
        <div className="grid grid-cols-2 gap-x-8">
          <ul className="space-y-1.5">
            {roomAmenities.left.map((amenity, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />
                {amenity}
              </li>
            ))}
          </ul>
          <ul className="space-y-1.5">
            {roomAmenities.right.map((amenity, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />
                {amenity}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Row 3: Hotel Policy + Booking Validation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Hotel Policy */}
        <div>
          <SectionHeader icon="📍" label="Hotel Policy" />
          <div className="border border-gray-200 rounded-xl px-4 py-2">
            <InfoRow label="Check-in" value={hotelPolicy.checkIn} />
            <InfoRow label="Check-out" value={hotelPolicy.checkOut} />
            <InfoRow label="Minimum Check-in Age" value={hotelPolicy.minimumCheckInAge} />
            <InfoRow label="Accepted ID" value={hotelPolicy.acceptedId} />
            <InfoRow label="Cards Accepted" value={hotelPolicy.cardsAccepted} />
            <InfoRow label="Cash / Debit Cards" value={hotelPolicy.cashDebitCards} highlight />
            <InfoRow label="Pets" value={hotelPolicy.pets} highlight />
          </div>
        </div>

        {/* Booking Validation */}
        <div>
          <SectionHeader icon="✅" label="Booking Validation" />
          <div className="border border-gray-200 rounded-xl px-4 py-2">
            <InfoRow label="PAN Mandatory" value={bookingValidation.panMandatory} />
            <InfoRow label="Passport Mandatory" value={bookingValidation.passportMandatory} />
            <InfoRow label="Corporate Booking Allowed" value={bookingValidation.corporateBookingAllowed} />
            <InfoRow label="Same Name Allowed" value={bookingValidation.sameNameAllowed} />
            <InfoRow label="Special Characters Allowed" value={bookingValidation.specialCharactersAllowed} />
            <InfoRow label="Name Length" value={bookingValidation.nameLength} />
            <InfoRow label="Pets" value={bookingValidation.pets} highlight />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HotelDetails;