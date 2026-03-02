"use client";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { User, Mail } from "lucide-react";
import PopupLayout from "../common/PopupLayout/PopupLayout";
import PhoneNumberField from "../common/Form/PhoneNumberField";
import InputField from "../common/Form/InputField";
import Button from "../common/Button/Button";
import { LegalText } from "./component/Common";
import { registerSchema, type RegisterFormValues } from "@/shared/validations";
import OtpVerification from "./OtpVerification";

const Register = ({ onClose, onContinue, onLogin }: { onClose: () => void; onContinue: (data: any) => void; onLogin: () => void }) => {
    const [showOtp, setShowOtp] = useState(false);
    const [formData, setFormData] = useState<RegisterFormValues | null>(null);

    const {
        handleSubmit,
        formState: { errors },
        register,
        control,
    } = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
        },
    });

    const onSubmit = (data: RegisterFormValues) => {
        setFormData(data);
        setShowOtp(true);
    };

    const handleOtpVerify = (otp: string) => {
        onContinue?.({ ...formData, otp });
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
                phone={formData?.phone || ""}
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-7">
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
                                error={fieldState.error?.message}
                                required
                            />
                        )}
                    />
                </div>

                <Button type="submit" size="md" className="w-full mt-8 sm:mt-10 lg:mt-14 py-3 sm:py-3.5 lg:py-4 !rounded-full" >
                    Continue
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