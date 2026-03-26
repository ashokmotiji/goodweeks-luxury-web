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
    <div className={`rounded-lg p-5 flex gap-4 items-start transition-colors ${isSelected ? 'bg-[#F0F0F0]' : 'bg-white'}`}>
      {/* Image */}
      <div className="relative w-45 h-33 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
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
        <p className="font-semibold text-gray-900 text-xl mb-2.5">
          {roomName}
        </p>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-gray-600 mb-3.5">
          <div className="flex items-center gap-2.5">
            <BedDouble className="text-gray-400 w-5 h-5" />
            <span className="text-sm">1 Double Bed (3 Twin Beds)</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Wind className="text-gray-400 w-5 h-5" />
            <span className="text-sm">Non AC</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Cigarette className="text-gray-400 w-5 h-5" />
            <span className="text-sm">Nonsmoking</span>
          </div>
          <div className="flex items-center gap-2.5">
            <ParkingCircle className="text-gray-400 w-5 h-5" />
            <span className="text-sm">Free self parking</span>
          </div>
        </div>

        {/* Cancellation Policy Link */}
        <button
          onClick={() => onShowCancellationPolicy?.(room)}
          className="text-blue-600 text-base hover:underline"
        >
          Cancellation Policies
        </button>
      </div>

      {/* Price & CTA */}
      <div className="flex-shrink-0 text-right">
        <div className="text-[26px] leading-[30px] font-bold text-gray-900">
          ₹{Math.ceil(Number(room.TotalFare - room.TotalTax)).toLocaleString()}
        </div>
        <div className="text-base text-[#999999] mb-3.5">
          +₹ {Math.ceil(Number(room.TotalTax)).toLocaleString()} taxes and charges
        </div>
        <Button
          onClick={() => onSelect?.(room)}
          size="sm"
          disabled={isSelected}
          className={`  !px-10 !py-3.5 !text-lg !font-medium !rounded-[10px] ${isSelected ? '!bg-[#F0F0F0] !text-[#000000] !border-[#000000]' : '!bg-gray-900 !text-white'}`}
        >
          Select Room
        </Button>
      </div>
    </div>
  );
};

export default RoomCard;
