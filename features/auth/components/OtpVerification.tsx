"use client";
import { useRef, useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import PopupLayout from "@/components/ui/PopupLayout";
import Button from "@/components/ui/Button";
import InputField from "@/components/form/InputField";
import { otpSchema, OTP_LENGTH, type OtpFormValues } from "@/features/auth/validations";
import { LegalText } from "./Common";
import { verifyOtp, loginWithPhone, sendPhoneOtp, AuthApiError, registerEmail } from "@/features/auth/services/auth.service";
import { useAuthStore } from "@/features/auth/store/auth.store";

interface OtpVerificationProps {
    onClose: () => void;
    onBack: () => void;
    onVerified: () => void;
    phone: string;
    countryCode: string;
    mode: 'login' | 'register' | 'profile_update';
    countdown?: number;
    registerData?: {
        email: string;
        firstName: string;
        lastName: string;
        country: string;
    };
}

const OtpVerification = ({
    onClose,
    onBack,
    onVerified,
    phone,
    countryCode,
    mode,
    countdown = 32,
    registerData,
}: OtpVerificationProps) => {
    const [timer, setTimer] = useState(countdown);
    const [isVerifying, setIsVerifying] = useState(false);
    const [isResending, setIsResending] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);
    const inputs = useRef<(HTMLInputElement | null)[]>([]);

    const setAuth = useAuthStore((s) => s.setAuth);
    const updateUser = useAuthStore((s) => s.updateUser);
    const deviceToken = useAuthStore((s) => s.deviceToken);

    const {
        handleSubmit,
        control,
        setValue,
        watch,
        formState: { errors },
    } = useForm<OtpFormValues>({
        resolver: zodResolver(otpSchema),
        defaultValues: {
            otp: Array(OTP_LENGTH).fill(""),
        },
    });

    const otpValues = watch("otp");

    useEffect(() => {
        if (timer <= 0) return;
        const id = setTimeout(() => setTimer((t) => t - 1), 1000);
        return () => clearTimeout(id);
    }, [timer]);

    const pad = (n: number) => String(n).padStart(2, "0");

    const handleChange = (val: string, idx: number, onChange: (value: string) => void) => {
        if (!/^\d*$/.test(val)) return;
        const digit = val.slice(-1);
        onChange(digit);
        if (digit && idx < OTP_LENGTH - 1) {
            inputs.current[idx + 1]?.focus();
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, idx: number) => {
        if (e.key === "Backspace" && !otpValues[idx] && idx > 0) {
            inputs.current[idx - 1]?.focus();
        }
    };

    const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
        e.preventDefault();
        const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
        pasted.split("").forEach((ch: string, i: number) => {
            if (i < OTP_LENGTH) {
                setValue(`otp.${i}`, ch);
            }
        });
        inputs.current[Math.min(pasted.length, OTP_LENGTH - 1)]?.focus();
    };

    const onSubmit = async (data: OtpFormValues) => {
        const code = data.otp.join("");
        setApiError(null);
        setIsVerifying(true);

        try {
            if (mode === 'profile_update') {
                const { verifyProfileOtp } = await import("@/features/auth/services/auth.service");
                const response = await verifyProfileOtp({
                    phone,
                    countryCode,
                    otp: code,
                    device_token: deviceToken,
                    device_type: 'web',
                });
                if (response?.data?.user) {
                    updateUser(response.data.user);
                }
            } else {
                const response = await verifyOtp({
                    phone,
                    countryCode,
                    otp: code,
                    device_token: deviceToken,
                    device_type: 'web',
                    device: 'web',
                });

                // Store auth data — user and token are inside response.data
                if (response?.data?.token && response?.data?.user) {
                    setAuth(response.data.token, response.data.user);
                }
            }

            onVerified();
        } catch (error) {
            if (error instanceof AuthApiError) {
                setApiError(error.message);
            } else {
                setApiError("OTP verification failed. Please try again.");
            }
        } finally {
            setIsVerifying(false);
        }
    };


    const handleResend = async () => {
        if (timer > 0 || isResending) return;

        setIsResending(true);
        setApiError(null);
        console.log('Resending OTP', { mode, registerData });

        try {
            // Call different API based on mode
            if (mode === 'login') {
                await loginWithPhone({ phone, countryCode });
            } else if (mode === 'register' && registerData) {
                await registerEmail({
                    email: registerData.email,
                    firstName: registerData.firstName,
                    lastName: registerData.lastName,
                    phone,
                    countryCode,
                    country: registerData.country,
                    device_token: deviceToken,
                    device_type: 'web',
                    device: 'web',
                });
            } else {
                // For profile_update modes or register without data
                await sendPhoneOtp({ phone, countryCode });
            }

            // Reset OTP fields and timer
            otpValues.forEach((_, idx) => setValue(`otp.${idx}`, ""));
            setTimer(countdown);
            inputs.current[0]?.focus();
        } catch (error) {
            if (error instanceof AuthApiError) {
                setApiError(error.message);
            } else {
                setApiError("Failed to resend OTP. Please try again.");
            }
        } finally {
            setIsResending(false);
        }
    };

    const displayPhone = countryCode ? `${countryCode} ${phone}` : phone;

    return (
        <PopupLayout onClose={onClose} maxWidth='580px'>
            <div className="text-xl sm:text-2xl font-bold mb-3">Enter OTP</div>
            <p className="text-sm sm:text-[14px] sm:leading-[18px] text-[#919191] mb-4 sm:mb-6">
                OTP has been sent to your{" "}
                <span className="font-semibold text-[#000000] uppercase">
                    {displayPhone || "MOBILE"}
                </span>
            </p>

            <form onSubmit={handleSubmit(onSubmit)}>
                {/* OTP digit inputs */}
                <div className="flex gap-3 sm:gap-5 lg:gap-7 mb-3" onPaste={handlePaste}>
                    {Array.from({ length: OTP_LENGTH }).map((_, idx) => (
                        <Controller
                            key={idx}
                            name={`otp.${idx}`}
                            control={control}
                            render={({ field: { onChange, value }, fieldState }) => (
                                <InputField
                                    ref={(el) => { inputs.current[idx] = el; }}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    value={value || ""}
                                    onChange={(e) => handleChange(e.target.value, idx, onChange)}
                                    onKeyDown={(e) => handleKeyDown(e, idx)}
                                    error={fieldState.error?.message}
                                    inputClassName="text-center text-lg sm:text-xl font-bold text-gray-900 !p-0"
                                    aria-label={`OTP digit ${idx + 1}`}
                                />
                            )}
                        />
                    ))}
                </div>
                {errors.otp && (
                    <p className="text-xs text-red-500 mb-2">
                        {errors.otp.message || "Please enter all 6 digits"}
                    </p>
                )}

                {apiError && (
                    <p className="text-xs text-red-500 mb-2">{apiError}</p>
                )}

                {/* Timer + Resend */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-5 sm:mb-7 gap-2 sm:gap-0 text-[13px]">
                    <span className="text-gray-500 text-sm sm:text-[13px] sm:leading-[17px]">{timer > 0 ? `00:${pad(timer)}` : "00:00"}</span>
                    <div
                        onClick={handleResend}
                        className={`text-sm sm:text-[13px] sm:leading-[17px] cursor-pointer ${timer > 0 || isResending ? 'text-gray-400 cursor-not-allowed' : 'text-[#000000]'
                            }`}
                    >
                        {isResending ? 'Resending...' : 'Resend Code'}
                    </div>
                </div>

                <Button
                    type="submit"
                    size="md"
                    className="w-full py-3 sm:py-3.5 lg:py-4 !rounded-full"
                    disabled={isVerifying}
                >
                    {isVerifying ? 'Verifying...' : 'Verify OTP'}
                </Button>
            </form>
            <LegalText />

        </PopupLayout >
    );
};

export default OtpVerification;