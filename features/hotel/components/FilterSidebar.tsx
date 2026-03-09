"use client";

import { useState, useCallback } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface FilterState {
  priceRange: number;
  propertyRating: number[];
  mealPlan: string[];
  roomType: string[];
  bedType: string[];
  refundable: boolean;
  inclusions: string[];
  hotelFacilities: string[];
}

interface FilterSidebarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  className?: string;
  maxPrice?: number;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const PROPERTY_RATINGS = [
  { label: "1 star", count: 23 },
  { label: "2 star", count: 203 },
  { label: "3 star", count: 83 },
  { label: "4 star", count: 356 },
  { label: "5 star", count: 345 },
];

const MEAL_PLANS = ["Breakfast Included", "Half Board"];

const ROOM_TYPES = ["Ocean King Room", "Palm King Room", "Ocean Queen Room"];

const BED_TYPES = ["1 King Bed", "2 Queen Beds"];

const INCLUSIONS = [
  "Free water park passes",
  "Free breakfast",
  "Free valet parking",
  "Free self parking",
  "Half board",
];

const HOTEL_FACILITIES = [
  "Smoke-free property",
  "Meeting rooms",
  "Wedding services",
  "Outdoor seasonal pool",
  "Billiards or pool table",
  "Tours/ticket assistance",
  "Free WiFi",
  "Free self parking",
  "Ballroom",
  "Banquet hall",
  "Number of bars/lounges - 1",
  "Number of coffee shops/cafes - 1",
  "Luggage storage",
  "Terrace",
  "Newspapers in lobby (surcharge)",
  "Babysitting or childcare (surcharge)",
  "Multilingual staff",
  "Safe-deposit box at front desk",
  "24-hour front desk",
  "Dry cleaning/laundry service",
  "Fireplace in lobby",
  "Breakfast available (surcharge)",
  "Laundry facilities",
  "Garden",
  "Concierge services",
  "Airport transportation (surcharge)",
  "Elevator",
];

// ─── Default filter state export ─────────────────────────────────────────────

export const defaultFilters: FilterState = {
  priceRange: 5000,
  propertyRating: [],
  mealPlan: [],
  roomType: [],
  bedType: [],
  refundable: false,
  inclusions: [],
  hotelFacilities: [],
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-sm font-semibold text-gray-900 mb-3">{children}</h3>
  );
}

function Divider() {
  return <hr className="border-gray-200 my-4" />;
}

interface CheckboxItemProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  count?: number;
}

