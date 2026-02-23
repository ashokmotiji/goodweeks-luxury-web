import React from "react";
import FeatureCard, { FeatureCardProps } from "../common/FeatureCard";
import { Sparkles, Plane, Handshake, CreditCard } from "lucide-react";

// Dummy data
const features: (Omit<FeatureCardProps, "icon"> & { id: string; iconName: string })[] = [
  {
    id: "luxury-stays",
    iconName: "luxury",
    title: "Curated Luxury Stays",
    description:
      "Hand-selected hotels and resorts that meet our premium standards for comfort and service.",
  },
  {
    id: "flight-booking",
    iconName: "flight",
    title: "Seamless Flight Booking",
    description:
      "Compare and book flights from top airlines with flexible options and exclusive deals.",
  },
  {
    id: "trusted-partners",
    iconName: "partners",
    title: "Trusted Partners",
    description:
      "We work with verified luxury hotels and reputable airlines worldwide for your peace of mind.",
  },
  {
    id: "secure-payments",
    iconName: "payments",
    title: "Secure Payments",
    description:
      "Bank-level encryption and secure payment processing to protect your transactions.",
  },
];

const iconMap: Record<string, React.ReactNode> = {
  luxury: <Sparkles className="w-7 h-7 text-white" />,
  flight: <Plane className="w-7 h-7 text-white" />,
  partners: <Handshake className="w-7 h-7 text-white" />,
  payments: <CreditCard className="w-7 h-7 text-white" />,
};

const WhyChooseSection: React.FC = () => {
  return (
    <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-12">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="mb-10 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2">
            Why Choose Goodweeks
          </h2>
          <p className="text-gray-500 text-sm sm:text-base">
            Your trusted partner for premium travel experiences
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature) => (
            <FeatureCard
              key={feature.id}
              icon={iconMap[feature.iconName]}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;