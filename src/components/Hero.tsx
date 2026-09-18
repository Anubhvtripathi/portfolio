import React from 'react';
import { FileText, ChevronRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { AIHologram } from './AIHologram';
import { Github, Linkedin } from './Icons';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-cyber-grid">
      {/* Background radial spotlights */}
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Top Engineering Label */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border border-cyan-500/30 shadow-[0_0_15px_rgba(0,240,255,0.15)] animate-fadeIn">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span className="font-mono text-[10px] sm:text-xs font-semibold text-cyan-300 tracking-wider uppercase">
                COMPUTER SCIENCE ENGINEERING • AI • SOFTWARE DEVELOPMENT
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-2">
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-100 tracking-tight leading-[1.1]">
                Building Intelligent Systems, <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(0,240,255,0.3)]">
                  One Problem at a Time.
                </span>
              </h1>
              
              <div className="pt-2 font-mono text-lg sm:text-xl text-cyan-300 font-semibold flex items-center gap-2">
                <span>Hi, I'm</span>
                <span className="text-white border-b-2 border-cyan-400 pb-0.5">{PERSONAL_INFO.name}</span>
                <span className="text-slate-500 text-xs font-normal">| B.Tech CSE @ LPU</span>
              </div>
            </div>

            {/* Short Professional Description */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed font-sans">
              {PERSONAL_INFO.bio}
            </p>

            {/* CTAs */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              {/* VIEW PROJECTS */}
              <a
                href="#projects"
                className="px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-slate-950 font-mono font-bold text-xs sm:text-sm tracking-wider uppercase flex items-center gap-2 shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(0,240,255,0.6)] hover:scale-105 active:scale-95 transition-all"
                data-cursor="PROJECTS"
              >
                <span>[ VIEW PROJECTS ]</span>
                <ChevronRight className="w-4 h-4 stroke-[3]" />
              </a>

              {/* GITHUB */}
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-lg glass-panel border border-slate-700 hover:border-cyan-400 text-slate-200 hover:text-cyan-300 font-mono text-xs sm:text-sm font-semibold flex items-center gap-2 hover:bg-slate-900 transition-all"
                data-cursor="GITHUB"
              >
                <Github className="w-4 h-4 text-cyan-400" />
                <span>[ GITHUB ]</span>
              </a>

              {/* LINKEDIN */}
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-lg glass-panel border border-slate-700 hover:border-purple-400 text-slate-200 hover:text-purple-300 font-mono text-xs sm:text-sm font-semibold flex items-center gap-2 hover:bg-slate-900 transition-all"
                data-cursor="LINKEDIN"
              >
                <Linkedin className="w-4 h-4 text-purple-400" />
                <span>[ LINKEDIN ]</span>
              </a>

              {/* DOWNLOAD RESUME */}
              <button
                onClick={onOpenResume}
                className="px-4 py-3 rounded-lg bg-purple-950/40 border border-purple-500/40 hover:border-purple-400 text-purple-200 hover:text-white font-mono text-xs sm:text-sm font-semibold flex items-center gap-2 hover:bg-purple-900/40 transition-all"
                data-cursor="RESUME"
              >
                <FileText className="w-4 h-4 text-purple-400" />
                <span>[ DOWNLOAD RESUME ]</span>
              </button>
            </div>

            {/* Quick recruiter quote badge */}
            <div className="pt-2 flex items-center gap-3 font-mono text-xs text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Recruiter Focus: "This candidate doesn't just learn technologies — he builds systems with them."</span>
            </div>
          </div>

          {/* RIGHT COLUMN: Hologram Visualization */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <AIHologram />
          </div>
        </div>
      </div>
    </section>
  );
};
