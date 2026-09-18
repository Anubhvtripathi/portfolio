import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, FileText, Code2 } from 'lucide-react';

interface NavbarProps {
  recruiterMode: boolean;
  setRecruiterMode: (val: boolean) => void;
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ recruiterMode, setRecruiterMode, onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Simple active section detection
      const sections = ['home', 'about', 'skills', 'projects', 'how-i-think', 'problem-solving', 'certifications', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'HOME', href: '#home', id: 'home' },
    { label: 'ABOUT', href: '#about', id: 'about' },
    { label: 'SKILLS', href: '#skills', id: 'skills' },
    { label: 'PROJECTS', href: '#projects', id: 'projects' },
    { label: 'HOW I THINK', href: '#how-i-think', id: 'how-i-think' },
    { label: 'PROBLEM SOLVING', href: '#problem-solving', id: 'problem-solving' },
    { label: 'CERTIFICATIONS', href: '#certifications', id: 'certifications' },
    { label: 'CONTACT', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#05070c]/90 backdrop-blur-xl border-b border-cyan-500/15 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          className="flex items-center gap-2 group text-left focus:outline-none"
          data-cursor="HOME"
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 p-[1px] shadow-[0_0_15px_rgba(0,240,255,0.3)]">
            <div className="w-full h-full bg-slate-950 rounded-[7px] flex items-center justify-center group-hover:bg-slate-900 transition-colors">
              <Code2 className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <div>
            <div className="font-display font-bold text-sm tracking-wider text-slate-100 flex items-center gap-1.5">
              ANUBHAV TRIPATHI
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            </div>
            <div className="font-mono text-[9px] text-cyan-400/80 tracking-widest uppercase">
              AI • CS ENGINEER
            </div>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`px-3 py-1.5 rounded-md font-mono text-xs tracking-wider transition-all duration-200 relative ${
                  isActive
                    ? 'text-cyan-300 font-semibold bg-cyan-500/10 border border-cyan-500/30 shadow-[0_0_10px_rgba(0,240,255,0.15)]'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40'
                }`}
                data-cursor={item.label}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Action Controls & Recruiter Mode Toggle */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Recruiter Mode Button */}
          <button
            onClick={() => setRecruiterMode(!recruiterMode)}
            className={`px-3 py-1.5 rounded-full font-mono text-xs font-semibold flex items-center gap-1.5 transition-all duration-300 border ${
              recruiterMode
                ? 'bg-amber-500/20 text-amber-300 border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.4)] animate-pulse'
                : 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30 hover:bg-cyan-500/20 hover:border-cyan-400'
            }`}
            data-cursor="TOGGLE MODE"
            title="Switch to fast 30-second recruiter executive dashboard"
          >
            <Sparkles className={`w-3.5 h-3.5 ${recruiterMode ? 'text-amber-300' : 'text-cyan-400'}`} />
            <span>{recruiterMode ? 'EXIT RECRUITER MODE' : 'RECRUITER MODE'}</span>
          </button>

          {/* Resume CTA */}
          <button
            onClick={onOpenResume}
            className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-mono text-xs font-semibold hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
            data-cursor="RESUME"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>RESUME</span>
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => setRecruiterMode(!recruiterMode)}
            className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span className="text-[10px] uppercase font-bold">{recruiterMode ? 'EXIT' : 'RECRUITER'}</span>
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 hover:text-cyan-400 focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Fullscreen Navigation Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[60px] bg-slate-950/98 backdrop-blur-2xl z-40 p-6 flex flex-col justify-between border-b border-cyan-500/20 animate-fadeIn">
          <div className="space-y-3">
            <div className="font-mono text-[10px] text-cyan-400 tracking-widest uppercase mb-4 pb-2 border-b border-slate-800">
              // NAVIGATION MENU
            </div>
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-lg font-mono text-sm tracking-wider text-slate-200 hover:bg-cyan-500/10 hover:text-cyan-300 border border-transparent hover:border-cyan-500/30 transition-all"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-800">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-mono text-sm font-semibold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.3)]"
            >
              <FileText className="w-4 h-4" />
              <span>DOWNLOAD RESUME</span>
            </button>

            <div className="font-mono text-[10px] text-center text-slate-500">
              Anubhav Tripathi • CS Engineering • LPU
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
