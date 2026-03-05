import React from "react";

export interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
  return (
    <div className="flex flex-col items-center text-center px-6 py-8 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* Icon Box — gradient: light gray top-left → black bottom-right, large radius */}
      <div
        className="w-16 h-16 flex items-center justify-center rounded-[10px] mb-5 flex-shrink-0"
        style={{
          background: "linear-gradient(145deg, #5a5a5a 0%, #1a1a1a 50%, #000000 100%)",
        }}
      >
        <div className="relative w-8 h-8">
          {icon}
        </div>
      </div>

      {/* Title */}
      <h3 className="text-sm font-bold text-gray-900 mb-2 leading-snug">
        {title}
      </h3>

      {/* Description */}
      <p className="text-xs text-gray-400 leading-relaxed">{description}</p>
    </div>
  );
};

export default FeatureCard;