"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Plane } from "lucide-react";
import FlightSearch from "@/components/ui/FlightSearch";
import { DateRange } from "@/components/form/DateRangePicker";
import { GuestCounts } from "@/components/form/GuestSection";
import { useState } from "react";

// ─── Flight Page Content ──────────────────────────────────────────────────────

const FlightPageContent = () => {
    const searchParams = useSearchParams();
    const router = useRouter();

    const [dates, setDates] = useState<DateRange | undefined>(undefined);
    const [guests, setGuests] = useState<GuestCounts>({ 
  rooms: [
    { id: '1', adults: 1, children: 0, childrenAges: [] }
  ] 
});

    // Flights don't have params yet — always show search-first view
    return (
        <main className="min-h-screen bg-gray-50">
            <div className="relative bg-gradient-to-br from-[#0A0A0A] via-[#1A1A1A] to-[#2A2A2A]">
                <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 flex flex-col items-center">

                    {/* Hero Text */}
                    <div className="text-center mb-10 sm:mb-12">
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-xs font-medium px-4 py-1.5 rounded-full mb-6">
                            <Plane size={14} />
                            Flight Search
                        </div>
                        <h1 className="text-white font-bold leading-tight drop-shadow-lg
                            text-3xl sm:text-4xl md:text-5xl
                            max-w-xl md:max-w-3xl mx-auto">
                            Book Your Next Flight
                        </h1>
                        <p className="mt-4 text-white/70
                            text-sm sm:text-base
                            max-w-md md:max-w-xl mx-auto">
                            Compare flights from top airlines and find the best deals
                        </p>
                    </div>

                    {/* Search Card */}
                    <div className="w-full max-w-5xl xl:max-w-6xl">
                        <div className="bg-white/95 backdrop-blur-lg rounded-3xl 
                            shadow-[0_30px_70px_-15px_rgba(0,0,0,0.3)]
                            p-5 sm:p-6 md:p-8 transition-all">
                            <FlightSearch
                                dates={dates}
                                onDatesChange={setDates}
                                guests={guests}
                                onGuestsChange={setGuests}
                                buttonText="Search Flights — Coming Soon"
                                disabled
                                showComingSoonNotice
                            />
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

// ─── Page Wrapper ─────────────────────────────────────────────────────────────

const FlightPage = () => {
    return (
        <Suspense fallback={
            <main className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-gray-400">Loading...</div>
            </main>
        }>
            <FlightPageContent />
        </Suspense>
    );
}

export default FlightPage;
