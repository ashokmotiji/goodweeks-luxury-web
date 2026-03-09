import { z } from "zod";
import { ReviewBookingFormValues, PassengerType } from "../types/reviewbooking.types";

// ─── Passenger Type Schema ──────────────────────────────────────────────────────

const passengerTypeSchema = z.enum(["adult", "child", "infant"]) as z.ZodType<PassengerType>;

// ─── Guest Schema (per room) ────────────────────────────────────────────────────

const guestFormSchema = z.object({
  firstName: z.string()
    .min(1, "First name is required")
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must not exceed 50 characters")
    .regex(/^[a-zA-Z\s]+$/, "First name can only contain letters and spaces"),
  
  middleName: z.string()
    .max(50, "Middle name must not exceed 50 characters")
    .regex(/^[a-zA-Z\s]*$/, "Middle name can only contain letters and spaces")
    .optional()
    .or(z.literal("")),
  
  lastName: z.string()
    .min(1, "Last name is required")
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must not exceed 50 characters")
    .regex(/^[a-zA-Z\s]+$/, "Last name can only contain letters and spaces"),
  
  passengerType: passengerTypeSchema,
  
  age: z.string()
    .min(1, "Age is required")
    .regex(/^\d+$/, "Age must be a valid number")
    .refine((val) => {
      const age = parseInt(val);
      return age >= 0 && age <= 120;
    }, "Age must be between 0 and 120"),
  
  email: z.string()
    .min(1, "Email is required")
    .email("Invalid email address")
    .max(100, "Email must not exceed 100 characters"),
  
  phoneCountryCode: z.string()
    .min(1, "Country code is required")
    .regex(/^\+\d+$/, "Invalid country code format"),
  
  phone: z.string()
    .min(1, "Phone number is required")
    .regex(/^\d{10,15}$/, "Phone number must be between 10 and 15 digits"),
  
  panCard: z.string()
    .min(1, "PAN card is required")
    .regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "Invalid PAN card format"),
  
  passportNumber: z.string()
    .min(1, "Passport number is required")
    .min(6, "Passport number must be at least 6 characters")
    .max(20, "Passport number must not exceed 20 characters")
    .regex(/^[A-Z0-9\s]+$/, "Passport number can only contain letters, numbers, and spaces"),
  
  passportIssueDate: z.string()
    .min(1, "Passport issue date is required")
    .refine((val) => {
      const date = new Date(val);
      const today = new Date();
      return !isNaN(date.getTime()) && date <= today;
    }, "Passport issue date must be a valid date and cannot be in the future"),
  
  passportExpiryDate: z.string()
    .min(1, "Passport expiry date is required")
    .refine((val) => {
      const date = new Date(val);
      const today = new Date();
      return !isNaN(date.getTime()) && date > today;
    }, "Passport expiry date must be a valid date and must be in the future"),
  
  isLeadPassenger: z.boolean().default(false),
});

// ─── Additional Guest Schema ───────────────────────────────────────────────────

const additionalGuestSchema = z.object({
  fullName: z.string()
    .min(1, "Full name is required")
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name must not exceed 100 characters")
    .regex(/^[a-zA-Z\s]+$/, "Full name can only contain letters and spaces"),
  
  age: z.string()
    .min(1, "Age is required")
    .regex(/^\d+$/, "Age must be a valid number")
    .refine((val) => {
      const age = parseInt(val);
      return age >= 0 && age <= 120;
    }, "Age must be between 0 and 120"),
});

// ─── Full Review Booking Form Schema ───────────────────────────────────────────

export const reviewBookingFormSchema = z.object({
  rooms: z.array(guestFormSchema)
    .min(1, "At least one room is required")
    .refine((rooms) => rooms.some(room => room.isLeadPassenger), {
      message: "At least one lead passenger is required",
    }),
  
  additionalGuests: z.array(additionalGuestSchema).optional().default([]),
}) as z.ZodType<ReviewBookingFormValues>;

// ─── Type Inference ─────────────────────────────────────────────────────────────

export type ReviewBookingFormSchema = z.infer<typeof reviewBookingFormSchema>;
export type GuestFormSchema = z.infer<typeof guestFormSchema>;
export type AdditionalGuestSchema = z.infer<typeof additionalGuestSchema>;

// ─── Validation Helpers ───────────────────────────────────────────────────────

export const validatePassportDates = (issueDate: string, expiryDate: string) => {
  const issue = new Date(issueDate);
  const expiry = new Date(expiryDate);
  const today = new Date();
  
  if (isNaN(issue.getTime()) || isNaN(expiry.getTime())) {
    return false;
  }
  
  return issue <= today && expiry > today && expiry > issue;
};

export const validateAgeForPassengerType = (age: number, passengerType: string) => {
  switch (passengerType) {
    case "adult":
      return age >= 18;
    case "child":
      return age >= 2 && age < 18;
    case "infant":
      return age < 2;
    default:
      return true;
  }
};

// ─── Default Values ───────────────────────────────────────────────────────────

export const defaultReviewBookingValues: ReviewBookingFormSchema = {
  rooms: [{
    firstName: "",
    middleName: "",
    lastName: "",
    passengerType: "adult",
    age: "",
    email: "",
    phoneCountryCode: "+91",
    phone: "",
    panCard: "",
    passportNumber: "",
    passportIssueDate: "",
    passportExpiryDate: "",
    isLeadPassenger: false,
  }],
  additionalGuests: [],
};