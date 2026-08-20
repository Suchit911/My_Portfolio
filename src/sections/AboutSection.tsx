import React from 'react';
import { SectionHeader } from '../components/common/SectionHeader';
import { ScrollIndicator } from '../components/common/ScrollIndicator';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GraduationCap, Cpu, User, Calendar } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section id="about" className="py-20 relative z-10 border-t border-[#14A098]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          index="// 02 ABOUT ME"
          titleLine1="PROGRAMMER."
          titleLine2="PROBLEM SOLVER."
          titleLine3="TECH ENTHUSIAST."
          description="I am a Computer Science Engineering student who loves building efficient, scalable, and impactful digital solutions. I enjoy turning ideas into real-world products using code and creativity."
        />

        {/* 4 Centered Information Cards in One Horizontal Row on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch mt-8">
          
          {/* Card 1: Education */}
          <div className="bg-[#07161B]/80 border border-[#CB2D6F]/50 rounded-lg p-5 retro-card-glow flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded bg-[#501F3A]/40 border border-[#CB2D6F]/60 flex items-center justify-center text-[#CB2D6F] mb-4">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="font-mono-code text-xs font-bold text-[#CB2D6F] tracking-widest uppercase mb-2">
                EDUCATION
              </h3>
              <p className="font-display font-semibold text-white text-base leading-snug">
                {personal.education.degree}
              </p>
              <p className="text-xs text-[#CCCCCC] mt-1">
                {personal.education.institution}
              </p>

              <div className="border-b border-dashed border-[#CB2D6F]/30 my-3" />

              <div>
                <span className="font-mono-code text-[11px] font-bold text-[#CB2D6F] tracking-wider uppercase block">
                  CGPA
                </span>
                <span className="font-mono-code text-xs font-bold text-white block mt-0.5">
                  {personal.education.cgpa || "8.82 / 10.00"}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-2 flex items-center gap-1.5 font-mono-code text-xs text-[#CB2D6F]">
              <Calendar className="w-3.5 h-3.5" />
              <span>{personal.education.timeline}</span>
            </div>
          </div>

          {/* Card 2: Focus Areas */}
          <div className="bg-[#07161B]/80 border border-[#14A098]/40 rounded-lg p-5 retro-card-glow flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded bg-[#081B20] border border-[#14A098]/60 flex items-center justify-center text-[#14A098] mb-4 font-mono-code font-bold text-sm">
                &gt;_
              </div>
              <h3 className="font-mono-code text-xs font-bold text-[#14A098] tracking-widest uppercase mb-2">
                FOCUS AREAS
              </h3>
              <ul className="text-xs text-[#CCCCCC] space-y-2 font-mono-code">
                {personal.focusAreas.map((area, i) => (
                  <li key={i} className="flex items-center gap-1.5">
                    <span className="text-[#14A098]">&gt;</span>
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 3: Passion */}
          <div className="bg-[#07161B]/80 border border-[#CB2D6F]/50 rounded-lg p-5 retro-card-glow flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded bg-[#501F3A]/40 border border-[#CB2D6F]/60 flex items-center justify-center text-[#CB2D6F] mb-4 font-mono-code font-bold text-sm">
                &lt;/&gt;
              </div>
              <h3 className="font-mono-code text-xs font-bold text-[#CB2D6F] tracking-widest uppercase mb-2">
                PASSION
              </h3>
              <ul className="text-xs text-[#CCCCCC] space-y-2">
                {personal.passions.map((p, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#CB2D6F] font-bold">•</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 4: Current Status */}
          <div className="bg-[#07161B]/80 border border-[#14A098]/40 rounded-lg p-5 retro-card-glow flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded bg-[#081B20] border border-[#14A098]/60 flex items-center justify-center text-[#14A098] mb-4">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="font-mono-code text-xs font-bold text-[#14A098] tracking-widest uppercase mb-2">
                CURRENT STATUS
              </h3>
              <div className="text-xs text-[#CCCCCC] space-y-1.5 leading-relaxed">
                <p className="font-medium text-white">Final Year Student • Actively Learning</p>
                <p className="flex items-center gap-1.5">
                  <span className="text-[#14A098]">•</span>
                  <span>Open to Opportunities</span>
                </p>
              </div>

              <div className="border-b border-dashed border-[#14A098]/20 my-3" />

              <div className="flex items-center gap-3 pt-1">
                <div className="w-8 h-8 rounded bg-[#081B20] border border-[#14A098]/40 flex items-center justify-center text-[#14A098] shrink-0">
                  <User className="w-4 h-4" />
                </div>
                <p className="text-[11px] text-[#CCCCCC] leading-tight">
                  Always exploring new technologies and ideas
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Scroll Indicator */}
        <div className="text-center mt-12">
          <ScrollIndicator label="SCROLL DOWN TO EXPLORE" targetHref="#skills" />
        </div>
      </div>
    </section>
  );
};
