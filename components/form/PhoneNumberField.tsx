import React, { useState } from "react";
import PhoneInput, { PhoneInputProps } from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import {
    isSupportedCountry,
    parsePhoneNumberFromString,
    type CountryCode,
} from "libphonenumber-js";

export interface PhoneMetadata {
    /** National number without dial code (e.g. "9876543210") */
    nationalNumber: string;
    /** Dial code with + prefix (e.g. "+91") */
    dialCode: string;
    /** 2-letter ISO country code (e.g. "IN") */
    countryISO: string;
}

type PhoneNumberFieldProps = {
    label: React.ReactNode;
    labelClassName?: string;
    error?: string;
    required?: boolean;
    className?: string;
    inputClassName?: string;
    buttonClassName?: string;
    disableValidation?: boolean;
    /** Called with parsed phone metadata whenever the value changes */
    onPhoneMetadata?: (meta: PhoneMetadata) => void;
} & Omit<PhoneInputProps, "inputClass" | "containerClass" | "specialLabel">;

const dropdownClasses =
    "!bg-white dark:!bg-[#0A0A0A] !text-black dark:!text-[#EFDBD3] !border !border-[#999] dark:!border-[#595959] !rounded-[8px] !shadow-lg gw-phone-dropdown";

const PhoneNumberField: React.FC<PhoneNumberFieldProps> = ({
    label,
    labelClassName = "",
    error: externalError,
    required = false,
    className,
    inputClassName = "",
    buttonClassName = "",
    value,
    onChange,
    onPhoneMetadata,
    disableValidation = false,
    ...rest
}) => {
    const [localError, setLocalError] = useState<string | undefined>();

    const handleChange: PhoneInputProps["onChange"] = (rawValue, country, e, formattedValue) => {
        if (!onChange) return;

        const dialCode = (country as any)?.dialCode as string | undefined;
        const countryCode = (country as any)?.countryCode as string | undefined;

        const rawValueStr = String(rawValue ?? "");
        const nationalNumber =
            dialCode && rawValueStr.startsWith(dialCode)
                ? rawValueStr.slice(dialCode.length)
                : dialCode && dialCode.startsWith(rawValueStr)
                    ? ""
                    : rawValueStr;

        // Use libphonenumber-js to validate the number
        let validationError: string | undefined;
        const upperCountryCode = countryCode?.toUpperCase();

        // Check if phone number is required but empty
        if (required && !nationalNumber && dialCode) {
            validationError = "Phone number is required";
        }
        // Trigger validation if there's at least some national number OR if we have a dial code we want to ensure's followed by a number
        else if (!disableValidation && dialCode && upperCountryCode && isSupportedCountry(upperCountryCode)) {
            const phoneNumber = parsePhoneNumberFromString(
                `+${dialCode}${nationalNumber}`,
                upperCountryCode as CountryCode,
            );

            if (!phoneNumber?.isValid()) {
                // Only show "Invalid" if the user has started typing or if we want to be strict
                if (nationalNumber.length > 0) {
                    validationError = "Invalid phone number for selected country";
                }
            }
        }

        setLocalError(validationError);

        const valueWithCountryCode = dialCode
            ? `+${dialCode}${nationalNumber ? `${nationalNumber}` : ""}`
            : rawValueStr;

        // Expose parsed phone metadata
        if (onPhoneMetadata && dialCode) {
            onPhoneMetadata({
                nationalNumber,
                dialCode: `+${dialCode}`,
                countryISO: upperCountryCode || '',
            });
        }

        onChange(valueWithCountryCode, country, e, formattedValue);
    };

    const displayError = externalError || localError;

    return (
        <div className={className}>
            <label className={`block text-sm font-normal mb-1.5 ${labelClassName}`}>
                {label}
                {required && <span className="ml-0.5 text-red-500">*</span>}
            </label>
            <PhoneInput
                value={value}
                placeholder="Enter your phone number"
                onChange={handleChange}
                specialLabel=""
                country={rest.country || "in"}
                containerClass="w-full"
                inputClass={`!w-full !h-auto !rounded-lg !border !border-[#999999] !py-3 !text-sm !text-[#010101] focus:!outline-none focus:!border-gray-900 ${displayError ? "!border-red-500" : ""} ${inputClassName}`}
                buttonClass={`!border-[#999999] !rounded-l-lg ${buttonClassName} ${displayError ? "!border-red-500" : ""}`}
                dropdownClass={dropdownClasses}
                inputProps={{
                    required,
                    ...rest.inputProps,
                }}
                {...rest}
            />
            {displayError ? (
                <p className="mt-1 text-xs text-red-500">{displayError}</p>
            ) : (
                <p className="mt-1 text-xs text-transparent">&nbsp;</p>
            )}
        </div>
    );
};

export default PhoneNumberField;
