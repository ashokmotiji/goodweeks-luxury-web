"use client";

import React, { InputHTMLAttributes, forwardRef } from "react";

export interface InputFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "className"> {
  label?: string;
  error?: string;
  icon?: React.ComponentType<{ className?: string }>;
  className?: string;
  inputClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
  required?: boolean;
  border?: string;
}

const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      label,
      error,
      icon: Icon,
      className = "",
      inputClassName = "",
      labelClassName = "",
      errorClassName = "",
      required = false,
      type = "text",
      placeholder,
      border,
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
        <div
          className={`flex items-center border border-[#999999] rounded-lg p-3 gap-2.5 bg-white focus-within:border-gray-900 transition-colors ${error ? "border-red-500" : ""
            } ${border ? border : ""}`}
        >
          {Icon && <Icon className="w-4 h-4 text-[#010101] shrink-0" />}
          <input
            ref={ref}
            type={type}
            placeholder={placeholder}
            required={required}
            className={`w-full border-none outline-none bg-transparent text-sm text-[#010101] placeholder-gray-300 ${inputClassName} ${rest.disabled ? "opacity-50 cursor-not-allowed" : ""}`}
            {...rest}
          />
        </div>
        {error ? (
          <p className={`mt-1 text-xs text-red-500 ${errorClassName}`}>{error}</p>
        ) : (
          <p className="mt-1 text-xs text-transparent">&nbsp;</p>
        )}
      </div>
    );
  }
);

InputField.displayName = "InputField";

export default InputField;
