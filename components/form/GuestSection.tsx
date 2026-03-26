"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowDownUp, Minus, Plus, Users } from "lucide-react";
import Button from "@/components/ui/Button";
import Selection, { SelectionOption } from "@/components/form/Selection";

export interface Room {
  id: string;
  adults: number;
  children: number;
  childrenAges: number[];
}

export interface GuestCounts {
  rooms: Room[];
}

export interface GuestSelectorProps {
  value?: GuestCounts;
  onChange?: (guests: GuestCounts) => void;
  minAdults?: number;
  maxGuests?: number;
  maxAdults?: number;
  maxChildren?: number;
  label?: string;
  className?: string;
}

const DEFAULT_GUESTS: GuestCounts = { 
  rooms: [
    { id: '1', adults: 1, children: 0, childrenAges: [] }
  ] 
};

const AGE_OPTIONS: SelectionOption[] = [
  { label: "1 year", value: 1 },
  { label: "2 years", value: 2 },
  { label: "3 years", value: 3 },
  { label: "4 years", value: 4 },
  { label: "5 years", value: 5 },
  { label: "6 years", value: 6 },
  { label: "7 years", value: 7 },
  { label: "8 years", value: 8 },
  { label: "9 years", value: 9 },
  { label: "10 years", value: 10 },
  { label: "11 years", value: 11 },
  { label: "12 years", value: 12 },
];

