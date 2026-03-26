"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getBookingDetails, cancelBooking, getCancelBooking } from "@/features/booking/services/bookingdetail.service";
import { BookingDetailResponse } from "@/features/booking/types/bookingdetail.types";

import { calcNights } from "@/features/booking/utils/Booking.utils";
import PropertyOverview    from "@/features/booking/bookingdetails/Propertyoverview";
import AmenitiesSection    from "@/features/booking/bookingdetails/Amenitiessection";
import HotelDetails        from "@/features/booking/bookingdetails/Hoteldetails";
import GuestInfoCard       from "@/features/booking/bookingdetails/Guestinfocard";
import PricingSummaryCard  from "@/features/booking/bookingdetails/Pricingsummarycard";
import CancelBookingDialog from "@/features/booking/bookingdetails/Cancelbookingdialog";
import { FacilitiesGrid } from "@/features/hotel/components/hoteldetails";
import GoogleMap from "@/components/ui/GoogleMap";

// ─── Page ─────────────────────────────────────────────────────────────────────

const BookingDetailsPage = () => {
    const params    = useParams();
    const bookingId = params.id;

    const [bookingDetails, setBookingDetails] = useState<BookingDetailResponse | null>(null);
    const [showCancelDialog, setShowCancelDialog] = useState(false);
    const [isCancelling, setIsCancelling] = useState(false);

    // ── Data fetching ──────────────────────────────────────────────────────────

    const fetchBookingDetails = async () => {
        if (!bookingId || typeof bookingId !== "string") return;
        const response = await getBookingDetails(bookingId);
        setBookingDetails(response);
    };

    useEffect(() => { fetchBookingDetails(); }, [bookingId]);

    // ── Loading state ──────────────────────────────────────────────────────────

    const data = bookingDetails?.data;
    if (!data) return (
        <div className="min-h-screen bg-white flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-gray-200 border-t-gray-800 rounded-full animate-spin" />
        </div>
    );

    // ── Derived values ─────────────────────────────────────────────────────────

    const room     = data.Rooms?.[0];
    const currency = room?.PriceBreakUp?.CurrencyCode || "INR";
    const roomRate = room?.PriceBreakUp?.RoomRate ?? 0;
    const nights   = calcNights(data.CheckInDate, data.CheckOutDate);

    const serviceFee          = Math.round(roomRate * 0.01);
    const cancelChargePct     = room?.CancelPolicies?.[0]?.CancellationCharge ?? 0;
    const cancelChargeAmount  = cancelChargePct > 0
        ? Math.round((data.NetAmount ?? 0) * cancelChargePct / 100)
        : 0;
    const totalPaid           = data.NetAmount ?? 0;
    const refundAmount        = Math.max(0, totalPaid - cancelChargeAmount);

    const isCancelled  = data.HotelBookingStatus?.toLowerCase() === "cancelled";
    const pastDeadline = data.LastCancellationDate
        ? new Date() > new Date(data.LastCancellationDate)
        : false;

    // ── Cancel handler ─────────────────────────────────────────────────────────

    const handleConfirmCancel = async () => {
        if (!bookingId || typeof bookingId !== "string") return;
        try {
            setIsCancelling(true);
            const response = await cancelBooking(bookingId);
            if (response.success) {
                const getCancelResponse = await getCancelBooking({
                    ChangeRequestId: response.data?.ChangeRequestId || "",
                    bookingId: bookingId
                });
                console.log('Get cancel booking response:', getCancelResponse);
                setShowCancelDialog(false);
                await fetchBookingDetails();
            } else {
                console.error("Cancellation failed:", response.message);
            }
        } catch (error) {
            console.error("Error cancelling booking:", error);
        } finally {
            setIsCancelling(false);
        }
    };

    // ── Render ─────────────────────────────────────────────────────────────────

    return (
        <div className="min-h-screen bg-white">

            <CancelBookingDialog
                open={showCancelDialog}
                onClose={() => setShowCancelDialog(false)}
                onConfirm={handleConfirmCancel}
                refundAmount={refundAmount}
                cancellationFee={cancelChargeAmount}
                currency={currency}
                isCancelling={isCancelling}
            />

            <div className="container mt-10 mb-10">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_296px] gap-8 items-start">

                    {/* ─ LEFT COLUMN ─ */}
                    <div>
                        <PropertyOverview data={data} />
                        {/* <AmenitiesSection amenities={room?.Amenities ?? []} /> */}
                        <FacilitiesGrid facilities={room?.Amenities ?? []} />
                        {/* Hotel Location Map */}
                        {data.HotelInfo?.Latitude && data.HotelInfo?.Longitude && (
                            <section className="mb-8 mt-8">
                                <h3 className="text-neutral-950 text-[26px] font-bold mb-5">Location</h3>
                                <GoogleMap
                                    latitude={Number(data.HotelInfo?.Latitude)}
                                    longitude={Number(data.HotelInfo?.Longitude)}
                                    zoom={15}
                                />
                            </section>
                        )}
                        <HotelDetails     data={data} currency={currency} />
                    </div>

                    {/* ─ RIGHT COLUMN (sticky) ─ */}
                    <div className="sticky top-6">
                        <GuestInfoCard
                            guestInfo={data.GuestInfo}
                            checkInDate={data.CheckInDate}
                            checkOutDate={data.CheckOutDate}
                            nights={nights}
                        />
                        <PricingSummaryCard
                            data={data}
                            nights={nights}
                            roomRate={roomRate}
                            serviceFee={serviceFee}
                            totalPaid={totalPaid}
                            cancelChargeAmount={cancelChargeAmount}
                            currency={currency}
                            isCancelled={isCancelled}
                            pastDeadline={pastDeadline}
                            onCancelClick={() => setShowCancelDialog(true)}
                        />
                    </div>

                </div>
            </div>
        </div>
    );
};

export default BookingDetailsPage;