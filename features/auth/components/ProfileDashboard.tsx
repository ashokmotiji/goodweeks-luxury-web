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
        watch,
        setValue,
        control,
        formState: { errors, isDirty },
    } = useForm<AuthUser>({
        defaultValues: user || {} as AuthUser,
    });

    const currentCountry = watch("country");

    const GENDER_OPTIONS = [
        { value: "male", label: "Male" },
        { value: "female", label: "Female" },
        { value: "other", label: "Other" },
    ];

    const countryOptions: SelectionOption[] = useMemo(() => {
        return Country.getAllCountries().map((country) => ({
            label: country.name,
            value: country.name,
            isoCode: country.isoCode,
        }));
    }, []);

    const cityOptions: SelectionOption[] = useMemo(() => {
        if (!currentCountry) return [];
        const cities = City.getCitiesOfCountry(String(countryOptions.find(opt => opt.label === currentCountry)?.isoCode || ''));
        return cities ? cities.map((city) => ({
            label: city.name,
            value: city.name,
        })) : [];
    }, [currentCountry]);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const profile = await getProfile();
                reset({ ...profile, phone: profile.country_code.concat(profile.phone) });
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
        // Use phone metadata from the field (accurate dial code + national number)
        const dialCode = phoneMeta.current?.dialCode || data.country_code || '+91';
        const nationalNumber = phoneMeta.current?.nationalNumber || data.phone;

        const cleanedData = { ...data, phone: nationalNumber, country_code: dialCode };

        const phoneChanged = cleanedData.phone !== user?.phone || cleanedData.country_code !== user?.country_code;
        if (phoneChanged) {
            setPendingData(cleanedData);
            try {
                setSaving(true);
                await sendPhoneOtp({
                    phone: cleanedData.phone,
                    countryCode: cleanedData.country_code,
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

                                <Controller
                                    name="gender"
                                    control={control}
                                    render={({ field }) => (
                                        <div className="space-y-1.5">
                                            <label className="block text-sm font-normal mb-1.5 text-gray-900">Gender</label>
                                            <div className="flex gap-2 flex-wrap">
                                                {GENDER_OPTIONS.map((option) => (
                                                    <button
                                                        key={option.value}
                                                        type="button"
                                                        onClick={() => field.onChange(option.value)}
                                                        className={`flex items-center gap-1.5 p-[12px] rounded-xl border-[1.5px] text-sm text-[#010101] transition-all ${field.value === option.value
                                                            ? "border-black bg-black text-white shadow-[0_0_0_3px_rgba(0,0,0,0.10)]"
                                                            : "border-gray-100 bg-gray-50/50 text-gray-600 hover:border-gray-300 hover:bg-gray-100/50"
                                                            }`}
                                                    >
                                                        <span className={`w-1.5 h-1.5 rounded-full border-2 transition-all ${field.value === option.value
                                                            ? "bg-white border-white"
                                                            : "border-current"
                                                            }`} />
                                                        {option.label}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                />
                            </div>

                            {/* Contact & Location */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Contact & Location</h3>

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
                                        />
                                    )}
                                />

                                <div className="w-full">
                                    <Controller
                                        name="date_of_birth"
                                        control={control}
                                        render={({ field }) => (
                                            <SingleDatePicker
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
                                                placeholder="Select Date"
                                                numberOfMonths={1}
                                                disabled={{ after: new Date() }}
                                            />
                                        )}
                                    />
                                </div>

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
