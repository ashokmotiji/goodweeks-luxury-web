import { ReactNode } from "react";

// ─── Single Section ───────────────────────────────────────────────────────────

export interface MissionVisionItem {
  /** Section title e.g. "Our Mission" */
  title: string;
  /** Paragraph description */
  description: string;
  /** Bullet point highlights */
  highlights: string[];
  /** Image URL */
  imageUrl: string;
  imageAlt?: string;
  /** Icon — any React node (SVG, lucide icon, emoji, etc.) */
  icon: ReactNode;
  /** Image position relative to text — alternates per row */
  imagePosition?: "left" | "right";
}

// ─── Component Props ──────────────────────────────────────────────────────────

export interface MissionVisionSectionProps {
  items: MissionVisionItem[];
  className?: string;
}