"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowDownUp, Minus, Plus, Users } from "lucide-react";
import Button from "@/components/ui/Button";

export interface GuestCounts {
  adults: number;
  children: number;
  infants: number;
  childrenAges: number[];
}

export interface GuestSelectorProps {
  value?: GuestCounts;
  onChange?: (guests: GuestCounts) => void;
  minAdults?: number;
  maxGuests?: number;
  label?: string;
  className?: string;
}

const DEFAULT_GUESTS: GuestCounts = { adults: 2, children: 0, infants: 0, childrenAges: [] };

const GuestSelector = ({
  value,
  onChange,
  minAdults = 1,
  maxGuests = 16,
  label = "Guests",
  className = "",
}: GuestSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [guests, setGuests] = useState<GuestCounts>(value ?? DEFAULT_GUESTS);
  const popupRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Sync external value
  useEffect(() => {
    if (value) {
      // Ensure childrenAges length matches children count
      const syncAges = [...(value.childrenAges || [])];
      while (syncAges.length < value.children) syncAges.push(5);
      if (syncAges.length > value.children) syncAges.length = value.children;
      
      setGuests({ ...value, childrenAges: syncAges });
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

  const totalGuests = guests.adults + guests.children;

  const getSummary = () => {
    const parts: string[] = [];
    const total = guests.adults + guests.children;
    if (total > 0) parts.push(`${total} guest${total !== 1 ? "s" : ""}`);
    if (guests.infants > 0)
      parts.push(`${guests.infants} infant${guests.infants !== 1 ? "s" : ""}`);
    return parts.length ? parts.join(", ") : "Add guests";
  };

  const update = (key: keyof GuestCounts, delta: number) => {
    if (key === "childrenAges") return;

    setGuests((prev) => {
      const next = { ...prev };
      const newVal = prev[key] as number + delta;

      if (key === "adults" && newVal < minAdults) return prev;
      if (key !== "adults" && newVal < 0) return prev;
      if (key !== "infants" && totalGuests + delta > maxGuests) return prev;

      next[key] = newVal as any;

      // Manage children ages array
      if (key === "children") {
        if (delta > 0) {
          next.childrenAges = [...prev.childrenAges, 5]; // Default age 5
        } else {
          next.childrenAges = prev.childrenAges.slice(0, -1);
        }
      }

      // Use setTimeout to avoid setState during render
      setTimeout(() => onChange?.(next), 0);
      return next;
    });
  };

  const updateChildAge = (index: number, age: number) => {
    setGuests((prev) => {
      const nextAges = [...prev.childrenAges];
      nextAges[index] = age;
      const next = { ...prev, childrenAges: nextAges };
      setTimeout(() => onChange?.(next), 0);
      return next;
    });
  };

  const rows: {
    key: keyof Omit<GuestCounts, "childrenAges">;
    label: string;
    sublabel: string;
    min: number;
  }[] = [
      { key: "adults", label: "Adults", sublabel: "Ages 13 or above", min: minAdults },
      { key: "children", label: "Children", sublabel: "Ages 2–12", min: 0 },
      { key: "infants", label: "Infants", sublabel: "Under 2", min: 0 },
    ];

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
          className="absolute z-[100] top-full mt-2 left-0 w-full bg-white border border-gray-100 rounded-2xl shadow-xl p-5 animate-in overflow-y-auto max-h-[400px]"
          style={{
            animation: "slideDown 0.18s ease-out forwards",
          }}
        >
          <style>{`
            @keyframes slideDown {
              from { opacity: 0; transform: translateY(-6px); }
              to   { opacity: 1; transform: translateY(0); }
            }
          `}</style>

          <div className="space-y-5">
            {rows.map((row, i) => (
              <div key={row.key}>
                {i > 0 && <div className="border-t border-gray-100 mb-5" />}
                <div className="flex items-center justify-between">
                  {/* Labels */}
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{row.label}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{row.sublabel}</p>
                  </div>

                  {/* Counter */}
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => update(row.key, -1)}
                      disabled={guests[row.key] <= row.min}
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-gray-400 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-150"
                      aria-label={`Decrease ${row.label}`}
                    >
                      <Minus size={16} />
                    </button>

                    <span className="w-5 text-center text-sm font-semibold text-gray-800 tabular-nums">
                      {guests[row.key]}
                    </span>

                    <button
                      onClick={() => update(row.key, 1)}
                      disabled={row.key !== "infants" && totalGuests >= maxGuests}
                      className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-gray-400 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-150"
                      aria-label={`Increase ${row.label}`}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                {/* Children Ages Selection */}
                {row.key === "children" && guests.children > 0 && (
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {guests.childrenAges.map((age, childIdx) => (
                      <div key={childIdx} className="flex flex-col gap-1">
                        <label className="text-[10px] text-gray-400 uppercase font-bold">Child {childIdx + 1} Age</label>
                        <select
                          value={age}
                          onChange={(e) => updateChildAge(childIdx, parseInt(e.target.value))}
                          className="text-xs border border-gray-200 rounded-lg p-1.5 focus:border-black outline-none"
                        >
                          {Array.from({ length: 11 }, (_, i) => i + 2).map((a) => (
                            <option key={a} value={a}>{a} years</option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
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