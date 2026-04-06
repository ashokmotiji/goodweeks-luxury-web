"use client";

import React, { useState } from "react";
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

  const [hoveredHandle, setHoveredHandle] = useState<number | null>(null);

  // ✅ FIXED handleRender
  const handleRender = (node: React.ReactElement, props: any) => {
    const isHovered = hoveredHandle === props.index;
    const isDragging = props.dragging;
    const showTooltip = isHovered || isDragging;

    return React.cloneElement(node, {
      onMouseEnter: () => setHoveredHandle(props.index),
      onMouseLeave: () => setHoveredHandle(null),

      children: (
        <>
          {/* Tooltip */}
          <span
            style={{
              position: "absolute",
              top: -32,
              left: "50%",
              transform: showTooltip
                ? "translate(-50%, 0)"
                : "translate(-50%, 5px)",
              backgroundColor: "#1f2937",
              color: "white",
              padding: "4px 8px",
              borderRadius: "4px",
              fontSize: "12px",
              whiteSpace: "nowrap",
              opacity: showTooltip ? 1 : 0,
              transition: "all 0.15s ease",
              pointerEvents: "none",
              zIndex: 1000,
            }}
          >
            {formatValue(props.value)}
          </span>

          {/* Arrow */}
          <span
            style={{
              position: "absolute",
              top: -12,
              left: "50%",
              transform: "translateX(-50%)",
              width: 0,
              height: 0,
              borderLeft: "5px solid transparent",
              borderRight: "5px solid transparent",
              borderBottom: "5px solid #1f2937",
              opacity: showTooltip ? 1 : 0,
              transition: "all 0.15s ease",
              pointerEvents: "none",
            }}
          />
        </>
      ),
    } as React.HTMLAttributes<HTMLElement>);
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {label && (
        <label className="block text-sm font-semibold text-gray-900">
          {label}
        </label>
      )}

      <Slider
        range
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={handleChange}
        handleRender={handleRender}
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

      <div className="flex justify-between text-sm text-gray-400 mt-2">
        <span>{formatValue(min)}</span>
        <span>{formatValue(max)}</span>
      </div>
    </div>
  );
};

export default RangeSlider;