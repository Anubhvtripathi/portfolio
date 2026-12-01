import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Github, Linkedin } from './Icons';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#09090b] py-10 text-xs text-zinc-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left space-y-1">
          <div className="font-display text-sm font-semibold text-zinc-100">
            {PERSONAL_INFO.name}
          </div>
          <div className="text-zinc-500">
            © {new Date().getFullYear()} {PERSONAL_INFO.name} • {PERSONAL_INFO.university}
          </div>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-100 transition-colors inline-flex items-center gap-1.5"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-100 transition-colors inline-flex items-center gap-1.5"
          >
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="hover:text-zinc-100 transition-colors"
          >
            Email
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="px-3 py-1.5 rounded-lg bg-[#111216] border border-white/[0.1] hover:border-white/[0.22] text-zinc-200 inline-flex items-center gap-1.5 transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
