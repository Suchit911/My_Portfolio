import React from 'react';

interface SectionHeaderProps {
  index: string;
  titleLine1: string;
  titleLine2?: string;
  titleLine3?: string;
  description?: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  titleLine1,
  titleLine2,
  titleLine3,
  description,
  className = ''
}) => {
  return (
    <div className={`mb-10 ${className}`}>
      {/* Index Tag */}
      <div className="font-mono-code text-xs sm:text-sm font-semibold text-[#14A098] tracking-widest uppercase mb-3 flex items-center gap-2">
        <span>{index}</span>
        <span className="w-12 h-[1px] bg-[#14A098]/40"></span>
      </div>

      {/* Main Bold Multi-Line Stacked Headings */}
      <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-none uppercase">
        <span className="text-white block">{titleLine1}</span>
        {titleLine2 && <span className="text-[#CB2D6F] block mt-1">{titleLine2}</span>}
        {titleLine3 && <span className="text-[#14A098] block mt-1">{titleLine3}</span>}
      </h2>

      {/* Optional Description */}
      {description && (
        <p className="mt-4 text-[#CCCCCC] max-w-2xl text-sm sm:text-base leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};