function CheckboxItem({ label, checked, onChange, count }: CheckboxItemProps) {
  return (
    <label className="flex items-center justify-between gap-2 cursor-pointer group py-0.5">
      <div className="flex items-center gap-2">
        <div
          className={`w-4 h-4 rounded border flex-shrink-0 flex items-center justify-center transition-colors ${checked
              ? "bg-gray-900 border-gray-900"
              : "border-gray-300 group-hover:border-gray-500"
            }`}
          onClick={() => onChange(!checked)}
        >
          {checked && (
            <svg
              className="w-2.5 h-2.5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          )}
        </div>
        <span className="text-sm text-gray-700 group-hover:text-gray-900 select-none">
          {label}
        </span>
      </div>
      {count !== undefined && (
        <span className="text-xs text-gray-400 flex-shrink-0">{count}</span>
      )}
      <input
        type="checkbox"
        className="sr-only"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
    </label>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export const FilterSidebar = ({
  filters,
  onChange,
  className = "",
  maxPrice: maxPriceProp,
}: FilterSidebarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const pMax = maxPriceProp || 50000;

  const toggleArrayItem = useCallback(
    (key: keyof FilterState, item: string) => {
      const arr = filters[key] as string[];
      const updated = arr.includes(item)
        ? arr.filter((i) => i !== item)
        : [...arr, item];
      onChange({ ...filters, [key]: updated });
    },
    [filters, onChange]
  );

  const isChecked = (key: keyof FilterState, item: string) =>
    (filters[key] as string[]).includes(item);

  const handleClear = () => onChange(defaultFilters);

  const activeCount =
    filters.propertyRating.length +
    filters.mealPlan.length +
    filters.roomType.length +
    filters.bedType.length +
    (filters.refundable ? 1 : 0) +
    filters.inclusions.length +
    filters.hotelFacilities.length;

  const content = (
    <div className="space-y-0">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-semibold text-gray-900">Filters</h2>
        {activeCount > 0 && (
          <button
            onClick={handleClear}
            className="text-xs text-blue-600 hover:text-blue-800 font-medium"
          >
            Clear all ({activeCount})
          </button>
        )}
      </div>

      {/* Price per night */}
      <div>
        <SectionTitle>Price per night</SectionTitle>
        <input
          type="range"
          min={0}
          max={pMax}
          step={100}
          value={filters.priceRange}
          onChange={(e) =>
            onChange({ ...filters, priceRange: Number(e.target.value) })
          }
          className="w-full h-1 bg-gray-200 rounded-full appearance-none cursor-pointer accent-gray-900"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>₹0</span>
          <span className="font-medium text-gray-700">
            ₹{filters.priceRange.toLocaleString()}
          </span>
          <span>₹{pMax.toLocaleString()}</span>
        </div>
      </div>

      <Divider />

      {/* Property Rating */}
      <div>
        <SectionTitle>Property rating</SectionTitle>
        <div className="space-y-1.5">
          {PROPERTY_RATINGS.map(({ label, count }) => (
            <CheckboxItem
              key={label}
              label={label}
              checked={isChecked("propertyRating", label)}
              onChange={() => toggleArrayItem("propertyRating", label)}
              count={count}
            />
          ))}
        </div>
      </div>

      <Divider />

      {/* Meal Plan */}
      <div>
        <SectionTitle>Meal Plan</SectionTitle>
        <div className="space-y-1.5">
          {MEAL_PLANS.map((item) => (
            <CheckboxItem
              key={item}
              label={item}
              checked={isChecked("mealPlan", item)}
              onChange={() => toggleArrayItem("mealPlan", item)}
            />
          ))}
        </div>
      </div>

      <Divider />

      {/* Room Type */}
      <div>
        <SectionTitle>Room Type</SectionTitle>
        <div className="space-y-1.5">
          {ROOM_TYPES.map((item) => (
            <CheckboxItem
              key={item}
              label={item}
              checked={isChecked("roomType", item)}
              onChange={() => toggleArrayItem("roomType", item)}
            />
          ))}
        </div>
      </div>

      <Divider />

      {/* Bed Type */}
      <div>
        <SectionTitle>Bed Type</SectionTitle>
        <div className="space-y-1.5">
          {BED_TYPES.map((item) => (
            <CheckboxItem
              key={item}
              label={item}
              checked={isChecked("bedType", item)}
              onChange={() => toggleArrayItem("bedType", item)}
            />
          ))}
        </div>
      </div>

      <Divider />

      {/* Refundable */}
      <div>
        <SectionTitle>Refundable</SectionTitle>
        <CheckboxItem
          label="Fully Refundable"
          checked={filters.refundable}
          onChange={(checked) => onChange({ ...filters, refundable: checked })}
        />
      </div>

      <Divider />

      {/* Inclusions */}
      <div>
        <SectionTitle>Inclusions</SectionTitle>
        <div className="space-y-1.5">
          {INCLUSIONS.map((item) => (
            <CheckboxItem
              key={item}
              label={item}
              checked={isChecked("inclusions", item)}
              onChange={() => toggleArrayItem("inclusions", item)}
            />
          ))}
        </div>
      </div>

      <Divider />

      {/* Hotel Facilities */}
      <div>
        <SectionTitle>Hotel Facilities</SectionTitle>
        <div className="space-y-1.5">
          {HOTEL_FACILITIES.map((item) => (
            <CheckboxItem
              key={item}
              label={item}
              checked={isChecked("hotelFacilities", item)}
              onChange={() => toggleArrayItem("hotelFacilities", item)}
            />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile toggle button */}
      <button
        className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-full shadow-lg text-sm font-medium"
        onClick={() => setIsOpen(true)}
      >
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 4a1 1 0 011-1h16a1 1 0 010 2H4a1 1 0 01-1-1zm3 6a1 1 0 011-1h10a1 1 0 010 2H7a1 1 0 01-1-1zm3 6a1 1 0 011-1h4a1 1 0 010 2h-4a1 1 0 01-1-1z"
          />
        </svg>
        Filters
        {activeCount > 0 && (
          <span className="bg-white text-gray-900 rounded-full w-5 h-5 text-xs flex items-center justify-center font-semibold">
            {activeCount}
          </span>
        )}
      </button>

      {/* Mobile drawer overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile drawer */}
      <div
        className={`lg:hidden fixed inset-y-0 left-0 z-50 w-80 bg-white overflow-y-auto p-5 transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="flex items-center justify-between mb-4">
          <span className="font-semibold text-gray-900">Filters</span>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 rounded hover:bg-gray-100"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        {content}
      </div>

      {/* Desktop sidebar */}
      <aside
        className={`hidden lg:block w-52 flex-shrink-0 bg-white rounded-xl border border-gray-100 p-4 overflow-y-auto max-h-[calc(100vh-120px)] sticky top-6 ${className}`}
      >
        {content}
      </aside>
    </>
  );
}

export default FilterSidebar;