const GuestSelector = ({
  value,
  onChange,
  minAdults = 1,
  maxAdults = 8,
  maxChildren = 4,
  maxGuests = 12,
  label = "Rooms & Guests",
  className = "",
}: GuestSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [guests, setGuests] = useState<GuestCounts>(value ?? DEFAULT_GUESTS);
  const [activeRoomId, setActiveRoomId] = useState<string>(guests.rooms[0]?.id || '1');
  const popupRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Sync external value
  useEffect(() => {
    if (value) {
      // Ensure each room has valid childrenAges
      const syncedRooms = value.rooms.map(room => {
        const syncAges = [...(room.childrenAges || [])];
        while (syncAges.length < room.children) syncAges.push(5);
        if (syncAges.length > room.children) syncAges.length = room.children;
        
        return {
          ...room,
          childrenAges: syncAges
        };
      });
      
      setGuests({ rooms: syncedRooms });
    }
  }, [value]);

  // Close on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        popupRef.current &&
        !popupRef.current.contains(e.target as Node) &&
        !triggerRef.current?.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const totalGuests = guests.rooms.reduce((total, room) => 
    total + (room.adults || 0) + (room.children || 0), 0
  );

  const getSummary = () => {
    const totalRooms = guests.rooms.length;
    const totalAdults = guests.rooms.reduce((sum, room) => sum + (room.adults || 0), 0);
    const totalChildren = guests.rooms.reduce((sum, room) => sum + (room.children || 0), 0);
    
    const parts: string[] = [];
    const totalGuests = totalAdults + totalChildren;
    if (totalGuests > 0) parts.push(`${totalGuests} guest${totalGuests !== 1 ? "s" : ""}`);
    if (totalRooms > 1) parts.push(`${totalRooms} rooms`);
    
    return parts.length ? parts.join(", ") : "Add guests";
  };

  const addRoom = () => {
    setGuests((prev) => {
      const newRoom: Room = {
        id: Date.now().toString(),
        adults: 1,
        children: 0,
        childrenAges: []
      };
      const updated = {
        rooms: [...prev.rooms, newRoom]
      };
      setTimeout(() => onChange?.(updated), 0);
      return updated;
    });
  };

  const removeRoom = (roomId: string) => {
    if (guests.rooms.length <= 1) return; // Keep at least 1 room
    
    setGuests((prev) => {
      const updated = {
        rooms: prev.rooms.filter(room => room.id !== roomId)
      };
      setTimeout(() => onChange?.(updated), 0);
      return updated;
    });
  };

  const updateRoom = (roomId: string, field: keyof Omit<Room, 'id'>, value: number | number[]) => {
    setGuests((prev) => {
      const updated = {
        rooms: prev.rooms.map(room => {
          if (room.id === roomId) {
            const updatedRoom = { ...room, [field]: value };
            
            // Ensure childrenAges matches children count
            if (field === 'children') {
              const newChildren = value as number;
              const currentAges = [...updatedRoom.childrenAges];
              while (currentAges.length < newChildren) currentAges.push(5);
              if (currentAges.length > newChildren) currentAges.length = newChildren;
              updatedRoom.childrenAges = currentAges;
            }
            
            return updatedRoom;
          }
          return room;
        })
      };
      setTimeout(() => onChange?.(updated), 0);
      return updated;
    });
  };

  const updateChildAge = (roomId: string, childIndex: number, age: number) => {
    setGuests((prev) => {
      const updated = {
        rooms: prev.rooms.map(room => {
          if (room.id === roomId) {
            const newAges = [...room.childrenAges];
            newAges[childIndex] = age;
            return { ...room, childrenAges: newAges };
          }
          return room;
        })
      };
      setTimeout(() => onChange?.(updated), 0);
      return updated;
    });
  };

  return (
    <div className={`relative w-full ${className}`}>
      {/* Label */}
      <p className="text-sm mb-1.5 font-medium">{label}</p>

      {/* Trigger */}
      <button
        ref={triggerRef}
        onClick={() => setIsOpen((o) => !o)}
        className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl border border-black bg-white hover:border-gray-800 focus:border-black transition-all duration-200 text-left shadow-sm"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        {/* Guest Icon */}
        <Users className="w-4 h-4 text-gray-400" />
        <span className="text-gray-500 text-sm flex-1">{getSummary()}</span>
        <ArrowDownUp
          className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {/* Popup */}
      {isOpen && (
        <div
          ref={popupRef}
          role="dialog"
          aria-label="Select guests"
          className="absolute z-[100] top-full mt-2 left-0 w-full bg-white border border-gray-100 rounded-2xl shadow-xl p-5 animate-in overflow-y-auto max-h-[500px]"
          style={{
            animation: "slideDown 0.18s ease-out forwards",
          }}
        >
          <style>{`
            @keyframes slideDown {
              from { opacity: 0; transform: translateY(-6px); }
              to   { opacity: 1; transform: translateY(0); }
            }
            .scrollbar-hide {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
            .scrollbar-hide::-webkit-scrollbar {
              display: none;
            }
          `}</style>

          {/* Room Tabs */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 mb-6">
            {guests.rooms.map((room, roomIndex) => (
              <button
                key={room.id}
                onClick={() => setActiveRoomId(room.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap flex-shrink-0 ${
                  activeRoomId === room.id
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                Room {roomIndex + 1}
                {guests.rooms.length > 1 && (
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      removeRoom(room.id);
                      if (activeRoomId === room.id) {
                        setActiveRoomId(guests.rooms.find(r => r.id !== room.id)?.id || '');
                      }
                    }}
                    className="ml-2 text-gray-400 hover:text-white cursor-pointer"
                  >
                    ×
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Active Room Content */}
          {guests.rooms.filter(room => room.id === activeRoomId).map(room => (
            <div key={room.id} className="space-y-6">
              {/* Adults Section */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Adults</p>
                  <p className="text-sm text-gray-500">Above 12 years</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateRoom(room.id, 'adults', Math.max(1, room.adults - 1))}
                    disabled={room.adults <= 1}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-400 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-8 text-center font-medium">{room.adults}</span>
                  <button
                    onClick={() => updateRoom(room.id, 'adults', Math.min(maxAdults, room.adults + 1))}
                    disabled={room.adults >= maxAdults}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-400 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Children Section */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Children</p>
                  <p className="text-sm text-gray-500">Ages 2-12 years</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateRoom(room.id, 'children', Math.max(0, room.children - 1))}
                    disabled={room.children <= 0}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-400 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-8 text-center font-medium">{room.children}</span>
                  <button
                    onClick={() => updateRoom(room.id, 'children', Math.min(maxChildren, room.children + 1))}
                    disabled={room.children >= maxChildren}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-400 disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Children Ages */}
              {room.children > 0 && (
                <div className="space-y-3">
                  <p className="text-sm font-medium text-gray-700">Children ages</p>
                  {Array.from({ length: room.children }, (_, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Child {index + 1}</span>
                      <Selection
                        value={AGE_OPTIONS.find(option => option.value === (room.childrenAges[index] || 5)) || AGE_OPTIONS[5]}
                        onChange={(option) => {
                          const age = Array.isArray(option) ? Number(option[0]?.value) : Number(option?.value);
                          updateChildAge(room.id, index, age || 5);
                        }}
                        options={AGE_OPTIONS}
                        placeholder="Select age"
                        isSearchable={false}
                        isClearable={false}
                        className="w-32"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Add Room Button */}
          <div className="flex justify-end">
            <button
              onClick={() => {
                addRoom();
                setActiveRoomId(Date.now().toString());
              }}
              className="py-2 mt-3 px-4 text-sm font-medium text-gray-800 hover:text-black transition-all duration-200 hover:scale-[1.02] hover:shadow-md hover:bg-gray-100 relative group"
            >
              <span className="relative">
                + Add Room
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-black scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"></span>
              </span>
            </button>
          </div>

          {/* Done button */}
          <Button
            onClick={() => setIsOpen(false)}
            size="md"
            className="!mt-5 !w-full !py-2.5 !rounded-xl !bg-gray-900 !text-white !text-sm !font-semibold hover:!bg-gray-700 transition-colors duration-150"
          >
            Done
          </Button>
        </div>
      )}
    </div>
  );
};

export default GuestSelector;