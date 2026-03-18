"use client";

import { HotelDetailItem } from "@/features/hotel/types/search.types";

export interface InfoCardProps {
    hotel: HotelDetailItem;
    searchParams: {
        checkIn: string;
        checkOut: string;
        adults: number;
        children: number;
        rooms: number;
    } | null;
    nightlyRate?: number;
}

const InfoCard = ({ hotel, searchParams, nightlyRate = 6500 }: InfoCardProps) => {
    // Calculate nights between check-in and check-out
    const calculateNights = () => {
        if (!searchParams?.checkIn || !searchParams?.checkOut) return 4;
        const checkIn = new Date(searchParams.checkIn);
        const checkOut = new Date(searchParams.checkOut);
        const diffTime = checkOut.getTime() - checkIn.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays > 0 ? diffDays : 4;
    };

    // Format date for display (Mar 1, 2026)
    const formatDate = (dateStr: string) => {
        if (!dateStr) return '';
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    // Format short date (Mar 1)
    const formatShortDate = (dateStr: string) => {
        if (!dateStr) return '';
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    const nights = calculateNights();
    const rooms = searchParams?.rooms || 1;
    const adults = searchParams?.adults || 2;
    const children = searchParams?.children || 0;
    const totalGuests = adults + children;

    // Calculations
    const subtotal = nightlyRate * nights * rooms;
    const serviceFee = Math.round(subtotal * 0.01); // ~1%
    const taxes = Math.round(subtotal * 0.01); // ~1%
    const total = subtotal + serviceFee + taxes;

    const checkInDate = searchParams?.checkIn ? formatDate(searchParams.checkIn) : 'Mar 1, 2026';
    const checkOutDate = searchParams?.checkOut ? formatDate(searchParams.checkOut) : 'Mar 5, 2026';
    const dateRange = searchParams?.checkIn && searchParams?.checkOut
        ? `${formatShortDate(searchParams.checkIn)} — ${formatShortDate(searchParams.checkOut)}`
        : 'Mar 1 — Mar 5, 2026';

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

            {/* Input Fields */}
            <div className="space-y-2 mb-4">
                {/* Check-in */}
                <div className="border border-gray-200 rounded-lg p-3">
                    <label className="block text-xs text-gray-500 mb-1">Check-in</label>
                    <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2" />
                            <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" />
                            <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" />
                            <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" />
                        </svg>
                        <span className="text-sm text-gray-900">{checkInDate}</span>
                    </div>
                </div>

                {/* Check-out */}
                <div className="border border-gray-200 rounded-lg p-3">
                    <label className="block text-xs text-gray-500 mb-1">Check-out</label>
                    <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2" />
                            <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" />
                            <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" />
                            <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" />
                        </svg>
                        <span className="text-sm text-gray-900">{checkOutDate}</span>
                    </div>
                </div>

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
                    <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                    <span>Service fee</span>
                    <span>₹{serviceFee.toLocaleString()}</span>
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
            <button className="w-full bg-gray-900 text-white font-medium py-3 rounded-lg hover:bg-gray-800 transition-colors">
                Book Now
            </button>
        </div>
    );
};

export default InfoCard;
