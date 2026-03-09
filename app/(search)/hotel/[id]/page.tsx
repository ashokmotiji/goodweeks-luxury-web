"use client";
import HotelDetail from "@/features/hotel/components/HotelDetail";
import HotelSearch from "@/components/ui/HotelSearch";
import { useState } from "react";
import { DateRange } from "@/components/form/DateRangePicker";
import { GuestCounts } from "@/components/form/GuestSection";

const Page = () => {
    const [dates, setDates] = useState<DateRange | undefined>(undefined);
    const [guests, setGuests] = useState<GuestCounts>({ adults: 2, children: 0, infants: 0 });

    return (
        <>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <HotelSearch
                    onSearch={() => { }}
                    dates={dates}
                    onDatesChange={setDates}
                    guests={guests}
                    onGuestsChange={setGuests}
                    buttonText="Search"
                />
            </div>
            <HotelDetail />
        </>
    );
}
export default Page;
