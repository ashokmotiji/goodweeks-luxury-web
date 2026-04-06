"use client";

import React, { forwardRef } from "react";
import Select, { MultiValue, SingleValue, StylesConfig, GroupBase } from "react-select";

export interface SelectionOption {
  label: string;
  value: string | number;
  disabled?: boolean;
  isoCode?: string;
}

export interface SelectionProps {
  label?: string;
  options: SelectionOption[];
  value?: SelectionOption | SelectionOption[] | null;
  onChange?: (value: SelectionOption | SelectionOption[] | null) => void;
  error?: string;
  required?: boolean;
  placeholder?: string;
  isMulti?: boolean;
  isSearchable?: boolean;
  isDisabled?: boolean;
  isClearable?: boolean;
  className?: string;
  labelClassName?: string;
  errorClassName?: string;
  customStyles?: StylesConfig<SelectionOption, boolean, GroupBase<SelectionOption>>;
}

const Selection = forwardRef<HTMLDivElement, SelectionProps>(
  (
    {
      label,
      options,
      value,
      onChange,
      error,
      required = false,
      placeholder = "Select an option",
      isMulti = false,
      isSearchable = true,
      isDisabled = false,
      isClearable = true,
      className = "",
      labelClassName = "",
      errorClassName = "",
      customStyles: userStyles,
    },
    ref
  ) => {
    const handleChange = (
      newValue: MultiValue<SelectionOption> | SingleValue<SelectionOption>
    ) => {
      if (isMulti) {
        onChange?.(newValue as SelectionOption[]);
      } else {
        onChange?.(newValue as SelectionOption | null);
      }
    };

    // Custom styles for react-select
    const defaultStyles: StylesConfig<SelectionOption, boolean, GroupBase<SelectionOption>> = {
      control: (base, state) => ({
        ...base,
        border: error ? "1px solid #ef4444" : "1px solid #999999",
        borderRadius: "8px",
        padding: "2px 8px",
        minHeight: "45.6px",
        backgroundColor: isDisabled ? "#f3f4f6" : "#ffffff",
        boxShadow: "none",
        "&:hover": {
          borderColor: error ? "#ef4444" : "#374151",
        },
      }),
      valueContainer: (base) => ({
        ...base,
        padding: "0 4px",
      }),
      placeholder: (base) => ({
        ...base,
        color: "#9ca3af",
        fontSize: "14px",
      }),
      input: (base) => ({
        ...base,
        color: "#1f2937",
        fontSize: "14px",
        margin: "0",
        padding: "0",
      }),
      singleValue: (base) => ({
        ...base,
        color: "#1f2937",
        fontSize: "14px",
      }),
      multiValue: (base) => ({
        ...base,
        backgroundColor: "#000000",
        borderRadius: "4px",
        margin: "2px",
      }),
      multiValueLabel: (base) => ({
        ...base,
        color: "#ffffff",
        fontSize: "13px",
        padding: "2px 6px",
      }),
      multiValueRemove: (base) => ({
        ...base,
        color: "#ffffff",
        borderRadius: "0 4px 4px 0",
        "&:hover": {
          backgroundColor: "#374151",
          color: "#ffffff",
        },
      }),
      option: (base, state) => ({
        ...base,
        backgroundColor: state.isSelected
          ? "#000000"
          : state.isFocused
            ? "#f3f4f6"
            : "#ffffff",
        color: state.isSelected ? "#ffffff" : "#1f2937",
        fontSize: "14px",
        padding: "10px 16px",
        cursor: state.isDisabled ? "not-allowed" : "pointer",
        opacity: state.isDisabled ? 0.5 : 1,
        "&:active": {
          backgroundColor: state.isSelected ? "#000000" : "#e5e7eb",
        },
      }),
      menu: (base) => ({
        ...base,
        borderRadius: "8px",
        border: "1px solid #e5e7eb",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
        marginTop: "4px",
        zIndex: 1050,
      }),
      menuList: (base) => ({
        ...base,
        borderRadius: "8px",
        padding: "4px 0",
      }),
      noOptionsMessage: (base) => ({
        ...base,
        color: "#9ca3af",
        fontSize: "14px",
        padding: "12px 16px",
      }),
      indicatorSeparator: () => ({
        display: "none",
      }),
      dropdownIndicator: (base, state) => ({
        ...base,
        color: "#9ca3af",
        padding: "8px",
        transform: state.selectProps.menuIsOpen ? "rotate(180deg)" : "rotate(0deg)",
        transition: "transform 0.2s ease",
        "&:hover": {
          color: "#6b7280",
        },
      }),
      clearIndicator: (base) => ({
        ...base,
        color: "#9ca3af",
        padding: "6px",
        "&:hover": {
          color: "#6b7280",
        },
      }),

      ...userStyles,
    };

    return (
      <div ref={ref} className={className}>
        {label && (
          <label className={`block text-sm font-normal mb-1.5 ${labelClassName}`}>
            {label}
            {required && <span className="ml-0.5 text-red-500">*</span>}
          </label>
        )}

        <Select<SelectionOption, boolean>
          // menuIsOpen={true}
          options={options}
          value={value}
          onChange={handleChange}
          isMulti={isMulti}
          isSearchable={isSearchable}
          isDisabled={isDisabled}
          isClearable={isClearable}
          placeholder={placeholder}
          styles={defaultStyles}
          classNamePrefix="selection"
          getOptionValue={(option) => String(option.value)}
        />
         {error ? (
          <p className={`mt-1 text-xs text-red-500 ${errorClassName}`}>
            {error}
          </p>
        ) : (
          <p className="mt-1 text-xs text-transparent">&nbsp;</p>
        )}
      </div>
    );
  }
);

Selection.displayName = "Selection";

export default Selection;
