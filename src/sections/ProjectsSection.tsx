import React from 'react';
import { SectionHeader } from '../components/common/SectionHeader';
import { TerminalWindow } from '../components/ui/TerminalWindow';
import { ScrollIndicator } from '../components/common/ScrollIndicator';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';
import { ExternalLink, Code2, Search, MapPin, Zap, Shield, Flame, User, MessageSquare } from 'lucide-react';

// Recognized Technology SVG Logos Component
const TechIcon: React.FC<{ name: string; className?: string }> = ({ name, className = "w-4 h-4" }) => {
  switch (name) {
    case 'React':
    case 'React.js':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" strokeWidth="1.2" transform="rotate(0 12 12)"/>
          <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" strokeWidth="1.2" transform="rotate(60 12 12)"/>
          <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" strokeWidth="1.2" transform="rotate(120 12 12)"/>
          <circle cx="12" cy="12" r="1.8" fill="#61DAFB"/>
        </svg>
      );
    case 'TypeScript':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6"/>
          <path d="M12.5 11H8.5V12.7H9.8V18.5H11.2V12.7H12.5V11ZM17.2 18.5C19.2 18.5 20 17.4 20 15.8C20 13.5 17.5 13.3 17.5 12.3C17.5 11.8 17.9 11.5 18.6 11.5C19.2 11.5 20 11.9 20 11.9L20.6 10.4C20.6 10.4 19.7 9.8 18.4 9.8C16.6 9.8 15.8 11 15.8 12.4C15.8 14.8 18.3 14.8 18.3 15.9C18.3 16.5 17.7 16.8 17 16.8C16.1 16.8 15.1 16.2 15.1 16.2L14.4 17.7C14.4 17.7 15.6 18.5 17.2 18.5Z" fill="white"/>
        </svg>
      );
    case 'Node.js':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M12 2L3.5 7V17L12 22L20.5 17V7L12 2Z" fill="#339933" fillOpacity="0.2" stroke="#339933" strokeWidth="1.5"/>
          <path d="M12 6L16.5 8.6V13.8L12 16.4L7.5 13.8V8.6L12 6Z" fill="#339933"/>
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
    case 'Supabase':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M13.4 2.5L3.8 13.7C3.3 14.3 3.8 15.2 4.6 15.2H11.5L10.6 21.5L20.2 10.3C20.7 9.7 20.2 8.8 19.4 8.8H12.5L13.4 2.5Z" fill="#3ECF8E"/>
        </svg>
      );
    case 'Tailwind':
    case 'Tailwind CSS':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M12 6C9.333 6 7.667 7.333 7 10C8 8.667 9.167 8.167 10.5 8.5C11.261 8.69 11.805 9.243 12.41 9.858C13.398 10.86 14.545 12.025 17 12.025C19.667 12.025 21.333 10.692 22 8.025C21 9.358 19.833 9.858 18.5 9.525C17.739 9.335 17.195 8.782 16.59 8.167C15.602 7.165 14.455 6 12 6ZM7 12.025C4.333 12.025 2.667 13.358 2 16.025C3 14.692 4.167 14.192 5.5 14.525C6.261 14.715 6.805 15.268 7.41 15.883C8.398 16.885 9.545 18.05 12 18.05C14.667 18.05 16.333 16.717 17 14.05C16 15.383 14.833 15.883 13.5 15.55C12.739 15.36 12.195 14.807 11.59 14.192C10.602 13.19 9.455 12.025 7 12.025Z" fill="#06B6D4"/>
        </svg>
      );
    case 'FastAPI':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" fill="#059669" fillOpacity="0.2" stroke="#059669" strokeWidth="1.5"/>
          <path d="M13 6L7 14H12L11 18L17 10H12L13 6Z" fill="#059669"/>
        </svg>
      );
    case 'Python':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M11.875 2C6.46 2 6.8 2.34 6.8 5.75V7.65H11.95V8.1H5.1C2 8.1 2 9.4 2 12.05C2 15.3 2.5 15.35 5.1 15.35H6.8V13.3C6.8 10.3 9.05 9.8 11.9 9.8H15.3C16.8 9.8 17.85 9.15 17.85 7.65V5.75C17.85 2.34 17.29 2 11.875 2Z" fill="#3776AB"/>
          <path d="M12.125 22C17.54 22 17.2 21.66 17.2 18.25V16.35H12.05V15.9H18.9C22 15.9 22 14.6 22 11.95C22 8.7 21.5 8.65 18.9 8.65H17.2V10.7C17.2 13.7 14.95 14.2 12.1 14.2H8.7C7.2 14.2 6.15 14.85 6.15 16.35V18.25C6.15 21.66 6.71 22 12.125 22Z" fill="#FFD43B"/>
        </svg>
      );
    case 'TensorFlow':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M12 2L4 6.5V17.5L8 15.2V8.8L12 11.1L16 8.8V15.2L20 17.5V6.5L12 2Z" fill="#FF6F00"/>
        </svg>
      );
    case 'MapLibre':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M12 2C8 2 5 5 5 9C5 14 12 22 12 22C12 22 19 14 19 9C19 5 16 2 12 2ZM12 11.5C10.6 11.5 9.5 10.4 9.5 9C9.5 7.6 10.6 6.5 12 6.5C13.4 6.5 14.5 7.6 14.5 9C14.5 10.4 13.4 11.5 12 11.5Z" fill="#14A098"/>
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
    case 'Scikit-learn':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <circle cx="9" cy="12" r="6" fill="#F7931E" fillOpacity="0.8"/>
          <circle cx="15" cy="12" r="6" fill="#3499CD" fillOpacity="0.8"/>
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
    case 'Socket.IO':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="1.5"/>
          <path d="M13 5L8 13H12L11 19L16 11H12L13 5Z" fill="white"/>
        </svg>
      );
    case 'MongoDB':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M12 2C12 2 6 8 6 13C6 17 8.5 20 12 22C15.5 20 18 17 18 13C18 8 12 2 12 2Z" fill="#47A248" fillOpacity="0.3" stroke="#47A248" strokeWidth="1.5"/>
          <path d="M12 2V22" stroke="#47A248" strokeWidth="1.5"/>
        </svg>
      );
    default:
      return <Code2 className={className} />;
  }
};

