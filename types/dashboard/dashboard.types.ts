export interface ApiResponse {
  success: boolean;
  message: string;
  data: DashboardData;
}

export interface DashboardData {
  country: Country[];
  city: City[];
  hotels: Hotel[];
}

export interface Country {
  id: number;
  tbo_country_code: string;
  name: string;
  iso_code: string;
  currency: string;
  currency_symbol: string;
  is_show_dashboard: boolean;
} 

export interface City {
  id: number;
  tbo_city_code: string;
  city_name: string;
  country_code: string;
  is_show_dashboard: boolean;
}

export interface Hotel {
  HotelCode: string;
  Currency: string;
  Rooms: Room[];
  hotel_details: HotelDetails;
} 

export interface Room {
  Name: string[];
  BookingCode: string;
  Inclusion: string;
  DayRates: DayRate[][];
  TotalFare: number;
  TotalTax: number;
  CancelPolicies: CancelPolicy[];
  MealType: string;
  IsRefundable: boolean;
  WithTransfers: boolean;
}

export interface DayRate {
  BasePrice: number;
}

export interface CancelPolicy {
  FromDate: string;
  ChargeType: string;
  CancellationCharge: number;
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
  website: string | null;
  image_url: string;
  description: string;
  hotel_facilities: string[];
}

