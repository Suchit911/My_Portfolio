import React from 'react';
import { SectionHeader } from '../components/common/SectionHeader';
import { ScrollIndicator } from '../components/common/ScrollIndicator';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Code2, Layout, Server, Database, Cpu, Cloud } from 'lucide-react';

// Custom SVG Brand Logos for Technologies
const TechIcon: React.FC<{ name: string; className?: string }> = ({ name, className = "w-5 h-5" }) => {
  switch (name) {
    case 'Java':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M12 2C10 5 14 6 12 9" stroke="#E76F00" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M14 3C12 6 16 7 14 10" stroke="#5382A1" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M6 14C6 14 7 15 12 15C17 15 18 14 18 14M7 17C7 17 9 18 12 18C15 18 17 17 17 17" stroke="#E76F00" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M5 11C5 11 6 12 12 12C18 12 19 11 19 11C19.5 13 18 16 12 16C6 16 4.5 13 5 11Z" fill="#5382A1" fillOpacity="0.3" stroke="#5382A1" strokeWidth="1.5"/>
        </svg>
      );
    case 'Python':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M11.875 2C6.46 2 6.8 2.34 6.8 5.75V7.65H11.95V8.1H5.1C2 8.1 2 9.4 2 12.05C2 15.3 2.5 15.35 5.1 15.35H6.8V13.3C6.8 10.3 9.05 9.8 11.9 9.8H15.3C16.8 9.8 17.85 9.15 17.85 7.65V5.75C17.85 2.34 17.29 2 11.875 2Z" fill="#3776AB"/>
          <path d="M12.125 22C17.54 22 17.2 21.66 17.2 18.25V16.35H12.05V15.9H18.9C22 15.9 22 14.6 22 11.95C22 8.7 21.5 8.65 18.9 8.65H17.2V10.7C17.2 13.7 14.95 14.2 12.1 14.2H8.7C7.2 14.2 6.15 14.85 6.15 16.35V18.25C6.15 21.66 6.71 22 12.125 22Z" fill="#FFD43B"/>
          <circle cx="9.25" cy="4.5" r="0.85" fill="white"/>
          <circle cx="14.75" cy="19.5" r="0.85" fill="#3776AB"/>
        </svg>
      );
    case 'C++':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z" fill="#00599C" fillOpacity="0.2" stroke="#00599C" strokeWidth="1.5"/>
          <text x="5.5" y="15.5" fill="#00599C" fontSize="9" fontWeight="bold" fontFamily="monospace">C++</text>
        </svg>
      );
    case 'JavaScript':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E"/>
          <path d="M13.5 18.5C14.2 18.5 15 18 15 17.2V12.5H13.2V16.8C13.2 17.1 12.9 17.2 12.7 17.1C12.3 16.9 11.8 16.5 11.8 16.5L11 17.8C11 17.8 11.8 18.5 13.5 18.5ZM19.2 18.5C21.2 18.5 22 17.4 22 15.8C22 13.5 19.5 13.3 19.5 12.3C19.5 11.8 19.9 11.5 20.6 11.5C21.2 11.5 22 11.9 22 11.9L22.6 10.4C22.6 10.4 21.7 9.8 20.4 9.8C18.6 9.8 17.8 11 17.8 12.4C17.8 14.8 20.3 14.8 20.3 15.9C20.3 16.5 19.7 16.8 19 16.8C18.1 16.8 17.1 16.2 17.1 16.2L16.4 17.7C16.4 17.7 17.6 18.5 19.2 18.5Z" fill="#000000"/>
        </svg>
      );
    case 'TypeScript':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6"/>
          <path d="M12.5 11H8.5V12.7H9.8V18.5H11.2V12.7H12.5V11ZM17.2 18.5C19.2 18.5 20 17.4 20 15.8C20 13.5 17.5 13.3 17.5 12.3C17.5 11.8 17.9 11.5 18.6 11.5C19.2 11.5 20 11.9 20 11.9L20.6 10.4C20.6 10.4 19.7 9.8 18.4 9.8C16.6 9.8 15.8 11 15.8 12.4C15.8 14.8 18.3 14.8 18.3 15.9C18.3 16.5 17.7 16.8 17 16.8C16.1 16.8 15.1 16.2 15.1 16.2L14.4 17.7C14.4 17.7 15.6 18.5 17.2 18.5Z" fill="white"/>
        </svg>
      );
    case 'React.js':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" strokeWidth="1.2" transform="rotate(0 12 12)"/>
          <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" strokeWidth="1.2" transform="rotate(60 12 12)"/>
          <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" strokeWidth="1.2" transform="rotate(120 12 12)"/>
          <circle cx="12" cy="12" r="1.8" fill="#61DAFB"/>
        </svg>
      );
    case 'HTML5':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M4 3L5.5 20L12 22L18.5 20L20 3H4Z" fill="#E34F26"/>
          <path d="M12 4.5V20.2L17.2 18.7L18.4 4.5H12Z" fill="#EF652A"/>
          <path d="M7.5 7.5H16.5L16.2 10.5H10.8L11 13H16L15.5 16.5L12 17.5L8.5 16.5L8.3 14H6.8L7.1 18L12 19.5L16.9 18L17.5 11.5L17.7 6H7.3L7.5 7.5Z" fill="white"/>
        </svg>
      );
    case 'CSS3':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M4 3L5.5 20L12 22L18.5 20L20 3H4Z" fill="#1572B6"/>
          <path d="M12 4.5V20.2L17.2 18.7L18.4 4.5H12Z" fill="#33A9DC"/>
          <path d="M7.5 7.5H16.5L16 13H10.8L11 15.5L12 15.8L13 15.5L13.2 13.5H14.7L14.4 16.5L12 17.2L9.6 16.5L9.4 13.5H7.9L8.2 18L12 19.5L15.8 18.2L16.3 10.5H7.7L7.5 7.5Z" fill="white"/>
        </svg>
      );
    case 'Tailwind CSS':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M12 6C9.333 6 7.667 7.333 7 10C8 8.667 9.167 8.167 10.5 8.5C11.261 8.69 11.805 9.243 12.41 9.858C13.398 10.86 14.545 12.025 17 12.025C19.667 12.025 21.333 10.692 22 8.025C21 9.358 19.833 9.858 18.5 9.525C17.739 9.335 17.195 8.782 16.59 8.167C15.602 7.165 14.455 6 12 6ZM7 12.025C4.333 12.025 2.667 13.358 2 16.025C3 14.692 4.167 14.192 5.5 14.525C6.261 14.715 6.805 15.268 7.41 15.883C8.398 16.885 9.545 18.05 12 18.05C14.667 18.05 16.333 16.717 17 14.05C16 15.383 14.833 15.883 13.5 15.55C12.739 15.36 12.195 14.807 11.59 14.192C10.602 13.19 9.455 12.025 7 12.025Z" fill="#06B6D4"/>
        </svg>
      );
    case 'Node.js':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M12 2L3.5 7V17L12 22L20.5 17V7L12 2Z" fill="#339933" fillOpacity="0.2" stroke="#339933" strokeWidth="1.5"/>
          <path d="M12 6L16.5 8.6V13.8L12 16.4L7.5 13.8V8.6L12 6Z" fill="#339933"/>
        </svg>
      );
    case 'Express.js':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <text x="3" y="16" fill="white" fontSize="11" fontWeight="bold" fontFamily="sans-serif">ex</text>
          <path d="M16 8L20 16M20 8L16 16" stroke="#CCCCCC" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      );
    case 'RESTful APIs':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <circle cx="6" cy="12" r="3" stroke="#14A098" strokeWidth="1.5"/>
          <circle cx="18" cy="6" r="3" stroke="#14A098" strokeWidth="1.5"/>
          <circle cx="18" cy="18" r="3" stroke="#14A098" strokeWidth="1.5"/>
          <path d="M8.7 10.7L15.3 7.3M8.7 13.3L15.3 16.7" stroke="#14A098" strokeWidth="1.5"/>
        </svg>
      );
    case 'Socket.IO':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="1.5"/>
          <path d="M13 5L8 13H12L11 19L16 11H12L13 5Z" fill="white"/>
        </svg>
      );
    case 'PostgreSQL':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M12 3C7 3 4 6 4 10C4 14.5 7.5 18 10 21C10.5 21.6 11.5 21 11.5 20V17C8 17 7 14 7 14C7 14 8 14.5 10 14C12 13.5 13 11 13 9C13 7 11.5 6 10 6" stroke="#4169E1" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M13 7C16 7 19 8.5 19 12C19 15 17 18 14 20" stroke="#4169E1" strokeWidth="1.5" strokeLinecap="round"/>
          <circle cx="9" cy="9" r="1" fill="#4169E1"/>
        </svg>
      );
    case 'MongoDB':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M12 2C12 2 6 8 6 13C6 17 8.5 20 12 22C15.5 20 18 17 18 13C18 8 12 2 12 2Z" fill="#47A248" fillOpacity="0.3" stroke="#47A248" strokeWidth="1.5"/>
          <path d="M12 2V22" stroke="#47A248" strokeWidth="1.5"/>
        </svg>
      );
    case 'Supabase':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M13.4 2.5L3.8 13.7C3.3 14.3 3.8 15.2 4.6 15.2H11.5L10.6 21.5L20.2 10.3C20.7 9.7 20.2 8.8 19.4 8.8H12.5L13.4 2.5Z" fill="#3ECF8E"/>
        </svg>
      );
    case 'TensorFlow':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M12 2L4 6.5V17.5L8 15.2V8.8L12 11.1L16 8.8V15.2L20 17.5V6.5L12 2Z" fill="#FF6F00"/>
          <path d="M12 11.1V22L16 19.7V13.4L12 11.1Z" fill="#FF6F00" fillOpacity="0.7"/>
        </svg>
      );
    case 'PyTorch':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M13.5 3.5L15 2L16.5 3.5C19 6 19.5 9.5 18 12.5L15.5 10C16 8.5 15.5 6.5 14 5L13.5 3.5Z" fill="#EE4C2C"/>
          <path d="M10.5 20.5C6.5 20.5 3.5 17.5 3.5 13.5C3.5 9.5 6.5 6.5 10.5 6.5C12.5 6.5 14.3 7.3 15.7 8.7L14.3 10.1C13.3 9.1 11.9 8.5 10.5 8.5C7.7 8.5 5.5 10.7 5.5 13.5C5.5 16.3 7.7 18.5 10.5 18.5C12.5 18.5 14.2 17.3 15 15.5H10.5V13.5H17.2C17.4 14.1 17.5 14.8 17.5 15.5C17.5 18.3 14.5 20.5 10.5 20.5Z" fill="#EE4C2C"/>
          <circle cx="16.5" cy="5.5" r="1.5" fill="#EE4C2C"/>
        </svg>
      );
    case 'Scikit-learn':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <circle cx="9" cy="12" r="6" fill="#F7931E" fillOpacity="0.8"/>
          <circle cx="15" cy="12" r="6" fill="#3499CD" fillOpacity="0.8"/>
        </svg>
      );
    case 'OpenCV':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="6" r="3.5" stroke="#FF0000" strokeWidth="2"/>
          <circle cx="6.5" cy="16" r="3.5" stroke="#00FF00" strokeWidth="2"/>
          <circle cx="17.5" cy="16" r="3.5" stroke="#0000FF" strokeWidth="2"/>
        </svg>
      );
    case 'NumPy':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect x="4" y="4" width="7" height="7" fill="#013243" stroke="#4DABCF" strokeWidth="1.5"/>
          <rect x="13" y="4" width="7" height="7" fill="#4DABCF" stroke="#4DABCF" strokeWidth="1.5"/>
          <rect x="4" y="13" width="7" height="7" fill="#4DABCF" stroke="#4DABCF" strokeWidth="1.5"/>
          <rect x="13" y="13" width="7" height="7" fill="#013243" stroke="#4DABCF" strokeWidth="1.5"/>
        </svg>
      );
    case 'Pandas':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect x="5" y="4" width="3" height="16" fill="#150458"/>
          <rect x="10" y="7" width="4" height="10" fill="#E70488"/>
          <rect x="16" y="4" width="3" height="16" fill="#150458"/>
        </svg>
      );
    case 'LLMs / Generative AI':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M12 2L14.5 8.5L21 11L14.5 13.5L12 20L9.5 13.5L3 11L9.5 8.5L12 2Z" fill="#14A098"/>
          <path d="M18 16L19.2 19.2L22.4 20.4L19.2 21.6L18 24.8L16.8 21.6L13.6 20.4L16.8 19.2L18 16Z" fill="#CB2D6F"/>
        </svg>
      );
    case 'AWS':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <text x="2" y="14" fill="#FF9900" fontSize="9" fontWeight="bold" fontFamily="sans-serif">AWS</text>
          <path d="M4 17C8 20 16 20 20 17M18 15L21 17.5L17.5 19.5" stroke="#FF9900" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      );
    case 'Microsoft Azure':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M6 19L14 3H20L12 19H6Z" fill="#0089D6"/>
          <path d="M3 19L9.5 10H14L6.5 21H3V19Z" fill="#0072C6"/>
        </svg>
      );
    case 'Docker':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M3 13.5C3 13.5 5 12 9 12C13 12 15 14 19 14C21 14 22 13.5 22 13.5C22 17.5 18.5 20 13 20C7 20 3 17 3 13.5Z" fill="#2496ED" fillOpacity="0.4" stroke="#2496ED" strokeWidth="1.5"/>
          <rect x="6" y="9" width="3" height="2.5" fill="#2496ED" rx="0.5"/>
          <rect x="10" y="9" width="3" height="2.5" fill="#2496ED" rx="0.5"/>
          <rect x="14" y="9" width="3" height="2.5" fill="#2496ED" rx="0.5"/>
          <rect x="10" y="6" width="3" height="2.5" fill="#2496ED" rx="0.5"/>
        </svg>
      );
    case 'Git':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M21 11.3L12.7 3C12.3 2.6 11.7 2.6 11.3 3L3 11.3C2.6 11.7 2.6 12.3 3 12.7L11.3 21C11.7 21.4 12.3 21.4 12.7 21L21 12.7C21.4 12.3 21.4 11.7 21 11.3Z" fill="#F05032"/>
          <circle cx="12" cy="8" r="1.5" fill="white"/>
          <circle cx="12" cy="16" r="1.5" fill="white"/>
          <circle cx="16" cy="12" r="1.5" fill="white"/>
          <path d="M12 9.5V14.5M12 12H14.5" stroke="white" strokeWidth="1.2"/>
        </svg>
      );
    case 'GitHub':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" fill="white"/>
        </svg>
      );
    default:
      return <Code2 className={className} />;
  }
};

