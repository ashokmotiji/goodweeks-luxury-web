// ─── Single FAQ Item ──────────────────────────────────────────────────────────

export interface FAQItem {
  id: string | number;
  question: string;
  answer: string;
}

// ─── FAQ Section ──────────────────────────────────────────────────────────────

export interface FAQSection {
  title: string;
  items: FAQItem[];
}

// ─── Component Props ──────────────────────────────────────────────────────────

export interface FAQAccordionProps {
  /** Section title shown above the list */
  title?: string;
  /** FAQ items to render */
  items: FAQItem[];
  /** Allow multiple items open at once — default false */
  allowMultiple?: boolean;
  /** Index(es) open by default */
  defaultOpen?: number[];
  className?: string;
}