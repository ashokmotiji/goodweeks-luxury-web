export interface CreateOrderRequest {
    bookingId: number;
    amount: number;
    currency: string;
}

export interface CreateOrderResponse {
    success: boolean;
    message: string;
    data: {
        orderId: string;
        paymentRecordId: number;
        paymentUuid: string;
        amount: number;
        amountInPaise: number;
        currency: string;
        receipt: string;
        razorpayKeyId: string;
    };
}

export interface HotelPassenger {
    Title: string;
    FirstName: string;
    MiddleName: string;
    LastName: string;
    PaxType: number;
    Age: number;
    LeadPassenger: boolean;
    Email: string;
    Phoneno: string;
    PAN?: string;
    PassportNo?: string;
    PassportIssueDate?: string;
    PassportExpiryDate?: string;
}

export interface HotelRoomsDetail {
    HotelPassenger: HotelPassenger[];
}

export interface TboBookRequest {
    BookingCode: string;
    GuestNationality: string;
    CountryCode: string;
    IsVoucherBooking: boolean;
    NetAmount: number;
    HotelRoomsDetails: HotelRoomsDetail[];
}

export interface TboBookResponse {
    success: boolean;
    message: string;
    data: any;
}
