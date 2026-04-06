import { apiPost } from '@/services/api';
import { SearchData, SearchRequest, SearchApiResponse } from '@/features/hotel/types/search.types';


/** Search hotels — extracts data from the API envelope */
export async function searchHotels(searchRequest: SearchRequest): Promise<SearchData> {
    const response = await apiPost<SearchApiResponse>('/tbo/search', searchRequest);
    // API returns { success, message, data: { Status, HotelResult[], searchId }, pagination? }
    return {
        ...response.data
    };
}