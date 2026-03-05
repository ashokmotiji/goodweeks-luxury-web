import React from "react";

interface InfoRowProps {
  label: string;
  value: string;
  highlight?: boolean;
  className?: string;
}

const InfoRow = ({ label, value, highlight = false, className = "" }: InfoRowProps) => {
  return (
    <div className={`flex items-center justify-between py-1.5 border-b border-gray-100 last:border-0 ${className}`}>
      <span className="text-sm text-gray-500">{label}</span>
      <span className={`text-sm font-medium ${highlight ? "text-red-500" : "text-gray-800"}`}>
        {value}
      </span>
    </div>
  );
};

export default InfoRow;
