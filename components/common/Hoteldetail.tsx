"use client";

import { useState } from "react";
import {
  MapPin,
  Star,
  Wifi,
  UtensilsCrossed,
  Dumbbell,
  Waves,
  Car,
  Clock,
  Eye,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Users,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Amenity {
  icon: React.ReactNode;
  label: string;
}

interface BookingState {
  checkIn: string;
  checkOut: string;
  guests: number;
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

// ─── Sub-components ───────────────────────────────────────────────────────────

function PhotoGallery() {
  const [showAll, setShowAll] = useState(false);

  return (
    <div className="relative">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 rounded-xl overflow-hidden">
        {/* Large image */}
        <div className="md:row-span-2 h-56 md:h-auto">
          <img
            src={IMAGES[0].src}
            alt={IMAGES[0].alt}
            className="w-full h-full object-cover"
          />
        </div>
        {/* Small images grid */}
        <div className="grid grid-cols-2 gap-2">
          {IMAGES.slice(1).map((img, idx) => (
            <div key={idx} className="relative h-28 md:h-[140px]">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover"
              />
              {/* View all photos overlay on last image */}
              {idx === 3 && (
                <button
                  onClick={() => setShowAll(true)}
                  className="absolute inset-0 bg-black/40 flex items-end justify-end p-2 hover:bg-black/50 transition-colors"
                >
                  <span className="flex items-center gap-1 bg-white text-gray-900 text-xs font-medium px-2 py-1 rounded-md shadow">
                    <Eye className="w-3 h-3" />
                    View all photos
                  </span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AmenitiesGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
      {AMENITIES.map((a, i) => (
        <div
          key={i}
          className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700"
        >
          <span className="text-gray-500">{a.icon}</span>
          {a.label}
        </div>
      ))}
    </div>
  );
}

function HighlightsList() {
  const mid = Math.ceil(HIGHLIGHTS.length / 2);
  const left = HIGHLIGHTS.slice(0, mid);
  const right = HIGHLIGHTS.slice(mid);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 mt-4">
      {[left, right].map((col, ci) => (
        <ul key={ci} className="space-y-1.5">
          {col.map((h, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-800 flex-shrink-0" />
              {h}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

function MapPlaceholder() {
  return (
    <div className="mt-4 rounded-xl overflow-hidden border border-gray-200 h-52 bg-gray-100 relative flex items-center justify-center">
      {/* Simple static map-like placeholder */}
      <svg
        className="absolute inset-0 w-full h-full opacity-30"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#9ca3af" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        {/* Roads */}
        <line x1="0" y1="100" x2="100%" y2="100" stroke="#d1d5db" strokeWidth="8" />
        <line x1="0" y1="160" x2="100%" y2="160" stroke="#d1d5db" strokeWidth="4" />
        <line x1="200" y1="0" x2="200" y2="100%" stroke="#d1d5db" strokeWidth="6" />
        <line x1="400" y1="0" x2="400" y2="100%" stroke="#d1d5db" strokeWidth="4" />
        {/* Green areas */}
        <rect x="50" y="20" width="80" height="60" fill="#bbf7d0" rx="4" />
        <rect x="300" y="110" width="60" height="40" fill="#bbf7d0" rx="4" />
      </svg>
      {/* Pin */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="bg-white rounded-full p-1.5 shadow-lg border border-gray-200">
          <MapPin className="w-5 h-5 text-gray-800" />
        </div>
        <div className="mt-1.5 bg-white/90 text-xs text-gray-600 px-2 py-0.5 rounded shadow text-center">
          Map view<br />Maldives, Indian Ocean
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between py-1.5 border-b border-gray-100 last:border-0">
      <span className="text-sm text-gray-500">{label}</span>
      <span className={`text-sm font-medium ${highlight ? "text-red-500" : "text-gray-800"}`}>{value}</span>
    </div>
  );
}

function HotelDetails() {
  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Hotel Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Hotel Information */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-gray-700">🏨</span>
            <span className="text-sm font-semibold text-gray-800 uppercase tracking-wide">Hotel Information</span>
          </div>
          <div className="border border-gray-200 rounded-xl px-4 py-2">
            <InfoRow label="Booking Record ID" value="1" />
            <InfoRow label="Hotel Code" value="1279415" />
            <InfoRow label="Currency" value="INR" />
          </div>
        </div>

        {/* Cancellation Policy */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-gray-700">📋</span>
            <span className="text-sm font-semibold text-gray-800 uppercase tracking-wide">Cancellation Policy</span>
          </div>
          <div className="border border-gray-200 rounded-xl px-4 py-2">
            <InfoRow label="Free Cancellation Until" value="19-02-2026" />
            <InfoRow label="Last Cancellation Deadline" value="11-06-2026" />
            <InfoRow label="Cancellation After 12-06-2026" value="Charge Applicable" highlight />
          </div>
        </div>

        {/* Room Amenities */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-gray-700">🛏</span>
            <span className="text-sm font-semibold text-gray-800 uppercase tracking-wide">Room Amenities</span>
          </div>
          <div className="grid grid-cols-2 gap-x-4">
            <ul className="space-y-1.5">
              {ROOM_AMENITIES_LEFT.map((a, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />
                  {a}
                </li>
              ))}
            </ul>
            <ul className="space-y-1.5">
              {ROOM_AMENITIES_RIGHT.map((a, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Booking Validation */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-gray-700">✅</span>
            <span className="text-sm font-semibold text-gray-800 uppercase tracking-wide">Booking Validation</span>
          </div>
          <div className="border border-gray-200 rounded-xl px-4 py-2">
            <InfoRow label="PAN Mandatory" value="Yes" />
            <InfoRow label="Passport Mandatory" value="No" />
            <InfoRow label="Corporate Booking Allowed" value="No" />
            <InfoRow label="Same Name Allowed" value="Yes" />
            <InfoRow label="Special Characters Allowed" value="No" />
            <InfoRow label="Name Length" value="1 – 50 Characters" />
            <InfoRow label="Pets" value="Not Allowed" highlight />
          </div>
        </div>

        {/* Hotel Policy */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-gray-700">📍</span>
            <span className="text-sm font-semibold text-gray-800 uppercase tracking-wide">Hotel Policy</span>
          </div>
          <div className="border border-gray-200 rounded-xl px-4 py-2">
            <InfoRow label="Check-in" value="3:00 PM" />
            <InfoRow label="Check-out" value="11:00 AM" />
            <InfoRow label="Minimum Check-in Age" value="21 Years" />
            <InfoRow label="Accepted ID" value="Passport or Emirates ID" />
            <InfoRow label="Cards Accepted" value="Yes" />
            <InfoRow label="Cash / Debit Cards" value="Not Accepted" highlight />
            <InfoRow label="Pets" value="Not Allowed" highlight />
          </div>
        </div>
      </div>
    </div>
  );
}

function BookingCard() {
  const [booking, setBooking] = useState<BookingState>({
    checkIn: "2026-03-01",
    checkOut: "2026-03-05",
    guests: 2,
  });

  const nights = 4;
  const pricePerNight = 6500;
  const subtotal = pricePerNight * nights;
  const serviceFee = 213;
  const taxes = 340;
  const total = subtotal + serviceFee + taxes;

  return (
    <div className="border border-gray-200 rounded-2xl p-5 shadow-lg sticky top-4 bg-white">
      {/* Price */}
      <div className="flex items-baseline gap-1 mb-1">
        <span className="text-2xl font-bold text-gray-900">₹6,500</span>
        <span className="text-gray-500 text-sm">/ night</span>
      </div>
      <p className="text-xs text-gray-500 mb-4">4 nights • Mar 1 – Mar 5, 2026</p>

      {/* Check-in */}
      <div className="mb-3">
        <label className="block text-xs font-semibold text-gray-700 mb-1">Check-in</label>
        <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2.5 bg-white">
          <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <input
            type="date"
            value={booking.checkIn}
            onChange={(e) => setBooking({ ...booking, checkIn: e.target.value })}
            className="text-sm text-gray-700 outline-none bg-transparent w-full"
          />
        </div>
      </div>

      {/* Check-out */}
      <div className="mb-3">
        <label className="block text-xs font-semibold text-gray-700 mb-1">Check-out</label>
        <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2.5 bg-white">
          <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <input
            type="date"
            value={booking.checkOut}
            onChange={(e) => setBooking({ ...booking, checkOut: e.target.value })}
            className="text-sm text-gray-700 outline-none bg-transparent w-full"
          />
        </div>
      </div>

      {/* Guests */}
      <div className="mb-5">
        <label className="block text-xs font-semibold text-gray-700 mb-1">Guests</label>
        <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2.5 bg-white">
          <Users className="w-4 h-4 text-gray-400 flex-shrink-0" />
          <select
            value={booking.guests}
            onChange={(e) => setBooking({ ...booking, guests: Number(e.target.value) })}
            className="text-sm text-gray-700 outline-none bg-transparent w-full"
          >
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>{n} guests</option>
            ))}
          </select>
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="space-y-2 mb-4 border-t border-gray-100 pt-4">
        <div className="flex justify-between text-sm text-gray-600">
          <span>₹6,500 × {nights} nights</span>
          <span>₹{subtotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Service fee</span>
          <span>${serviceFee}</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Taxes</span>
          <span>${taxes}</span>
        </div>
      </div>

      {/* Total */}
      <div className="flex justify-between items-center font-bold text-gray-900 border-t border-gray-200 pt-3 mb-4">
        <span>Total</span>
        <span>₹{total.toLocaleString()}</span>
      </div>

      {/* Book Button */}
      <button className="w-full bg-gray-900 hover:bg-gray-700 text-white font-semibold py-3 rounded-xl transition-colors text-sm tracking-wide">
        Book Now
      </button>
      <p className="text-center text-xs text-gray-400 mt-2">You won't be charged yet</p>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function HotelDetail() {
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
      <PhotoGallery />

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
            <AmenitiesGrid />
          </section>

          {/* Property Highlights */}
          <section className="mb-6">
            <h3 className="text-base font-semibold text-gray-800 mb-2">Property Highlights</h3>
            <HighlightsList />
          </section>

          {/* Location */}
          <section className="mb-2">
            <h3 className="text-base font-semibold text-gray-800 mb-2">Location</h3>
            <MapPlaceholder />
          </section>

          {/* Hotel Details */}
          <HotelDetails />
        </div>

        {/* Right Column – Booking Card */}
        <div className="w-full lg:w-80 xl:w-96 flex-shrink-0">
          <BookingCard />
        </div>
      </div>
    </main>
  );
}