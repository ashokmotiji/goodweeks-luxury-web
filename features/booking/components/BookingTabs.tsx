"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";
import { BookingStatus, BookingTab } from "@/features/booking/types/hotelbookingcard.types";

interface BookingTabsProps {
  tabs: BookingTab[];
  activeTab: BookingStatus;
}

const BookingTabs: React.FC<BookingTabsProps> = ({ tabs, activeTab }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Preserves any other existing query params when switching tabs
  const handleTabChange = useCallback(
    (value: BookingStatus) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("tab", value);
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  return (
    <div className="flex items-end gap-0 border-b border-gray-200">
      {tabs.map((tab) => {
        const isActive = tab.value === activeTab;
        return (
          <button
            key={tab.value}
            onClick={() => handleTabChange(tab.value)}
            className={`
              relative px-5 py-2.5 text-sm font-medium transition-colors duration-150 outline-none
              ${isActive
                ? "text-gray-900 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-gray-900 after:rounded-t"
                : "text-gray-400 hover:text-gray-600"
              }
            `}
            aria-selected={isActive}
            role="tab"
          >
            {tab.label}
            {/* {tab.count !== undefined && (
              <span
                className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full font-semibold ${
                  isActive ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-400"
                }`}
              >
                {tab.count}
              </span>
            )} */}
          </button>
        );
      })}
    </div>
  );
};

export default BookingTabs;