// ─── Types ────────────────────────────────────────────────────────────────────

export interface HeroBannerProps {
  /** Background image URL */
  imageUrl: string;
  imageAlt?: string;
  /** Main heading */
  title: string;
  /** Subtitle / description */
  subtitle?: string;
  /** CTA button label */
  ctaLabel?: string;
  /** CTA click handler */
  onCtaClick?: () => void;
  /** Extra Tailwind classes on the wrapper */
  className?: string;
}