"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Calendar } from "lucide-react";
import { DayPicker, DateRange as DayPickerRange } from "react-day-picker";
import "react-day-picker/dist/style.css";

type PopupPosition = "top" | "bottom";

export type DateRange = DayPickerRange | undefined;

interface Props {
  value: DateRange;
  onChange: (range: DateRange) => void;
  label?: string;
  placeholder?: string;
  numberOfMonths?: number;
  resetOnSelect?: boolean;
}

const DateRangePicker = ({
  value,
  onChange,
  label,
  placeholder = "Check-in → Check-out",
  numberOfMonths = 2,
}: Props) => {
  const [open, setOpen] = useState(false);
  const [popupPosition, setPopupPosition] = useState<PopupPosition>("bottom");
  const ref = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  // Calculate best popup position based on available space
  const calculatePosition = useCallback((): PopupPosition => {
    if (!ref.current || !popupRef.current) return "bottom";

    const triggerRect = ref.current.getBoundingClientRect();
    const popupRect = popupRef.current.getBoundingClientRect();
    const margin = 12;

    const space = {
      top: triggerRect.top - margin,
      bottom: window.innerHeight - triggerRect.bottom - margin,
    };

    const popupHeight = popupRect.height || 350;
    const fitsBottom = space.bottom >= popupHeight;
    const fitsTop = space.top >= popupHeight;

    if (fitsBottom) return "bottom";
    if (fitsTop) return "top";
    return space.bottom > space.top ? "bottom" : "top";
  }, []);

  // Update position when opening
  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => {
        setPopupPosition(calculatePosition());
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [open, calculatePosition]);

  // Recalculate on window resize
  useEffect(() => {
    if (!open) return;

    const handleResize = () => {
      setPopupPosition(calculatePosition());
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [open, calculatePosition]);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const formatDate = (date?: Date) =>
    date ? date.toLocaleDateString("en-IN") : "";

  return (
    <div className="relative w-full" ref={ref}>
      {label && (
        <label className="block text-sm font-normal mb-1.5">
          {label}
        </label>
      )}

      {/* Input Field */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 
        px-4 py-2.5 rounded-lg border border-[#999999] bg-white hover:border-gray-700 focus:border-gray-900 transition-all duration-200 text-left shadow-sm"
      >
        <Calendar size={18} className="text-gray-500" />

        <span className="text-sm text-gray-700">
          {value?.from
            ? `${formatDate(value.from)} → ${value.to ? formatDate(value.to) : ""}`
            : placeholder}
        </span>
      </button>

      {/* Calendar Dropdown */}
      {open && (
        <div
          ref={popupRef}
          className={`absolute bg-white rounded-2xl shadow-2xl p-4 z-50 w-max ${popupPosition === "bottom"
            ? "top-full left-0 mt-3"
            : "bottom-full left-0 mb-3"
            }`}
        >
          <DayPicker
            mode="range"
            selected={value}
            onSelect={onChange}
            numberOfMonths={numberOfMonths}
            disabled={{ before: new Date() }}
          />
        </div>
      )}
    </div>
  );
};

export default DateRangePicker;