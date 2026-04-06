
// ─── Booking Status ───────────────────────────────────────────────────────────

export type BookingStatus = "confirmed" | "completed" | "cancelled";

// ─── Booking Tab Definition ───────────────────────────────────────────────────

export interface BookingTab {
  label: string;
  value: BookingStatus;
  count?: number;
}

// ─── API Response Types ───────────────────────────────────────────────────────

export interface Payment {
  id: number;
  payment_status: string;
  amount: string;
  payment_method: string;
  created_at: string;
}

export interface Refund {
  id: number;
  refund_status: string;
  refund_amount: string;
  created_at: string;
}

export interface ApiBookingItem {
  id: number;
  booking_uuid: string;
  booking_code: string;
  booking_status: string;
  hotel_name: string | null;
  hotel_code: string | null;
  hotel_address: string | null;
  city_name: string | null;
  country_name: string | null;
  star_rating: string | null;
  image_url: string | null;
  check_in: string | null;
  check_out: string | null;
  no_of_rooms: number | null;
  net_amount: string;
  published_price: string | null;
  currency: string;
  tbo_booking_id: string;
  tbo_confirmation_no: string;
  created_at: string;
  payments: Payment[];
  refunds: Refund[];
  adult_count: number;
  child_count: number;
}

export interface BookingsResponse {
  success: boolean;
  message: string;
  data: {
    bookings: ApiBookingItem[];
    pagination: {
      total: number;
      page: number;
      limit: number;
      totalPages: number;
    };
  };
}

export interface BookingsQueryParams {
  page?: number;
  limit?: number;
  status?: string;
  is_test?: boolean;
}

export interface BookingDetailResponse {
  success: boolean;
  message: string;
  data: Booking;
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
  onCancelBooking?: () => void;
    ctaLabel?: string;
  className?: string;
}