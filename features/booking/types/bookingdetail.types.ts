// ─── Booking Detail Types ─────────────────────────────────────────────────────

export interface HotelPassenger {
  Age: number;
  Email: string;
  FileDocument: null;
  FirstName: string;
  GSTCompanyAddress: null;
  GSTCompanyContactNumber: null;
  GSTCompanyEmail: null;
  GSTCompanyName: null;
  GSTNumber: null;
  GuardianDetail: null;
  LastName: string;
  LeadPassenger: boolean;
  MiddleName: null;
  PAN: null;
  PassportExpDate: null;
  PassportIssueDate: null;
  PassportNo: null;
  PaxId: number;
  PaxType: number;
  Phoneno: string;
  Title: string;
}

export interface TaxBreakup {
  TaxType: string;
  TaxAmount: number;
}

export interface PriceBreakUp {
  CurrencyCode: string;
  RoomRate: number;
  RoomTax: number;
  RoomExtraGuestCharges: number;
  RoomChildCharges: number;
  ServiceFee: number;
  AgentCommission: number;
  TaxBreakup: TaxBreakup[];
}

export interface CancelPolicy {
  CancellationCharge: number;
  ChargeType: number;
  Currency: string;
  FromDate: string;
  ToDate: string;
}

export interface BookingRoom {
  AdultCount: number;
  AvailabilityType: string;
  ChildCount: number;
  HotelPassenger: HotelPassenger[];
  RequireAllPaxDetails: boolean;
  RoomId: number;
  RoomStatus: number;
  RoomIndex: number;
  RoomTypeCode: string;
  RoomDescription: string;
  RoomTypeName: string;
  RatePlanCode: string;
  RatePlan: number;
  IsPerStay: boolean;
  PriceBreakUp: PriceBreakUp;
  RoomPromotion: null;
  Amenities: string[];
  SmokingPreference: string;
  BedTypes: any[];
  Supplements: any[];
  LastCancellationDate: string;
  CancelPolicies: CancelPolicy[];
  CancellationPolicies: null;
  LastVoucherDate: string;
  CancellationPolicy: string;
  Inclusion: string;
}

export interface HotelInfo {
  HotelName: string;
  HotelCode: string;
  Address: string;
  PinCode: string;
  CityName: string;
  CountryName: string;
  PhoneNumber: string;
  Email: string;
  Website: string;
  FaxNumber: string;
  StarRating: string;
  Latitude: string;
  Longitude: string;
}

export interface GuestInfo {
  totalGuests: number;
  adults: number;
  children: number;
  guestList: {
    type: string;
    title: string;
    firstName: string;
    lastName: string;
    age: number;
    email: string;
    phone: string;
    isLeadGuest: boolean;
    roomIndex: number;
    panNumber: null;
  }[];
}

export interface BookingDetailData {
  TBOReferenceNo: string;
  VoucherStatus: boolean;
  TraceId: string;
  Status: number;
  HotelBookingStatus: string;
  ConfirmationNo: string;
  BookingRefNo: string;
  BookingId: number;
  IsPriceChanged: boolean;
  IsCancellationPolicyChanged: boolean;
  Rooms: BookingRoom[];
  NetAmount: number;
  NetTax: number;
  RateConditions: string[];
  AgentRemarks: string;
  BookingSource: string;
  BookingStatus: number;
  CreditNoteGSTIN: null;
  GSTIN: null;
  GuestNationality: string;
  HotelItineraryTracking: any;
  HotelPolicyDetail: null;
  IntHotelPassportDetails: null;
  InvoiceAmount: number;
  InvoiceCreatedOn: string;
  InvoiceNo: string;
  IsCorporate: boolean;
  LastCancellationDeadline: string;
  PostBookingRequestDetails: any[];
  HotelConfirmationNo: null;
  HotelCode: string;
  HotelId: number;
  HotelName: string;
  TBOHotelCode: string;
  StarRating: number;
  AddressLine1: string;
  AddressLine2: string;
  CountryCode: string;
  Latitude: string;
  Longitude: string;
  City: string;
  CityId: number;
  CheckInDate: string;
  InitialCheckInDate: string;
  CheckOutDate: string;
  InitialCheckOutDate: string;
  LastCancellationDate: string;
  LastVoucherDate: string;
  NoOfRooms: number;
  BookingDate: string;
  SpecialRequest: string;
  IsDomestic: boolean;
  BookingAllowedForRoamer: boolean;
  HotelInfo: HotelInfo;
  BookingGuestCounts: {
    adultCount: null;
    childCount: null;
  };
  GuestInfo: GuestInfo;
}

export interface BookingDetailResponse {
  success: boolean;
  message: string;
  data: BookingDetailData;
}

export interface BookingDetailRequest {
  BookingId: string;
}
