import React from 'react';
import { SectionHeader } from '../components/common/SectionHeader';
import { TerminalWindow } from '../components/ui/TerminalWindow';
import { ScrollIndicator } from '../components/common/ScrollIndicator';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Eye, Layers, Lightbulb, BookOpen, Briefcase } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  const { experiences } = PORTFOLIO_DATA;

  // Helper icons for the left timeline node circles
  const getNodeIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Eye className="w-5 h-5 text-[#14A098]" />;
      case 1:
        return <Layers className="w-5 h-5 text-[#14A098]" />;
      case 2:
        return <Lightbulb className="w-5 h-5 text-[#14A098]" />;
      default:
        return <Eye className="w-5 h-5 text-[#14A098]" />;
    }
  };

  // Helper icons for upper-right of each card
  const getCardIcon = (index: number) => {
    switch (index) {
      case 0:
        return (
          <div className="w-10 h-10 rounded bg-[#081B20] border border-[#14A098]/60 flex items-center justify-center text-[#14A098] font-mono-code font-bold text-sm">
            &lt;/&gt;
          </div>
        );
      case 1:
        return (
          <div className="w-10 h-10 rounded bg-[#081B20] border border-[#14A098]/60 flex items-center justify-center text-[#14A098]">
            <BookOpen className="w-5 h-5" />
          </div>
        );
      case 2:
        return (
          <div className="w-10 h-10 rounded bg-[#081B20] border border-[#14A098]/60 flex items-center justify-center text-[#14A098]">
            <Briefcase className="w-5 h-5" />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="experience" className="py-20 relative z-10 border-t border-[#14A098]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          index="// 05 EXPERIENCE"
          titleLine1="GROWTH THROUGH"
          titleLine2="EXPERIENCES."
          description="A journey of learning, building and contributing through projects, learning and industry exposure."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mt-8">
          
          {/* Circular Node Vertical Timeline (Left 7-8 Cols) */}
          <div className="lg:col-span-8 relative">
            
            {/* Connecting Vertical Teal Line */}
            <div className="absolute top-6 bottom-6 left-6 w-[2px] bg-[#14A098]/40" />

            <div className="space-y-8">
              {experiences.map((exp, idx) => (
                <div key={exp.id} className="relative flex items-start gap-6 group">
                  
                  {/* Left Circular Node Circle */}
                  <div className="w-12 h-12 rounded-full bg-[#07161B] border-2 border-[#14A098]/70 flex items-center justify-center shrink-0 z-10 group-hover:scale-110 group-hover:border-[#14A098] transition-all shadow-[0_0_15px_rgba(20,160,152,0.3)]">
                    {getNodeIcon(idx)}
                  </div>

                  {/* Main Experience Card */}
                  <div className="flex-1 bg-[#07161B]/90 border border-[#14A098]/40 hover:border-[#14A098] rounded-lg p-6 retro-card-glow transition-all duration-300">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                          {exp.company}
                        </h3>
                        <div className="font-mono-code text-xs text-[#14A098] font-bold tracking-widest uppercase mt-1">
                          {exp.role}
                        </div>
                      </div>
                      {getCardIcon(idx)}
                    </div>

                    <p className="text-xs sm:text-sm text-[#CCCCCC] leading-relaxed mt-4">
                      {exp.description}
                    </p>
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* Right Column: EXPERIENCE.LOG & SYSTEM STATUS Bar Chart */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* EXPERIENCE.LOG Terminal Window */}
            <TerminalWindow title="EXPERIENCE.LOG" variant="magenta">
              <div className="space-y-2 text-xs font-mono-code text-[#14A098]">
                <p>&gt; initializing timeline...</p>
                <p>&gt; fetching data...</p>
                <p>&gt; rendering journey...</p>
                <p className="text-[#CB2D6F] font-bold">&gt; success.</p>
              </div>
            </TerminalWindow>

            {/* SYSTEM STATUS Conceptual Bar Chart Widget */}
            <div className="bg-[#07161B]/90 border border-[#14A098]/40 rounded-lg p-5 font-mono-code text-xs">
              <div className="text-[#14A098] font-bold uppercase tracking-wider mb-4 border-b border-[#14A098]/20 pb-2">
                SYSTEM STATUS
              </div>
              
              <div className="grid grid-cols-12 gap-3 items-end">
                {/* Labels Left */}
                <div className="col-span-5 space-y-2 text.11px text-[#CCCCCC]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#14A098]"></span>
                    <span>LEARNING</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#14A098]"></span>
                    <span>BUILDING</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#CB2D6F]"></span>
                    <span>SOLVING</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#CB2D6F]"></span>
                    <span>GROWING</span>
                  </div>
                </div>

                {/* Bar Chart Right */}
                <div className="col-span-7 h-28 flex items-end justify-between gap-1.5 pt-2 border-b border-l border-[#14A098]/40 px-2">
                  <div className="w-full bg-[#14A098]/60 h-[40%] rounded-t-xs" />
                  <div className="w-full bg-[#14A098] h-[60%] rounded-t-xs" />
                  <div className="w-full bg-[#CB2D6F]/80 h-[80%] rounded-t-xs" />
                  <div className="w-full bg-[#CB2D6F] h-[100%] rounded-t-xs" />
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Scroll Indicator */}
        <div className="text-center mt-12">
          <ScrollIndicator label="SCROLL DOWN TO EXPLORE" targetHref="#certifications" />
        </div>
      </div>
    </section>
  );
};
