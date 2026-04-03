"use client";
import { useState, useRef } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import PopupLayout from "@/components/ui/PopupLayout";
import PhoneNumberField from "@/components/form/PhoneNumberField";
import type { PhoneMetadata } from "@/components/form/PhoneNumberField";
import Button from "@/components/ui/Button";
import { LegalText } from "./Common";
import { loginSchema, type LoginFormValues } from "@/features/auth/validations";
import OtpVerification from "./OtpVerification";
import { loginWithPhone, AuthApiError } from "@/features/auth/services/auth.service";

const Login = ({ onClose, onContinue, onSignup }: { onClose: () => void; onContinue?: () => void; onSignup: () => void }) => {
    const [showOtp, setShowOtp] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);
    const searchParams = useSearchParams();

    // Store phone metadata from PhoneNumberField (reliable dial code + national number)
    const phoneMeta = useRef<PhoneMetadata | null>(null);

    const {
        handleSubmit,
        control,
        formState: { errors },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            phone: "",
        },
    });

    const onSubmit = async (data: LoginFormValues) => {
        setApiError(null);
        setIsSubmitting(true);

        const dialCode = phoneMeta.current?.dialCode || '+91';
        const nationalNumber = phoneMeta.current?.nationalNumber || data.phone;

        try {
            await loginWithPhone({
                phone: nationalNumber,
                countryCode: dialCode,
            });

            setShowOtp(true);
        } catch (error) {
            if (error instanceof AuthApiError) {
                setApiError(error.message);
            } else {
                setApiError("Failed to send OTP. Please try again.");
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleLoginSuccess = () => {
        // Check if there's a returnUrl to redirect to
        const returnUrl = searchParams.get('returnUrl');
        if (returnUrl) {
            // Redirect to the original URL the user was trying to access
            window.location.href = decodeURIComponent(returnUrl);
        } else {
            // Default behavior
            onContinue?.();
            onClose();
        }
    };

    const handleOtpBack = () => {
        setShowOtp(false);
    };

    if (showOtp) {
        return (
            <OtpVerification
                onClose={onClose}
                onBack={handleOtpBack}
                onVerified={handleLoginSuccess}
                phone={phoneMeta.current?.nationalNumber || ''}
                countryCode={phoneMeta.current?.dialCode || '+91'}
                mode="login"
            />
        );
    }

    return (
        <PopupLayout onClose={onClose} title="Log In" maxWidth='580px'>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <Controller
                    name="phone"
                    control={control}
                    render={({ field, fieldState }) => (
                        <PhoneNumberField
                            label="Mobile Number"
                            value={field.value}
                            onChange={field.onChange}
                            onPhoneMetadata={(meta) => {
                                phoneMeta.current = meta;
                            }}
                            error={fieldState.error?.message}
                            required
                            className="mb-1"
                        />
                    )}
                />

                {apiError && (
                    <p className="text-xs text-red-500 mt-2">{apiError}</p>
                )}

                <Button
                    type="submit"
                    size="md"
                    className="w-full mt-8 sm:mt-10 lg:mt-14 py-3 sm:py-3.5 lg:py-4 !rounded-full"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Sending OTP...' : 'Continue'}
                </Button>
            </form>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 mt-4">
                <p className="text-center text-sm sm:text-[14px] sm:leading-[18px] text-[#999999]">
                    Don&apos;t have an account?{" "}
                </p>
                <div onClick={onSignup} className="cursor-pointer font-bold text-[#000000] text-sm sm:text-base">
                    Signup Now!
                </div>
            </div>
            <LegalText />
        </PopupLayout >
    );
};

export default Login;