import React from 'react';
import Button from "@/components/ui/Button";

interface HelpTopicItemProps {
  question: string;
  answer: string;
  onClick?: () => void;
}

const HelpTopicItem: React.FC<HelpTopicItemProps> = ({
  question,
  answer,
  onClick,
}) => {
  return (
    <div className="py-5 sm:py-6 border-b border-[#E5E5E5] last:border-b-0">
      <Button
        onClick={onClick}
        size="md"
        className="!text-left !w-full !group !cursor-pointer !mb-5 !bg-transparent !border-0"
      >
        <div className="text-[22px] leading-[26px] font-semibold text-[#0A0A0A] underline underline-offset-4 group-hover:opacity-70 transition-opacity">
          {question}
        </div>
      </Button>
      <p className="text-[18px] leading-[22px] text-[#00000099] leading-relaxed">
        {answer}
      </p>
    </div>
  );
};

export default HelpTopicItem;
