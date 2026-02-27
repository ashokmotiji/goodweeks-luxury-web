import { apiPost } from '../api';
import { SearchData, SearchRequest } from '@/types/search/search.types';

/** search panel — SSR, always fresh */
// export async function getSearchPanelData(): Promise<SearchData> {
//     return apiPost<SearchData>('/tbo/search', { 
//         revalidate: false 
//     });
// }

/** search hotels with request body */
export async function searchHotels(searchRequest: SearchRequest): Promise<SearchData> {
    return apiPost<SearchData>('/tbo/search', searchRequest);
}