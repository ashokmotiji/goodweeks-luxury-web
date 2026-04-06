import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ContactSupportCardProps {
  icon: LucideIcon;
  title: string;
  primaryText: string;
  secondaryText: string;
}

const ContactSupportCard: React.FC<ContactSupportCardProps> = ({
  icon: Icon,
  title,
  primaryText,
  secondaryText,
}) => {
  return (
    <div className="flex items-start gap-4 p-5 bg-[#F5F5F5] rounded-[10px] border border-[#0A0A0A] hover:border-[#0A0A0A] transition-colors">
      <div className="flex-shrink-0">
        <Icon className="w-5 h-5 text-[#0A0A0A]" />
      </div>
      <div>
        <h3 className="text-sm font-semibold text-[#0A0A0A] mb-1">{title}</h3>
        <p className="text-sm text-[#0A0A0A] font-medium">{primaryText}</p>
        <p className="text-sm text-[#0A0A0A] mt-0.5">{secondaryText}</p>
      </div>
    </div>
  );
};

export default ContactSupportCard;
