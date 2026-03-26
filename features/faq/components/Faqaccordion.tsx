"use client";

import React, { useState } from "react";
import { FAQAccordionProps } from "../types/faq.types";
import AccordionItem from "./AccordionItem";

// ─── Main Component ───────────────────────────────────────────────────────────

const FAQAccordion: React.FC<FAQAccordionProps> = ({
  title = "General Questions",
  items,
  allowMultiple = false,
  defaultOpen = [0],
  className = "",
}) => {
  const [openIndexes, setOpenIndexes] = useState<number[]>(defaultOpen);

  const toggle = (index: number) => {
    if (allowMultiple) {
      setOpenIndexes((prev) =>
        prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
      );
    } else {
      setOpenIndexes((prev) => (prev.includes(index) ? [] : [index]));
    }
  };

  return (
    <div className={`w-full ${className}`}>
      {/* ── Title ── */}
      {title && (
        <h2 className="text-2xl sm:text-3xl lg:text-[36px] lg:leading-[40px] font-bold text-[#0A0A0A] mb-4 mt-8">{title}</h2>
      )}

      {/* ── Items ── */}
      <div className="space-y-3">
        {items.map((item, index) => (
          <AccordionItem
            key={item.id}
            item={item}
            isOpen={openIndexes.includes(index)}
            onToggle={() => toggle(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default FAQAccordion;