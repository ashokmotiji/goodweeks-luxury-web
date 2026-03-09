"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/features/auth/store/auth.store";
import ProfileDashboard from "@/features/auth/components/ProfileDashboard";
import { Loader2 } from "lucide-react";

export default function ProfilePage() {
    const { isAuthenticated, _hasHydrated } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (_hasHydrated && !isAuthenticated) {
            router.push("/");
        }
    }, [_hasHydrated, isAuthenticated, router]);

    if (!_hasHydrated) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
            </div>
        );
    }

    if (!isAuthenticated) {
        return null; // Will redirect via useEffect
    }

    return (
        <main className="min-h-screen bg-gray-50 pb-12">
            {/* Profile Header Section */}
            <div className="bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <h1 className="text-3xl font-bold text-gray-900">Account Settings</h1>
                    <p className="text-gray-500 mt-1">Manage your personal information and security</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <ProfileDashboard />
            </div>
        </main>
    );
}
