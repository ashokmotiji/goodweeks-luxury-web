import { apiGet, apiPost } from '@/services/api';
import type { 
  BookingsResponse, 
  BookingsQueryParams
} from '@/features/booking/types/hotelbookingcard.types';
import type {
  BookingDetailRequest,
  BookingDetailResponse
} from '@/features/booking/types/bookingdetail.types';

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

export const getBookingDetails = async (bookingId: string): Promise<BookingDetailResponse> => {
  const response = await apiPost<BookingDetailResponse>('/tbo/booking-details', { BookingId: bookingId });
  return response;
};

export interface CancelBookingRequest {
  BookingId: string;
  Remarks: string;
  RequestType: "FullRefund" | "PartialRefund" | "NoRefund";
}

export interface CancelBookingResponse {
  success: boolean;
  message: string;
  data?: any;
}

export interface GetCancelBookingRequest {
  ChangeRequestId: string;
  bookingId: string;
}

export const cancelBooking = async (bookingId: string): Promise<CancelBookingResponse> => {
  const requestBody: CancelBookingRequest = {
    BookingId: bookingId,
    Remarks: "Customer requested cancellation",
    RequestType: "FullRefund"
  };

  const response = await apiPost<CancelBookingResponse>('/tbo/cancel-booking', requestBody);
  return response;
};

export const getCancelBooking = async (requestBody: GetCancelBookingRequest): Promise<any> => {
  const response = await apiPost<any>('/tbo/get-cancel-booking', requestBody);
  return response;
};

