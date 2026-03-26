import React from 'react';
import { LucideIcon } from 'lucide-react';
import Button from "@/components/ui/Button";

interface HelpCategoryCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onViewArticles?: () => void;
}

const HelpCategoryCard: React.FC<HelpCategoryCardProps> = ({
  icon: Icon,
  title,
  description,
  onViewArticles,
}) => {
  return (
    <div className="bg-[#F5F5F5] rounded-xl p-4 sm:p-[30px] flex flex-col h-full">
      <div className="flex items-center gap-2 mb-[18px]">
        <Icon className="w-10 h-10 text-[#0A0A0A]" />
        <div className="text-2xl font-semibold text-[#0A0A0A]">{title}</div>
      </div>
      <p className="text-xl text-[#666666] leading-relaxed mb-9 flex-grow">
        {description}
      </p>
      <Button
        onClick={onViewArticles}
        size="md"
        className="!text-[20px] !leading-[24px] !font-bold !text-[#0A0A0A] !underline !underline-offset-4 hover:!opacity-70 transition-opacity !text-left !bg-transparent !border-0"
      >
        View Articles
      </Button>
    </div>
  );
};

export default HelpCategoryCard;
