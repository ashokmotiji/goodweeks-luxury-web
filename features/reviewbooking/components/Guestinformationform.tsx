"use client";

import React from "react";
import { UseFormRegister, FieldErrors, Control, Controller } from "react-hook-form";
import { PassengerType } from "@/features/reviewbooking/types/reviewbooking.types";
import InputField from "@/components/form/InputField";
import PhoneNumberField from "@/components/form/PhoneNumberField";
import Selection, { SelectionOption } from "@/components/form/Selection";

// ─── Constants ──────────────────────────────────────────────────────────────

const PASSENGER_TYPES: SelectionOption[] = [
  { label: "Adult", value: "adult" },
  { label: "Child", value: "child" },
  { label: "Infant", value: "infant" },
];

// ─── Props ────────────────────────────────────────────────────────────────────

interface GuestInformationFormProps {
  roomIndex?: number;                                    // 0-based, default 0
  register: UseFormRegister<any>;
  errors: FieldErrors<any>;
  control: Control<any>;
  showAdditionalGuests?: boolean;
  additionalGuestCount?: number;                         // how many extra guest rows
  className?: string;
}

// ─── Component ────────────────────────────────────────────────────────────────

const GuestInformationForm: React.FC<GuestInformationFormProps> = ({
  roomIndex = 0,
  register,
  errors,
  control,
  showAdditionalGuests = true,
  additionalGuestCount = 1,
  className = "",
}) => {
  const roomErrors = (errors.rooms as any)?.[roomIndex];
  const base = `rooms.${roomIndex}` as const;

  return (
    <div className={`rounded-2xl border border-gray-200 bg-white p-6 shadow-sm ${className}`}>
      {/* ── Section Title ── */}
      <h2 className="text-base font-bold text-gray-800 mb-4">Guest Information</h2>

      {/* ── Room Label ── */}
      <p className="text-sm font-semibold italic text-gray-700 mb-4">
        For Room {roomIndex + 1}
      </p>

      {/* ── Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* First Name */}
        <InputField
          label="First Name"
          required
          placeholder="Enter your First Name"
          error={roomErrors?.firstName?.message}
          {...register(`${base}.firstName`, {
            required: "First name is required",
            minLength: { value: 2, message: "First name must be at least 2 characters" },
            maxLength: { value: 50, message: "First name must not exceed 50 characters" },
            pattern: { value: /^[a-zA-Z\s]+$/, message: "First name can only contain letters and spaces" },
          })}
        />

        {/* Middle Name */}
        <InputField
          label="Middle Name"
          required
          placeholder="Enter your Middle Name"
          error={roomErrors?.middleName?.message}
          {...register(`${base}.middleName`, {
            maxLength: { value: 50, message: "Middle name must not exceed 50 characters" },
            pattern: { value: /^[a-zA-Z\s]*$/, message: "Middle name can only contain letters and spaces" },
          })}
        />

        {/* Last Name */}
        <InputField
          label="Last Name"
          required
          placeholder="Enter your Last Name"
          error={roomErrors?.lastName?.message}
          {...register(`${base}.lastName`, {
            required: "Last name is required",
            minLength: { value: 2, message: "Last name must be at least 2 characters" },
            maxLength: { value: 50, message: "Last name must not exceed 50 characters" },
            pattern: { value: /^[a-zA-Z\s]+$/, message: "Last name can only contain letters and spaces" },
          })}
        />

        {/* Passenger Type */}
        <Controller
          control={control}
          name={`${base}.passengerType`}
          rules={{ required: "Passenger type is required" }}
          render={({ field }) => (
            <Selection
              label="Passenger type"
              required
              placeholder="Select passenger type"
              options={PASSENGER_TYPES}
              value={PASSENGER_TYPES.find(opt => opt.value === field.value) || null}
              onChange={(option) => field.onChange(option ? (option as SelectionOption).value : "")}
              error={roomErrors?.passengerType?.message}
              isSearchable={false}
            />
          )}
        />

        {/* Age */}
        <InputField
          label="Age"
          required
          type="number"
          placeholder="Enter your Age"
          error={roomErrors?.age?.message}
          {...register(`${base}.age`, {
            required: "Age is required",
            pattern: { value: /^\d+$/, message: "Age must be a valid number" },
            validate: (value) => {
              const age = parseInt(value);
              if (isNaN(age) || age < 0 || age > 120) {
                return "Age must be between 0 and 120";
              }
              return true;
            },
          })}
        />

        {/* Email */}
        <InputField
          label="Email Address"
          required
          type="email"
          placeholder="Enter your Email Address"
          error={roomErrors?.email?.message}
          {...register(`${base}.email`, {
            required: "Email is required",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Invalid email address" },
            maxLength: { value: 100, message: "Email must not exceed 100 characters" },
          })}
        />

        {/* Phone Number */}
        <div className="sm:col-span-2">
          <Controller
            control={control}
            name={`${base}.phone`}
            rules={{ required: "Phone is required" }}
            render={({ field }) => (
              <PhoneNumberField
                label="Phone Number"
                required
                value={field.value}
                onChange={field.onChange}
                error={roomErrors?.phone?.message}
                onPhoneMetadata={(meta) => {
                  // Optionally store country code separately if needed
                  // register(`${base}.phoneCountryCode`)(meta.dialCode);
                }}
              />
            )}
          />
        </div>

        {/* PAN Card */}
        <InputField
          label="Pan Card"
          required
          placeholder="Enter your Pan Card"
          error={roomErrors?.panCard?.message}
          {...register(`${base}.panCard`, {
            required: "PAN card is required",
            pattern: { value: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, message: "Invalid PAN card format" },
          })}
        />

        {/* Passport Number */}
        <InputField
          label="Passport Number"
          required
          placeholder="Enter your Passport Number"
          error={roomErrors?.passportNumber?.message}
          {...register(`${base}.passportNumber`, {
            required: "Passport number is required",
            minLength: { value: 6, message: "Passport number must be at least 6 characters" },
            maxLength: { value: 20, message: "Passport number must not exceed 20 characters" },
            pattern: { value: /^[A-Z0-9\s]+$/, message: "Passport number can only contain letters, numbers, and spaces" },
          })}
        />

        {/* Passport Issue Date */}
        <InputField
          label="Passport Issue Date"
          required
          type="date"
          error={roomErrors?.passportIssueDate?.message}
          {...register(`${base}.passportIssueDate`, {
            required: "Issue date is required",
            validate: (value) => {
              const date = new Date(value);
              const today = new Date();
              if (isNaN(date.getTime()) || date > today) {
                return "Passport issue date must be a valid date and cannot be in the future";
              }
              return true;
            },
          })}
        />

        {/* Passport Expiry Date */}
        <InputField
          label="Passport Expiry Date"
          required
          type="date"
          error={roomErrors?.passportExpiryDate?.message}
          {...register(`${base}.passportExpiryDate`, {
            required: "Expiry date is required",
            validate: (value) => {
              const date = new Date(value);
              const today = new Date();
              if (isNaN(date.getTime()) || date <= today) {
                return "Passport expiry date must be a valid date and must be in the future";
              }
              return true;
            },
          })}
        />

        {/* Lead Passenger Checkbox — spans full width */}
        <div className="sm:col-span-2 flex items-center gap-2 mt-1">
          <input
            type="checkbox"
            id={`lead-${roomIndex}`}
            className="w-4 h-4 rounded border-gray-300 accent-gray-900"
            {...register(`${base}.isLeadPassenger`)}
          />
          <label htmlFor={`lead-${roomIndex}`} className="text-sm text-gray-700">
            Lead Passenger
          </label>
        </div>
      </div>

      {/* ── Additional Guests ── */}
      {showAdditionalGuests && (
        <div className="mt-6">
          <p className="text-sm font-semibold italic text-gray-700 mb-4">
            Additional Guest Details
          </p>
          <div className="space-y-4">
            {Array.from({ length: additionalGuestCount }).map((_, i) => (
              <div key={i} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  label="Full Name"
                  required
                  placeholder="Enter your Full Name"
                  error={(errors.additionalGuests as any)?.[i]?.fullName?.message}
                  {...register(`additionalGuests.${i}.fullName`, {
                    required: "Full name is required",
                    minLength: { value: 2, message: "Full name must be at least 2 characters" },
                    maxLength: { value: 100, message: "Full name must not exceed 100 characters" },
                    pattern: { value: /^[a-zA-Z\s]+$/, message: "Full name can only contain letters and spaces" },
                  })}
                />
                <InputField
                  label="Age"
                  required
                  type="number"
                  placeholder="Enter your Age"
                  error={(errors.additionalGuests as any)?.[i]?.age?.message}
                  {...register(`additionalGuests.${i}.age`, {
                    required: "Age is required",
                    pattern: { value: /^\d+$/, message: "Age must be a valid number" },
                    validate: (value) => {
                      const age = parseInt(value);
                      if (isNaN(age) || age < 0 || age > 120) {
                        return "Age must be between 0 and 120";
                      }
                      return true;
                    },
                  })}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default GuestInformationForm;