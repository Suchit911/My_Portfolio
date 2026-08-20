import React from 'react';
import { InteractiveWorkstation3D } from '../components/ui/InteractiveWorkstation3D';
import { ScrollIndicator } from '../components/common/ScrollIndicator';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Terminal, Download, ArrowRight, Code } from 'lucide-react';

const LinkedinIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const GithubIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

export const HeroSection: React.FC = () => {
  const { personal } = PORTFOLIO_DATA;

  return (
    <section id="hero" className="min-h-screen pt-28 pb-16 flex flex-col justify-between relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto">
        
        {/* Left Column: Hero Identity & Introduction */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Status Tag */}
          <div className="font-mono-code text-xs sm:text-sm font-semibold text-[#14A098] tracking-widest uppercase mb-4 flex items-center gap-2 px-3 py-1 bg-[#081B20]/80 border border-[#14A098]/30 rounded">
            <span className="w-2 h-2 rounded-full bg-[#14A098] animate-ping inline-block"></span>
            <span>// SYSTEM ONLINE</span>
          </div>

          {/* Main Name Header */}
          <h1 className="font-display font-black text-6xl sm:text-7xl lg:text-8xl tracking-tight leading-[0.9] uppercase mb-4">
            <span className="text-white block drop-shadow-md">SUCHIT</span>
            <span className="text-[#CB2D6F] block shadow-magenta drop-shadow-[0_0_15px_rgba(203,45,111,0.4)]">
              CHAVAN
            </span>
          </h1>

          {/* Subtitle */}
          <h2 className="font-display font-bold text-xl sm:text-2xl text-[#CCCCCC] tracking-widest uppercase mb-4">
            {personal.title}
          </h2>

          {/* Short Bio */}
          <p className="text-[#CCCCCC] text-base sm:text-lg max-w-xl leading-relaxed mb-6">
            Building scalable solutions at the intersection of software development, AI &amp; real-world impact.
          </p>

          {/* Specialization Tags */}
          <div className="font-mono-code text-xs text-[#14A098] font-medium tracking-wider mb-8 flex flex-wrap gap-2 items-center">
            <span>FULL STACK DEVELOPER</span>
            <span>/</span>
            <span>AI &amp; ML ENTHUSIAST</span>
            <span>/</span>
            <span>PROBLEM SOLVER</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 items-center">
            <a
              href="#projects"
              className="px-6 py-3.5 bg-[#CB2D6F] hover:bg-[#b0225d] text-white font-mono-code text-xs sm:text-sm tracking-wider font-bold rounded border border-[#CB2D6F] shadow-[0_0_15px_rgba(203,45,111,0.4)] hover:shadow-[0_0_25px_rgba(203,45,111,0.7)] transition-all flex items-center gap-2 group"
            >
              <Terminal className="w-4 h-4" />
              <span>&gt;_ VIEW WORK</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="https://drive.google.com/file/d/1OorUlPHNck_cDeMr3uZFRGzP2RV6sbvf/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-[#07161B] hover:bg-[#081B20] text-[#14A098] hover:text-white font-mono-code text-xs sm:text-sm tracking-wider font-semibold rounded border border-[#14A098]/50 hover:border-[#14A098] shadow-[0_0_10px_rgba(20,160,152,0.2)] transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>DOWNLOAD RESUME</span>
            </a>

            <a
              href="https://linkedin.com/in/suchit-chavan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-3.5 bg-[#07161B] hover:bg-[#081B20] text-[#14A098] hover:text-white rounded border border-[#14A098]/50 hover:border-[#14A098] shadow-[0_0_10px_rgba(20,160,152,0.2)] hover:shadow-[0_0_15px_rgba(20,160,152,0.5)] transition-all flex items-center justify-center"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>

            <a
              href="https://github.com/Suchit911"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-3.5 bg-[#07161B] hover:bg-[#081B20] text-white hover:text-[#14A098] rounded border border-white/50 hover:border-white shadow-[0_0_10px_rgba(255,255,255,0.1)] hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-all flex items-center justify-center"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Right Column: Interactive 3D Developer Workstation */}
        <div className="lg:col-span-5 relative">
          
          {/* Interactive 3D Workstation Canvas */}
          <div className="relative z-10">
            <InteractiveWorkstation3D />
          </div>

          {/* Micro Code & Status Decorative Callouts */}
          <div className="hidden sm:flex items-center justify-between mt-4 px-2 font-mono-code text-[11px] text-[#668890]">
            <div className="flex items-center gap-1.5 border border-[#14A098]/20 px-2.5 py-1 rounded bg-[#07161B]/60">
              <Code className="w-3.5 h-3.5 text-[#14A098]" />
              <span>01 int main() &#123; return 0; &#125;</span>
            </div>
            <div className="border border-[#CB2D6F]/30 px-2.5 py-1 rounded bg-[#501F3A]/20 text-[#CB2D6F]">
              FOCUSED ON BUILDING THE FUTURE
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Down Indicator */}
      <div className="text-center mt-8">
        <ScrollIndicator label="SCROLL DOWN TO EXPLORE" targetHref="#about" />
      </div>
    </section>
  );
};
