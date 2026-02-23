"use client";

import { useState } from "react";
import { Calendar, Users, MapPin, Search } from "lucide-react";

interface SearchPanelProps {
  className?: string;
}

const SearchPanel: React.FC<SearchPanelProps> = ({ className = "" }) => {
  const [location, setLocation] = useState("");
  const [dates, setDates] = useState("");
  const [guests, setGuests] = useState("");

  return (
    <div className={`bg-white rounded-2xl p-6 sm:p-7 w-full max-w-3xl shadow-2xl ${className}`}>
      {/* Fields Row */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-5">

        {/* Location */}
        <div className="flex-1 flex flex-col gap-1.5">
          <label className="text-xs sm:text-sm font-semibold text-gray-900 text-left">
            Location
          </label>
          <div className="relative flex items-center border border-gray-200 rounded-xl focus-within:border-gray-500 transition-colors">
            <MapPin className="absolute left-3 w-4 h-4 text-gray-400 pointer-events-none" />
            {/* <input
              type="text"
              placeholder="Where are you going?"
              className="w-full pl-9 pr-3 py-3 text-sm text-gray-700 placeholder-gray-400 bg-transparent outline-none"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            /> */}
            <input
              type="text"
              placeholder="Where are you going?"
              className="w-full pl-9 pr-3 py-3 text-sm text-gray-700 placeholder-gray-400 bg-transparent outline-none"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
        </div>

        {/* Dates */}
        <div className="flex-1 flex flex-col gap-1.5">
          <label className="text-xs sm:text-sm font-semibold text-gray-900 text-left">
            Dates
          </label>
          <div className="relative flex items-center border border-gray-200 rounded-xl focus-within:border-gray-500 transition-colors">
            <Calendar className="absolute left-3 w-4 h-4 text-gray-400 pointer-events-none" />
            {/* <input
              type="text"
              placeholder="Check-in - Check-out"
              className="w-full pl-9 pr-3 py-3 text-sm text-gray-700 placeholder-gray-400 bg-transparent outline-none"
            /> */}
            <input
              type="text"
              placeholder="Check-in - Check-out"
              className="w-full pl-9 pr-3 py-3 text-sm text-gray-700 placeholder-gray-400 bg-transparent outline-none"
              value={dates}
              onChange={(e) => setDates(e.target.value)}
            />
          </div>
        </div>

        {/* Guests */}
        <div className="flex-1 flex flex-col gap-1.5">
          <label className="text-xs sm:text-sm font-semibold text-gray-900 text-left">
            Guests
          </label>
          <div className="relative flex items-center border border-gray-200 rounded-xl focus-within:border-gray-500 transition-colors">
            <Users className="absolute left-3 w-4 h-4 text-gray-400 pointer-events-none" />
            {/* <input
              type="text"
              placeholder="2 guests"
              className="w-full pl-9 pr-3 py-3 text-sm text-gray-700 placeholder-gray-400 bg-transparent outline-none"
            /> */}
            <input
              type="text"
              placeholder="2 guests"
              className="w-full pl-9 pr-3 py-3 text-sm text-gray-700 placeholder-gray-400 bg-transparent outline-none"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            /> 
          </div>
        </div>
      </div>

      {/* Search Button */}
      <button className="w-full flex items-center justify-center gap-2.5 bg-gray-900 hover:bg-gray-800 active:scale-[0.99] text-white font-semibold text-base py-4 rounded-full transition-all duration-200 cursor-pointer">
        <Search className="w-5 h-5" />
        <span>Search</span>
      </button>
    </div>
  );
};

export default SearchPanel;
