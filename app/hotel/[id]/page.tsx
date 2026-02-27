"use client";
import HotelDetail from "@/components/common/Hoteldetail";
import SearchBar from "@/components/common/Search/SearchBar";
// import SearchBar from "@/components/common/SearchPanel";

const Page = () => {
    return (
        <>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-center mt-5" >
                <SearchBar />
            </div>
            <HotelDetail />
        </>
    );
}
export default Page;