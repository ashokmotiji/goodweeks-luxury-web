import React from "react";
 
// ─── Types ──────────────────────────────────────────────────────────────────
 
export interface RoomEmptySectionProps {
  /** Icon inside the grey circle. Defaults to "!" */
  icon?: React.ReactNode;
  /** Bold title text. */
  title?: string;
  /** Optional subtle description below the title. */
  description?: string;
  /** Extra Tailwind classes on the outer card. */
  className?: string;
}
 
// ─── Component ──────────────────────────────────────────────────────────────
 
const RoomEmptySection: React.FC<RoomEmptySectionProps> = ({
  icon = "!",
  title = "No Available Rooms",
  description,
  className = "",
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 rounded-2xl border border-gray-200 bg-white px-6 py-10 text-center ${className}`}
    >
      {/* Icon circle */}
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-500 text-xl font-semibold select-none">
        {icon}
      </div>
 
      {/* Title */}
      <p className="text-base font-bold text-gray-900">{title}</p>
 
      {/* Optional description */}
      {description && (
        <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};
 
export default RoomEmptySection;