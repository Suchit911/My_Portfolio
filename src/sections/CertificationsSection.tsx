import React from 'react';
import { SectionHeader } from '../components/common/SectionHeader';
import { TerminalWindow } from '../components/ui/TerminalWindow';
import { ScrollIndicator } from '../components/common/ScrollIndicator';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ExternalLink, ShieldCheck, FileText, Lock, Award } from 'lucide-react';

// Custom Provider SVG Logos for the Timeline Node Circles
const ProviderLogo: React.FC<{ type: string; className?: string }> = ({ type, className = "w-6 h-6" }) => {
  switch (type) {
    case 'ibm':
      return (
        <span className="font-mono-code font-black text-sm text-[#CB2D6F] tracking-tighter">
          IBM
        </span>
      );
    case 'azure':
    case 'microsoft':
      return (
        <svg className={className} viewBox="0 0 23 23" fill="none">
          <rect x="1" y="1" width="10" height="10" fill="#F25022"/>
          <rect x="12" y="1" width="10" height="10" fill="#7FBA00"/>
          <rect x="1" y="12" width="10" height="10" fill="#00A4EF"/>
          <rect x="12" y="12" width="10" height="10" fill="#FFB900"/>
        </svg>
      );
    case 'google':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
        </svg>
      );
    case 'nptel':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="#14A098" strokeWidth="1.5"/>
          <path d="M12 5L14 9.5L19 10L15.5 13.5L16.5 18.5L12 16L7.5 18.5L8.5 13.5L5 10L10 9.5L12 5Z" fill="#14A098"/>
        </svg>
      );
    default:
      return <Award className={className} />;
  }
};

