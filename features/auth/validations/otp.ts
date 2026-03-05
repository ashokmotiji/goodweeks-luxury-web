import { z } from "zod";

export const OTP_LENGTH = 6;

export const otpSchema = z.object({
    otp: z
        .array(z.string())
        .length(OTP_LENGTH, "Please enter all 6 digits")
        .refine(
            (arr) => arr.every((digit) => /^\d$/.test(digit)),
            "Each field must contain a single digit"
        )
        .refine(
            (arr) => arr.every((digit) => digit.length === 1),
            "Please enter all digits"
        ),
});

export type OtpFormValues = z.infer<typeof otpSchema>;
