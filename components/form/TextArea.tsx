"use client";

import React, { TextareaHTMLAttributes, forwardRef } from "react";

export interface TextAreaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className"> {
  label?: string;
  error?: string;
  className?: string;
  inputClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
  required?: boolean;
}

const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      label,
      error,
      className = "",
      inputClassName = "",
      labelClassName = "",
      errorClassName = "",
      required = false,
      placeholder,
      rows = 4,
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
          className={`flex items-start border border-[#999999] rounded-lg p-3 bg-white focus-within:border-gray-900 transition-colors ${error ? "border-red-500" : ""}`}
        >
          <textarea
            ref={ref}
            placeholder={placeholder}
            required={required}
            rows={rows}
            className={`w-full border-none outline-none bg-transparent text-sm text-[#010101] placeholder-gray-300 resize-none ${inputClassName}`}
            {...rest}
          />
        </div>
        {error && (
          <p className={`mt-1 text-xs text-red-500 ${errorClassName}`}>{error}</p>
        )}
      </div>
    );
  }
);

TextArea.displayName = "TextArea";

export default TextArea;
