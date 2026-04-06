import { Room } from '@/components/form/GuestSection';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// ─── Types ───────────────────────────────────────────────────────────────────

interface SearchParams {
    name: string;
    city: string;
    country: string;
    checkIn: string;
    checkOut: string;
    adults: number;
    children: number;
    childrenAges: number[];
    rooms: number;
    hotelCode?: string;
    roomData: Room[];
}

interface SearchStoreState {
    /** searchId from the last search API response */
    searchId: number | null;
    /** Last search parameters used */
    searchParams: SearchParams | null;
    /** Selected hotel code for detail page (from discovery or card click) */
    selectedHotelCode: string | null;
}

interface SearchStoreActions {
    setSearchId: (id: number) => void;
    setSearchParams: (params: SearchParams) => void;
    setSelectedHotelCode: (code: string | null) => void;
    clearSearch: () => void;
}

// ─── Store ───────────────────────────────────────────────────────────────────

export const useSearchStore = create<SearchStoreState & SearchStoreActions>()(
    persist(
        (set) => ({
            searchId: null,
            searchParams: null,
            selectedHotelCode: null,

            setSearchId: (id) => set({ searchId: id }),
            setSearchParams: (params) => set({ searchParams: params }),
            setSelectedHotelCode: (code) => set({ selectedHotelCode: code }),
            clearSearch: () => set({ searchId: null, searchParams: null, selectedHotelCode: null }),
        }),
        {
            name: 'goodweeks-search',
            storage: createJSONStorage(() => sessionStorage),
        }
    )
);
