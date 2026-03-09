"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { User, Mail, Phone, MapPin, Calendar, Globe, Camera, Loader2, CheckCircle2 } from "lucide-react";
import { toast } from "react-toastify";
import Button from "@/components/ui/Button";
import InputField from "@/components/form/InputField";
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
    const [profilePreview, setProfilePreview] = useState<string | null>(null);
    const [showOtp, setShowOtp] = useState(false);
    const [pendingData, setPendingData] = useState<Partial<AuthUser> | null>(null);

    const {
        register,
        handleSubmit,
        reset,
        watch,
        getValues, // Added getValues for full state sync
        formState: { errors, isDirty },
    } = useForm<AuthUser>({
        defaultValues: user || {} as AuthUser,
    });

    const currentPhone = watch("phone");
    const currentCountryCode = watch("country_code");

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

        // 1. Optimistic Preview
        const objectUrl = URL.createObjectURL(file);
        setProfilePreview(objectUrl);

        try {
            setUploading(true);
            const { uploadProfileImage } = await import("@/features/auth/services/file.service");

            // 2. Upload Image (POST /api/files/single with FormData payload)
            const filename = await uploadProfileImage(file);

            // 3. Full-state synchronization: update profile with current form values + new image
            // This ensures all fields (firstName, lastName, phone, etc.) are synced as requested.
            const currentValues = getValues();
            const updated = await updateProfile({
                ...currentValues,
                profile_image: filename
            });

            // 4. Update Global State and Form
            updateUser(updated);
            reset(updated);
            toast.success("Profile picture updated and synced");
        } catch (error: any) {
            toast.error(error.message || "Failed to sync profile picture");
        } finally {
            setUploading(false);
            setProfilePreview(null);
            URL.revokeObjectURL(objectUrl); // Clean up memory
        }
    };


    const onSave = async (data: AuthUser) => {
        const phoneChanged = data.phone !== user?.phone || data.country_code !== user?.country_code;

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
            toast.success("Profile updated successfully");
            reset(updated);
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
                toast.success("Profile and Phone updated successfully");
                reset(updated);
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
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                {/* Header/Cover */}
                <div className="h-32 bg-gradient-to-r from-gray-900 to-gray-800" />

                <div className="px-6 pb-8">
                    {/* Avatar Section */}
                    <div className="relative -mt-12 mb-8 flex items-end justify-between">
                        <div className="relative">
                            <div className="w-24 h-24 rounded-full border-4 border-white bg-gray-100 overflow-hidden shadow-lg relative">
                                {profilePreview || user?.profile_image ? (
                                    <img
                                        src={profilePreview || (user?.profile_image as string)}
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

                                <InputField
                                    label="Gender"
                                    {...register("gender")}
                                    icon={User}
                                />

                                <InputField
                                    label="Date of Birth"
                                    type="date"
                                    {...register("date_of_birth")}
                                    icon={Calendar}
                                />
                            </div>

                            {/* Contact & Location */}
                            <div className="space-y-4">
                                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Contact & Location</h3>

                                <div className="grid grid-cols-3 gap-2">
                                    <div className="col-span-1">
                                        <InputField
                                            label="Code"
                                            {...register("country_code")}
                                        />
                                    </div>
                                    <div className="col-span-2">
                                        <InputField
                                            label="Phone Number"
                                            {...register("phone")}
                                            icon={Phone}
                                        />
                                    </div>
                                </div>

                                <InputField
                                    label="City"
                                    {...register("city")}
                                    icon={MapPin}
                                />

                                <InputField
                                    label="Country"
                                    {...register("country")}
                                    icon={Globe}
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
                                loading={saving}
                                disabled={!isDirty || saving}
                                className="px-8 !rounded-full"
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
