"use client";

import Image from "next/image";
import { Check, Info, XCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import { HotelRoom } from "@/features/hotel/types/search.types";

interface RoomCardProps {
  room: HotelRoom;
  onSelect?: (room: HotelRoom) => void;
}

const RoomCard = ({ room, onSelect }: RoomCardProps) => {
  const imageUrl = room.images && room.images.length > 0 
    ? room.images[0] 
    : "/images/placeholder-room.jpg";

  // Parse inclusions
  const inclusions = room.Inclusion 
    ? room.Inclusion.split(',').map(i => i.trim()).filter(Boolean)
    : [];

  // Determine cancellation policy text
  const isRefundable = room.IsRefundable;
  const freeCancellationInfo = isRefundable && room.CancelPolicies?.find(
    p => p.CancellationCharge === 0 || p.ChargeType === "Fixed" && p.CancellationCharge === 0
  ) ? "Free Cancellation Available" : "Non-Refundable";

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-gray-300 hover:shadow-md transition-all duration-200 flex flex-col sm:flex-row mb-4">
      {/* Image Section */}
      <div className="relative w-full sm:w-64 md:w-72 aspect-[4/3] sm:aspect-auto sm:h-auto flex-shrink-0 bg-gray-100">
        <Image
          src={imageUrl}
          alt={room.Name[0] || "Room"}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, 300px"
        />
        {/* Promotion Badge */}
        {room.RoomPromotion && room.RoomPromotion.length > 0 && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded shadow-sm">
            {room.RoomPromotion[0]}
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start gap-4 mb-2">
          <h3 className="text-lg font-bold text-gray-900 leading-tight">
            {room.Name.join(", ")}
          </h3>
        </div>

        {/* Meal Type & Bedding */}
        <div className="text-sm font-medium text-gray-700 mb-3 flex flex-wrap gap-x-4 gap-y-1">
          {room.MealType && room.MealType !== "Room_Only" && (
            <span className="text-green-700 flex items-center gap-1">
              • {room.MealType.replace(/_/g, " ")}
            </span>
          )}
          {room.BeddingGroup && (
            <span className="text-gray-500 flex items-center gap-1">
              • Bedding varies
            </span>
          )}
        </div>

        {/* Inclusions */}
        {inclusions.length > 0 && (
          <div className="mb-4">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-1.5 gap-x-3">
              {inclusions.slice(0, 4).map((inc, i) => (
                <li key={i} className="flex items-start gap-1.5 text-sm text-gray-600">
                  <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="line-clamp-1" title={inc}>{inc}</span>
                </li>
              ))}
              {inclusions.length > 4 && (
                <li className="text-xs text-gray-400 font-medium pl-6 pt-0.5">
                  +{inclusions.length - 4} more amenities
                </li>
              )}
            </ul>
          </div>
        )}

        <div className="mt-auto pt-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-end gap-4">
          {/* Cancellation Info */}
          <div className="text-sm">
             <div className={`flex items-center gap-1.5 font-medium ${isRefundable ? "text-green-600" : "text-amber-600"}`}>
                {isRefundable ? <Check className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                {freeCancellationInfo}
             </div>
             {isRefundable && room.CancelPolicies && room.CancelPolicies.length > 0 && (
               <p className="text-xs text-gray-500 mt-1">
                 Check detailed policy before booking
               </p>
             )}
          </div>

          {/* Pricing & CTA */}
          <div className="text-right w-full sm:w-auto mt-2 sm:mt-0">
            <div className="mb-1">
              <span className="text-2xl font-bold text-gray-900">
                ₹{Math.round(room.TotalFare).toLocaleString()}
              </span>
            </div>
            <p className="text-xs text-gray-500 mb-3">
              Includes ₹{Math.round(room.TotalTax).toLocaleString()} taxes & fees
            </p>
            <Button
              onClick={() => onSelect?.(room)}
              className="w-full sm:w-auto bg-gray-900 hover:bg-gray-800 text-white px-8 py-2.5 rounded-lg font-semibold transition-all shadow-sm"
            >
              Select Room
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
