import { Booking, BookingStatus, BookingTab } from "@/features/booking/types/hotelbookingcard.types";

// ─── Tab Config ───────────────────────────────────────────────────────────────

export const BOOKING_TABS: BookingTab[] = [
  { label: "Confirmed", value: "confirmed" },
  { label: "Pending", value: "pending" },
  { label: "Cancelled", value: "cancelled" },
];

// ─── CTA label per status ─────────────────────────────────────────────────────

export const CTA_LABEL: Record<BookingStatus, string> = {
  confirmed: "View Details",
  pending: "Book Again",
  cancelled: "Rebook",
};

// ─── Empty State ──────────────────────────────────────────────────────────────

export const EMPTY_STATE_COPY: Record<BookingStatus, { title: string; subtitle: string }> = {
  confirmed: {
    title: "No confirmed bookings",
    subtitle: "When you book a hotel, it will appear here.",
  },
  pending: {
    title: "No pending bookings",
    subtitle: "Your past trips will show up here once completed.",
  },
  cancelled: {
    title: "No cancelled bookings",
    subtitle: "Any cancelled reservations will appear here.",
  },
};

