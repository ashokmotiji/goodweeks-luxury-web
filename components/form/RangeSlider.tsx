"use client";

import React from "react";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";

export interface RangeSliderProps {
  min: number;
  max: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
  step?: number;
  label?: string;
  formatValue?: (value: number) => string;
  className?: string;
}

const RangeSlider: React.FC<RangeSliderProps> = ({
  min,
  max,
  value,
  onChange,
  step = 100,
  label,
  formatValue = (v) => `₹${v.toLocaleString()}`,
  className = "",
}) => {
  const handleChange = (val: number | number[]) => {
    if (Array.isArray(val) && val.length === 2) {
      onChange([val[0], val[1]]);
    }
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {label && (
        <label className="block text-sm font-semibold text-gray-900">
          {label}
        </label>
      )}

      {/* Dual Range Slider */}
      <Slider
        range
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={handleChange}
        allowCross={false}
        styles={{
          track: { backgroundColor: "#0A0A0A", height: 6, borderRadius: 3 },
          rail: { backgroundColor: "#E5E7EB", height: 6, borderRadius: 3 },
          handle: {
            backgroundColor: "#F59E0B",
            borderColor: "#F59E0B",
            width: 20,
            height: 20,
            marginTop: -7,
            opacity: 1,
            boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
          },
        }}
        className="w-full"
      />

      {/* Min/Max labels */}
      <div className="flex justify-between text-sm text-gray-400 mt-2">
        <span>{formatValue(min)}</span>
        <span>{formatValue(max)}</span>
      </div>
    </div>
  );
};

export default RangeSlider;
