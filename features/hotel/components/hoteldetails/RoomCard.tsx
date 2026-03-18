"use client";

import Image from "next/image";
import { BedDouble, Wind, Cigarette, ParkingCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import { HotelRoom } from "@/features/hotel/types/search.types";

interface RoomCardProps {
  room: HotelRoom;
  isSelected?: boolean;
  onSelect?: (room: HotelRoom) => void;
  onShowCancellationPolicy?: (room: HotelRoom) => void;
}

const RoomCard = ({ room, isSelected = false, onSelect, onShowCancellationPolicy }: RoomCardProps) => {
  const imageUrl = room.images && room.images.length > 0
    ? room.images[0]
    : "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400&h=250&fit=crop";

  // Format room name - take first name from array
  const roomName = room.Name[0] || "Deluxe Room";

  return (
    <div className="bg-white rounded-lg p-4 flex gap-4 items-start">
      {/* Image */}
      <div className="relative w-28 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
        <Image
          src={imageUrl}
          alt={roomName}
          fill
          className="object-cover"
          sizes="112px"
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-gray-900 text-sm mb-2">
          {roomName}
        </h3>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-gray-600 mb-2">
          <div className="flex items-center gap-1.5">
            <BedDouble size={12} className="text-gray-400" />
            <span>1 Double Bed (3 Twin Beds)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Wind size={12} className="text-gray-400" />
            <span>Non AC</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Cigarette size={12} className="text-gray-400" />
            <span>Nonsmoking</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ParkingCircle size={12} className="text-gray-400" />
            <span>Free self parking</span>
          </div>
        </div>

        {/* Cancellation Policy Link */}
        <button
          onClick={() => onShowCancellationPolicy?.(room)}
          className="text-blue-600 text-xs hover:underline"
        >
          Cancellation Policies
        </button>
      </div>

      {/* Price & CTA */}
      <div className="flex-shrink-0 text-right">
        <div className="text-lg font-bold text-gray-900">
          ₹{Math.round(Number(room.TotalFare - room.TotalTax)).toLocaleString()}
        </div>
        <div className="text-xs text-gray-500 mb-3">
          +₹ {Math.round(Number(room.TotalTax)).toLocaleString()} taxes and charges
        </div>
        <Button
          onClick={() => onSelect?.(room)}
          size="sm"
          className="!bg-gray-900 !text-white !px-4 !py-1.5 !text-sm !font-medium !rounded-md"
        >
          Select Room
        </Button>
      </div>
    </div>
  );
};

export default RoomCard;
