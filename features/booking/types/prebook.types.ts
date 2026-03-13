export interface PreBookRequest {
    BookingCode: string;
    hotelCode: string;
    // hotelName: string;
    // hotelAddress: string;
    // starRating: number;
    // imageUrl: string;
    // phone: string;
    // email: string;
    // website: string;
    // cityName: string;
    // countryName: string;
    checkInTime: string;
    checkOutTime: string;
    checkIn: string;
    checkOut: string;
    noOfRooms: number;
    // guestNationality: string;
}

export interface PreBookValidationInfo {
    PanMandatory: boolean;
    PassportMandatory: boolean;
    // other fields omitted for brevity
}

export interface PreBookData {
    Status: {
        Code: number;
        Description: string;
    };
    HotelResult: Array<{
        Currency: string;
        Rooms: Array<{
            NetAmount: number;
        }>;
    }>;
    ValidationInfo: PreBookValidationInfo;
    bookingRecordId: number;
}

export interface PreBookApiResponse {
    success: boolean;
    message: string;
    data: PreBookData;
}
