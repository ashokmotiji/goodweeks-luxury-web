import React from "react";
import { CookieType } from "@/features/cookie/types/policy.types";

interface CookieTypeListProps {
  items: CookieType[];
}

const CookieTypeList: React.FC<CookieTypeListProps> = ({ items }) => {
  return (
    <div className="flex flex-col gap-3 mt-1">
      {items.map((item, index) => (
        <div key={index}>
          <p className="text-[15px] leading-[19px] font-bold italic text-gray-900 mb-0.5">
            {item.label}
          </p>
          <p className="text-[15px] leading-[19px] text-gray-600">{item.description}</p>
        </div>
      ))}
    </div>
  );
};

export default CookieTypeList;