"use client";

import { useState, useRef, useEffect } from "react";

export interface GuestCounts {
  adults: number;
  children: number;
  infants: number;
}

export interface GuestSelectorProps {
  value?: GuestCounts;
  onChange?: (guests: GuestCounts) => void;
  minAdults?: number;
  maxGuests?: number;
  label?: string;
  className?: string;
}

const DEFAULT_GUESTS: GuestCounts = { adults: 2, children: 0, infants: 0 };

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
    if (value) setGuests(value);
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
    setGuests((prev) => {
      const next = { ...prev };
      const newVal = prev[key] + delta;

      if (key === "adults" && newVal < minAdults) return prev;
      if (key !== "adults" && newVal < 0) return prev;
      if (key !== "infants" && totalGuests + delta > maxGuests) return prev;

      next[key] = newVal;
      // Use setTimeout to avoid setState during render
      setTimeout(() => onChange?.(next), 0);
      return next;
    });
  };

  const rows: {
    key: keyof GuestCounts;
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
        className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl border border-gray-200 bg-white hover:border-gray-300 transition-all duration-200 text-left shadow-sm"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        {/* Guest Icon */}
        <svg
          className="w-5 h-5 text-gray-400 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
          />
        </svg>
        <span className="text-gray-500 text-sm flex-1">{getSummary()}</span>
        <svg
          className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Popup */}
      {isOpen && (
        <div
          ref={popupRef}
          role="dialog"
          aria-label="Select guests"
          className="absolute z-50 top-full mt-2 left-0 w-full bg-white border border-gray-100 rounded-2xl shadow-xl p-5 animate-in"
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
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
                      </svg>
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
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Done button */}
          <button
            onClick={() => setIsOpen(false)}
            className="mt-5 w-full py-2.5 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-gray-700 transition-colors duration-150"
          >
            Done
          </button>
        </div>
      )}
    </div>
  );
};

export default GuestSelector;