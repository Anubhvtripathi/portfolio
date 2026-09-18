import React from 'react';
import { Sparkles, FileText, X } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData';

interface RecruiterModeProps {
  onExit: () => void;
  onOpenResume: () => void;
}

export const RecruiterMode: React.FC<RecruiterModeProps> = ({ onExit, onOpenResume }) => {
  return (
    <div className="fixed inset-0 z-[90] bg-[#05070d] text-slate-100 overflow-y-auto pt-20 pb-16 px-4 sm:px-6 lg:px-8 font-sans animate-fadeIn">
      {/* Top Banner Notice */}
      <div className="max-w-5xl mx-auto mb-8 bg-amber-500/15 border border-amber-400/40 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-[0_0_30px_rgba(245,158,11,0.2)]">
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-amber-300 animate-pulse" />
          <div>
            <div className="font-mono text-xs font-bold text-amber-300 uppercase tracking-wider">
              RECRUITER EXECUTIVE DASHBOARD ACTIVE
            </div>
            <div className="font-sans text-xs text-amber-200/80">
              30-Second Fast-Scan Candidate Overview for Big Tech Technical Recruiters
            </div>
          </div>
        </div>

        <button
          onClick={onExit}
          className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-400 text-slate-200 font-mono text-xs font-semibold flex items-center gap-1.5 transition-all"
        >
          <X className="w-4 h-4 text-amber-400" />
          <span>EXIT TO FULL INTERACTIVE PORTFOLIO</span>
        </button>
      </div>

      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* SECTION 1: WHO I AM */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-100">
                {PERSONAL_INFO.name}
              </h1>
              <div className="font-mono text-sm text-cyan-300 font-semibold mt-1">
                {PERSONAL_INFO.role}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onOpenResume}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-mono text-xs font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:scale-105 transition-all"
              >
                <FileText className="w-4 h-4" />
                <span>DOWNLOAD RESUME</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-500 block mb-1">DEGREE / INST</span>
              <span className="text-slate-200 font-semibold">{PERSONAL_INFO.degree}</span>
              <span className="text-cyan-400 block mt-0.5">{PERSONAL_INFO.university}</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-500 block mb-1">ACADEMIC CGPA</span>
              <span className="text-emerald-400 font-bold text-lg">{PERSONAL_INFO.cgpa} / 10.0</span>
              <span className="text-slate-400 block mt-0.5">Aug 2024 — Present</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-500 block mb-1">LOCATION & CONTACT</span>
              <span className="text-slate-200 block">{PERSONAL_INFO.location}</span>
              <span className="text-cyan-300 block font-sans truncate">{PERSONAL_INFO.email}</span>
            </div>
          </div>
        </div>

        {/* SECTION 2: WHAT I BUILD */}
        <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-3">
          <h3 className="font-mono text-xs text-amber-300 font-bold uppercase tracking-widest">
            // WHAT I BUILD (CORE TECHNICAL DIRECTION)
          </h3>
          <p className="font-sans text-sm sm:text-base text-slate-300 leading-relaxed">
            {PERSONAL_INFO.bio} Focuses on modular software architecture, multi-agent AI execution graphs, Pydantic type validation, and data science analytical modeling.
          </p>
        </div>

        {/* SECTION 3: TOP PROJECTS */}
        <div className="space-y-4">
          <h3 className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-widest">
            // TOP FEATURED PROJECTS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PROJECTS.map((proj, pIdx) => (
              <div key={pIdx} className="p-5 rounded-2xl glass-panel border border-slate-800 flex flex-col justify-between space-y-3">
                <div>
                  <div className="font-mono text-[10px] text-amber-300 font-bold uppercase mb-1">{proj.badge}</div>
                  <h4 className="font-display font-bold text-lg text-slate-100">{proj.title}</h4>
                  <p className="font-sans text-xs text-slate-400 mt-1">{proj.subtitle}</p>
                  <p className="font-sans text-xs text-slate-300 mt-2 line-clamp-3">{proj.description}</p>
                </div>
                <div className="pt-3 border-t border-slate-800 font-mono text-[10px] text-cyan-400 flex items-center justify-between">
                  <span>{proj.techStack.slice(0, 3).join(' • ')}</span>
                  <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    GITHUB →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 4: TECH STACK MATRIX */}
        <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-4">
          <h3 className="font-mono text-xs text-purple-400 font-bold uppercase tracking-widest">
            // SKILLS & TECHNICAL PROFICIENCY
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {SKILL_CATEGORIES.map((cat, cIdx) => (
              <div key={cIdx} className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <div className="font-display font-bold text-sm text-slate-100 mb-2 border-b border-slate-800 pb-1">
                  {cat.category}
                </div>
                <div className="space-y-1 font-mono text-xs text-slate-300">
                  {cat.skills.map((s, sIdx) => (
                    <div key={sIdx} className="flex items-center gap-1.5">
                      <span className="text-cyan-400 text-[10px]">✓</span>
                      <span>{s.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 5: EDUCATION & CERTIFICATIONS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-2">
            <h3 className="font-mono text-xs text-emerald-400 font-bold uppercase">EDUCATION</h3>
            <div className="font-display font-bold text-base text-slate-100">{PERSONAL_INFO.degree}</div>
            <div className="font-mono text-xs text-slate-400">{PERSONAL_INFO.university} (Aug 2024 — Present)</div>
            <div className="font-mono text-xs text-emerald-300 font-bold">CGPA: {PERSONAL_INFO.cgpa}</div>
          </div>

          <div className="glass-panel rounded-3xl p-6 border border-slate-800 space-y-2">
            <h3 className="font-mono text-xs text-purple-400 font-bold uppercase">CERTIFICATIONS & TRAINING</h3>
            <div className="space-y-1 font-mono text-xs text-slate-300">
              <div>• LOAI Launchpad: LLMs & Agentic AI (LPU)</div>
              <div>• Infosys Springboard: Programming Using C++</div>
              <div>• Infosys Springboard: Database Management System</div>
              <div>• Neo Colab: Data Structures & Algorithms</div>
            </div>
          </div>
        </div>

        {/* SECTION 6: CONTACT & LINKS */}
        <div className="glass-panel rounded-3xl p-6 border border-cyan-500/30 text-center space-y-4">
          <h3 className="font-display font-bold text-xl text-slate-100">
            CONTACT ANUBHAV TRIPATHI
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-4 font-mono text-xs">
            <a href={`mailto:${PERSONAL_INFO.email}`} className="px-4 py-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-400">
              {PERSONAL_INFO.email}
            </a>
            <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-xl bg-slate-900 text-slate-200 border border-slate-700">
              GitHub Profile
            </a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-xl bg-purple-950 text-purple-300 border border-purple-500/40">
              LinkedIn Profile
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
