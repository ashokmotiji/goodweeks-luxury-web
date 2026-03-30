"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import { useForm, Controller } from "react-hook-form";
import { User, MapPin, Camera, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import { Country, City } from "country-state-city";
import Button from "@/components/ui/Button";
import InputField from "@/components/form/InputField";
import Selection, { SelectionOption } from "@/components/form/Selection";
import PhoneNumberField from "@/components/form/PhoneNumberField";
import type { PhoneMetadata } from "@/components/form/PhoneNumberField";
import SingleDatePicker from "@/components/form/SingleDatePicker";
import { useAuth, useAuthActions } from "@/features/auth/store/auth.store";
import { getProfile, updateProfile } from "@/features/auth/services/profile.service";
import { sendPhoneOtp } from "@/features/auth/services/auth.service";
import OtpVerification from "./OtpVerification";
import type { AuthUser } from "@/features/auth/types/auth.types";

const ProfileDashboard = () => {
    const { user } = useAuth();
    const { updateUser } = useAuthActions();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [profileImageUrl, setProfileImageUrl] = useState<string | null>(null);
    const [showOtp, setShowOtp] = useState(false);
    const [pendingData, setPendingData] = useState<Partial<AuthUser> | null>(null);

    // Store phone metadata from PhoneNumberField (reliable dial code + national number)
    const phoneMeta = useRef<PhoneMetadata | null>(null);
    // Country and City options
    const {
        register,
        handleSubmit,
        reset,
        setValue,
        control,
        formState: { errors, isDirty },
    } = useForm<AuthUser>({
        defaultValues: user || {} as AuthUser,
    });


    const GENDER_OPTIONS = [
        { value: "male", label: "Male" },
        { value: "female", label: "Female" },
        { value: "other", label: "Other" },
    ];


    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const profile = await getProfile();
                reset({ ...profile, phone: profile.countryCode.concat(profile.phone) });
                updateUser(profile);
                // Initialize phoneMeta with profile data
                phoneMeta.current = {
                    dialCode: profile.countryCode,
                    nationalNumber: profile.phone,
                    countryISO: '',
                };
            } catch (error: any) {
                toast.error(error.message || "Failed to load profile");
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [reset, updateUser]);

    const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        try {
            setUploading(true);
            const { uploadProfileImage } = await import("@/features/auth/services/file.service");

            // Upload Image (POST /api/files/single with FormData payload)
            const { filename, presignedUrl } = await uploadProfileImage(file);

            // Set the displayed image to presignedUrl and store values
            setProfileImageUrl(presignedUrl);
            setValue("profile_image", presignedUrl, { shouldDirty: true });
            setValue("profile_image_filename", filename, { shouldDirty: true });

            toast.success("Profile picture uploaded. Click 'Save Profile' to apply changes.");
        } catch (error: any) {
            toast.error(error.message || "Failed to upload profile picture");
        } finally {
            setUploading(false);
        }
    };

    const onSave = async (data: AuthUser) => {
        // Use phone metadata from the field (accurate dial code + national number)
        const dialCode = phoneMeta.current?.dialCode || data.countryCode;
        const nationalNumber = phoneMeta.current?.nationalNumber || data.phone;

        const cleanedData = { ...data, phone: nationalNumber, countryCode: dialCode };

        const phoneChanged = cleanedData.phone !== user?.phone || cleanedData.countryCode !== user?.countryCode;
        if (phoneChanged) {
            setPendingData(cleanedData);
            try {
                setSaving(true);
                await sendPhoneOtp({
                    phone: cleanedData.phone,
                    countryCode: cleanedData.countryCode,
                });
                setShowOtp(true);
            } catch (error: any) {
                toast.error(error.message || "Failed to send OTP");
            } finally {
                setSaving(false);
            }
            return;
        }

        // Regular update
        try {
            setSaving(true);
            const updated = await updateProfile(cleanedData);
            updateUser(updated);
            // Set image src to profileImage URL from response and update form values
            setProfileImageUrl(updated.profile_image);
            setValue("profile_image", updated.profile_image, { shouldDirty: false });
            setValue("profile_image_filename", updated.profile_image_filename || "", { shouldDirty: false });
            toast.success("Profile updated successfully");
        } catch (error: any) {
            toast.error(error.message || "Update failed");
        } finally {
            setSaving(false);
        }
    };

    const handleOtpVerified = async () => {
        setShowOtp(false);
        if (pendingData) {
            try {
                setSaving(true);
                // After OTP is verified, the phone is already updated on the backend or 
                // will be updated by this profile put call
                const updated = await updateProfile(pendingData);
                updateUser(updated);
                // Set image src to profileImage URL from response and update form values
                setProfileImageUrl(updated.profile_image);
                setValue("profile_image", updated.profile_image, { shouldDirty: false });
                setValue("profile_image_filename", updated.profile_image_filename || "", { shouldDirty: false });
                toast.success("Profile and Phone updated successfully");
                setPendingData(null);
            } catch (error: any) {
                toast.error(error.message || "Failed to finalize profile update");
            } finally {
                setSaving(false);
            }
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="w-8 h-8 animate-spin text-gray-400 mb-4" />
                <p className="text-gray-500 font-medium">Loading your profile...</p>
            </div>
        );
    }

    return (
        <div className="">
            {/* Header/Cover */}
            <div className="relative h-63 bg-[url('/images/profile_bg_img.jpg')] bg-cover bg-center">
                <div className="absolute inset-0 bg-black/30" />
            </div>
            <div className="container bg-[#fafafa]">
                {/* Avatar Section */}
                <div className="relative -mt-19.5 mb-5 flex items-end justify-center">
                    <div className="relative">
                        <div className="w-38 h-38 rounded-full border-10 border-white bg-gray-100 overflow-hidden shadow-lg relative">
                            {profileImageUrl || user?.profile_image ? (
                                <img
                                    src={profileImageUrl || (user?.profile_image as string)}
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-gray-900 text-white text-2xl font-bold">
                                    {user?.first_name?.[0]}{user?.last_name?.[0]}
                                </div>
                            )}
                            {uploading && (
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                    <Loader2 className="w-6 h-6 text-white animate-spin" />
                                </div>
                            )}
                        </div>

                        <div
                            onClick={() => document.getElementById('profile-image-upload')?.click()}
                            className="absolute w-10 h-10 flex items-center justify-center bg-[#DBDBDB] bottom-0 right-0 rounded-full shadow-md  hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                            <Camera className="w-4 h-4 text-[#000000]" />
                            <input
                                id="profile-image-upload"
                                type="file"
                                className="hidden"
                                accept="image/*"
                                onChange={handleImageChange}
                                disabled={uploading}
                            />
                        </div>
                    </div>
                </div>

                <div className="mb-8 text-center">
                    <p className="text-[26px] leading-[30px] font-bold text-gray-900">
                        {user?.first_name} {user?.last_name}
                    </p>
                    <p className="text-black/50 text-lg">{user?.email}</p>
                </div>

                <form onSubmit={handleSubmit(onSave)} >
                    <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-7.5 mx-auto px-4 sm:px-6 lg:px-0">
                        {/* Personal Info */}
                        <InputField
                            label="First Name"
                            {...register("first_name", { required: "First name is required" })}
                            error={errors.first_name?.message}
                            icon={User}
                            required
                            labelClassName="!text-base !mb-3"
                        />

                        <InputField
                            label="Last Name"
                            {...register("last_name", { required: "Last name is required" })}
                            error={errors.last_name?.message}
                            icon={User}
                            required
                            labelClassName="!text-base !mb-3"
                        />
                        <div className="w-full">
                            <Controller
                                name="date_of_birth"
                                control={control}
                                render={({ field }) => (
                                    <SingleDatePicker
                                        required
                                        value={field.value ? new Date(field.value) : undefined}
                                        onChange={(date) => {
                                            if (date) {
                                                const year = date.getFullYear();
                                                const month = String(date.getMonth() + 1).padStart(2, '0');
                                                const day = String(date.getDate()).padStart(2, '0');
                                                field.onChange(`${year}-${month}-${day}`);
                                            }
                                        }}
                                        label="Date of Birth"
                                        labelClassName="!text-base !mb-3"
                                        placeholder="Select Date"
                                        numberOfMonths={1}
                                        disabled={{ after: new Date() }}
                                    />
                                )}
                            />
                        </div>

                        <Controller
                            name="phone"
                            control={control}
                            render={({ field, fieldState }) => (
                                <PhoneNumberField
                                    label="Phone Number"
                                    value={field.value || ''}
                                    onChange={field.onChange}
                                    onPhoneMetadata={(meta) => {
                                        phoneMeta.current = meta;
                                    }}
                                    error={fieldState.error?.message}
                                    required
                                    labelClassName="!text-base !mb-3"
                                />
                            )}
                        />


                        <Controller
                            name="gender"
                            control={control}
                            render={({ field }) => (
                                <div className="flex flex-row items-center gap-6">
                                    <div className="flex flex-row items-center">
                                        <label className="block text-base font-normal text-gray-900">Gender</label>
                                        <span className="ml-0.5 text-red-500">*</span>
                                    </div>
                                    <div className="flex gap-12">
                                        {GENDER_OPTIONS.map((option) => (
                                            <label
                                                key={option.value}
                                                className={`flex items-center gap-2 text-sm cursor-pointer transition-all ${field.value === option.value ? 'font-bold' : ''}`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="gender"
                                                    value={option.value}
                                                    checked={field.value === option.value}
                                                    onChange={() => field.onChange(option.value)}
                                                    className="hidden"
                                                />
                                                <span className={`w-[26px] h-[26px] rounded-full border-2 flex items-center justify-center ${field.value === option.value
                                                    ? "border-black"
                                                    : "border-gray-400"
                                                    }`}>
                                                    {field.value === option.value && (
                                                        <span className="w-3 h-3 rounded-full bg-black" />
                                                    )}
                                                </span>
                                                <span className={`text-base ${field.value === option.value ? 'font-bold text-gray-900' : ''}`}>
                                                    {option.label}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            )}
                        />
                        {/* <Controller
                                    name="country"
                                    control={control}
                                    render={({ field }) => (
                                        <Selection
                                            label="Country"
                                            placeholder="Select Country"
                                            options={countryOptions}
                                            value={countryOptions.find(opt => opt.value === field.value) || null}
                                            onChange={(option) => {
                                                field.onChange(option ? (option as SelectionOption).value : "");
                                            }}
                                            isSearchable={true}
                                        />
                                    )}
                                />

                                <Controller
                                    name="city"
                                    control={control}
                                    render={({ field }) => (
                                        <Selection
                                            label="City"
                                            placeholder={currentCountry ? "Select or type City" : "Select Country first"}
                                            options={cityOptions}
                                            value={cityOptions.find(opt => opt.value === field.value) || null}
                                            onChange={(option) => {
                                                field.onChange(option ? (option as SelectionOption).value : "");
                                            }}
                                            isSearchable={true}
                                            isDisabled={!currentCountry}
                                        />
                                    )}
                                /> */}
                        {/* 
                                <InputField
                                    label="Address"
                                    {...register("address")}
                                    icon={MapPin}
                                /> */}
                    </div>

                    <div className="pt-15 border-t border-gray-100 flex justify-center">
                        <Button
                            type="submit"
                            isLoading={saving}
                            disabled={!isDirty || saving}
                            className="px-29.5 py-4.5 text-lg"
                        >
                            Save Profile
                        </Button>
                    </div>
                </form>
            </div>

            {showOtp && (
                <OtpVerification
                    mode="profile_update"
                    phone={pendingData?.phone || ""}
                    countryCode={pendingData?.countryCode || ""}
                    onClose={() => setShowOtp(false)}
                    onBack={() => setShowOtp(false)}
                    onVerified={handleOtpVerified}
                />
            )}
        </div>
    );
};

export default ProfileDashboard;
