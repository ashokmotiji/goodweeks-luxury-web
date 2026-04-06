import React from "react";

interface TermsPageHeaderProps {
  title: string;
  subtitle: string;
}

const TermsPageHeader: React.FC<TermsPageHeaderProps> = ({ title, subtitle }) => {
  return (
    <div className="pb-1">
      <h1 className="text-[32px] leading-[36px] sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight mb-2.5">
        {title}
      </h1>
      <p className="text-sm text-gray-400 leading-relaxed">{subtitle}</p>
    </div>
  );
};

export default TermsPageHeader;