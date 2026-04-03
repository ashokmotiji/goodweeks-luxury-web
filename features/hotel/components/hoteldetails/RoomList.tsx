"use client";

import { useEffect, useState, useMemo } from "react";
import { useSearchStore } from "@/features/hotel/store/search.store";
import { useRouter } from "next/navigation";
import { useBookingStore } from "@/features/booking/store/booking.store";
import { searchHotels } from "@/features/hotel/services/search.service";
import { SearchRequest, HotelRoom, SearchData, HotelDetailItem, PaxRoom } from "@/features/hotel/types/search.types";
import { PreBookRequest } from "@/features/booking/types/prebook.types";
import RoomCard from "./RoomCard";
import { BedDouble, AlertCircle, RefreshCw, Search } from "lucide-react";
import { Room } from "@/components/form/GuestSection";
import RoomEmptySection from "@/components/emptypage/RoomEmptySection";

interface RoomListProps {
  hotelCode: string;
  hotelDetails: HotelDetailItem;
  selectedRoom?: HotelRoom | null;
  onRoomSelect?: (room: HotelRoom) => void;
  onRoomsLoaded?: (rooms: HotelRoom[]) => void;
  onShowCancellationPolicy?: (room: HotelRoom) => void;
}

const RoomListSkeleton = () => (
  <div className="space-y-4 animate-pulse mt-8">
    <div className="h-6 w-48 bg-gray-200 rounded mb-4" />
    {[1, 2, 3].map((i) => (
      <div key={i} className="bg-white border border-gray-200 rounded-xl h-48 sm:h-56 w-full flex" />
    ))}
  </div>
);

