"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import BookingSummaryCard from "@/features/reviewbooking/components/Bookingsummarycard";
import GuestInformationForm, { GuestInformationFormRef } from "@/features/reviewbooking/components/GuestInformationForm";
import { BookingSummaryData } from "@/features/reviewbooking/types/reviewbooking.types";
import { useBookingStore } from "@/features/booking/store/booking.store";
import { useSearchStore } from "@/features/hotel/store/search.store";
import { prebookRoom } from "@/features/booking/services/prebook.service";
import { createPaymentOrder, bookHotelRoom } from "@/features/booking/services/booking.service";
import { HotelPassenger, TboBookRequest } from "@/features/booking/types/booking.types";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import Button from "@/components/ui/Button";

// Helper function to dynamically load the Razorpay script
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

type BookingStep = "guest" | "success";

const ReviewBookingPage = () => {
  const router = useRouter();
  const guestFormRef = useRef<GuestInformationFormRef>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [step, setStep] = useState<BookingStep>("guest");
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  // Connect to our global stores
  const { hotelDetails, selectedRoom, preBookPayload, preBookResponse, setBookingData } = useBookingStore();
  const { searchParams } = useSearchStore();

  // Auto-trigger prebook on page load
  useEffect(() => {
    setIsMounted(true);
    if (!hotelDetails || !selectedRoom || !preBookPayload) {
      router.push("/hotel");
      return;
    }

    // Execute prebook automatically
    const autoPreBook = async () => {
      setIsProcessing(true);
      setBookingError(null);
      try {
        const response = await prebookRoom(preBookPayload);

        if (!response || !response.Status || response.Status.Code !== 200) {
          throw new Error(response?.Status?.Description || "Received an invalid response from the booking server.");
        }
        if (!response.bookingRecordId) {
          throw new Error("No booking record ID returned. Cannot proceed with payment.");
        }
        if (!response.HotelResult || response.HotelResult.length === 0 || !response.HotelResult[0].Rooms || response.HotelResult[0].Rooms.length === 0) {
          throw new Error("Missing room pricing details in the server response.");
        }

        setBookingData(hotelDetails, selectedRoom, preBookPayload, response);
      } catch (err: any) {
        console.error("PreBooking Failed:", err);
        setBookingError(err.message || 'Unknown error occurred while locking the room.');
      } finally {
        setIsProcessing(false);
      }
    };

    autoPreBook();
  }, [hotelDetails, selectedRoom, preBookPayload, router, setBookingData]);

  // STEP 2: PAYMENT AND BOOKING LOGIC
  const handleGuestSubmit = async (passengers: HotelPassenger[]) => {
    if (!preBookResponse) return;

    setIsProcessing(true);
    setBookingError(null);

    try {
      const bookingRecordId = preBookResponse.bookingRecordId;
      const currency = preBookResponse.HotelResult[0].Currency;
      const amount = preBookResponse.HotelResult[0].Rooms[0].NetAmount;

      // 1. Create Payment Order via internal API
      const paymentOrder = await createPaymentOrder({
        bookingId: bookingRecordId,
        amount: amount,
        currency: currency
      });

      if (!paymentOrder.success || !paymentOrder.data) {
        throw new Error(paymentOrder.message || "Failed to create payment order.");
      }

      const {
        orderId,
        razorpayKeyId,
        amountInPaise,
      } = paymentOrder.data;

      // 2. Load the Razorpay script dynamically
      const isScriptLoaded = await loadRazorpayScript();
      if (!isScriptLoaded) {
        throw new Error("Failed to load the Razorpay checkout script. Please check your connection.");
      }

      // 3. Initialize Razorpay Checkout
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || razorpayKeyId,
        amount: amountInPaise,
        currency: currency,
        name: "Goodweeks Luxury",
        description: `Booking for ${hotelDetails?.HotelName || "Hotel"}`,
        order_id: orderId,
        handler: async function (response: any) {
          // THIS callback executes ONLY when payment is successfully verified by Razorpay front-end
          console.log("Razorpay Payment Success:", response);

          try {
            setIsProcessing(true);

            // 4. Complete Hotel Booking with TBO
            const bookPayload: TboBookRequest = {
              BookingCode: selectedRoom!.BookingCode,
              GuestNationality: "IN",
              CountryCode: "IN",
              IsVoucherBooking: true,
              NetAmount: amount,
              HotelRoomsDetails: [
                {
                  HotelPassenger: passengers
                }
              ]
            };

            const bookResult = await bookHotelRoom(bookPayload);

            if (!bookResult.success) {
              throw new Error(bookResult.message || "Failed to finalize the booking with the provider after payment.");
            }

            setStep("success");

          } catch (finalErr: any) {
            console.error("Final Booking verification failed:", finalErr);
            setBookingError(finalErr.message || "Payment succeeded but final reservation failed. Our support team will resolve this.");
          } finally {
            setIsProcessing(false);
          }
        },
        prefill: {
          name: `${passengers[0].FirstName} ${passengers[0].LastName}`,
          email: passengers[0].Email,
          contact: passengers[0].Phoneno
        },
        theme: {
          color: "#111827" // Matches our gray-900 luxury branding
        }
      };

      const razorpayInstance = new window.Razorpay(options);

      // Handle when user explicitly closes the modal
      razorpayInstance.on('payment.failed', () => {
        setBookingError(`Payment failed or was cancelled by the user.`);
        setIsProcessing(false);
      });

      // Open the Razorpay Modal widget
      razorpayInstance.open();
      // We don't disable processing yet. It waits until the handler callbacks fire.

    } catch (err: any) {
      console.error("Checkout Flow Failed:", err);
      setBookingError(err.message || "An error occurred preparing the payment flow.");
      setIsProcessing(false);
    }
  };

  if (!isMounted || !hotelDetails || !selectedRoom || !preBookPayload || !searchParams) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-8 w-8 border-4 border-gray-200 border-t-gray-900 rounded-full animate-spin mb-4"></div>
          <p className="text-gray-500 font-medium">Preparing your booking...</p>
        </div>
      </div>
    );
  }

  // Calculate pricing dynamics
  const checkInDate = new Date(preBookPayload.checkIn);
  const checkOutDate = new Date(preBookPayload.checkOut);
  const nights = Math.max(1, Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 3600 * 24)));

  const basePrice = selectedRoom.TotalFare;
  const tax = selectedRoom.TotalTax;
  const total = basePrice + tax;
  const displayCurrency = "INR";

  // Construct the dynamic summary card data
  const dynamicSummaryData: BookingSummaryData = {
    imageUrl: hotelDetails.Image || "",
    hotelName: hotelDetails.HotelName,
    rating: parseInt(hotelDetails.HotelRating) || 0,
    reviewCount: 0,
    cancellationNote: selectedRoom.CancelPolicies && selectedRoom.CancelPolicies.length > 0
      ? `Refundable until ${selectedRoom.CancelPolicies[0].FromDate}`
      : (selectedRoom.IsRefundable ? "Fully Refundable" : "Non-Refundable"),
    cancellationPolicy: "Read policy.",
    checkIn: preBookPayload.checkIn,
    checkOut: preBookPayload.checkOut,
    guests: (searchParams.adults || 2) + (searchParams.children || 0),
    rooms: preBookPayload.noOfRooms,
    currency: displayCurrency,
    priceBreakdown: [
      { label: `Base Fare × ${nights} night${nights > 1 ? 's' : ''}`, value: basePrice },
      { label: "Taxes & Fees", value: tax },
      { label: "Total", value: total, isTotal: true },
    ],
    isPrebooking: false,
  };

  // STEP 3: SUCCESS VIEW
  if (step === "success") {
    return (
      <div className="min-h-screen flex items-center justify-center py-12 px-4">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 max-w-lg w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h2>
          <p className="text-gray-500 mb-8">
            Your stay at <strong>{hotelDetails.HotelName}</strong> is successfully booked.
            We have sent the confirmation details to your email.
          </p>
          <Button onClick={() => router.push("/booking")} size="lg" className="w-full">
            View My Bookings
          </Button>
        </div>
      </div>
    );
  }

  // MAIN VIEW
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto max-w-7xl px-4 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Review your Booking</h1>
        </div>

        {bookingError && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 flex items-start gap-3 text-red-700">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-sm">Booking Error</h4>
              <p className="text-sm mt-0.5">{bookingError}</p>
            </div>
          </div>
        )}

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN: Form Area */}
          <div className="lg:col-span-2 order-2 lg:order-1">
            {isProcessing ? (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-12 text-center">
                <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-gray-600" />
                <h2 className="text-lg font-semibold text-gray-900 mb-2">Preparing your booking...</h2>
                <p className="text-gray-500">Please wait while we lock in your room.</p>
              </div>
            ) : bookingError ? (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                <div className="text-center">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Booking Unavailable</h2>
                  <p className="text-gray-500 mb-6">{bookingError}</p>
                  <Button
                    onClick={() => router.push(`/hotel/${hotelDetails.HotelCode || hotelDetails.Id}`)}
                    size="lg"
                    className="w-full max-w-md"
                  >
                    Return to Hotel
                  </Button>
                </div>
              </div>
            ) : (
              preBookResponse?.ValidationInfo && (
                <GuestInformationForm
                  ref={guestFormRef}
                  validationInfo={preBookResponse.ValidationInfo}
                  adultsCount={searchParams.adults || 2}
                  childrenCount={searchParams.children || 0}
                  onSubmit={handleGuestSubmit}
                  isLoading={isProcessing}
                />
              )
            )}
          </div>

          {/* RIGHT COLUMN: Booking Summary */}
          <div className="lg:col-span-1 order-1 lg:order-2">
            <BookingSummaryCard
              {...dynamicSummaryData}
              onChangeDates={() => router.push(`/hotel/${hotelDetails.HotelCode || hotelDetails.Id}`)}
              onChangeGuests={() => router.push(`/hotel/${hotelDetails.HotelCode || hotelDetails.Id}`)}
              onChangeRooms={() => router.push(`/hotel/${hotelDetails.HotelCode || hotelDetails.Id}`)}
              onPayNow={() => guestFormRef.current?.submit()}
              isPrebooking={isProcessing}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewBookingPage;