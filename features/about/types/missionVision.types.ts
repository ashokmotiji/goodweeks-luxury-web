import React from "react";

export interface MissionVisionItem {
  title: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  imageAlt?: string;
  imagePosition?: "left" | "right";
  icon?: React.ReactNode;
}

export interface MissionVisionSectionProps {
  items: MissionVisionItem[];
  className?: string;
}