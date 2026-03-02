"use client";
import { useForm } from "react-hook-form";
import { ArrowRight, User, Mail } from "lucide-react";
import PopupLayout from "../common/PopupLayout/PopupLayout";
import PhoneNumberField from "../common/Form/PhoneNumberField";
import InputField from "../common/Form/InputField";
import Button from "../common/Button/Button";
import { LegalText } from "./Shared";

interface RegisterFormData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
}

const Register = ({ onClose, onContinue, onLogin }: { onClose: () => void; onContinue: (data: RegisterFormData) => void; onLogin: () => void }) => {
    const {
        handleSubmit,
        formState: { errors },
        register,
    } = useForm<RegisterFormData>();

    const onSubmit = (data: RegisterFormData) => {
        onContinue?.({
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            phone: data.phone,
        });
    };

    return (
        <PopupLayout onClose={onClose} title="Register" maxWidth="722px">
            <form onSubmit={handleSubmit(onSubmit)}>
                {/* Row 1: First + Last Name */}
                <div className="grid grid-cols-2 gap-7 mb-6">
                    <InputField
                        label="First Name"
                        placeholder="First Name"
                        icon={User}
                        required
                        error={errors.firstName?.message}
                        {...register("firstName", { required: "First name is required" })}
                    />
                    <InputField
                        label="Last Name"
                        placeholder="Last Name"
                        icon={User}
                        required
                        error={errors.lastName?.message}
                        {...register("lastName", { required: "Last name is required" })}
                    />
                </div>

                {/* Row 2: Email + Phone */}
                <div className="grid grid-cols-2 gap-7">
                    <InputField
                        label="Email"
                        type="email"
                        placeholder="Enter Email"
                        icon={Mail}
                        required
                        error={errors.email?.message}
                        {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: "Invalid email address",
                            },
                        })}
                    />
                    <PhoneNumberField
                        label="Mobile Number"
                        error={errors.phone?.message}
                        required
                    />
                </div>

                <Button type="submit" variant="primary" size="md" className="w-full mt-14" >
                    Continue
                </Button>
            </form>
            <div className="flex items-center justify-center gap-2 mt-4">
                <p className="text-center text-[14px] text-[#999999]">
                    You Already have an account?{" "}
                </p>
                <div onClick={onLogin} className="cursor-pointer font-bold text-[#000000]">
                    Login Now!
                </div>
            </div>

            <LegalText />
        </PopupLayout>
    );
};

export default Register;