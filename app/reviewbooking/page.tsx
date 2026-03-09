"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import GuestInformationForm from "@/features/reviewbooking/components/Guestinformationform";
import BookingSummaryCard from "@/features/reviewbooking/components/Bookingsummarycard";
import { BookingSummaryData } from "@/features/reviewbooking/types/reviewbooking.types";
import { reviewBookingFormSchema, defaultReviewBookingValues, ReviewBookingFormSchema } from "@/features/reviewbooking/validations/reviewbookingform";

// ─── Mock summary data (replace with real API / props) ────────────────────────

const SUMMARY_DATA: BookingSummaryData = {
  imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
  hotelName: "FabHotel Sunshine Residency",
  rating: 4.9,
  reviewCount: 328,
  cancellationNote: "Full refund if you cancel before 2:00 PM, 28 February.",
  cancellationPolicy: "Read policy.",
  checkIn: "1 Mar 2026",
  checkOut: "5 Mar 2026",
  guests: 2,
  rooms: 2,
  currency: "INR",
  priceBreakdown: [
    { label: "₹6500 × 4 nights", value: 26000 },
    { label: "Service fee", value: 260 },
    { label: "Taxes", value: 260 },
    { label: "Total", value: 25480, isTotal: true },
  ],
};

// ─── Default form values ──────────────────────────────────────────────────────

const DEFAULT_VALUES: ReviewBookingFormSchema = defaultReviewBookingValues;

// ─── Page ─────────────────────────────────────────────────────────────────────

const ReviewBookingPage = () => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(reviewBookingFormSchema as any),
    defaultValues: DEFAULT_VALUES
  });

  const onSubmit = (data: any) => {
    console.log("Booking submitted:", data);
    // TODO: call your payment API here
  };

  return (
    <div className="container mx-auto max-w-6xl px-4 py-10">
      {/* ── Page Title ── */}
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Review your Booking</h1>

      {/* ── Two-column layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">

        {/* ── LEFT: Guest Information Form ── */}
        <GuestInformationForm
          roomIndex={0}
          register={register}
          errors={errors}
          control={control}
          showAdditionalGuests={true}
          additionalGuestCount={1}
        />

        {/* ── RIGHT: Booking Summary ── */}
        <BookingSummaryCard
          {...SUMMARY_DATA}
          onChangeDates={() => console.log("Change dates")}
          onChangeGuests={() => console.log("Change guests")}
          onChangeRooms={() => console.log("Change rooms")}
          onPayNow={handleSubmit(onSubmit)}
        />
      </div>
    </div>
  );
};

export default ReviewBookingPage;