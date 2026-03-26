import React from "react";

interface BulletListProps {
  items: string[];
}

const BulletList: React.FC<BulletListProps> = ({ items }) => {
  return (
    <ul className="list-disc pl-5 my-1.5 space-y-0.5">
      {items.map((item, index) => (
        <li key={index} className="text-[15px] leading-[19px] text-gray-600 pl-1">
          {item}
        </li>
      ))}
    </ul>
  );
};

export default BulletList;