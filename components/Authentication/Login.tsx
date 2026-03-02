"use client";
import { useForm } from "react-hook-form";
import { ArrowRight } from "lucide-react";
import PopupLayout from "../common/PopupLayout/PopupLayout";
import PhoneNumberField from "../common/Form/PhoneNumberField";
import Button from "../common/Button/Button";
import { LegalText } from "./Shared";

interface LoginFormData {
    phone: string;
}

const Login = ({ onClose, onContinue, onSignup }: any) => {
    const {
        handleSubmit,
        control,
        formState: { errors },
    } = useForm<LoginFormData>();

    const onSubmit = (data: LoginFormData) => {
        if (data.phone) onContinue?.(data.phone);
    };

    return (
        <PopupLayout onClose={onClose} title="Log In" maxWidth='580px'>
            <form onSubmit={handleSubmit(onSubmit)}>
                <PhoneNumberField
                    label="Mobile Number"
                    error={errors.phone?.message}
                    required
                    className="mb-1"
                />

                <Button type="submit" variant="primary" size="md" className="w-full mt-14">
                    Continue
                </Button>
            </form>

            <div className="flex items-center justify-center gap-2 mt-4">
                <p className="text-center text-[14px] text-[#999999]">
                    Don&apos;t have an account?{" "}
                </p>
                <div onClick={onSignup} className="cursor-pointer font-bold text-[#000000]">
                    Signup Now!
                </div>
            </div>
            <LegalText />
        </PopupLayout >
    );
};

export default Login;