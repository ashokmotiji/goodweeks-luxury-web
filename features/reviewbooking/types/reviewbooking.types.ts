// ─── Passenger Type ───────────────────────────────────────────────────────────

export type PassengerType = "adult" | "child" | "infant";

// ─── Guest (per room) ─────────────────────────────────────────────────────────

export interface GuestFormValues {
  firstName: string;
  middleName?: string;
  lastName: string;
  passengerType: PassengerType;
  age: string;
  email: string;
  phoneCountryCode: string;
  phone: string;
  panCard: string;
  passportNumber: string;
  passportIssueDate: string;
  passportExpiryDate: string;
  isLeadPassenger: boolean;
}

// ─── Additional Guest ─────────────────────────────────────────────────────────

export interface AdditionalGuest {
  fullName: string;
  age: string;
}

// ─── Full Form State ──────────────────────────────────────────────────────────

export interface ReviewBookingFormValues {
  rooms: GuestFormValues[];
  additionalGuests: AdditionalGuest[];
}

// ─── Price Breakdown Line ─────────────────────────────────────────────────────

export interface PriceBreakdownItem {
  label: string;
  value: number;
  isTotal?: boolean;
}

// ─── Booking Summary Data ─────────────────────────────────────────────────────

export interface BookingSummaryData {
  // imageUrl: strin;
  hotelName: string;
  rating: number;
  reviewCount: number;
  cancellationNote: string;
  cancellationPolicy: string;
  checkIn: string;   // "1-5 Mar 2026"
  checkOut: string;
  guests: number;
  rooms: number;
  currency: string;
  priceBreakdown: PriceBreakdownItem[];
  onChangeDates?: () => void;
  onChangeGuests?: () => void;
  onChangeRooms?: () => void;
  onPayNow?: () => void;
  isPrebooking?: boolean;
}