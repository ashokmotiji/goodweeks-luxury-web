"use client";

import React, { forwardRef } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";

export interface DropDownOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}

export interface DropDownProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "className"> {
  label?: string;
  options: DropDownOption[];
  error?: string;
  required?: boolean;
  className?: string;
  selectClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
  placeholder?: string;
  border?: string;
}

const DropDown = forwardRef<HTMLSelectElement, DropDownProps>(
  (
    {
      label,
      options,
      error,
      required = false,
      className = "",
      selectClassName = "",
      labelClassName = "",
      errorClassName = "",
      placeholder = "Select an option",
      border,
      value,
      ...rest
    },
    ref
  ) => {
    return (
      <div className={className}>
        {label && (
          <label className={`block text-sm font-normal mb-1.5 ${labelClassName}`}>
            {label}
            {required && <span className="ml-0.5 text-red-500">*</span>}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            value={value}
            className={`w-full appearance-none px-4 py-3 rounded-lg border text-sm text-gray-800 bg-white outline-none transition pr-10
              ${error ? "border-red-500" : "border-[#999999] focus:border-gray-900"}
              ${border ? border : ""}
              ${selectClassName}`}
            {...rest}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
          </select>
          {/* Custom dropdown arrow */}
          <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
            <ArrowDown
              width={15}
              height={15}
            />
          </div>
        </div>
        {error && (
          <p className={`mt-1 text-xs text-red-500 ${errorClassName}`}>
            {error}
          </p>
        )}
      </div>
    );
  }
);

DropDown.displayName = "DropDown";

export default DropDown;