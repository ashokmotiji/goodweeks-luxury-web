export interface PaxRoom {
    Adults: number;
    Children: number;
    ChildrenAges: number[];
}

export interface Filters {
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
    ResponseTime: number;
    IsDetailedResponse: boolean;
    city: string;
    country: string;
    Filters: Filters;
}

export interface SearchData {
    // Add your search response interface here
    hotels?: any[];
    totalCount?: number;
    message?: string;
}