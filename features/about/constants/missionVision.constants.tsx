import { MissionVisionItem } from "../types/missionVision.types";
import { Target, Eye } from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────

export const MISSION_VISION_DATA: MissionVisionItem[] = [
  {
    title: "Our Mission",
    description:
      "At Goodweeks, our mission is to transform the way people discover and book their stays. We strive to create a seamless, transparent, and inspiring travel experience that combines comfort, trust, and exceptional hospitality at every step of the journey.",
    highlights: [
      "Curating High-Quality Stays",
      "Seamless & Secure Booking Experience",
      "Transparent and Fair Pricing",
      "Customer-Centric Support",
      "Building Long-Term Traveler Trust",
    ],
    imageUrl: "/images/about_us_section_two.svg",
    imageAlt: "Waterfall with a person standing on a rock",
    icon: <Target size={32} />,
    imagePosition: "right",
  },
  {
    title: "Our Vision",
    description:
      "Our vision is to become a globally trusted travel platform that inspires people to explore the world with confidence. We aim to redefine hospitality booking by combining technology, trust, and thoughtfully curated stays that elevate every journey.",
    highlights: [
      "Expanding Across Global Destinations",
      "Innovating Travel Technology",
      "Elevating Hospitality Standards",
      "Promoting Responsible Travel",
      "Creating Memorable Travel Experiences",
    ],
    imageUrl: "/images/about_us_section_one.svg",
    imageAlt: "Mount Fuji with a lake",
    icon: <Eye size={32} />,
    imagePosition: "left",
  },
];