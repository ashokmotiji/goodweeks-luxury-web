"use client";
import { useState, useRef, useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { User, Mail } from "lucide-react";
import { Country } from "country-state-city";
import PopupLayout from "@/components/ui/PopupLayout";
import PhoneNumberField from "@/components/form/PhoneNumberField";
import type { PhoneMetadata } from "@/components/form/PhoneNumberField";
import InputField from "@/components/form/InputField";
import Selection, { SelectionOption } from "@/components/form/Selection";
import Button from "@/components/ui/Button";
import { LegalText } from "./Common";
import { registerSchema, type RegisterFormValues } from "@/features/auth/validations";
import OtpVerification from "./OtpVerification";
import { registerEmail, AuthApiError } from "@/features/auth/services/auth.service";
import { useAuthStore } from "@/features/auth/store/auth.store";

const Register = ({ onClose, onContinue, onLogin }: { onClose: () => void; onContinue?: (data: any) => void; onLogin: () => void }) => {
    const [showOtp, setShowOtp] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);
    const deviceToken = useAuthStore((s) => s.deviceToken);

    // Store phone metadata from PhoneNumberField (reliable dial code + national number)
    const phoneMeta = useRef<PhoneMetadata | null>(null);

    // Store registration data for OTP resend
    const [registerData, setRegisterData] = useState<{
        email: string;
        firstName: string;
        lastName: string;
        country: string;
    } | undefined>(undefined);

    // Function to get country name from ISO code
    const getCountryNameFromISO = (isoCode: string): string => {
        try {
            const country = Country.getCountryByCode(isoCode);
            return country?.name || '';
        } catch (error) {
            console.error('Error getting country name:', error);
            return '';
        }
    };

    const countryOptions: SelectionOption[] = useMemo(() => {
        return Country.getAllCountries().map((country) => ({
            label: country.name,
            value: country.name,
        }));
    }, []);

    const {
        handleSubmit,
        formState: { errors },
        register,
        control,
        setError,
    } = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            country: "",
        },
    });

    const onSubmit = async (data: RegisterFormValues) => {
        setApiError(null);
        setIsSubmitting(true);

        // Validate phone number - check if it's just a country code
        const currentPhoneMeta = phoneMeta.current;
        if (!currentPhoneMeta?.nationalNumber || currentPhoneMeta.nationalNumber.trim() === '') {
            setError('phone', { message: 'Phone number is required' });
            setIsSubmitting(false);
            return;
        }

        // Use phone metadata from the field (accurate dial code + national number)
        const dialCode = currentPhoneMeta.dialCode;
        const nationalNumber = currentPhoneMeta.nationalNumber;
        
        // Get country name from phone metadata ISO code
        const countryName = currentPhoneMeta.countryISO 
            ? getCountryNameFromISO(currentPhoneMeta.countryISO)
            : '';

        try {
            // Register the user — backend automatically sends OTP to the phone
            await registerEmail({
                email: data.email,
                firstName: data.firstName.trim(),
                lastName: data.lastName.trim(),
                phone: nationalNumber,
                countryCode: dialCode,
                country: countryName, // Use country from phone metadata
                device_token: deviceToken,
                device_type: 'web',
                device: 'web',
            });

            // Store registration data for OTP resend
            setRegisterData({
                email: data.email,
                firstName: data.firstName.trim(),
                lastName: data.lastName.trim(),
                country: countryName,
            });

            // OTP is already sent by the backend — show verification screen
            setShowOtp(true);
        } catch (error) {
            if (error instanceof AuthApiError) {
                // Map specific server errors to fields when possible
                const msg = error.message.toLowerCase();
                if (msg.includes('email')) {
                    setError('email', { message: error.message });
                } else if (msg.includes('phone')) {
                    setError('phone', { message: error.message });
                } else if (msg.includes('country')) {
                    setApiError(error.message); // Show as general error since no country field
                } else {
                    setApiError(error.message);
                }
            } else {
                setApiError("Registration failed. Please try again.");
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleRegisterSuccess = () => {
        onContinue?.({});
        onClose();
    };

    const handleOtpBack = () => {
        setShowOtp(false);
    };

    if (showOtp) {
        return (
            <OtpVerification
                onClose={onClose}
                onBack={handleOtpBack}
                onVerified={handleRegisterSuccess}
                phone={phoneMeta.current?.nationalNumber || ''}
                countryCode={phoneMeta.current?.dialCode || '+91'}
                mode="register"
                registerData={registerData}
            />
        );
    }

    return (
        <PopupLayout onClose={onClose} title="Register" maxWidth="722px">
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                
                {/* Row 1: First + Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-7 mb-4 sm:mb-6">
                    <Controller
                        name="firstName"
                        control={control}
                        render={({ field, fieldState }) => (
                            <InputField
                                label="First Name"
                                placeholder="First Name"
                                icon={User}
                                required
                                error={fieldState.error?.message}
                                value={field.value}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    // Capitalize first letter, keep rest as-is
                                    const capitalized = value.charAt(0).toUpperCase() + value.slice(1);
                                    field.onChange(capitalized);
                                }}
                            />
                        )}
                    />
                    <Controller
                        name="lastName"
                        control={control}
                        render={({ field, fieldState }) => (
                            <InputField
                                label="Last Name"
                                placeholder="Last Name"
                                icon={User}
                                required
                                error={fieldState.error?.message}
                                value={field.value}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    // Capitalize first letter, keep rest as-is
                                    const capitalized = value.charAt(0).toUpperCase() + value.slice(1);
                                    field.onChange(capitalized);
                                }}
                            />
                        )}
                    />
                </div>

                {/* Row 2: Email + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-7 mb-4 sm:mb-6">
                    <Controller
                        name="email"
                        control={control}
                        render={({ field, fieldState }) => (
                            <InputField
                                label="Email"
                                type="email"
                                placeholder="Enter Email"
                                icon={Mail}
                                required
                                error={fieldState.error?.message}
                                value={field.value}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    // Make all characters lowercase
                                    const lowercased = value.toLowerCase();
                                    field.onChange(lowercased);
                                }}
                            />
                        )}
                    />
                    <Controller
                        name="phone"
                        control={control}
                        render={({ field, fieldState }) => (
                            <PhoneNumberField
                                label="Mobile Number"
                                value={field.value}
                                onChange={field.onChange}
                                onPhoneMetadata={(meta) => {
                                    console.log('Phone metadata updated:', meta);
                                    phoneMeta.current = meta;
                                }}
                                error={fieldState.error?.message}
                                required
                            />
                        )}
                    />
                </div>

                {apiError && (
                    <p className="text-xs text-red-500 mt-3">{apiError}</p>
                )}

                <Button
                    type="submit"
                    size="md"
                    className="w-full mt-4 sm:mt-6 py-3 sm:py-3.5 lg:py-4 !rounded-full"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Creating Account...' : 'Continue'}
                </Button>
            </form>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 mt-4">
                <p className="text-center text-sm sm:text-[14px] sm:leading-[18px] text-[#999999]">
                    You Already have an account?{" "}
                </p>
                <div onClick={onLogin} className="cursor-pointer font-bold text-[#000000] text-sm sm:text-base">
                    Login Now!
                </div>
            </div>

            <LegalText />
        </PopupLayout>
    );
};

export default Register;