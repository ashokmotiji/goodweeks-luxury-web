import React from "react";
import { CookieType } from "@/features/cookie/types/policy.types";
import BulletList from "@/features/terms/components/Bulletlist";

interface NestedCookieTypeListProps {
  types: CookieType[];
  bullets?: Record<string, string[]>;
}

const NestedCookieTypeList: React.FC<NestedCookieTypeListProps> = ({
  types,
  bullets = {},
}) => {
  return (
    <div className="flex flex-col gap-4 mt-1">
      {types.map((type, index) => (
        <div key={index}>
          <p className="text-[15px] leading-[19px] font-bold italic text-gray-900 mb-0.5">
            {type.label}
          </p>
          {type.description && (
            <p className="text-[15px] leading-[19px] text-gray-600 mb-1">
              {type.description}
            </p>
          )}
          {bullets[type.label] && (
            <BulletList items={bullets[type.label]} />
          )}
        </div>
      ))}
    </div>
  );
};

export default NestedCookieTypeList;