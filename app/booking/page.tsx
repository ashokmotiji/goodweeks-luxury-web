"use client";

import { useMemo, Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import HotelBookingCard from "@/features/booking/components/HotelBookingCard";
import BookingTabs from "@/features/booking/components/BookingTabs";
import { BOOKING_TABS, CTA_LABEL } from "@/features/booking/constants/booking.constants";
import { ApiBookingItem, BookingStatus } from "@/features/booking/types/hotelbookingcard.types";
import EmptyState from "@/features/booking/components/EmptyState";
import { getBookingsList } from "@/features/booking/services/bookingdetail.service";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const isValidTab = (value: string | null): value is BookingStatus =>
  ["confirmed", "pending", "cancelled"].includes(value ?? "");

// ─── Content Component using SearchParams ─────────────────────────────────────

const BookingContent = () => {
  const searchParams = useSearchParams();
  const rawTab = searchParams.get("tab");
  const activeTab: BookingStatus = isValidTab(rawTab) ? rawTab : "confirmed";

  const [bookings, setBookings] = useState<ApiBookingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch bookings from API
  useEffect(() => {
    const fetchBookings = async () => {
      const queryParams = {
        status: activeTab,
        is_test: true,
        page: 1,
        limit: 20,
      }
      try {
        setLoading(true);
        const response = await getBookingsList(queryParams);
        setBookings(response.data.bookings);
        console.log(response);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch bookings');
        setBookings([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [activeTab]);

  // Compute per-tab counts for badge display
  const tabsWithCounts = useMemo(() => {
    return BOOKING_TABS.map((tab) => ({
      ...tab,
      count: bookings.filter((b) => b.booking_status === tab.value).length,
    }));
  }, [bookings]);

  // Filter bookings by active tab
  const filteredBookings = useMemo(
    () => bookings.filter((b) => b.booking_status === activeTab),
    [bookings, activeTab]
  );

  return (
    <>
      {/* ── Sticky Tabs Container ── */}
      <div className="sticky top-0 bg-white z-10 pb-4">
        <BookingTabs tabs={tabsWithCounts} activeTab={activeTab} />
      </div>

      {/* ── Loading State ── */}
      {loading && (
        <div className="flex justify-center items-center py-12">
          <div className="text-gray-500">Loading bookings...</div>
        </div>
      )}

      {/* ── Error State ── */}
      {error && (
        <div className="flex justify-center items-center py-12">
          <div className="text-red-500">Error: {error}</div>
        </div>
      )}

      {/* ── Scrollable Cards Container ── */}
      <div className="mt-2 space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto w-full">
        {filteredBookings.length === 0 ? (
          <EmptyState status={activeTab} />
        ) : (
          filteredBookings.map((item) => (
              <HotelBookingCard
                key={item.id}
                id={item.id}
                imageUrl={item.image_url || ''}
                imageAlt={item.hotel_name || ''}
                hotelName={item.hotel_name || ''}
                location={`${item.city_name || ''}, ${item.country_name || ''}`}
                checkIn={item.check_in || ''}
                checkOut={item.check_out || ''}
                guests={item.no_of_rooms || 1}
                roomType={`${item.no_of_rooms || 1} Room(s)`}
                rating={parseFloat(item.star_rating || '0')}
                reviewCount={0}
                bookingId={item.booking_code}
                bookedOn={item.created_at}
                price={parseFloat(item.net_amount)}
                currency={item.currency}
                status={item.booking_status as BookingStatus}
                ctaLabel={CTA_LABEL[item.booking_status as BookingStatus]}
                onViewDetails={() => console.log(`Action on booking ${item.booking_code}`)}
              />
          ))
        )}
      </div>
    </>
  );
};

// ─── Page ─────────────────────────────────────────────────────────────────────

const BookingPage = () => {
  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      {/* ── Page Header ── */}
      <h1 className="text-3xl font-bold text-gray-900 mb-6 w-full">Bookings</h1>

      <Suspense fallback={
        <div className="w-full flex justify-center py-20">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      }>
        <BookingContent />
      </Suspense>
    </div>
  );
};

export default BookingPage;