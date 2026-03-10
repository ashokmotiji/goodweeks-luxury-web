"use client";

import { useState, useRef, useEffect } from "react";
import { Calendar } from "lucide-react";
import { DayPicker, DateRange as DayPickerRange } from "react-day-picker";
import "react-day-picker/dist/style.css";

export type DateRange = DayPickerRange | undefined;

interface Props {
  value: DateRange;
  onChange: (range: DateRange) => void;
  label?: string;
  numberOfMonths?: number;
  resetOnSelect?: boolean;
}

const DateRangePicker = ({
  value,
  onChange,
  label = "Check-in → Check-out",
  numberOfMonths = 2,
}: Props) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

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

      {/* Input Field */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 
        px-4 py-2.5 rounded-xl border border-black bg-white hover:border-gray-800 focus:border-black transition-all duration-200 text-left shadow-sm"
      >
        <Calendar size={18} className="text-gray-500" />

        <span className="text-sm text-gray-700">
          {value?.from
            ? `${formatDate(value.from)} → ${value.to ? formatDate(value.to) : ""
            }`
            : label}
        </span>
      </button>

      {/* Calendar Dropdown */}
      {open && (
        <div className="absolute top-full left-0 mt-3 
          bg-white rounded-2xl shadow-2xl 
          p-4 z-50 w-max">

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