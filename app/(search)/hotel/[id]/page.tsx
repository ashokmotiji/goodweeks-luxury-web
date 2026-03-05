"use client";
import HotelDetail from "@/features/hotel/components/HotelDetail";
import SearchBar from "@/components/search/SearchBar";
import DateRangePicker, { DateRange } from "@/components/form/DateRangePicker";
import { useState } from "react";
import GuestSelector from "@/components/form/GuestSection";
import Button from "@/components/ui/Button";
import { Search } from "lucide-react";

const Page = () => {
    const [value, setValue] = useState<DateRange>({} as DateRange);
    return (
        <>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className=" flex flex-col lg:flex-row gap-4 items-stretch lg:items-end">

                    {/* Location */}
                    <div className="flex-1">
                        <SearchBar />
                    </div>

                    {/* Date */}
                    <div className="flex-1">    
                        <p className="text-sm mb-1.5 font-medium">Dates</p>
                        <DateRangePicker value={value} onChange={setValue} />
                    </div>

                    {/* Guests */}
                    <div className="flex-1">
                        <GuestSelector />
                    </div>

                    {/* Button */}
                    <Button
                        variant="primary"
                        icon={<Search size={18} />}
                        // className="lg:w-auto w-full px-6 rounded-lg"
                        onClick={() => { }}
                    >
                        Search
                    </Button>

                </div>
            </div>
            <HotelDetail />
        </>
    );
}
export default Page;
