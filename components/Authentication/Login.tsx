"use client";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import PopupLayout from "../common/PopupLayout/PopupLayout";
import PhoneNumberField from "../common/Form/PhoneNumberField";
import Button from "../common/Button/Button";
import { LegalText } from "./component/Common";
import { loginSchema, type LoginFormValues } from "@/shared/validations";
import OtpVerification from "./OtpVerification";

const Login = ({ onClose, onContinue, onSignup }: any) => {
    const [showOtp, setShowOtp] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState("");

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

    const onSubmit = (data: LoginFormValues) => {
        setPhoneNumber(data.phone);
        setShowOtp(true);
    };

    const handleOtpVerify = (otp: string) => {
        onContinue?.(phoneNumber, otp);
    };

    const handleOtpBack = () => {
        setShowOtp(false);
    };

    if (showOtp) {
        return (
            <OtpVerification
                onClose={onClose}
                onBack={handleOtpBack}
                onVerify={handleOtpVerify}
                phone={phoneNumber}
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
                            error={fieldState.error?.message}
                            required
                            className="mb-1"
                        />
                    )}
                />

                <Button type="submit" size="md" className="w-full mt-8 sm:mt-10 lg:mt-14 py-3 sm:py-3.5 lg:py-4 !rounded-full">
                    Continue
                </Button>
            </form>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 mt-4">
                <p className="text-center text-sm sm:text-[14px] text-[#999999]">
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