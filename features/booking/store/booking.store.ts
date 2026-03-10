import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { PreBookRequest, PreBookData } from '../types/prebook.types';
import { HotelRoom, HotelDetailItem } from '@/features/hotel/types/search.types';

interface BookingState {
    hotelDetails: HotelDetailItem | null;
    selectedRoom: HotelRoom | null;
    preBookPayload: PreBookRequest | null;
    preBookResponse: PreBookData | null;
    
    // Actions
    setBookingData: (
        hotelDetails: HotelDetailItem,
        selectedRoom: HotelRoom,
        preBookPayload: PreBookRequest,
        preBookResponse: PreBookData | null
    ) => void;
    clearBookingData: () => void;
}

export const useBookingStore = create<BookingState>()(
    persist(
        (set) => ({
            hotelDetails: null,
            selectedRoom: null,
            preBookPayload: null,
            preBookResponse: null,

            setBookingData: (hotelDetails, selectedRoom, preBookPayload, preBookResponse) =>
                set({ hotelDetails, selectedRoom, preBookPayload, preBookResponse }),

            clearBookingData: () =>
                set({
                    hotelDetails: null,
                    selectedRoom: null,
                    preBookPayload: null,
                    preBookResponse: null,
                }),
        }),
        {
            name: 'booking-storage', // unique name
            storage: createJSONStorage(() => sessionStorage), // using sessionStorage so it clears on new session
        }
    )
);
