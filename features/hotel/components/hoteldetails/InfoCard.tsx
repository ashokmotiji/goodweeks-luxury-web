"use client";

import { useRouter } from "next/navigation";
import { HotelDetailItem, HotelRoom } from "@/features/hotel/types/search.types";
import { useBookingStore } from "@/features/booking/store/booking.store";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { formatDateForISO } from "@/lib/helpers";
import Button from "@/components/ui/Button";
import { useAuth } from "@/features/auth/store/auth.store";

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
    isLoading?: boolean;
}

const InfoCard = ({ hotel, searchParams, selectedRoom, isLoading }: InfoCardProps) => {
    const router = useRouter();
    const { setBookingData } = useBookingStore();
    const { token, openLoginModal } = useAuthStore();

    // Constants
    const PENDING_BOOKING_KEY = 'pendingBooking';
    const { user } = useAuth();

    // Get nightly rate from selected room or default
    const nightlyRate = selectedRoom ? Math.ceil(selectedRoom.TotalFare - selectedRoom.TotalTax) : 0;

    // Get dates from searchParams
    const checkInDate = searchParams?.checkIn ? new Date(searchParams.checkIn) : null;
    const checkOutDate = searchParams?.checkOut ? new Date(searchParams.checkOut) : null;

    // Calculate nights between check-in and check-out
    const calculateNights = () => {
        if (!checkInDate || !checkOutDate) return 4;
        const diffTime = checkOutDate.getTime() - checkInDate.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays > 0 ? diffDays : 4;
    };

    // Format short date (Mar 1)
    const formatShortDate = (date: Date | null) => {
        if (!date) return '';
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    const nights = calculateNights();
    const rooms = searchParams?.rooms || 1;

    // Calculations
    const taxes = Math.ceil(Number(selectedRoom?.TotalTax)) || 0;
    const total = nightlyRate + taxes;

    // Create booking payload (reused function)
    const createBookingPayload = () => ({
       BookingCode: selectedRoom?.BookingCode || '',
            hotelCode: String(hotel.HotelCode || hotel.Id),
            hotelName: hotel.HotelName,
            hotelAddress: hotel.Address,
            starRating: parseFloat(hotel.HotelRating) || 0,
            imageUrl: hotel.Image,
            checkInTime: hotel.CheckInTime || "12:00",
            checkOutTime: hotel.CheckOutTime || "11:00",
            checkIn: formatDateForISO(checkInDate || new Date()),
            checkOut: formatDateForISO(checkOutDate || new Date()),
            phone: hotel.PhoneNumber || '',
            email: hotel.Email || '',
            website: hotel.HotelWebsiteUrl || '',
            cityName: hotel.CityName || '',
            countryName: hotel.CountryName || '',
            noOfRooms: rooms,
            guestNationality: user?.tbo_country_code || '',
            adult: searchParams?.adults || 0,
            child: searchParams?.children || 0   
    });

    const handleBookNow = () => {
        if (!selectedRoom || !checkInDate || !checkOutDate) return;

        // Check if user is authenticated
        if (!token) {
            // Store booking data for after login
            const preBookPayload = createBookingPayload();

            // Save booking data to store for after login
            setBookingData(hotel, selectedRoom, preBookPayload, null);
            
            // Store flag in localStorage to indicate pending booking
            localStorage.setItem(PENDING_BOOKING_KEY, 'true');

            // Open login modal using auth store
            openLoginModal();
            return;
        }

        // Construct PreBookRequest payload
        const preBookPayload = createBookingPayload();

        // Save to booking store
        setBookingData(hotel, selectedRoom, preBookPayload, null);

        // Navigate to review booking page
        router.push("/reviewbooking");
    };

    const dateRange = checkInDate && checkOutDate
        ? `${formatShortDate(checkInDate)} — ${formatShortDate(checkOutDate)}`
        : 'Mar 1 — Mar 5, 2026';

    // Loading state when selectedRoom is not available or data is being fetched
    if (!selectedRoom || isLoading) {
        return (
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 sticky top-6">
                {/* Skeleton Price */}
                <div className="mb-1">
                    <div className="h-8 w-32 bg-gray-200 rounded animate-pulse"></div>
                </div>
                
                {/* Skeleton Room Name */}
                <div className="h-5 w-48 bg-gray-200 rounded animate-pulse mb-4"></div>
                
                {/* Skeleton Stay Info */}
                <div className="h-4 w-36 bg-gray-200 rounded animate-pulse mb-6"></div>

                {/* Skeleton Price Breakdown */}
                <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                        <div className="h-4 w-32 bg-gray-200 rounded animate-pulse"></div>
                        <div className="h-4 w-20 bg-gray-200 rounded animate-pulse"></div>
                    </div>
                    <div className="flex justify-between">
                        <div className="h-4 w-16 bg-gray-200 rounded animate-pulse"></div>
                        <div className="h-4 w-20 bg-gray-200 rounded animate-pulse"></div>
                    </div>
                    <div className="border-t border-gray-200 pt-3 mt-3">
                        <div className="flex justify-between">
                            <div className="h-5 w-12 bg-gray-200 rounded animate-pulse"></div>
                            <div className="h-5 w-24 bg-gray-200 rounded animate-pulse"></div>
                        </div>
                    </div>
                </div>

                {/* Disabled Book Button */}
                <Button
                    disabled={true}
                    className="w-full text-white font-medium py-3 rounded-lg bg-gray-300 cursor-not-allowed"
                >
                    Select a Room
                </Button>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 sticky top-6">
            {/* Price Header */}
            <div className="mb-1">
                <span className="text-2xl font-bold text-gray-900">₹{nightlyRate.toLocaleString()}</span>
                <span className="text-gray-500 text-sm">/night</span>
            </div>
            <div className="justify-start text-neutral-950 text-base font-medium font-['Inter'] leading-6">{selectedRoom?.Name}</div>
            {/* Stay Info */}
            <div className="text-xs text-gray-500 mb-4">
                {nights} nights · {dateRange}
            </div>

            {/* Price Breakdown */}
            <div className="space-y-2 text-sm mb-4 mt-8">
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
            <Button
                onClick={handleBookNow}
                disabled={!selectedRoom}
                className="w-full text-white font-medium py-3 rounded-lg hover:bg-gray-800 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
                Book Now
            </Button>
        </div>
    );
};

export default InfoCard;
