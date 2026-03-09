import { MissionVisionItem } from "../types/missionVision.types";
import { Target, Eye } from "lucide-react";

// ─── Data ─────────────────────────────────────────────────────────────────────

// const missionIcon = <Target/>;
// const visionIcon = <Eye />;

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
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
    imageAlt: "Waterfall with a person standing on a rock",
    // icon: missionIcon,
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
    imageUrl: "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=600&q=80",
    imageAlt: "Mount Fuji with a lake",
    // icon: visionIcon,
    imagePosition: "left",
  },
];