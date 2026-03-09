export interface MissionVisionItem {
  title: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  imageAlt?: string;
  imagePosition?: "left" | "right";
}

export interface MissionVisionSectionProps {
  items: MissionVisionItem[];
  className?: string;
}