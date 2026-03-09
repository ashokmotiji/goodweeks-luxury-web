import React from "react";
import Image from "next/image";
import { MissionVisionItem, MissionVisionSectionProps } from "../types/missionVision.types";

// ─── Bullet Icon ──────────────────────────────────────────────────────────────

const BulletDot: React.FC = () => (
  <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-gray-400" />
);

// ─── Single Row ───────────────────────────────────────────────────────────────

const MissionVisionRow: React.FC<MissionVisionItem> = ({
  title,
  description,
  highlights,
  imageUrl,
  imageAlt,
  // icon,
  imagePosition = "right",
}) => {
  const isImageLeft = imagePosition === "left";

  const TextBlock = (
    <div className="flex flex-col justify-center gap-4 w-full lg:w-1/2">
      {/* Title */}
      <h2 className="text-3xl font-bold text-gray-900">{title}</h2>

      {/* Description */}
      <p className="text-sm text-gray-500 leading-relaxed">{description}</p>

      {/* Highlights */}
      <ul className="space-y-2 mt-1">
        {highlights.map((point, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600 italic">
            <BulletDot />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );

  const ImageBlock = (
    <div className="relative w-full lg:w-1/2 h-72 lg:h-80">
      {/* Rounded image */}
      <div className="relative w-full h-full rounded-3xl overflow-hidden">
        <Image
          src={imageUrl}
          alt={imageAlt ?? title}
          fill
          sizes="420px"
          className="object-cover"
        />
      </div>

      {/* Floating icon badge — top-left if image is right, top-right if image is left */}
      {/* <div
        className={`absolute -top-4 w-16 h-16 bg-gray-900 rounded-2xl flex items-center justify-center shadow-lg
          ${isImageLeft ? "-right-4 lg:right-auto lg:-left-4" : "-left-4"}`}
      >
        {icon}
      </div> */}
    </div>
  );

  return (
    <div
      className={`w-full flex flex-col lg:flex-row items-start justify-between gap-12
  ${isImageLeft ? "lg:flex-row-reverse" : ""}`}
    >
      {TextBlock}
      {ImageBlock}
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────

const MissionVisionSection: React.FC<MissionVisionSectionProps> = ({
  items,
  className = "",
}) => {
  return (
    <div className={`w-full space-y-20 ${className}`}>
      {items.map((item, index) => (
        <MissionVisionRow key={index} {...item} />
      ))}
    </div>
  );
};

export default MissionVisionSection;