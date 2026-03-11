"use client";

import { useEffect, useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import { User, MapPin, Camera, Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import { Country, City } from "country-state-city";
import Button from "@/components/ui/Button";
import InputField from "@/components/form/InputField";
import Selection, { SelectionOption } from "@/components/form/Selection";
import PhoneNumberField from "@/components/form/PhoneNumberField";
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

    // Country and City options
    const {
        register,
        handleSubmit,
        reset,
        watch,
        setValue,
        formState: { errors, isDirty },
    } = useForm<AuthUser>({
        defaultValues: user || {} as AuthUser,
    });

    const currentPhone = watch("phone");
    const currentDob = watch("date_of_birth");
    const currentGender = watch("gender");

    const GENDER_OPTIONS = [
        { value: "male", label: "Male" },
        { value: "female", label: "Female" },
        { value: "other", label: "Other" },
    ];

    // Convert date string to Date for SingleDatePicker
    const dobDate: Date | undefined = currentDob
        ? new Date(currentDob)
        : undefined;

    // Country and City options
    const countryOptions: SelectionOption[] = useMemo(() => {
        return Country.getAllCountries().map((country) => ({
            label: country.name,
            value: country.isoCode,
        }));
    }, []);

    const currentCountry = watch("country");

    const cityOptions: SelectionOption[] = useMemo(() => {
        if (!currentCountry) return [];
        const cities = City.getCitiesOfCountry(currentCountry);
        return cities ? cities.map((city) => ({
            label: city.name,
            value: city.name,
        })) : [];
    }, [currentCountry]);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const profile = await getProfile();
                reset(profile);
                updateUser(profile);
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
        const phoneChanged = data.phone !== user?.phone || data.country_code !== user?.country_code;
        console.log("phoneChanged", data);
        if (phoneChanged) {
            setPendingData(data);
            try {
                setSaving(true);
                await sendPhoneOtp({
                    phone: data.phone,
                    countryCode: data.country_code,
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
            const updated = await updateProfile(data);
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

    const selectGender = (value: string) => {
        setValue("gender", value, { shouldDirty: true });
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
        <div className="max-w-4xl mx-auto py-8 px-4">
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm">
                {/* Header/Cover */}
                <div className="h-32 bg-gradient-to-r from-gray-900 to-gray-800" />

                <div className="px-6 pb-8">
                    {/* Avatar Section */}
                    <div className="relative -mt-12 mb-8 flex items-end justify-between">
                        <div className="relative">
                            <div className="w-24 h-24 rounded-full border-4 border-white bg-gray-100 overflow-hidden shadow-lg relative">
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

                            <label
                                htmlFor="profile-image-upload"
                                className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-md border border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer"
                            >
                                <Camera className="w-4 h-4 text-gray-600" />
                                <input
                                    id="profile-image-upload"
                                    type="file"
                                    className="hidden"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    disabled={uploading}
                                />
                            </label>
                        </div>
                    </div>

                    <div className="mb-8">
                        <h1 className="text-2xl font-bold text-gray-900">
                            {user?.first_name} {user?.last_name}
                        </h1>
                        <p className="text-gray-500">{user?.email}</p>
                    </div>

                    <form onSubmit={handleSubmit(onSave)} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Personal Info */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Personal Information</h3>

                                <InputField
                                    label="First Name"
                                    {...register("first_name", { required: "First name is required" })}
                                    error={errors.first_name?.message}
                                    icon={User}
                                />

                                <InputField
                                    label="Last Name"
                                    {...register("last_name", { required: "Last name is required" })}
                                    error={errors.last_name?.message}
                                    icon={User}
                                />

                                <div className="space-y-1.5">
                                    <label className="block text-sm font-normal mb-1.5 text-gray-900">Gender</label>
                                    <div className="flex gap-2 flex-wrap">
                                        {GENDER_OPTIONS.map((option) => (
                                            <button
                                                key={option.value}
                                                type="button"
                                                onClick={() => selectGender(option.value)}
                                                className={`flex items-center gap-1.5 p-[12px] rounded-xl border-[1.5px] text-sm text-[#010101] transition-all ${currentGender === option.value
                                                    ? "border-black bg-black text-white shadow-[0_0_0_3px_rgba(0,0,0,0.10)]"
                                                    : "border-gray-100 bg-gray-50/50 text-gray-600 hover:border-gray-300 hover:bg-gray-100/50"
                                                    }`}
                                            >
                                                <span className={`w-1.5 h-1.5 rounded-full border-2 transition-all ${currentGender === option.value
                                                    ? "bg-white border-white"
                                                    : "border-current"
                                                    }`} />
                                                {option.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="w-full">
                                    <SingleDatePicker
                                        value={dobDate}
                                        onChange={(date) => {
                                            if (date) {
                                                // Use local date to avoid timezone issues
                                                const year = date.getFullYear();
                                                const month = String(date.getMonth() + 1).padStart(2, '0');
                                                const day = String(date.getDate()).padStart(2, '0');
                                                setValue("date_of_birth", `${year}-${month}-${day}`, { shouldDirty: true });
                                            }
                                        }}
                                        label="Date of Birth"
                                        placeholder="Select Date"
                                        numberOfMonths={1}
                                        disabled={{ after: new Date() }}
                                    />
                                </div>
                            </div>

                            {/* Contact & Location */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Contact & Location</h3>

                                <PhoneNumberField
                                    label="Phone Number"
                                    value={currentPhone || ''}
                                    onChange={(value) => {
                                        setValue("phone", value as string, { shouldDirty: true });
                                    }}
                                    onPhoneMetadata={(meta) => {
                                        setValue("country_code", meta.dialCode, { shouldDirty: true });
                                    }}
                                    required
                                />

                                <Selection
                                    label="Country"
                                    placeholder="Select Country"
                                    options={countryOptions}
                                    value={countryOptions.find(opt => opt.value === currentCountry) || null}
                                    onChange={(option) => {
                                        const value = option ? (option as SelectionOption).value : "";
                                        setValue("country", value as string, { shouldDirty: true });
                                        setValue("city", "", { shouldDirty: true });
                                    }}
                                    isSearchable={true}
                                />

                                <Selection
                                    label="City"
                                    placeholder={currentCountry ? "Select or type City" : "Select Country first"}
                                    options={cityOptions}
                                    value={cityOptions.find(opt => opt.value === watch("city")) || (watch("city") ? { label: watch("city") as string, value: watch("city") as string } : null)}
                                    onChange={(option) => {
                                        const value = option ? (option as SelectionOption).value : "";
                                        setValue("city", value as string, { shouldDirty: true });
                                    }}
                                    isSearchable={true}
                                    isDisabled={!currentCountry}
                                />

                                <InputField
                                    label="Address"
                                    {...register("address")}
                                    icon={MapPin}
                                />
                            </div>
                        </div>

                        <div className="pt-6 border-t border-gray-100 flex justify-end">
                            <Button
                                type="submit"
                                isLoading={saving}
                                disabled={!isDirty || saving}
                                className="px-8 py-3 "
                            >
                                Save Profile
                            </Button>
                        </div>
                    </form>
                </div>
            </div>

            {showOtp && (
                <OtpVerification
                    mode="profile_update"
                    phone={pendingData?.phone || ""}
                    countryCode={pendingData?.country_code || ""}
                    onClose={() => setShowOtp(false)}
                    onBack={() => setShowOtp(false)}
                    onVerified={handleOtpVerified}
                />
            )}
        </div>
    );
};

export default ProfileDashboard;