export const CertificationsSection: React.FC = () => {
  const { certifications } = PORTFOLIO_DATA;

  return (
    <section id="certifications" className="py-20 relative z-10 border-t border-[#14A098]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader
          index="// 06 CERTIFICATIONS"
          titleLine1="CERTIFICATIONS."
          description="Certifications that validate my skills, knowledge and commitment to continuous learning."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mt-8">
          
          {/* Timeline + 4 Certification Cards Column (Left 7-8 Cols) */}
          <div className="lg:col-span-8 relative">
            
            {/* Connecting Vertical Line */}
            <div className="absolute top-7 bottom-7 left-7 w-[2px] bg-[#14A098]/40" />

            <div className="space-y-6">
              {certifications.map((cert, idx) => {
                const isMagenta = idx % 2 === 0;
                return (
                  <div key={cert.id} className="relative flex items-center gap-6 group">
                    
                    {/* Timeline Circular Provider Logo Node */}
                    <div
                      className={`w-14 h-14 rounded-full bg-[#07161B] border-2 flex items-center justify-center shrink-0 z-10 group-hover:scale-110 transition-all ${
                        isMagenta
                          ? 'border-[#CB2D6F] shadow-[0_0_15px_rgba(203,45,111,0.3)]'
                          : 'border-[#14A098] shadow-[0_0_15px_rgba(20,160,152,0.3)]'
                      }`}
                    >
                      <ProviderLogo type={cert.issuerLogo} className="w-6 h-6" />
                    </div>

                    {/* Main Certification Card */}
                    <div
                      className={`flex-1 bg-[#07161B]/90 border rounded-lg p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 retro-card-glow transition-all duration-300 ${
                        isMagenta
                          ? 'border-[#CB2D6F]/40 hover:border-[#CB2D6F]'
                          : 'border-[#14A098]/40 hover:border-[#14A098]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={`font-mono-code text-xs font-bold ${
                              isMagenta ? 'text-[#CB2D6F]' : 'text-[#14A098]'
                            }`}
                          >
                            {cert.number}
                          </span>
                          <span
                            className={`font-mono-code text-xs font-bold uppercase ${
                              isMagenta ? 'text-[#CB2D6F]' : 'text-[#14A098]'
                            }`}
                          >
                            {cert.issuer}
                          </span>
                        </div>

                        <h3 className="font-display font-bold text-base sm:text-lg text-white leading-snug">
                          {cert.title}
                        </h3>
                      </div>

                      {/* View Certificate Button */}
                      <a
                        href={cert.credentialUrl && cert.credentialUrl !== '' ? cert.credentialUrl : '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`px-4 py-2.5 rounded font-mono-code text-xs font-bold flex items-center gap-2 transition-all shrink-0 border uppercase ${
                          isMagenta
                            ? 'bg-[#501F3A]/40 border-[#CB2D6F]/60 text-[#CB2D6F] hover:bg-[#CB2D6F] hover:text-white'
                            : 'bg-[#081B20] border-[#14A098]/60 text-[#14A098] hover:bg-[#14A098] hover:text-[#07161B]'
                        }`}
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>VIEW CERTIFICATE</span>
                      </a>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: CREDENTIALS.LOG, SYSTEM.CERT.STATUS & VERIFICATION METRICS */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* CREDENTIALS.LOG Terminal Window */}
            <TerminalWindow title="CREDENTIALS.LOG" variant="magenta">
              <div className="space-y-1.5 text-xs font-mono-code text-[#14A098]">
                <p>&gt; initializing...</p>
                <p>&gt; loading certifications...</p>
                <p>&gt; checking credential links...</p>
                <p className="text-[#CB2D6F] font-bold">&gt; certificates loaded successfully.</p>
                <p className="text-white">&gt; all systems secure.</p>
              </div>
            </TerminalWindow>

            {/* SYSTEM.CERT.STATUS Window */}
            <TerminalWindow title="SYSTEM.CERT.STATUS" variant="teal">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border-2 border-[#14A098] bg-[#081B20] flex items-center justify-center text-[#14A098] shrink-0 shadow-[0_0_15px_rgba(20,160,152,0.3)]">
                  <ShieldCheck className="w-7 h-7" />
                </div>
                <div className="space-y-1 text-xs font-mono-code">
                  <p className="text-[#CCCCCC]">&gt; scanning credentials...</p>
                  <p className="text-[#CCCCCC]">&gt; verifying authenticity...</p>
                  <p className="text-[#14A098] font-bold">status: secure</p>
                </div>
              </div>
            </TerminalWindow>

            {/* VERIFICATION METRICS Panel */}
            <div className="bg-[#07161B]/90 border border-[#14A098]/40 rounded-lg p-5 font-mono-code text-xs">
              <div className="text-[#14A098] font-bold uppercase tracking-wider mb-4 border-b border-[#14A098]/20 pb-2">
                VERIFICATION METRICS
              </div>
              <div className="grid grid-cols-4 gap-2 text-center">
                <div>
                  <ShieldCheck className="w-5 h-5 text-[#14A098] mx-auto mb-1" />
                  <span className="text-[10px] text-[#668890] block uppercase">AUTHENTIC</span>
                  <span className="text-xs text-white font-bold">100%</span>
                </div>
                <div>
                  <FileText className="w-5 h-5 text-[#14A098] mx-auto mb-1" />
                  <span className="text-[10px] text-[#668890] block uppercase">VALIDATED</span>
                  <span className="text-xs text-white font-bold">100%</span>
                </div>
                <div>
                  <Lock className="w-5 h-5 text-[#14A098] mx-auto mb-1" />
                  <span className="text-[10px] text-[#668890] block uppercase">SECURE</span>
                  <span className="text-xs text-white font-bold">100%</span>
                </div>
                <div>
                  <Award className="w-5 h-5 text-[#14A098] mx-auto mb-1" />
                  <span className="text-[10px] text-[#668890] block uppercase">TRUSTED</span>
                  <span className="text-xs text-white font-bold">100%</span>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Scroll Indicator */}
        <div className="text-center mt-12">
          <ScrollIndicator label="SCROLL DOWN TO EXPLORE" targetHref="#contact" />
        </div>
      </div>
    </section>
  );
};