export const SkillsSection: React.FC = () => {
  const { skillsCategories } = PORTFOLIO_DATA;

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return <Code2 className="w-5 h-5" />;
      case 'Layout': return <Layout className="w-5 h-5" />;
      case 'Server': return <Server className="w-5 h-5" />;
      case 'Database': return <Database className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      case 'Cloud': return <Cloud className="w-5 h-5" />;
      default: return <Code2 className="w-5 h-5" />;
    }
  };

  return (
    <section id="skills" className="py-20 relative z-10 border-t border-[#14A098]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          index="// 03 TECH STACK"
          titleLine1="SKILLS &"
          titleLine2="TECHNOLOGIES"
          description="Tools and technologies I use to turn ideas into scalable, efficient and impactful solutions."
        />

        {/* 3 x 2 Desktop Grid of 6 Technical Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {skillsCategories.map((cat, index) => {
            const isMagenta = index % 2 === 0;
            return (
              <div
                key={cat.id}
                className={`bg-[#07161B]/80 p-5 rounded-lg border transition-all duration-300 retro-card-glow hover:-translate-y-1 flex flex-col justify-between ${
                  isMagenta
                    ? 'border-[#CB2D6F]/40 hover:border-[#CB2D6F] hover:shadow-[0_0_20px_rgba(203,45,111,0.2)]'
                    : 'border-[#14A098]/40 hover:border-[#14A098] hover:shadow-[0_0_20px_rgba(20,160,152,0.2)]'
                }`}
              >
                <div>
                  {/* Category Header Row */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded flex items-center justify-center ${
                          isMagenta
                            ? 'bg-[#501F3A]/40 border border-[#CB2D6F]/60 text-[#CB2D6F]'
                            : 'bg-[#081B20] border border-[#14A098]/60 text-[#14A098]'
                        }`}
                      >
                        {getCategoryIcon(cat.iconName)}
                      </div>
                      <h3
                        className={`font-mono-code text-xs font-bold tracking-widest uppercase ${
                          isMagenta ? 'text-[#CB2D6F]' : 'text-[#14A098]'
                        }`}
                      >
                        {cat.title}
                      </h3>
                    </div>
                    <span
                      className={`font-mono-code text-xs font-bold ${
                        isMagenta ? 'text-[#CB2D6F]' : 'text-[#14A098]'
                      }`}
                    >
                      {cat.number}
                    </span>
                  </div>

                  {/* Horizontal Divider Line */}
                  <div
                    className={`border-b my-3 ${
                      isMagenta ? 'border-[#CB2D6F]/20' : 'border-[#14A098]/20'
                    }`}
                  />

                  {/* Technology Items Grid with SVG Logos */}
                  <div className="grid grid-cols-2 gap-2.5">
                    {cat.skills.map((skill, sIdx) => {
                      const isLastAndOdd = cat.skills.length % 2 !== 0 && sIdx === cat.skills.length - 1;
                      return (
                        <div
                          key={sIdx}
                          className={`bg-[#040D10]/90 px-3 py-2 rounded-md border flex items-center gap-2.5 transition-all duration-200 hover:-translate-y-0.5 group ${
                            isLastAndOdd ? 'col-span-2' : 'col-span-1'
                          } ${
                            isMagenta
                              ? 'border-[#CB2D6F]/30 hover:border-[#CB2D6F] hover:shadow-[0_0_12px_rgba(203,45,111,0.25)]'
                              : 'border-[#14A098]/30 hover:border-[#14A098] hover:shadow-[0_0_12px_rgba(20,160,152,0.25)]'
                          }`}
                        >
                          <div className="w-5 h-5 shrink-0 flex items-center justify-center">
                            <TechIcon name={skill} className="w-5 h-5" />
                          </div>
                          <span className="text-xs font-mono-code font-medium text-white group-hover:text-white truncate">
                            {skill}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="text-center mt-12">
          <ScrollIndicator label="SCROLL DOWN TO EXPLORE" targetHref="#projects" />
        </div>
      </div>
    </section>
  );
};
