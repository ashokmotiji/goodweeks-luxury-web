"use client";
import HotelDetail from "@/components/common/Hoteldetail";
import SearchBar from "@/components/common/Search/SearchBar";
import DateRangePicker, { DateRange } from "@/components/common/DatePicker/Daterangepicker";
import { useState } from "react";
import GuestSelector from "@/components/common/Guest/GuestSection";
import Button from "@/components/ui/Button";
import { Search } from "lucide-react";

const Page = () => {
    const [value, setValue] = useState<DateRange>({} as DateRange);
    return (
        <>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-center mt-5 space-x-4 bg-white rounded-lg shadow-md border border-gray-200 p-4">
                <SearchBar />
                <DateRangePicker value={value} onChange={setValue} />
                <GuestSelector />
                <Button 
                  variant="primary" 
                  icon={<Search />}
                  onClick={() => { }}
                  className="px-6 py-2.5 rounded-lg "
                >
                  Search
                </Button>
            </div>
            <HotelDetail />
        </>
    );
}
export default Page;