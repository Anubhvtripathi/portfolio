import React from 'react';
import { ArrowRight, FileText, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Github, Linkedin } from './Icons';
import { HeroBackground } from './HeroBackground';
import { ProfilePortrait } from './ProfilePortrait';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-24 border-b border-white/[0.07] overflow-hidden"
    >
      {/* Subtle architectural grid & interactive vector canvas */}
      <div className="absolute inset-0 bg-precision-grid pointer-events-none" />
      <HeroBackground />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Engineering Identity & Actions */}
          <div className="lg:col-span-7 space-y-7">
            {/* Availability Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#111216] border border-white/[0.09] text-xs text-zinc-300">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-medium text-zinc-200">{PERSONAL_INFO.availability}</span>
            </div>

            {/* Name, Role & Value Proposition */}
            <div className="space-y-4">
              <p className="font-mono text-xs sm:text-sm text-sky-400 tracking-wide">
                {PERSONAL_INFO.title}
              </p>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.5rem] text-zinc-50 leading-[1.06] tracking-tight">
                {PERSONAL_INFO.name}
              </h1>

              <p className="font-heading text-lg sm:text-xl text-zinc-300 font-medium leading-snug max-w-2xl">
                {PERSONAL_INFO.headline}
              </p>

              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xl">
                {PERSONAL_INFO.intro}
              </p>
            </div>

            {/* Primary & Profile Links */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="px-5 py-2.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-sm font-semibold transition-all inline-flex items-center gap-2 group"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg bg-[#111216] hover:bg-[#171920] border border-white/[0.1] hover:border-white/[0.22] text-zinc-200 text-sm font-medium transition-colors inline-flex items-center gap-2"
              >
                <Github className="w-4 h-4 text-zinc-400" />
                <span>GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg bg-[#111216] hover:bg-[#171920] border border-white/[0.1] hover:border-white/[0.22] text-zinc-200 text-sm font-medium transition-colors inline-flex items-center gap-2"
              >
                <Linkedin className="w-4 h-4 text-sky-400" />
                <span>LinkedIn</span>
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="px-4 py-2.5 rounded-lg bg-[#111216] hover:bg-[#171920] border border-white/[0.1] hover:border-white/[0.22] text-zinc-200 text-sm font-medium transition-colors inline-flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-zinc-400" />
                <span>Resume</span>
              </button>
            </div>

            {/* Quiet Location & Academic Anchor */}
            <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-zinc-400 font-mono">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                {PERSONAL_INFO.location}
              </span>
              <span className="text-zinc-600 hidden sm:inline" aria-hidden="true">•</span>
              <span>{PERSONAL_INFO.university}</span>
              <span className="text-zinc-600 hidden sm:inline" aria-hidden="true">•</span>
              <span className="text-zinc-300">CGPA {PERSONAL_INFO.cgpa}</span>
            </div>
          </div>

          {/* Right Column: Personal Profile Frame */}
          <div className="lg:col-span-5">
            <ProfilePortrait />
          </div>
        </div>

        {/* Clean 4-Column Hardware Spec Strip */}
        <div className="mt-14 pt-8 border-t border-white/[0.07] grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Degree Focus
            </div>
            <div className="mt-1 text-sm font-medium text-zinc-100">
              B.Tech CSE (Data Science)
            </div>
            <div className="text-xs text-zinc-400">Aug 2024 — Present</div>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Core Languages
            </div>
            <div className="mt-1 text-sm font-medium text-zinc-100">
              C++, Python, Java, JavaScript
            </div>
            <div className="text-xs text-zinc-400">DSA, Systems &amp; AI Apps</div>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Flagship Live Tool
            </div>
            <div className="mt-1 text-sm font-medium text-zinc-100">
              JSON Genie (Streamlit)
            </div>
            <div className="text-xs text-zinc-400">Pydantic + Groq Llama 3.3</div>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Engineering Focus
            </div>
            <div className="mt-1 text-sm font-medium text-zinc-100">
              Software, AI &amp; Data Pipelines
            </div>
            <div className="text-xs text-zinc-400">Clean Architecture &amp; Testing</div>
          </div>
        </div>
      </div>
    </section>
  );
};
