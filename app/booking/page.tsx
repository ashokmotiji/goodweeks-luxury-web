"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import HotelBookingCard from "@/features/booking/components/HotelBookingCard";
import BookingTabs from "@/features/booking/components/BookingTabs";
import { BOOKING_TABS, MOCK_BOOKINGS, CTA_LABEL, EMPTY_STATE_COPY } from "@/features/booking/constants/booking.constants";
import { BookingStatus } from "@/features/booking/types/hotelbookingcard.types";
import EmptyState from "@/features/booking/components/EmptyState";


// ─── Helpers ──────────────────────────────────────────────────────────────────

const isValidTab = (value: string | null): value is BookingStatus =>
  ["upcoming", "completed", "cancelled", "reviews"].includes(value ?? "");

// ─── Page ─────────────────────────────────────────────────────────────────────

const BookingPage = () => {
  const searchParams = useSearchParams();
  const rawTab = searchParams.get("tab");
  const activeTab: BookingStatus = isValidTab(rawTab) ? rawTab : "upcoming";

  // Compute per-tab counts for badge display
  const tabsWithCounts = useMemo(
    () =>
      BOOKING_TABS.map((tab) => ({
        ...tab,
        count: MOCK_BOOKINGS.filter((b) => b.status === tab.value).length,
      })),
    []
  );

  // Filter bookings by active tab
  const filteredBookings = useMemo(
    () => MOCK_BOOKINGS.filter((b) => b.status === activeTab),
    [activeTab]
  );

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      {/* ── Page Header ── */}
      {/* <h1 className="text-3xl font-bold text-gray-900 mb-6">Bookings</h1> */}

      {/* ── Sticky Tabs Container ── */}
      <div className="sticky top-0 bg-white z-10 pb-4">
        <BookingTabs tabs={tabsWithCounts} activeTab={activeTab} />
      </div>

      {/* ── Scrollable Cards Container ── */}
      <div className="mt-2 space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto">
        {filteredBookings.length === 0 ? (
          <EmptyState status={activeTab} />
        ) : (
          filteredBookings.map((item) => (
            <HotelBookingCard
              key={item.id}
              id={item.id}
              imageUrl={item.imageUrl}
              imageAlt={item.imageAlt}
              hotelName={item.hotelName}
              location={item.location}
              checkIn={item.checkIn}
              checkOut={item.checkOut}
              guests={item.guests}
              roomType={item.roomType}
              rating={item.rating}
              reviewCount={item.reviewCount}
              bookingId={item.bookingId}
              bookedOn={item.bookedOn}
              price={item.price}
              currency={item.currency}
              status={item.status}
              ctaLabel={CTA_LABEL[item.status]}
              onViewDetails={() => console.log(`Action on booking ${item.bookingId}`)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default BookingPage;