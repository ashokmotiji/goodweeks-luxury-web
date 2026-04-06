import React from "react";

interface TermsSectionProps {
  title: string;
  children: React.ReactNode;
}

const TermsSection: React.FC<TermsSectionProps> = ({ title, children }) => {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-[17px] leading-[21px] font-bold text-gray-900 tracking-tight">{title}</h2>
      <div className="flex flex-col gap-1">{children}</div>
    </section>
  );
};

export default TermsSection;