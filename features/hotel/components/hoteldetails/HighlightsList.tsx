import React from "react";

interface HighlightsListProps {
  highlights: string[];
  className?: string;
}

const HighlightsList = ({ highlights, className = "grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 mt-4" }: HighlightsListProps) => {
  const mid = Math.ceil(highlights.length / 2);
  const left = highlights.slice(0, mid);
  const right = highlights.slice(mid);

  return (
    <div className={className}>
      {[left, right].map((col, ci) => (
        <ul key={ci} className="space-y-1.5">
          {col.map((highlight, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-800 flex-shrink-0" />
              {highlight}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
};

export default HighlightsList;
