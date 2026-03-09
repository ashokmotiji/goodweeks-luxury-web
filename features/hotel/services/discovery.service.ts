import { apiGet } from '@/services/api';

// ─── Types ───────────────────────────────────────────────────────────────────

export interface HotelSuggestion {
    type: 'hotel';
    hotel_id: string;
    hotel_name: string;
    address: string;
    star_rating: string;
    city: string | null;
    country: string | null;
}

export interface DestinationSuggestion {
    type: 'destination';
    destination_type: string;
    name: string;
    city: string;
    state: string;
    country: string;
}

export type DiscoverySuggestion = HotelSuggestion | DestinationSuggestion;

// ─── Service ─────────────────────────────────────────────────────────────────

/** Search for hotels and destinations via the discovery API */
export async function fetchDiscoverySuggestions(
    query: string
): Promise<DiscoverySuggestion[]> {
    if (!query || query.length < 2) return [];
    return apiGet<DiscoverySuggestion[]>(
        `/tbo/discovery?q=${encodeURIComponent(query)}`,
        { cache: 'no-store' }
    );
}
