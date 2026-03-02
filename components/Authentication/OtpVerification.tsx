"use client";
import { useRef, useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import PopupLayout from "../common/PopupLayout/PopupLayout";
import Button from "../common/Button/Button";
import InputField from "../common/Form/InputField";
import { otpSchema, OTP_LENGTH, type OtpFormValues } from "@/shared/validations";
import { LegalText } from "./component/Common";

const OtpVerification = ({ onClose, onBack, onVerify, phone, countdown = 32 }: { onClose: () => void; onBack: () => void; onVerify: (otp: string) => void; phone: string; countdown?: number }) => {
    const [timer, setTimer] = useState(countdown);
    const inputs = useRef<(HTMLInputElement | null)[]>([]);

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

    const onSubmit = (data: OtpFormValues) => {
        const code = data.otp.join("");
        onVerify?.(code);
    };

    const handleResend = () => {
        if (timer > 0) return;
        otpValues.forEach((_, idx) => setValue(`otp.${idx}`, ""));
        setTimer(countdown);
        inputs.current[0]?.focus();
    };

    return (
        <PopupLayout onClose={onClose} maxWidth='580px'>
            <div className="text-xl sm:text-2xl font-bold mb-3">Enter OTP</div>
            <p className="text-sm sm:text-[14px] text-[#919191] mb-4 sm:mb-6">
                OTP has been sent to your{" "}
                <span className="font-semibold text-[#000000] uppercase">
                    {phone || "MOBILE"}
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

                {/* Timer + Resend */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-5 sm:mb-7 gap-2 sm:gap-0 text-[13px]">
                    <span className="text-gray-500 text-sm sm:text-[13px]">{timer > 0 ? `00:${pad(timer)}` : "00:00"}</span>
                    <div
                        onClick={handleResend}
                        className="text-[#000000] cursor-pointer text-sm sm:text-[13px]"
                    >
                        Resend Code
                    </div>
                </div>

                <Button type="submit" size="md" className="w-full py-3 sm:py-3.5 lg:py-4 !rounded-full" >
                    Verify OTP
                </Button>
            </form>
            <LegalText />

        </PopupLayout >
    );
};

export default OtpVerification;