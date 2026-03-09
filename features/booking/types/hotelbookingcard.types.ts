
// ─── Booking Status ───────────────────────────────────────────────────────────

export type BookingStatus = "upcoming" | "completed" | "cancelled" | "reviews";

// ─── Booking Tab Definition ───────────────────────────────────────────────────

export interface BookingTab {
  label: string;
  value: BookingStatus;
  count?: number;
}

// ─── Core Booking Entity ──────────────────────────────────────────────────────

export interface Booking {
  id: number;
  imageUrl: string;
  imageAlt?: string;
  hotelName: string;
  location: string;
  checkIn: string; // ISO date string "YYYY-MM-DD"
  checkOut: string;
  guests: number;
  roomType: string;
  rating: number;
  reviewCount: number;
  bookingId: string;
  bookedOn: string; // ISO date string
  price: number;
  currency?: string;
  status: BookingStatus;
}

// ─── HotelBookingCard Props ───────────────────────────────────────────────────

export interface HotelBookingCardProps {
  id: number;
  imageUrl: string;
  imageAlt?: string;
  hotelName: string;
  location: string;
  checkIn: Date | string;
  checkOut: Date | string;
  guests: number;
  roomType: string;
  rating: number;
  reviewCount: number;
  bookingId: string;
  bookedOn: Date | string;
  price: number;
  currency?: string;
  status: BookingStatus;
  priceNote?: string;
  onViewDetails?: () => void;
  ctaLabel?: string;
  className?: string;
}