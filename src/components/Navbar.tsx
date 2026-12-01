import React, { useEffect, useState } from 'react';
import { FileText, Menu, Sparkles, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  recruiterMode: boolean;
  setRecruiterMode: (val: boolean) => void;
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Problem Solving', href: '#problem-solving', id: 'problem-solving' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  recruiterMode,
  setRecruiterMode,
  onOpenResume,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);

      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#09090b]/90 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Monogram & Name */}
        <a
          href="#home"
          onClick={() => setRecruiterMode(false)}
          className="flex items-center gap-3 group shrink-0"
        >
          <span className="w-8 h-8 rounded-lg bg-[#111216] border border-white/[0.12] group-hover:border-sky-400/50 transition-colors flex items-center justify-center font-display text-xs font-bold tracking-tight text-zinc-100">
            AT
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm font-semibold text-zinc-100">
              {PERSONAL_INFO.name}
            </span>
            <span className="block font-mono text-[11px] text-zinc-400">
              Software Developer
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        {!recruiterMode && (
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-zinc-100 bg-white/[0.07]'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/[0.04]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}

        {/* Desktop Actions */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setRecruiterMode(!recruiterMode)}
            aria-pressed={recruiterMode}
            title="Toggle condensed 10-second recruiter summary"
            className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors flex items-center gap-1.5 ${
              recruiterMode
                ? 'bg-sky-400/15 border-sky-400/50 text-sky-300'
                : 'bg-[#111216] border-white/[0.1] text-zinc-300 hover:text-zinc-100 hover:border-white/[0.2]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span>{recruiterMode ? 'Full Portfolio' : 'Recruiter View'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="px-3.5 py-1.5 rounded-md bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold transition-colors flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setRecruiterMode(!recruiterMode)}
            className={`px-2.5 py-1.5 rounded-md text-[11px] font-medium border transition-colors ${
              recruiterMode
                ? 'bg-sky-400/15 border-sky-400/50 text-sky-300'
                : 'bg-[#111216] border-white/[0.1] text-zinc-300'
            }`}
          >
            {recruiterMode ? 'Full' : 'Brief'}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="p-2 rounded-md bg-[#111216] border border-white/[0.1] text-zinc-200 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle Scroll Progress Indicator */}
      {!recruiterMode && (
        <div className="h-[2px] w-full bg-transparent overflow-hidden" aria-hidden="true">
          <div
            className="h-full bg-gradient-to-r from-sky-400/70 via-sky-300 to-emerald-400/80 transition-[width] duration-75"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#09090b]/98 border-b border-white/[0.08] px-4 py-5 space-y-4 animate-fadeIn">
          <nav aria-label="Mobile Navigation" className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => {
                  setRecruiterMode(false);
                  setMobileMenuOpen(false);
                }}
                className="block px-3 py-2.5 rounded-md text-sm font-medium text-zinc-200 hover:bg-white/[0.06] hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-white/[0.08] flex gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex-1 py-2.5 rounded-md bg-zinc-100 text-zinc-950 text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View / Download Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
