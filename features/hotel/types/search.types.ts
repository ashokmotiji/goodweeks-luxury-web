// ─── Search Request Types ─────────────────────────────────────────────────────

export interface PaxRoom {
    Adults: number;
    Children: number;
    ChildrenAges: number[];
}

export interface SearchFilters {
    Refundable: boolean;
    NoOfRooms: number;
    MealType: string;
}

export interface SearchRequest {
    CheckIn: string;
    CheckOut: string;
    HotelCodes?: string;
    NoOfRooms: number;
    PaxRooms: PaxRoom[];
    ResponseTime?: number;
    IsDetailedResponse?: boolean;
    city?: string;
    country?: string;
    Filters?: SearchFilters;
    q?: string;
    startPrice?: number;
    endPrice?: number;
    starRating?: string;
    page?: number;
    limit?: number;
}

// ─── Search Response Types ────────────────────────────────────────────────────

export interface RoomDayRate {
    BasePrice: number;
}

export interface CancelPolicy {
    FromDate: string;
    ChargeType: string;
    CancellationCharge: number;
}

export interface RoomSupplement {
    Index: number;
    Type: string;
    Description: string;
    Price: number;
    Currency: string;
}

export interface HotelRoom {
    Name: string[];
    BookingCode: string;
    Inclusion: string;
    DayRates: RoomDayRate[][];
    TotalFare: number;
    TotalTax: number;
    RoomPromotion?: string[];
    CancelPolicies: CancelPolicy[];
    MealType: string;
    IsRefundable: boolean;
    WithTransfers: boolean;
    BeddingGroup?: string;
    Supplements?: RoomSupplement[][];
    images?: string[];
}

export interface HotelDetails {
    tbo_hotel_code: string;
    hotel_name: string;
    address: string;
    star_rating: string;
    latitude: string;
    longitude: string;
    phone: string;
    email: string;
    website: string;
    image_url: string;
    description: string;
    hotel_facilities: string[];
}

export interface HotelResultItem {
    HotelCode: string;
    Currency: string;
    Rooms: HotelRoom[];
    hotel_details: HotelDetails | null;
}
export interface SearchPagination {
  page: number
  limit: number
  total: number
  totalPages: number
}
export interface SearchData {
    Status?: {
        Code: number;
        Description: string;
    };
    HotelResult?: HotelResultItem[];
    searchId?: number;
    pagination?: SearchPagination;
}

/** Raw API envelope for search responses */
export interface SearchApiResponse {
    success: boolean;
    message: string;
    data: SearchData;
    pagination?: SearchPagination;
}

// ─── Hotel Details Request/Response Types ─────────────────────────────────────

export interface HotelDetailsRequest {
    HotelId: string;
    Language: string;
}

export interface HotelAttractions {
    [key: string]: string;
}

export interface HotelFees {
    HotelId: string;
    Optional: any[];
    Mandatory: any[];
}

export interface HotelDetailItem {
    Id: number;
    IsActive: boolean;
    HotelCode: string;
    CityCode: string;
    CountryCode: string;
    HotelName: string;
    CityName: string | null;
    CountryName: string | null;
    Address: string;
    PinCode: string;
    PhoneNumber: string;
    Email: string;
    HotelWebsiteUrl: string | null;
    FaxNumber: string;
    HotelRating: string;
    Latitude: string;
    Longitude: string;
    Map: string;
    Image: string;
    Images: string[];
    Description: string;
    HotelFacilities: string[];
    Attractions: HotelAttractions;
    RoomDetails: any;
    HotelFees: HotelFees;
    CheckInTime: string;
    CheckOutTime: string;
}

export interface HotelDetailsData {
    Status?: {
        Code: number;
        Description: string;
    };
    HotelDetails?: HotelDetailItem[];
}

/** Raw API envelope for hotel details responses */
export interface HotelDetailsApiResponse {
    success: boolean;
    message: string;
    data: HotelDetailsData;
}