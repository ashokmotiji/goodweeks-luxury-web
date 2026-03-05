"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Plane, Search, ArrowLeftRight } from "lucide-react";
import DateRangePicker, { DateRange } from "@/components/form/DateRangePicker";
import GuestSection from "@/components/form/GuestSection";
import { GuestCounts } from "@/components/form/GuestSection";
import Button from "@/components/ui/Button";
import { useState } from "react";

// ─── Flight Page Content ──────────────────────────────────────────────────────

const FlightPageContent = () => {
    const searchParams = useSearchParams();
    const router = useRouter();

    const [dates, setDates] = useState<DateRange | undefined>(undefined);
    const [guests, setGuests] = useState<GuestCounts>({ adults: 1, children: 0, infants: 0 });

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

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6">
                                <div className="w-full">
                                    <label className="text-sm font-semibold block mb-1.5">From</label>
                                    <input
                                        type="text"
                                        placeholder="Departure city"
                                        className="w-full px-4 py-2 rounded-xl border border-gray-300 bg-gray-50 text-gray-400 cursor-not-allowed"
                                        disabled
                                    />
                                </div>
                                <div className="w-full">
                                    <label className="text-sm font-semibold block mb-1.5">To</label>
                                    <input
                                        type="text"
                                        placeholder="Arrival city"
                                        className="w-full px-4 py-2 rounded-xl border border-gray-300 bg-gray-50 text-gray-400 cursor-not-allowed"
                                        disabled
                                    />
                                </div>
                                <div className="w-full">
                                    <p className="text-sm mb-1.5 font-medium">Travel Dates</p>
                                    <DateRangePicker
                                        value={dates}
                                        onChange={setDates}
                                        label="Dates"
                                        numberOfMonths={2}
                                    />
                                </div>
                                <div className="w-full">
                                    <GuestSection
                                        label="Passengers"
                                        value={guests}
                                        onChange={setGuests}
                                    />
                                </div>
                            </div>
                            <Button
                                size="lg"
                                className="w-full py-4 !rounded-full opacity-60 cursor-not-allowed"
                                icon={<Search size={20} />}
                                disabled
                            >
                                Search Flights — Coming Soon
                            </Button>

                            {/* Coming Soon Notice */}
                            <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-center">
                                <p className="text-sm text-amber-800 font-medium">
                                    ✈️ Flight booking is coming soon!
                                </p>
                                <p className="text-xs text-amber-600 mt-1">
                                    We&apos;re integrating with top airlines to bring you the best flight deals.
                                </p>
                            </div>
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
