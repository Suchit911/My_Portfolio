import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'ABOUT', href: '#about' },
    { label: 'SKILLS', href: '#skills' },
    { label: 'PROJECTS', href: '#projects' },
    { label: 'EXPERIENCE', href: '#experience' },
    { label: 'CERTIFICATIONS', href: '#certifications' },
    { label: 'CONTACT', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#07161B]/95 backdrop-blur-md border-b border-[#14A098]/30 py-3 shadow-lg shadow-black/50'
          : 'bg-[#0F292F]/80 backdrop-blur-sm border-b border-[#14A098]/15 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-9 h-9 bg-[#501F3A] border border-[#CB2D6F] rounded flex items-center justify-center font-display font-bold text-[#CB2D6F] group-hover:scale-105 transition-transform shadow-[0_0_10px_rgba(203,45,111,0.3)]">
            SC
          </div>
          <span className="font-display font-bold text-white text-base tracking-wider group-hover:text-[#CB2D6F] transition-colors">
            SUCHIT CHAVAN
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.label.toLowerCase();
            return (
              <a
                key={item.label}
                href={item.href}
                className={`font-mono-code text-xs tracking-widest relative py-1 transition-colors ${
                  isActive ? 'text-[#CB2D6F] font-bold' : 'text-[#CCCCCC] hover:text-[#14A098]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#CB2D6F] shadow-[0_0_8px_#CB2D6F]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Status Indicator */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#14A098]/40 bg-[#07161B]/80 text-[#14A098] font-mono-code text-xs tracking-wider">
          <span className="w-2 h-2 rounded-full bg-[#14A098] animate-pulse"></span>
          <span>AVAILABLE FOR OPPORTUNITIES</span>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#CCCCCC] hover:text-[#CB2D6F] focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#07161B]/98 border-b border-[#CB2D6F]/40 px-6 py-6 font-mono-code flex flex-col gap-4">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`text-sm tracking-widest py-2 border-b border-[#14A098]/10 flex items-center justify-between ${
                activeSection === item.label.toLowerCase()
                  ? 'text-[#CB2D6F] font-bold'
                  : 'text-[#CCCCCC]'
              }`}
            >
              <span>{item.label}</span>
              <span className="text-[#14A098] text-xs">&gt;_</span>
            </a>
          ))}
          <div className="pt-2 flex items-center gap-2 text-[#14A098] text-xs">
            <span className="w-2 h-2 rounded-full bg-[#14A098] animate-pulse"></span>
            <span>AVAILABLE FOR OPPORTUNITIES</span>
          </div>
        </div>
      )}
    </header>
  );
};
