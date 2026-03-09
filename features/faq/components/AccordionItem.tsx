
import { FAQItem } from "../types/faq.types";
import { useEffect, useRef, useState } from "react";
import { Plus, Minus } from "lucide-react";

// ─── Animated Panel ───────────────────────────────────────────────────────────

interface AccordionItemProps {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ item, isOpen, onToggle }) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>(0);

  // Measure real content height for smooth CSS transition
  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? contentRef.current.scrollHeight : 0);
    }
  }, [isOpen]);

  return (
    <div
      className={`rounded-2xl border transition-colors duration-200
        ${isOpen ? "border-gray-200 bg-gray-50" : "border-gray-200 bg-white hover:bg-gray-50"}`}
    >
      {/* ── Trigger ── */}
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between px-5 py-4 text-left outline-none focus-visible:ring-2 focus-visible:ring-gray-900 focus-visible:ring-inset rounded-2xl"
      >
        <span className="text-sm font-medium text-gray-800 pr-4 leading-snug">
          {item.question}
        </span>

        {/* +/− icon with rotation animation */}
        <span
          className={`flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full border border-gray-300 text-gray-500 transition-all duration-300
            ${isOpen ? "bg-gray-900 border-gray-900 text-white rotate-0" : "rotate-0"}`}
        >
          {isOpen ? (
            <Minus width="12" height="12" />
          ) : (
            <Plus width="12" height="12" />
          )}
        </span>
      </button>

      {/* ── Animated Content Panel ── */}
      <div
        style={{ height, overflow: "hidden", transition: "height 0.3s cubic-bezier(0.4,0,0.2,1)" }}
      >
        <div ref={contentRef} className="px-5 pb-5">
          <p className="text-sm text-gray-500 leading-relaxed">{item.answer}</p>
        </div>
      </div>
    </div>
  );
};

export default AccordionItem;