"use client";

import {
  MapPin,
  Star,
  Wifi,
  UtensilsCrossed,
  Dumbbell,
  Waves,
  Car,
  Clock,
} from "lucide-react";
import {
  PhotoGallery,
  AmenitiesGrid,
  HighlightsList,
  MapPlaceholder,
  HotelDetails,
  BookingCard,
} from "./hoteldetails";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Amenity {
  icon: React.ReactNode;
  label: string;
}

// ─── Static Data ──────────────────────────────────────────────────────────────

const IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    alt: "Hotel exterior at night",
    large: true,
  },
  {
    src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80",
    alt: "Bedroom 1",
    large: false,
  },
  {
    src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&q=80",
    alt: "Bedroom 2",
    large: false,
  },
  {
    src: "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=400&q=80",
    alt: "Lobby",
    large: false,
  },
  {
    src: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&q=80",
    alt: "Elevator",
    large: false,
  },
];

const AMENITIES: Amenity[] = [
  { icon: <Wifi className="w-4 h-4" />, label: "Free WiFi" },
  { icon: <UtensilsCrossed className="w-4 h-4" />, label: "Restaurant" },
  { icon: <Dumbbell className="w-4 h-4" />, label: "Fitness Center" },
  { icon: <Waves className="w-4 h-4" />, label: "Infinity Pool" },
  { icon: <Car className="w-4 h-4" />, label: "Free Parking" },
  { icon: <Clock className="w-4 h-4" />, label: "24/7 Concierge" },
];

const HIGHLIGHTS = [
  "Overwater villas with direct ocean access",
  "Award-winning fine dining restaurant",
  "World-class spa and wellness center",
  "Private beach with water sports",
  "Complimentary airport transfers",
  "Sunset dolphin cruises",
];

const ROOM_AMENITIES_LEFT = [
  "Furnished balcony or patio",
  "Premium bedding",
  "60-inch LED TV",
  "Free WiFi (100+ Mbps)",
  "Air conditioning",
  "Coffee/tea maker",
];

const ROOM_AMENITIES_RIGHT = [
  "Minibar",
  "In-room safe",
  "Soundproof rooms",
  "Free bottled water",
  "Bathrobes & toiletries",
  "24-hour room service",
];

// ─── Main Component ───────────────────────────────────────────────────────────

const HotelDetail = () => {
  const hotelInfo = {
    bookingRecordId: "1",
    hotelCode: "1279415",
    currency: "INR",
  };

  const cancellationPolicy = {
    freeCancellationUntil: "19-02-2026",
    lastCancellationDeadline: "11-06-2026",
    chargeAfterDeadline: "Charge Applicable",
  };

  const roomAmenities = {
    left: ROOM_AMENITIES_LEFT,
    right: ROOM_AMENITIES_RIGHT,
  };

  const bookingValidation = {
    panMandatory: "Yes",
    passportMandatory: "No",
    corporateBookingAllowed: "No",
    sameNameAllowed: "Yes",
    specialCharactersAllowed: "No",
    nameLength: "1 – 50 Characters",
    pets: "Not Allowed",
  };

  const hotelPolicy = {
    checkIn: "3:00 PM",
    checkOut: "11:00 AM",
    minimumCheckInAge: "21 Years",
    acceptedId: "Passport or Emirates ID",
    cardsAccepted: "Yes",
    cashDebitCards: "Not Accepted",
    pets: "Not Allowed",
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Hotel Title */}
      <div className="mb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">FabHotel Sunshine Residency</h1>
        <p className="flex items-start sm:items-center gap-1.5 text-sm text-gray-500 mt-1">
          <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5 sm:mt-0" />
          PAP-K 47/48, Yadav Nagar Road, T.T.C. Industrial Area, Near yadav Nagar, MIDC, Dighe, 400701 Mumbai, India
        </p>
      </div>

      {/* Gallery */}
      {/* <PhotoGallery images={IMAGES} /> */}

      {/* Main Content + Booking Card */}
      <div className="mt-8 flex flex-col lg:flex-row gap-8">
        {/* Left Column */}
        <div className="flex-1 min-w-0">
          {/* About Property */}
          <div className="flex items-center justify-between mb-1">
            <h2 className="text-xl font-bold text-gray-900">About Property</h2>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-600 mb-4">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> Mumbai, Maharastra
            </span>
            <span className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold text-gray-800">4.9</span>
              <span className="text-gray-400">(328 reviews)</span>
            </span>
          </div>

          {/* Overview */}
          <section className="mb-6">
            <h3 className="text-base font-semibold text-gray-800 mb-2">Overview</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              FabHotel Sunshine Residency offers a comfortable and budget-friendly stay for both business and leisure
              travelers, with well-furnished rooms and essential modern amenities. Guests can enjoy air-conditioned
              accommodations, free Wi-Fi, daily housekeeping, and a peaceful environment designed for a relaxing
              experience.
            </p>
          </section>

          {/* Amenities */}
          <section className="mb-6">
            <h3 className="text-base font-semibold text-gray-800 mb-2">Amenities</h3>
            <AmenitiesGrid amenities={AMENITIES} />
          </section>

          {/* Property Highlights */}
          <section className="mb-6">
            <h3 className="text-base font-semibold text-gray-800 mb-2">Property Highlights</h3>
            <HighlightsList highlights={HIGHLIGHTS} />
          </section>

          {/* Location */}
          <section className="mb-2">
            <h3 className="text-base font-semibold text-gray-800 mb-2">Location</h3>
            <MapPlaceholder location="Maldives, Indian Ocean" />
          </section>

          {/* Hotel Details */}
          {/* <HotelDetails
            hotelInfo={hotelInfo}
            cancellationPolicy={cancellationPolicy}
            roomAmenities={roomAmenities}
            bookingValidation={bookingValidation}
            hotelPolicy={hotelPolicy}
          /> */}
        </div>

        {/* Right Column – Booking Card */}
        {/* <div className="w-full lg:w-80 xl:w-96 flex-shrink-0">
          <BookingCard
            hotelName="FabHotel Sunshine Residency"
            pricePerNight={6500}
          />
        </div> */}
      </div>
    </main>
  );
}

export default HotelDetail;