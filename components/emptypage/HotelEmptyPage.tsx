import React from "react";
import Button from "@/components/ui/Button";
 
// ─── Types ──────────────────────────────────────────────────────────────────
 
export interface EmptyStateAction {
  label: string;
  onClick: () => void;
}
 
export interface EmptyStateProps {
  /** Pass your own illustration — e.g. <Image src={pana} alt="" /> */
  illustration?: React.ReactNode;
  /** Main heading text. */
  title?: string;
  /** Supporting description below the heading. */
  description?: string;
  /** One or more CTA buttons. */
  actions?: EmptyStateAction[];
  /** Extra Tailwind classes applied to the root wrapper. */
  className?: string;
}
 
// ─── Component ──────────────────────────────────────────────────────────────
 
const HotelEmptyPage: React.FC<EmptyStateProps> = ({
  illustration,
  title = "No Hotels Available Right Now",
  description = "We couldn't find any hotels matching your search. Try changing your dates, destination, or filters to see more available options.",
  actions = [],
  className = "",
}) => {
  return (
    <div
      className={`flex flex-col items-center justify-center px-6 py-12 text-center ${className}`}
    >
      {/* Illustration slot — renders only when provided */}
      {illustration && (
        <div className="mb-6 w-full max-w-xs sm:max-w-sm">
          {illustration}
        </div>
      )}
 
      {/* Title */}
      <h2 className="text-2xl font-bold text-gray-900 mb-3">{title}</h2>
 
      {/* Description */}
      {description && (
        <p className="text-sm text-gray-500 max-w-xs leading-relaxed mb-6">
          {description}
        </p>
      )}
 
      {/* Actions */}
      {actions.length > 0 && (
        <div className="flex flex-col sm:flex-row gap-3">
          {actions.map((action, idx) => (
            <Button
              key={idx}
              onClick={action.onClick}
              className="px-8 py-3 rounded-md text-sm font-medium text-white hover:bg-gray-700 transition-colors"
            >
              {action.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
};
 
export default HotelEmptyPage;