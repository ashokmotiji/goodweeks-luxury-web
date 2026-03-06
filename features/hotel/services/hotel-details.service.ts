import { apiPost } from '@/services/api';
import { HotelDetailsData, HotelDetailsApiResponse } from '@/features/hotel/types/search.types';

/** Fetch hotel details by hotel ID — extracts data from the API envelope */
export async function fetchHotelDetails(hotelId: string): Promise<HotelDetailsData> {
    const response = await apiPost<HotelDetailsApiResponse>('/tbo/hotel-details', {
        HotelId: hotelId,
        Language: 'EN',
    });
    return response.data;
}
