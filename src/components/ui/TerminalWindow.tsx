import React from 'react';
import { Minus, Square, X } from 'lucide-react';

interface TerminalWindowProps {
  title: string;
  variant?: 'magenta' | 'teal';
  children: React.ReactNode;
  className?: string;
  footerTag?: string;
}

export const TerminalWindow: React.FC<TerminalWindowProps> = ({
  title,
  variant = 'magenta',
  children,
  className = '',
  footerTag
}) => {
  const isMagenta = variant === 'magenta';
  
  return (
    <div
      className={`rounded-lg overflow-hidden bg-[#07161B]/90 backdrop-blur-sm transition-all duration-300 ${
        isMagenta ? 'retro-window-magenta' : 'retro-window-teal'
      } ${className}`}
    >
      {/* OS Window Header Bar */}
      <div
        className={`px-4 py-2.5 flex items-center justify-between border-b ${
          isMagenta
            ? 'bg-[#501F3A]/40 border-[#CB2D6F]/40 text-[#CB2D6F]'
            : 'bg-[#081B20]/80 border-[#14A098]/40 text-[#14A098]'
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#CB2D6F]/80 inline-block"></span>
          <span className="font-mono-code text-xs font-semibold uppercase tracking-wider">
            {title}
          </span>
        </div>

        {/* Retro Window Control Icons */}
        <div className="flex items-center gap-2 opacity-75 hover:opacity-100 transition-opacity">
          <Minus className="w-3.5 h-3.5 cursor-pointer hover:text-white" />
          <Square className="w-3 h-3 cursor-pointer hover:text-white" />
          <X className="w-3.5 h-3.5 cursor-pointer hover:text-red-400" />
        </div>
      </div>

      {/* Terminal Window Content Body */}
      <div className="p-5 font-mono-code text-sm leading-relaxed text-[#CCCCCC]">
        {children}
      </div>

      {/* Optional Window Footer Tag */}
      {footerTag && (
        <div className="px-5 py-2 text-xs font-mono-code border-t border-[#14A098]/20 bg-[#040D10]/60 text-[#14A098] uppercase tracking-widest flex items-center justify-between">
          <span>{footerTag}</span>
          <span className="inline-block w-2 h-2 bg-[#14A098] animate-pulse rounded-full"></span>
        </div>
      )}
    </div>
  );
};
