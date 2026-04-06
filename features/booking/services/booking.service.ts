import { apiPost } from '@/services/api';
import { 
    CreateOrderRequest, 
    CreateOrderResponse, 
    TboBookRequest, 
    TboBookResponse 
} from '../types/booking.types';

/**
 * Step 2: Create a payment order after finalizing guest details.
 */
export async function createPaymentOrder(payload: CreateOrderRequest): Promise<CreateOrderResponse> {
    const response = await apiPost<CreateOrderResponse>('/payments/create-order', payload);
    return response;
}

/**
 * Step 3: Complete the final hotel booking.
 */
export async function bookHotelRoom(payload: TboBookRequest): Promise<TboBookResponse> {
    const response = await apiPost<TboBookResponse>('/tbo/book', payload);
    return response;
}
