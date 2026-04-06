"use client";

import { useState, useCallback } from "react";
import RangeSlider from "@/components/form/RangeSlider";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface FilterState {
  priceRange: [number, number];
  propertyRating: string[];
  mealPlan: string[];
  refundable: boolean;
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

const MEAL_PLANS = ["All", "WithMeal", "RoomOnly"];

// ─── Default filter state export ─────────────────────────────────────────────

export const defaultFilters: FilterState = {
  priceRange: [0, 500000],
  propertyRating: [],
  mealPlan: [],
  refundable: false,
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
  const pMax = maxPriceProp || 500000;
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

  // Custom meal plan selection logic
  const handleMealPlanChange = useCallback((item: string) => {
    if (item === "All") {
      // When All is selected, select All, WithMeal, and RoomOnly (all appear checked)
      onChange({ ...filters, mealPlan: ["All", "WithMeal", "RoomOnly"] });
    } else {
      // WithMeal or RoomOnly clicked
      const hasAll = filters.mealPlan.includes("All");
      const isCurrentlySelected = filters.mealPlan.includes(item);
      
      if (hasAll) {
        // All was selected, now select only the OTHER option (not the clicked one)
        // This deselects All and the clicked item, keeping only the alternative
        const otherOption = item === "WithMeal" ? "RoomOnly" : "WithMeal";
        onChange({ ...filters, mealPlan: [otherOption] });
      } else if (isCurrentlySelected) {
        // Already selected - unselect it
        onChange({ ...filters, mealPlan: [] });
      } else {
        // Not selected - select only this one (mutually exclusive)
        onChange({ ...filters, mealPlan: [item] });
      }
    }
  }, [filters, onChange]);

  const isMealPlanChecked = (item: string) => {
    return filters.mealPlan.includes(item);
  };

  const handleClear = () => onChange(defaultFilters);

  const activeCount =
    filters.propertyRating.length +
    filters.mealPlan.length +
    (filters.refundable ? 1 : 0);

  const content = (
    <>
      {/* Header */}
      <div className="flex items-center justify-between p-4">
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

      {/* Scrollable filter sections */}
      <div className="overflow-y-auto overflow-x-hidden flex-1 p-4">
        {/* Price per night */}
        <div>
          <SectionTitle>Price per night</SectionTitle>
          <RangeSlider
            min={0}
            max={pMax}
            value={filters.priceRange}
            onChange={(value) => onChange({ ...filters, priceRange: value })}
            step={100}
          />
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
                checked={isMealPlanChecked(item)}
                onChange={() => handleMealPlanChange(item)}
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
      </div>
    </>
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
        className={`hidden lg:flex flex-col w-80 flex-shrink-0 bg-white rounded-xl border border-gray-100 max-h-[calc(100vh-400px)] sticky top-6 ${className}`}
      >
        {content}
      </aside>
    </>
  );
}

export default FilterSidebar;
