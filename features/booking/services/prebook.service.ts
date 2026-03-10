import { apiPost } from '@/services/api';
import { PreBookRequest, PreBookApiResponse, PreBookData } from '../types/prebook.types';

/** 
 * PreBook an individual room. Data validation step before creating final order.
 * Currently returns a raw any object, pending the confirmed TBO response schema.
 */
export async function prebookRoom(payload: PreBookRequest): Promise<PreBookData> {
    const response = await apiPost<PreBookApiResponse>('/tbo/prebook', payload);
    return response.data;
}
