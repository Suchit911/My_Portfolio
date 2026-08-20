import React from 'react';

interface ScrollIndicatorProps {
  label?: string;
  targetHref?: string;
}

export const ScrollIndicator: React.FC<ScrollIndicatorProps> = ({
  label = 'SCROLL DOWN',
  targetHref = '#about'
}) => {
  return (
    <a
      href={targetHref}
      className="inline-flex flex-col items-center gap-2 group cursor-pointer opacity-80 hover:opacity-100 transition-opacity my-6"
    >
      <span className="font-mono-code text-[10px] tracking-widest text-[#14A098] uppercase">
        {label}
      </span>
      <div className="w-5 h-8 rounded-full border border-[#14A098]/60 flex items-start justify-center p-1 group-hover:border-[#CB2D6F] transition-colors shadow-[0_0_10px_rgba(20,160,152,0.2)]">
        <div className="w-1.5 h-2 bg-[#14A098] group-hover:bg-[#CB2D6F] rounded-full animate-bounce" />
      </div>
    </a>
  );
};
