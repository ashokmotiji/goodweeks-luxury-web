import { apiGet } from '@/services/api';
import type { 
  BookingsResponse, 
  BookingsQueryParams
} from '@/features/booking/types/hotelbookingcard.types';

export const getBookingsList = async (params: BookingsQueryParams = {}): Promise<BookingsResponse> => {
  const queryParams = new URLSearchParams();
  
  // Add query parameters if they exist
  if (params.page !== undefined) queryParams.append('page', params.page.toString());
  if (params.limit !== undefined) queryParams.append('limit', params.limit.toString());
  if (params.status !== undefined) queryParams.append('status', params.status);
  if (params.is_test !== undefined) queryParams.append('is_test', params.is_test.toString());

  const queryString = queryParams.toString();
  const endpoint = queryString ? `/tbo/list-bookings?${queryString}` : '/tbo/list-bookings';
  
  const response = await apiGet<BookingsResponse>(endpoint);
  return response;
};
