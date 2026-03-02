"use client";
import { useRef, useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { ArrowLeft, ArrowRight } from "lucide-react";
import PopupLayout from "../common/PopupLayout/PopupLayout";
import Button from "../common/Button/Button";
import { LegalText } from "./Shared";

const OTP_LENGTH = 6;

interface OtpFormData {
    otp: string[];
}

const OtpVerification = ({ onClose, onBack, onVerify, phone, countdown = 32 }: { onClose: () => void; onBack: () => void; onVerify: (otp: string) => void; phone: string; countdown?: number }) => {
    const [timer, setTimer] = useState(countdown);
    const inputs = useRef<(HTMLInputElement | null)[]>([]);

    const {
        handleSubmit,
        control,
        setValue,
        watch,
        formState: { errors },
    } = useForm<OtpFormData>({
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

    const onSubmit = (data: OtpFormData) => {
        const code = data.otp.join("");
        if (code.length === OTP_LENGTH) {
            onVerify?.(code);
        }
    };

    const handleResend = () => {
        if (timer > 0) return;
        otpValues.forEach((_, idx) => setValue(`otp.${idx}`, ""));
        setTimer(countdown);
        inputs.current[0]?.focus();
    };

    return (
        <PopupLayout onClose={onClose} title="OTP Verification">
            {/* Header row */}
            <div className="flex items-center justify-between mb-7">
                <Button variant="outline" size="sm" onClick={onBack} icon={<ArrowLeft size={16} />}>
                    Back
                </Button>
            </div>

            <p className="text-[13px] text-gray-400 mb-6">
                OTP has been sent to your{" "}
                <span className="font-semibold text-gray-600 uppercase">
                    {phone || "MOBILE"}
                </span>
            </p>

            <form onSubmit={handleSubmit(onSubmit)}>
                {/* OTP digit inputs */}
                <div className="flex gap-2.5 mb-3" onPaste={handlePaste}>
                    {Array.from({ length: OTP_LENGTH }).map((_, idx) => (
                        <Controller
                            key={idx}
                            name={`otp.${idx}`}
                            control={control}
                            rules={{ required: "Please enter all digits" }}
                            render={({ field: { onChange, value } }) => (
                                <input
                                    ref={(el) => { inputs.current[idx] = el; }}
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    value={value || ""}
                                    onChange={(e) => handleChange(e.target.value, idx, onChange)}
                                    onKeyDown={(e) => handleKeyDown(e, idx)}
                                    aria-label={`OTP digit ${idx + 1}`}
                                    className="
                    flex-1 h-[52px] border border-gray-200 rounded-xl
                    text-center text-xl font-bold text-gray-900
                    outline-none transition-colors
                    focus:border-gray-900
                  "
                                />
                            )}
                        />
                    ))}
                </div>
                {errors.otp && (
                    <p className="text-xs text-red-500 mb-2">{errors.otp.message}</p>
                )}

                {/* Timer + Resend */}
                <div className="flex items-center justify-between mb-7 text-[13px]">
                    <span className="text-gray-500">{timer > 0 ? `00:${pad(timer)}` : "00:00"}</span>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={handleResend}
                        disabled={timer > 0}
                    >
                        Resend Code
                    </Button>
                </div>

                <Button type="submit" variant="primary" size="md" className="w-full" icon={<ArrowRight size={18} />}>
                    Verify OTP
                </Button>
            </form>

            <LegalText />
        </PopupLayout>
    );
};

export default OtpVerification;