import React, { useState, useEffect, useRef } from 'react';
import { Terminal, Cpu, Database, GitBranch, Code } from 'lucide-react';

export const InteractiveWorkstation3D: React.FC = () => {
  // Cursor tracking for 3D parallax tilt & multi-layer displacement
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Cycling terminal screen log states (States 1 - 4)
  const [screenStateIdx, setScreenStateIdx] = useState(0);

  const screenStates = [
    {
      title: "SUCHIT.EXE",
      subtitle: "SYSTEM ONLINE",
      logs: ["> initializing...", "> loading core modules...", "> status: READY"],
      variantColor: "teal"
    },
    {
      title: "AI / ML MODULE",
      subtitle: "NEURAL ENGINE",
      logs: ["> model.ready()", "> loading weights...", "> inference.active()"],
      variantColor: "magenta"
    },
    {
      title: "FULL STACK",
      subtitle: "WEB ARCHITECTURE",
      logs: ["> api.connected()", "> postgres.online()", "> status: 200 OK"],
      variantColor: "teal"
    },
    {
      title: "PROJECT ARCHIVE",
      subtitle: "SYSTEM READY",
      logs: ["> repositories.loaded()", "> compiling assets...", "> system.online()"],
      variantColor: "magenta"
    }
  ];

  // Cycle screen state every 3.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setScreenStateIdx((prev) => (prev + 1) % screenStates.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  // Track mouse cursor position relative to window for smooth 3D tilt
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth) - 0.5; // -0.5 to 0.5
      const y = (e.clientY / innerHeight) - 0.5; // -0.5 to 0.5
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const currentState = screenStates[screenStateIdx];

  // Calculate 3D tilt rotation degrees (max 6-8 deg)
  const tiltY = mousePos.x * 14; // yaw rotation
  const tiltX = -mousePos.y * 12; // pitch rotation

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[400px] sm:h-[440px] flex items-center justify-center select-none"
      style={{ perspective: '1000px' }}
    >
      {/* Background Circuit Grid Glow (Parallax Layer 0) */}
      <div
        className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#081B20]/60 via-[#07161B]/80 to-[#040D10]/90 border border-[#14A098]/30 shadow-[0_0_30px_rgba(20,160,152,0.15)] transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${mousePos.x * -10}px, ${mousePos.y * -10}px, 0px)`
        }}
      />

      {/* Main 3D Interactive Workstation Assembly (Parallax Layer 1 & 2) */}
      <div
        className="relative z-10 w-full max-w-[440px] px-4 py-6 flex flex-col items-center justify-between transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
          transformStyle: 'preserve-3d'
        }}
      >
        
        {/* 1. RETRO-FUTURISTIC MONITOR (Layer 1) */}
        <div
          className="w-full bg-[#040D10] border-2 border-[#14A098]/60 hover:border-[#14A098] rounded-lg p-3 shadow-[0_0_25px_rgba(20,160,152,0.25)] transition-all duration-300 relative"
          style={{ transform: `translateZ(20px)` }}
        >
          {/* Monitor Top Bevel & LED Bar */}
          <div className="flex items-center justify-between border-b border-[#14A098]/30 pb-2 mb-2">
            <div className="flex items-center gap-1.5 font-mono-code text-[11px] text-[#14A098]">
              <Terminal className="w-3.5 h-3.5" />
              <span className="font-bold tracking-wider">{currentState.title}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono-code text-[#668890]">{currentState.subtitle}</span>
              <span className="w-2 h-2 rounded-full bg-[#CB2D6F] animate-pulse inline-block" />
            </div>
          </div>

          {/* CRT Terminal Screen Display */}
          <div className="bg-[#07161B] border border-[#14A098]/20 rounded p-3 min-h-[140px] font-mono-code text-xs flex flex-col justify-between relative overflow-hidden">
            {/* Scanline CRT Texture Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] pointer-events-none opacity-40" />

            <div className="space-y-1.5 relative z-10">
              <div className="text-[#CB2D6F] font-bold text-xs flex items-center justify-between">
                <span>&gt; SYSTEM_READY: TRUE</span>
                <span className="text-[#14A098] text-[10px]">CPU: 14%</span>
              </div>
              {currentState.logs.map((log, idx) => (
                <div key={idx} className="text-[#14A098] flex items-center gap-1.5">
                  <span>{log}</span>
                </div>
              ))}
            </div>

            {/* Terminal Screen Footer Bar */}
            <div className="pt-2 border-t border-[#14A098]/20 flex items-center justify-between text-[10px] text-[#CCCCCC] relative z-10">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#14A098]" />
                SUCHIT CHAVAN // DEV
              </span>
              <span className="text-[#CB2D6F] font-bold">100% OPERATIONAL</span>
            </div>
          </div>

          {/* Monitor Stand Base */}
          <div className="w-20 h-3 mx-auto bg-[#081B20] border-x border-b border-[#14A098]/40 rounded-b mt-1" />
        </div>

        {/* 2. DESK SURFACE & LAPTOP + KEYBOARD + MOUSE (Layer 2) */}
        <div
          className="w-full mt-3 flex items-center justify-between gap-3"
          style={{ transform: `translateZ(45px)` }}
        >
          
          {/* Laptop (Left Desk) */}
          <div className="w-5/12 bg-[#040D10] border border-[#14A098]/50 rounded p-2 shadow-[0_0_15px_rgba(20,160,152,0.2)]">
            <div className="bg-[#07161B] border border-[#14A098]/30 rounded p-1.5 text-[9px] font-mono-code text-[#14A098] space-y-0.5">
              <div className="text-[#CB2D6F] font-bold">&#123;</div>
              <div className="pl-2">&gt; build();</div>
              <div className="pl-2">&gt; solve();</div>
              <div className="pl-2">&gt; learn();</div>
              <div className="text-[#CB2D6F] font-bold">&#125;</div>
            </div>
            {/* Laptop Base */}
            <div className="h-1 bg-[#081B20] border-t border-[#14A098]/30 rounded-b mt-1 flex justify-center">
              <div className="w-4 h-0.5 bg-[#CB2D6F] rounded-full" />
            </div>
          </div>

          {/* Mechanical Keyboard & Mouse (Right Desk) */}
          <div className="w-6/12 bg-[#040D10] border border-[#CB2D6F]/40 rounded p-2 flex items-center justify-between gap-2 shadow-[0_0_15px_rgba(203,45,111,0.2)]">
            {/* Keyboard Keys Grid */}
            <div className="flex-1 grid grid-cols-6 gap-1 p-1 bg-[#07161B] rounded border border-[#CB2D6F]/20">
              {[...Array(12)].map((_, kIdx) => (
                <div
                  key={kIdx}
                  className={`h-2 rounded-xs border text-[7px] flex items-center justify-center transition-colors ${
                    kIdx === 3 || kIdx === 8
                      ? 'bg-[#501F3A]/60 border-[#CB2D6F] text-[#CB2D6F]'
                      : 'bg-[#081B20] border-[#14A098]/30 text-[#14A098]'
                  }`}
                />
              ))}
            </div>
            {/* Minimal Mouse */}
            <div className="w-5 h-8 bg-[#07161B] border border-[#14A098]/50 rounded-full flex items-center justify-center">
              <div className="w-1 h-2 bg-[#14A098] rounded-full animate-pulse" />
            </div>
          </div>

        </div>

      </div>

      {/* 3. FLOATING 3D TECHNICAL OBJECTS (Parallax Layer 3 - Z Depth & Idle Hover) */}
      
      {/* Object 1: Code Brackets { } (Top Left) */}
      <div
        className="absolute top-4 left-4 sm:left-6 w-10 h-10 rounded-lg bg-[#07161B]/90 border border-[#CB2D6F]/60 flex items-center justify-center text-[#CB2D6F] font-mono-code font-bold text-sm shadow-[0_0_15px_rgba(203,45,111,0.4)] pointer-events-none transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${mousePos.x * 35}px, ${mousePos.y * 35}px, 60px)`
        }}
      >
        <Code className="w-5 h-5" />
      </div>

      {/* Object 2: Neural Net AI Node (Top Right) */}
      <div
        className="absolute top-6 right-4 sm:right-6 w-10 h-10 rounded-lg bg-[#07161B]/90 border border-[#14A098]/60 flex items-center justify-center text-[#14A098] shadow-[0_0_15px_rgba(20,160,152,0.4)] pointer-events-none transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${mousePos.x * 45}px, ${mousePos.y * 45}px, 70px)`
        }}
      >
        <Cpu className="w-5 h-5 animate-pulse" />
      </div>

      {/* Object 3: Database Cylinder (Bottom Left) */}
      <div
        className="absolute bottom-6 left-6 sm:left-10 w-9 h-9 rounded-lg bg-[#07161B]/90 border border-[#14A098]/60 flex items-center justify-center text-[#14A098] shadow-[0_0_12px_rgba(20,160,152,0.3)] pointer-events-none transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${mousePos.x * 30}px, ${mousePos.y * 30}px, 50px)`
        }}
      >
        <Database className="w-4 h-4" />
      </div>

      {/* Object 4: Git Branch Symbol (Bottom Right) */}
      <div
        className="absolute bottom-8 right-6 sm:right-10 w-9 h-9 rounded-lg bg-[#07161B]/90 border border-[#CB2D6F]/60 flex items-center justify-center text-[#CB2D6F] shadow-[0_0_12px_rgba(203,45,111,0.3)] pointer-events-none transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${mousePos.x * 40}px, ${mousePos.y * 40}px, 65px)`
        }}
      >
        <GitBranch className="w-4 h-4" />
      </div>

    </div>
  );
};