const RoomList = ({ hotelCode, hotelDetails, selectedRoom, onRoomSelect, onRoomsLoaded, onShowCancellationPolicy }: RoomListProps) => {
  const router = useRouter();
  const searchParams = useSearchStore((s) => s.searchParams);
  const setBookingData = useBookingStore((s) => s.setBookingData);
  const [rooms, setRooms] = useState<HotelRoom[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Search state with debounce
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  const requestPayload: SearchRequest | null = useMemo(() => {
    if (!searchParams) return null;
    
    // Safely handle roomData
    const roomData = searchParams.roomData || [];
    console.log('RoomList - Room data:', roomData);
    
    const payload = {
      CheckIn: searchParams.checkIn,
      CheckOut: searchParams.checkOut,
      HotelCodes: searchParams.hotelCode || hotelCode,
      NoOfRooms: roomData.length,
      PaxRooms: roomData.map((room: Room) => ({
        Adults: room.adults,
        Children: room.children,
        ChildrenAges: room.childrenAges || []
      }))
    };

    console.log('RoomList - Request payload:', payload);
    console.log('RoomList - Search params from store:', searchParams);
    
    return payload;
  }, [searchParams, hotelCode]);

  const fetchRooms = async () => {
    if (!requestPayload) {
      setIsLoading(false);
      setError("Search parameters missing. Please start a new search.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const data: SearchData = await searchHotels(requestPayload);

      const hotelResults = data.HotelResult;

      // The API usually returns the requested hotel at index 0
      if (hotelResults && hotelResults.length > 0 && hotelResults[0].Rooms) {
        const loadedRooms = hotelResults[0].Rooms;
        setRooms(loadedRooms);
        // Notify parent that rooms are loaded
        onRoomsLoaded?.(loadedRooms);
      } else {
        setRooms([]);
        onRoomsLoaded?.([]);
      }
    } catch (err: any) {
      console.error("Failed to fetch rooms:", err);
      setError(err?.message || "Failed to load available rooms. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, [requestPayload]);

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Filter rooms based on debounced search term
  const filteredRooms = useMemo(() => {
    if (!debouncedSearchTerm.trim()) return rooms;

    const searchLower = debouncedSearchTerm.toLowerCase();
    return rooms.filter((room) => {
      const roomName = room.Name?.[0] || "";
      return roomName.toLowerCase().includes(searchLower);
    });
  }, [rooms, debouncedSearchTerm]);

  const handleBookRoom = async (room: HotelRoom) => {
    if (!searchParams) return;

    // Construct the payload to be passed to Review Booking
    const imageUrl = hotelDetails.Image ||
      (hotelDetails.Images && hotelDetails.Images[0]) ||
      `https://picsum.photos/seed/${hotelDetails.HotelCode || 'hotel'}/400/300.jpg` || // Fallback with hotel code
      ""

    const payload: PreBookRequest = {
      BookingCode: room.BookingCode,
      hotelCode: hotelDetails.HotelCode || hotelCode,
      hotelName: hotelDetails.HotelName,
      hotelAddress: hotelDetails.Address,
      starRating: parseInt(hotelDetails.HotelRating) || 5,
      imageUrl: imageUrl,
      // phone: hotelDetails.PhoneNumber || "",
      // email: hotelDetails.Email || "",
      // website: hotelDetails.HotelWebsiteUrl || "",
      // cityName: hotelDetails.CityName || searchParams.city || "",
      // countryName: hotelDetails.CountryName || searchParams.country || "",
      checkInTime: hotelDetails.CheckInTime || "3:00 PM",
      checkOutTime: hotelDetails.CheckOutTime || "11:00 AM",
      checkIn: searchParams.checkIn,
      checkOut: searchParams.checkOut,
      noOfRooms: searchParams.rooms || 1,
      // guestNationality: "IN"
    };

    console.log("Debug - Final payload:", payload);

    // Save details to the store WITHOUT calling PreBook API
    // The PreBook API will be triggered on Review Booking page
    setBookingData(
      hotelDetails,
      room,
      payload,
      null // No response yet
    );

    // Redirect to Review Booking page securely
    router.push("/reviewbooking");
  };

  const handleSelectRoom = (room: HotelRoom) => {
    // Update selection in parent
    onRoomSelect?.(room);
  };

  if (isLoading) {
    return <RoomListSkeleton />;
  }

  if (error) {
    return (
      <div className="mt-8 bg-red-50 border border-red-100 rounded-xl p-6 text-center">
        <AlertCircle className="w-8 h-8 text-red-500 mx-auto mb-3" />
        <h3 className="text-lg font-medium text-gray-900 mb-1">Room Loading Error</h3>
        <p className="text-sm text-gray-600 mb-4">{error}</p>
        <button
          onClick={fetchRooms}
          className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
        >
          <RefreshCw size={14} /> Retry
        </button>
        {/* <RoomEmptySection icon={<BedDouble size={20} />} title="No Rooms Found" /> */}
      </div>
    );
  }

  if (rooms.length === 0) {
    return (
      <div className="mt-8 bg-gray-50 border border-gray-100 rounded-xl p-8 text-center flex flex-col items-center">
        <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4">
          <BedDouble className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">No Rooms Available</h3>
        <p className="text-gray-500 max-w-md">
          Unfortunately, there are no rooms available at this property for your selected dates.
          Try adjusting your check-in/check-out dates.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">

      {/* Search Bar */}
      <div className="p-5 border-b border-gray-200">
        <div className="relative max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search Room Type"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-[31px] p-[10px] pl-[40px] bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-gray-200 focus:border-gray-300"
          />
        </div>
      </div>

      {/* Room List */}
      <div className="divide-y divide-gray-100">
        {filteredRooms.length === 0 ? (
          <div className="p-8 text-center">
            <RoomEmptySection icon={<BedDouble size={20} />} title="No Rooms Found" />
          </div>
        ) : (
          filteredRooms.map((room, idx) => (
            <RoomCard
              key={room.BookingCode || idx}
              room={room}
              isSelected={selectedRoom?.BookingCode === room.BookingCode}
              onSelect={handleSelectRoom}
              onShowCancellationPolicy={onShowCancellationPolicy}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default RoomList;
