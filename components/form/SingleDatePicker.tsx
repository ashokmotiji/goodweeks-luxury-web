"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Calendar } from "lucide-react";
import { DayPicker, Matcher } from "react-day-picker";
import "react-day-picker/dist/style.css";

type PopupPosition = "top" | "bottom";

interface Props {
  value?: Date;
  onChange: (date: Date | undefined) => void;
  label?: string;
  labelClassName?: string;
  required?: boolean;
  placeholder?: string;
  numberOfMonths?: number;
  disabled?: Matcher | Matcher[];
}

const SingleDatePicker = ({
  value,
  onChange,
  label,
  labelClassName,
  required,
  placeholder = "Select date",
  numberOfMonths = 1,
  disabled,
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
        <label className={`block text-sm font-normal mb-1.5 ${labelClassName}`}>
          {label}
          {required && <span className="ml-0.5 text-red-500">*</span>}
        </label>
      )}

      {/* Input Field */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 
        p-[12px] rounded-lg border border-[#999999] bg-white hover:border-gray-700 focus:border-gray-900 transition-all duration-200 text-left shadow-sm"
      >
        <Calendar size={18} className="text-gray-500" />

        <span className="text-sm text-gray-700">
          {value ? formatDate(value) : placeholder}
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
            mode="single"
            selected={value}
            onSelect={(date) => {
              onChange(date);
              setOpen(false);
            }}
            numberOfMonths={numberOfMonths}
            disabled={disabled}
            required={false}
            captionLayout="dropdown"
            fromYear={2000}
            toYear={2035}
          />
        </div>
      )}
    </div>
  );
};

export default SingleDatePicker;
