"use client";

import { useMemo, Suspense, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import HotelBookingCard from "@/features/booking/components/HotelBookingCard";
import BookingTabs from "@/features/booking/components/BookingTabs";
import { BOOKING_TABS, CTA_LABEL } from "@/features/booking/constants/booking.constants";
import { ApiBookingItem, BookingStatus } from "@/features/booking/types/hotelbookingcard.types";
import EmptyState from "@/features/booking/components/EmptyState";
import { getBookingsList, cancelBooking } from "@/features/booking/services/bookingdetail.service";
import PopupLayout from "@/components/ui/PopupLayout";
import Button from "@/components/ui/Button";
import notify from "@/components/toastnotification/Notify";

// ─── Helpers ──────────────────────────────────────────────────────────────────

const isValidTab = (value: string | null): value is BookingStatus =>
  ["confirmed", "completed", "cancelled"].includes(value ?? "");

// ─── Content Component using SearchParams ─────────────────────────────────────

const BookingContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const rawTab = searchParams.get("tab");
  const activeTab: BookingStatus = isValidTab(rawTab) ? rawTab : "confirmed";

  const [bookings, setBookings] = useState<ApiBookingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cancelPopupOpen, setCancelPopupOpen] = useState(false);
  const [bookingToCancel, setBookingToCancel] = useState<string | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);

  // Fetch bookings from API
  const fetchBookings = async () => {
    const queryParams = {
      status: activeTab,
      is_test: false,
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

  useEffect(() => {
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

  const handleViewDetails = (bookingId: string) => {
    // TODO: Navigate to booking details page
    router.push(`/bookingdetails/${bookingId}`);
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookingToCancel(bookingId);
    setCancelPopupOpen(true);
  };

  const confirmCancelBooking = async () => {
    if (bookingToCancel) {
      try {
        setIsCancelling(true);
        const response = await cancelBooking(bookingToCancel);

        if (response.success) {
          console.log('Booking cancelled successfully:', bookingToCancel);
          // Optionally show success message
          notify('Booking cancelled successfully!', 'success');

          // Call fetchBookings again to get updated data
          await fetchBookings();
        } else {
          console.error('Cancellation failed:', response.message);
          notify(response.message, 'error');
        }
      } catch (error) {
        console.error('Error cancelling booking:', error);
        notify('Error cancelling booking. Please try again.', 'error');
      } finally {
        setIsCancelling(false);
        setCancelPopupOpen(false);
        setBookingToCancel(null);
      }
    } else {
      notify('No booking ID to cancel', 'error');
    }
  };

  const closeCancelPopup = () => {
    setCancelPopupOpen(false);
    setBookingToCancel(null);
  };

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
      <div className="mt-2 w-full" style={{ height: 'calc(100vh - 200px)' }}>
        <div className="h-full overflow-y-auto space-y-4 pr-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
          {filteredBookings.length === 0 ? (
            <EmptyState status={activeTab} />
          ) : (
            filteredBookings.map((item) => {
              const itemGuestCount = (item.adult_count || 0) + (item.child_count || 0);
              return (
                <HotelBookingCard
                  key={item.id}
                  id={item.id}
                  imageUrl={item.image_url || ''}
                  imageAlt={item.hotel_name || ''}
                  hotelName={item.hotel_name || ''}
                  location={`${item.city_name || ''}, ${item.country_name || ''}`}
                  checkIn={item.check_in || ''}
                  checkOut={item.check_out || ''}
                  guests={itemGuestCount}
                  roomType={`${item.no_of_rooms || 1} Room(s)`}
                  rating={parseFloat(item.star_rating || '0')}
                  reviewCount={0}
                  bookingId={item.tbo_booking_id || ''}
                  bookedOn={item.created_at}
                  price={parseFloat(item.net_amount)}
                  currency={item.currency}
                  status={item.booking_status as BookingStatus}
                  ctaLabel={CTA_LABEL[item.booking_status as BookingStatus]}
                  onViewDetails={() => handleViewDetails(item.tbo_booking_id)}
                  onCancelBooking={() => handleCancelBooking(item.tbo_booking_id)}
                />
              );
            })
          )}
        </div>
      </div>

      {/* ── Cancel Booking Popup ── */}
      {cancelPopupOpen && (
        <PopupLayout
          title="Cancel Booking"
          onClose={closeCancelPopup}
          maxWidth="450px"
        >
          <div style={{ fontFamily: "'DM Sans', sans-serif" }}>

            {/* Title & subtitle */}
            <h3 className="text-[15px] leading-[19px] font-medium text-gray-900 mb-1">
              Cancel this booking?
            </h3>
            <p className="text-[13px] leading-[17px] text-gray-500 leading-relaxed mb-4">
              This action is permanent and cannot be undone once confirmed.
            </p>

            {/* Booking ID pill */}
            <div className="flex items-center gap-2 bg-red-50 rounded-lg px-3 py-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" />
              <span className="text-[11px] leading-[15px] font-medium uppercase tracking-wide text-red-900">
                Booking ID
              </span>
              <span className="ml-auto text-[13px] leading-[17px] font-medium text-red-700">
                {bookingToCancel}
              </span>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-100 my-4" />

            {/* Disclaimer */}
            <p className="text-[11px] leading-[15px] text-gray-400 leading-relaxed mb-5">
              Refund eligibility is subject to our cancellation policy and terms & conditions.
            </p>

            {/* Actions */}
            <div className="flex gap-2">
              <Button
                onClick={closeCancelPopup}
                className="flex-1 border border-gray-200 bg-transparent text-gray-500 text-[13px] leading-[17px] font-medium rounded-xl py-2.5 hover:bg-gray-50"
              >
                Keep booking
              </Button>
              <Button
                onClick={confirmCancelBooking}
                disabled={isCancelling}
                className={`flex-[1.4] text-[13px] leading-[17px] font-medium rounded-xl py-2.5 transition-all ${isCancelling
                  ? 'bg-red-600 text-red-100 cursor-not-allowed'
                  : 'bg-red-800 text-red-50 hover:bg-red-900'
                  }`}
              >
                {isCancelling ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Cancelling...
                  </div>
                ) : (
                  'Yes, cancel'
                )}
              </Button>
            </div>
          </div>
        </PopupLayout>
      )}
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