export const ProjectsSection: React.FC = () => {
  const { projects } = PORTFOLIO_DATA;

  // Custom Realistic Product Preview Component for each project
  const renderProjectPreview = (type: Project['previewType']) => {
    switch (type) {
      case 'getdailywork':
        return (
          <div className="w-full h-52 bg-[#040D10] border border-[#14A098]/40 rounded-lg p-3 relative flex flex-col justify-between overflow-hidden group-hover:border-[#14A098] transition-colors">
            {/* Top Search Bar */}
            <div className="bg-[#07161B] border border-[#14A098]/30 rounded px-2.5 py-1.5 flex items-center justify-between text-xs font-mono-code">
              <span className="text-white flex items-center gap-1.5 font-semibold">
                <Search className="w-3.5 h-3.5 text-[#14A098]" />
                <span>Find Trusted Services Near You</span>
              </span>
              <span className="text-[10px] text-[#14A098] bg-[#081B20] px-2 py-0.5 rounded border border-[#14A098]/40 uppercase">
                Filter
              </span>
            </div>

            {/* Service Categories Grid */}
            <div className="grid grid-cols-5 gap-1.5 my-2 text-center font-mono-code text-[10px]">
              <div className="bg-[#081B20] p-1.5 rounded border border-[#14A098]/20 text-[#14A098] flex flex-col items-center">
                <Zap className="w-3.5 h-3.5 mb-1" />
                <span className="text-[8px] text-white">Cleaning</span>
              </div>
              <div className="bg-[#081B20] p-1.5 rounded border border-[#14A098]/20 text-[#14A098] flex flex-col items-center">
                <Shield className="w-3.5 h-3.5 mb-1" />
                <span className="text-[8px] text-white">Plumbing</span>
              </div>
              <div className="bg-[#081B20] p-1.5 rounded border border-[#14A098]/20 text-[#14A098] flex flex-col items-center">
                <Zap className="w-3.5 h-3.5 mb-1" />
                <span className="text-[8px] text-white">Electrical</span>
              </div>
              <div className="bg-[#081B20] p-1.5 rounded border border-[#14A098]/20 text-[#14A098] flex flex-col items-center">
                <Flame className="w-3.5 h-3.5 mb-1" />
                <span className="text-[8px] text-white">Painting</span>
              </div>
              <div className="bg-[#081B20] p-1.5 rounded border border-[#14A098]/20 text-[#14A098] flex flex-col items-center">
                <Shield className="w-3.5 h-3.5 mb-1" />
                <span className="text-[8px] text-white">Repairs</span>
              </div>
            </div>

            {/* Recent Service Listings / Bookings */}
            <div className="space-y-1.5 font-mono-code text-[11px] text-[#CCCCCC]">
              <div className="flex justify-between items-center bg-[#07161B] px-2.5 py-1 rounded border border-[#14A098]/20">
                <span className="flex items-center gap-1.5 text-white">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#14A098]" />
                  <span>Home Cleaning Service</span>
                </span>
                <span className="text-[10px] text-[#14A098] font-bold bg-[#14A098]/10 px-2 py-0.5 rounded">
                  Completed
                </span>
              </div>
              <div className="flex justify-between items-center bg-[#07161B] px-2.5 py-1 rounded border border-[#14A098]/20">
                <span className="flex items-center gap-1.5 text-white">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CB2D6F] animate-pulse" />
                  <span>Plumbing Maintenance</span>
                </span>
                <span className="text-[10px] text-[#CB2D6F] font-bold bg-[#CB2D6F]/10 px-2 py-0.5 rounded">
                  In Progress
                </span>
              </div>
            </div>
          </div>
        );

      case 'aqi':
        return (
          <div className="w-full h-52 bg-[#040D10] border border-[#CB2D6F]/40 rounded-lg p-3 relative flex flex-col justify-between overflow-hidden group-hover:border-[#CB2D6F] transition-colors">
            {/* Header */}
            <div className="flex items-center justify-between text-xs font-mono-code text-[#CB2D6F]">
              <span className="flex items-center gap-1 font-bold">
                <MapPin className="w-3.5 h-3.5" /> AirPulse AI Intelligence
              </span>
              <span className="text-[10px] bg-[#CB2D6F]/20 text-[#CB2D6F] px-2 py-0.5 rounded border border-[#CB2D6F]/40 font-bold">
                AQI: 78 (Moderate)
              </span>
            </div>

            {/* Main Section: Geospatial Map Simulation + Predictions */}
            <div className="grid grid-cols-12 gap-2 my-1.5 flex-1 items-center">
              {/* Map Heatmap Visualizer (8 cols) */}
              <div className="col-span-7 h-28 bg-[#07161B] rounded border border-[#14A098]/30 relative p-1 overflow-hidden flex items-center justify-center">
                <svg className="w-full h-full text-[#14A098]" viewBox="0 0 160 100" fill="none">
                  {/* Grid Lines */}
                  <line x1="0" y1="25" x2="160" y2="25" stroke="#14A098" strokeWidth="0.5" strokeDasharray="2,2" />
                  <line x1="0" y1="50" x2="160" y2="50" stroke="#14A098" strokeWidth="0.5" strokeDasharray="2,2" />
                  <line x1="0" y1="75" x2="160" y2="75" stroke="#14A098" strokeWidth="0.5" strokeDasharray="2,2" />
                  <line x1="40" y1="0" x2="40" y2="100" stroke="#14A098" strokeWidth="0.5" strokeDasharray="2,2" />
                  <line x1="80" y1="0" x2="80" y2="100" stroke="#14A098" strokeWidth="0.5" strokeDasharray="2,2" />
                  <line x1="120" y1="0" x2="120" y2="100" stroke="#14A098" strokeWidth="0.5" strokeDasharray="2,2" />
                  
                  {/* Ward Heatmap Zones */}
                  <polygon points="20,10 70,20 60,60 10,40" fill="#14A098" fillOpacity="0.4" stroke="#14A098" strokeWidth="1" />
                  <polygon points="70,20 130,15 140,55 60,60" fill="#FFD43B" fillOpacity="0.5" stroke="#FFD43B" strokeWidth="1" />
                  <polygon points="60,60 140,55 120,90 50,85" fill="#CB2D6F" fillOpacity="0.5" stroke="#CB2D6F" strokeWidth="1" />
                </svg>
                <div className="absolute bottom-1 left-1.5 font-mono-code text-[9px] text-[#14A098] bg-[#040D10]/80 px-1.5 py-0.5 rounded">
                  Geospatial Ward Map
                </div>
              </div>

              {/* Predictions & Sources Side Panel (5 cols) */}
              <div className="col-span-5 space-y-1.5 font-mono-code text-[10px]">
                <div className="bg-[#07161B] p-1.5 rounded border border-[#14A098]/20">
                  <span className="text-[#668890] block text-[8px] uppercase">Predictions</span>
                  <div className="flex justify-between text-white font-bold mt-0.5 text-[9px]">
                    <span>24H: 85</span>
                    <span>48H: 72</span>
                    <span>72H: 60</span>
                  </div>
                </div>
                <div className="bg-[#07161B] p-1.5 rounded border border-[#CB2D6F]/30 text-[#CCCCCC] space-y-0.5 text-[9px]">
                  <span className="text-[#CB2D6F] block text-[8px] uppercase font-bold">Sources</span>
                  <div className="flex justify-between"><span>Traffic</span><span className="text-white">42%</span></div>
                  <div className="flex justify-between"><span>Industrial</span><span className="text-white">28%</span></div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'sign-language':
        return (
          <div className="w-full h-52 bg-[#040D10] border border-[#14A098]/40 rounded-lg p-3 relative flex items-center justify-between gap-3 overflow-hidden group-hover:border-[#14A098] transition-colors">
            {/* Hand Skeleton Computer Vision Frame (Left 55%) */}
            <div className="w-7/12 h-44 bg-[#07161B] rounded border border-[#14A098]/30 relative flex items-center justify-center p-2 overflow-hidden">
              <div className="absolute top-1 left-2 font-mono-code text-[9px] text-[#14A098] uppercase tracking-wider">
                [ CV_FRAME: INFERENCE ]
              </div>
              <svg width="130" height="110" viewBox="0 0 130 110" fill="none" className="text-[#14A098]">
                {/* Bounding Box */}
                <rect x="15" y="10" width="100" height="90" stroke="#14A098" strokeWidth="1" strokeDasharray="3,3" />
                
                {/* Hand Skeleton Nodes */}
                <circle cx="65" cy="85" r="3.5" fill="#CB2D6F" />
                <circle cx="45" cy="70" r="3" fill="#14A098" />
                <circle cx="32" cy="50" r="3" fill="#14A098" />
                <circle cx="48" cy="28" r="3" fill="#14A098" />
                <circle cx="65" cy="22" r="3" fill="#14A098" />
                <circle cx="82" cy="28" r="3" fill="#14A098" />
                <circle cx="95" cy="50" r="3" fill="#14A098" />

                {/* Skeleton Bone Connections */}
                <line x1="65" y1="85" x2="45" y2="70" stroke="#14A098" strokeWidth="1.5" />
                <line x1="45" y1="70" x2="32" y2="50" stroke="#14A098" strokeWidth="1.5" />
                <line x1="32" y1="50" x2="48" y2="28" stroke="#14A098" strokeWidth="1.5" />
                <line x1="65" y1="85" x2="65" y2="22" stroke="#14A098" strokeWidth="1.5" />
                <line x1="65" y1="85" x2="82" y2="28" stroke="#14A098" strokeWidth="1.5" />
                <line x1="65" y1="85" x2="95" y2="45" stroke="#14A098" strokeWidth="1.5" />
              </svg>
            </div>

            {/* Inference Data Panel (Right 45%) */}
            <div className="w-5/12 font-mono-code space-y-2 text-xs">
              <div className="bg-[#07161B] p-2 rounded border border-[#14A098]/30">
                <span className="text-[9px] text-[#668890] block uppercase">Detected Gesture</span>
                <span className="text-sm font-bold text-white block mt-0.5">HELLO</span>
              </div>
              <div className="bg-[#07161B] p-2 rounded border border-[#14A098]/30">
                <span className="text-[9px] text-[#668890] block uppercase">Accuracy</span>
                <span className="text-xs font-bold text-[#14A098] block mt-0.5">92%</span>
              </div>
              <div className="text-[10px] text-[#CCCCCC] space-y-0.5 pt-0.5">
                <p>&gt; 21 Points Detected</p>
                <p>&gt; 26 Alphabet Classes</p>
              </div>
            </div>
          </div>
        );

      case 'chess':
        return (
          <div className="w-full h-52 bg-[#040D10] border border-[#CB2D6F]/40 rounded-lg p-3 relative flex items-center justify-between gap-3 overflow-hidden group-hover:border-[#CB2D6F] transition-colors">
            {/* 8x8 Chess Board Preview */}
            <div className="grid grid-cols-4 gap-0.5 w-32 h-32 bg-[#081B20] p-1 border border-[#CB2D6F]/40 rounded shrink-0">
              {[...Array(16)].map((_, i) => (
                <div
                  key={i}
                  className={`w-full h-full rounded-xs flex items-center justify-center text-xs ${
                    i % 2 === 0 ? 'bg-[#501F3A]/60 text-[#CB2D6F]' : 'bg-[#07161B] text-[#14A098]'
                  }`}
                >
                  {i === 2 ? '♞' : i === 5 ? '♟' : i === 10 ? '♛' : i === 13 ? '♚' : ''}
                </div>
              ))}
            </div>

            {/* Timers & Match State */}
            <div className="flex-1 font-mono-code space-y-2 text-xs">
              <div className="flex justify-between items-center bg-[#07161B] px-2.5 py-1.5 rounded border border-[#14A098]/30">
                <span className="text-[10px] text-[#CCCCCC] flex items-center gap-1">
                  <User className="w-3 h-3 text-[#14A098]" /> Player 1
                </span>
                <span className="text-[#14A098] font-bold text-xs">04:32</span>
              </div>
              <div className="flex justify-between items-center bg-[#07161B] px-2.5 py-1.5 rounded border border-[#CB2D6F]/40">
                <span className="text-[10px] text-[#CCCCCC] flex items-center gap-1">
                  <User className="w-3 h-3 text-[#CB2D6F]" /> Player 2
                </span>
                <span className="text-[#CB2D6F] font-bold text-xs">04:57</span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#07161B] px-2 py-1 rounded text-[10px] text-[#668890]">
                <MessageSquare className="w-3 h-3 text-[#14A098]" />
                <span>Type a message...</span>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section id="projects" className="py-20 relative z-10 border-t border-[#14A098]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header & PROJECTS.LOAD Terminal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
          <div className="lg:col-span-8">
            <SectionHeader
              index="// 04 PROJECT ARCHIVE"
              titleLine1="FEATURED"
              titleLine2="PROJECTS."
              description="A collection of engineering projects that showcase my software development, AI/ML models, and technical problem-solving capabilities."
            />
          </div>
          <div className="lg:col-span-4">
            <TerminalWindow title="PROJECTS.LOAD" variant="magenta">
              <div className="space-y-1 text-xs font-mono-code text-[#14A098]">
                <p>&gt; scanning repositories...</p>
                <p>&gt; loading projects...</p>
                <p>&gt; fetching data...</p>
                <p className="text-[#CB2D6F] font-bold">&gt; projects loaded successfully.</p>
              </div>
            </TerminalWindow>
          </div>
        </div>

        {/* 2 x 2 Feature Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((proj) => {
            const isMagenta = proj.category.includes('AI');
            return (
              <div
                key={proj.id}
                className={`bg-[#07161B]/90 rounded-lg border p-6 flex flex-col justify-between transition-all duration-300 retro-card-glow hover:-translate-y-1 group ${
                  isMagenta
                    ? 'border-[#CB2D6F]/40 hover:border-[#CB2D6F] hover:shadow-[0_0_20px_rgba(203,45,111,0.2)]'
                    : 'border-[#14A098]/40 hover:border-[#14A098] hover:shadow-[0_0_20px_rgba(20,160,152,0.2)]'
                }`}
              >
                <div>
                  {/* Top Bar: Number & Category */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono-code text-xs font-bold text-[#668890]">
                      {proj.number}
                    </span>
                    <span
                      className={`font-mono-code text-[11px] font-bold tracking-widest px-2.5 py-0.5 rounded border uppercase ${
                        isMagenta
                          ? 'bg-[#501F3A]/40 border-[#CB2D6F]/60 text-[#CB2D6F]'
                          : 'bg-[#081B20] border-[#14A098]/60 text-[#14A098]'
                      }`}
                    >
                      {proj.category}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3
                    className={`font-display font-black text-xl sm:text-2xl uppercase tracking-tight mb-3 ${
                      isMagenta ? 'text-[#CB2D6F]' : 'text-white'
                    }`}
                  >
                    {proj.name}
                  </h3>

                  {/* Concise ~3-Line Description */}
                  <p className="text-xs sm:text-sm text-[#CCCCCC] leading-relaxed mb-4 min-h-[54px]">
                    {proj.description}
                  </p>

                  {/* Realistic Project Preview Visual */}
                  <div className="mb-5">
                    {renderProjectPreview(proj.previewType)}
                  </div>

                  {/* Technologies Stack Chips (Increased Readability by 25% + SVG Logos) */}
                  <div className="mb-6">
                    <span className="font-mono-code text-[11px] font-bold text-[#668890] tracking-wider uppercase block mb-2">
                      TECH STACK:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {proj.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 sm:px-3 sm:py-1.5 bg-[#040D10] border border-[#14A098]/30 hover:border-[#14A098] rounded text-xs font-mono-code font-medium text-white flex items-center gap-2 transition-colors"
                        >
                          <TechIcon name={tech} className="w-4 h-4 shrink-0" />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CTAs Footer */}
                <div className="flex items-center gap-3 pt-4 border-t border-[#14A098]/10 font-mono-code text-xs">
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 bg-[#081B20] hover:bg-[#501F3A]/40 text-white hover:text-[#CB2D6F] border border-[#14A098]/40 hover:border-[#CB2D6F] rounded flex items-center justify-center gap-2 transition-all font-semibold"
                  >
                    <Code2 className="w-4 h-4" />
                    <span>&lt;/&gt; GITHUB</span>
                  </a>

                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 px-3 bg-[#14A098]/10 hover:bg-[#14A098]/20 text-[#14A098] border border-[#14A098]/50 hover:border-[#14A098] rounded flex items-center justify-center gap-2 transition-all font-semibold"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>LIVE DEMO</span>
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="text-center mt-12">
          <ScrollIndicator label="SCROLL DOWN TO EXPLORE" targetHref="#experience" />
        </div>
      </div>
    </section>
  );
};
