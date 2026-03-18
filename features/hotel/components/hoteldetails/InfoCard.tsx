"use client";

import { useForm, Controller } from "react-hook-form";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { HotelDetailItem, HotelRoom } from "@/features/hotel/types/search.types";
import { useBookingStore } from "@/features/booking/store/booking.store";
import SingleDatePicker from "@/components/form/SingleDatePicker";

export interface InfoCardProps {
    hotel: HotelDetailItem;
    searchParams: {
        checkIn: string;
        checkOut: string;
        adults: number;
        children: number;
        rooms: number;
    } | null;
    selectedRoom?: HotelRoom | null;
}

interface FormValues {
    checkIn: Date | undefined;
    checkOut: Date | undefined;
}

const InfoCard = ({ hotel, searchParams, selectedRoom }: InfoCardProps) => {
    const router = useRouter();
    const { setBookingData } = useBookingStore();
    // Get nightly rate from selected room or default
    const nightlyRate = selectedRoom ? Math.round(selectedRoom.TotalFare - selectedRoom.TotalTax) : 6500;

    // Parse initial dates from searchParams
    const initialDates = useMemo(() => {
        const checkIn = searchParams?.checkIn ? new Date(searchParams.checkIn) : undefined;
        const checkOut = searchParams?.checkOut ? new Date(searchParams.checkOut) : undefined;
        return { checkIn, checkOut };
    }, [searchParams]);

    const {
        control,
        watch,
        formState: { errors },
    } = useForm<FormValues>({
        defaultValues: {
            checkIn: initialDates.checkIn,
            checkOut: initialDates.checkOut,
        },
        mode: "onChange",
    });

    // Watch values for dynamic calculations
    const checkInDate = watch("checkIn");
    const checkOutDate = watch("checkOut");

    // Calculate nights between check-in and check-out
    const calculateNights = () => {
        if (!checkInDate || !checkOutDate) return 4;
        const diffTime = checkOutDate.getTime() - checkInDate.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays > 0 ? diffDays : 4;
    };



    // Format short date (Mar 1)
    const formatShortDate = (date: Date | undefined) => {
        if (!date) return '';
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    const nights = calculateNights();
    const rooms = searchParams?.rooms || 1;
    const adults = searchParams?.adults || 2;
    const children = searchParams?.children || 0;
    const totalGuests = adults + children;

    // Calculations
    const taxes = Math.round(Number(selectedRoom?.TotalTax)) || 0;
    const total = nightlyRate + taxes;

    // Handle Book Now - Save to store and navigate
    const handleBookNow = () => {
        if (!selectedRoom || !checkInDate || !checkOutDate) return;

        // Construct PreBookRequest payload
        const preBookPayload = {
            BookingCode: selectedRoom.BookingCode,
            hotelCode: String(hotel.HotelCode || hotel.Id),
            checkInTime: "12:00",
            checkOutTime: "11:00",
            checkIn: checkInDate.toISOString().split('T')[0],
            checkOut: checkOutDate.toISOString().split('T')[0],
            noOfRooms: rooms,
        };

        // Save to booking store
        setBookingData(hotel, selectedRoom, preBookPayload, null);

        // Navigate to review booking page
        router.push("/reviewbooking");
    };

    const dateRange = checkInDate && checkOutDate
        ? `${formatShortDate(checkInDate)} — ${formatShortDate(checkOutDate)}`
        : 'Mar 1 — Mar 5, 2026';

    // Get tomorrow's date for check-in min date (can't select past dates)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return (
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 sticky top-6">
            {/* Price Header */}
            <div className="mb-1">
                <span className="text-2xl font-bold text-gray-900">₹{nightlyRate.toLocaleString()}</span>
                <span className="text-gray-500 text-sm">/night</span>
            </div>

            {/* Stay Info */}
            <div className="text-xs text-gray-500 mb-4">
                {nights} nights · {dateRange}
            </div>

            {/* Date Picker Fields */}
            <div className="space-y-3 mb-4">
                {/* Check-in */}
                <Controller
                    name="checkIn"
                    control={control}
                    rules={{
                        required: "Check-in date is required",
                    }}
                    render={({ field }) => (
                        <div>
                            <label className="block text-xs text-gray-500 mb-1.5">Check-in</label>
                            <SingleDatePicker
                                value={field.value}
                                onChange={field.onChange}
                                placeholder="Select check-in date"
                                disabled={{ before: today }}
                            />
                            {errors.checkIn && (
                                <p className="text-xs text-red-500 mt-1">{errors.checkIn.message}</p>
                            )}
                        </div>
                    )}
                />

                {/* Check-out */}
                <Controller
                    name="checkOut"
                    control={control}
                    rules={{
                        required: "Check-out date is required",
                        validate: (value) => {
                            if (!value || !checkInDate) return true;
                            return value > checkInDate || "Check-out must be after check-in";
                        },
                    }}
                    render={({ field }) => (
                        <div>
                            <label className="block text-xs text-gray-500 mb-1.5">Check-out</label>
                            <SingleDatePicker
                                value={field.value}
                                onChange={field.onChange}
                                placeholder="Select check-out date"
                                disabled={{
                                    before: checkInDate
                                        ? new Date(checkInDate.getTime() + 24 * 60 * 60 * 1000)
                                        : today,
                                }}
                            />
                            {errors.checkOut && (
                                <p className="text-xs text-red-500 mt-1">{errors.checkOut.message}</p>
                            )}
                        </div>
                    )}
                />

                {/* Guests */}
                <div className="border border-gray-200 rounded-lg p-3">
                    <label className="block text-xs text-gray-500 mb-1">Guests</label>
                    <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                        <span className="text-sm text-gray-900">{totalGuests} guest{totalGuests !== 1 ? 's' : ''}</span>
                    </div>
                </div>

                {/* Rooms */}
                <div className="border border-gray-200 rounded-lg p-3">
                    <label className="block text-xs text-gray-500 mb-1">Room</label>
                    <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        <span className="text-sm text-gray-900">{rooms} room{rooms !== 1 ? 's' : ''}</span>
                    </div>
                </div>
            </div>

            {/* Price Breakdown */}
            <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between text-gray-600">
                    <span>₹{nightlyRate.toLocaleString()} × {nights} nights</span>
                    <span>₹{nightlyRate.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                    <span>Taxes</span>
                    <span>₹{taxes.toLocaleString()}</span>
                </div>
                <div className="border-t border-gray-200 pt-2 mt-2">
                    <div className="flex justify-between font-semibold text-gray-900">
                        <span>Total</span>
                        <span>₹{total.toLocaleString()}</span>
                    </div>
                </div>
            </div>

            {/* Book Now Button */}
            <button
                onClick={handleBookNow}
                disabled={!selectedRoom || !checkInDate || !checkOutDate}
                className="w-full bg-gray-900 text-white font-medium py-3 rounded-lg hover:bg-gray-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
                Book Now
            </button>
        </div>
    );
};

export default InfoCard;
