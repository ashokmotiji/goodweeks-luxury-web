"use client";
import { useState, useRef } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { User, Mail, Globe, ChevronDown } from "lucide-react";
import PopupLayout from "@/components/ui/PopupLayout";
import PhoneNumberField from "@/components/form/PhoneNumberField";
import type { PhoneMetadata } from "@/components/form/PhoneNumberField";
import InputField from "@/components/form/InputField";
import Button from "@/components/ui/Button";
import { LegalText } from "./Common";
import { registerSchema, type RegisterFormValues } from "@/features/auth/validations";
import OtpVerification from "./OtpVerification";
import { registerEmail, AuthApiError } from "@/features/auth/services/auth.service";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { COUNTRIES } from "@/lib/countries";

const Register = ({ onClose, onContinue, onLogin }: { onClose: () => void; onContinue?: (data: any) => void; onLogin: () => void }) => {
    const [showOtp, setShowOtp] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);
    const deviceToken = useAuthStore((s) => s.deviceToken);

    // Store phone metadata from PhoneNumberField (reliable dial code + national number)
    const phoneMeta = useRef<PhoneMetadata | null>(null);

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

        // Use phone metadata from the field (accurate dial code + national number)
        const dialCode = phoneMeta.current?.dialCode || '+91';
        const nationalNumber = phoneMeta.current?.nationalNumber || data.phone;

        try {
            // Register the user — backend automatically sends OTP to the phone
            await registerEmail({
                email: data.email,
                firstName: data.firstName.trim(),
                lastName: data.lastName.trim(),
                phone: nationalNumber,
                countryCode: dialCode,
                country: data.country,
                device_token: deviceToken,
                device_type: 'web',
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
                    setError('country', { message: error.message });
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
            />
        );
    }

    return (
        <PopupLayout onClose={onClose} title="Register" maxWidth="722px">
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                {/* Row 1: First + Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-7 mb-4 sm:mb-6">
                    <InputField
                        label="First Name"
                        placeholder="First Name"
                        icon={User}
                        required
                        error={errors.firstName?.message}
                        {...register("firstName")}
                    />
                    <InputField
                        label="Last Name"
                        placeholder="Last Name"
                        icon={User}
                        required
                        error={errors.lastName?.message}
                        {...register("lastName")}
                    />
                </div>

                {/* Row 2: Email + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-7 mb-4 sm:mb-6">
                    <InputField
                        label="Email"
                        type="email"
                        placeholder="Enter Email"
                        icon={Mail}
                        required
                        error={errors.email?.message}
                        {...register("email")}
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
                                    phoneMeta.current = meta;
                                }}
                                error={fieldState.error?.message}
                                required
                            />
                        )}
                    />
                </div>

                {/* Row 3: Country */}
                <div className="mb-4 sm:mb-6">
                    <label className="block text-sm font-normal mb-1.5">
                        Country<span className="ml-0.5 text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        <select
                            {...register("country")}
                            className={`w-full pl-10 pr-10 py-3 text-sm rounded-lg border appearance-none bg-white cursor-pointer
                                focus:outline-none focus:border-gray-900 transition-colors
                                ${errors.country ? 'border-red-500' : 'border-[#999999]'}`}
                        >
                            <option value="">Select Country</option>
                            {COUNTRIES.map((c) => (
                                <option key={c.code} value={c.name}>
                                    {c.name}
                                </option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                    {errors.country && (
                        <p className="mt-1 text-xs text-red-500">{errors.country.message}</p>
                    )}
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
                <p className="text-center text-sm sm:text-[14px] text-[#999999]">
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