import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#14A098]/20 bg-[#040D10] py-6 relative z-10 font-mono-code text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#668890]">
        
        {/* Left Monogram / Branding */}
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 bg-[#501F3A] border border-[#CB2D6F] text-[#CB2D6F] rounded flex items-center justify-center font-bold text-[10px]">
            SC
          </span>
          <span className="text-[#CCCCCC] font-bold">// SUCHIT CHAVAN</span>
        </div>

        {/* Center Copyright */}
        <div>
          © 2026 • ALL RIGHTS RESERVED
        </div>

        {/* Right Tagline */}
        <div className="text-[#14A098]">
          BUILDING DIGITAL SOLUTIONS —
        </div>

      </div>
    </footer>
  );
};
