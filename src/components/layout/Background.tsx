import React from 'react';

export const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Dark Layer 1 Base */}
      <div className="absolute inset-0 bg-[#0F292F]" />
      
      {/* Dark Layer 2 Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60" />

      {/* Layer 3 Burgundy Geometric Shapes */}
      <div className="absolute top-10 left-[-10%] w-[500px] h-[500px] bg-[#501F3A]/20 blur-[120px] rounded-full" />
      <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-[#501F3A]/25 blur-[150px] rounded-full" />
      <div className="absolute bottom-[10%] left-[20%] w-[700px] h-[700px] bg-[#501F3A]/20 blur-[160px] rounded-full" />

      {/* Layer 4 Circuit Trace Vectors */}
      <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
        <pattern id="circuit-pattern" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
          {/* Main Traces */}
          <path d="M 10 10 L 100 10 L 120 30 L 180 30 M 100 10 L 100 80 L 80 100 L 10 100" fill="none" stroke="#14A098" strokeWidth="1.5" />
          <path d="M 20 180 L 70 180 L 90 160 L 160 160 M 70 180 L 70 110 L 90 90" fill="none" stroke="#CB2D6F" strokeWidth="1.5" />
          
          {/* Nodes */}
          <circle cx="10" cy="10" r="3" fill="#14A098" />
          <circle cx="180" cy="30" r="3" fill="#14A098" />
          <circle cx="20" cy="180" r="3" fill="#CB2D6F" />
          <circle cx="160" cy="160" r="3" fill="#CB2D6F" />
          
          {/* CPU Chips & Micro-Square Details */}
          <rect x="85" y="85" width="30" height="30" fill="none" stroke="#14A098" strokeWidth="1" />
          <rect x="90" y="90" width="20" height="20" fill="#501F3A" opacity="0.4" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#circuit-pattern)" />
      </svg>

      {/* Layer 5 CRT Scanline Texture Overlay */}
      <div className="absolute inset-0 crt-scanlines opacity-40 z-10" />

      {/* Decorative Hardware Floating SVG Elements (Hidden on mobile to optimize performance) */}
      <div className="hidden lg:block absolute top-[15%] left-[3%] opacity-15 hover:opacity-30 transition-opacity">
        {/* Retro CRT Outline */}
        <svg width="120" height="100" viewBox="0 0 120 100" fill="none" stroke="#14A098" strokeWidth="1.5">
          <rect x="5" y="5" width="110" height="75" rx="8" />
          <rect x="15" y="15" width="90" height="55" rx="4" />
          <path d="M 35 80 L 25 95 L 95 95 L 85 80 Z" />
        </svg>
      </div>

      <div className="hidden lg:block absolute top-[60%] right-[2%] opacity-15 hover:opacity-30 transition-opacity">
        {/* Floppy Disk Outline */}
        <svg width="90" height="90" viewBox="0 0 90 90" fill="none" stroke="#CB2D6F" strokeWidth="1.5">
          <rect x="5" y="5" width="80" height="80" rx="4" />
          <rect x="25" y="5" width="40" height="30" />
          <rect x="20" y="50" width="50" height="35" rx="2" />
        </svg>
      </div>
    </div>
  );
};
