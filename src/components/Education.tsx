import React from 'react';
import { GraduationCap } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 bg-[#05070c] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30">
            <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-xs font-semibold text-cyan-300 tracking-wider uppercase">
              // ACADEMIC CREDENTIALS
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-100 tracking-tight">
            EDUCATION & <span className="text-cyan-glow">BACKGROUND</span>
          </h2>
          <p className="text-slate-400 text-base font-sans">
            Formal Computer Science & Engineering degree coursework combined with rigorous baseline secondary academics.
          </p>
        </div>

        {/* Education Timeline Cards */}
        <div className="max-w-4xl mx-auto space-y-6">
          
          {/* Main Card: B.Tech CSE */}
          <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-cyan-400/50 relative shadow-[0_0_30px_rgba(0,240,255,0.15)]">
            <div className="scanline-effect" />
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold border border-cyan-400/40">
                  DEGREE IN PROGRESS (AUG 2024 — PRESENT)
                </span>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-100 mt-2">
                  {PERSONAL_INFO.degree}
                </h3>
                <div className="font-mono text-sm text-cyan-300 font-semibold">
                  {PERSONAL_INFO.university}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-cyan-950/60 border border-cyan-500/40 text-center">
                <div className="font-mono text-[10px] text-slate-400 uppercase font-semibold">CUMULATIVE CGPA</div>
                <div className="font-display font-extrabold text-3xl text-cyan-300">{PERSONAL_INFO.cgpa}</div>
                <div className="font-mono text-[9px] text-emerald-400 font-bold">VERIFIED SCORE</div>
              </div>
            </div>

            <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
              Comprehensive undergraduate engineering curriculum focusing on Object-Oriented Programming, Data Structures & Algorithms, Operating Systems, Database Management Systems, Computer Networks, and Artificial Intelligence.
            </p>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
              {['Data Structures & Algorithms', 'Operating Systems', 'DBMS', 'Computer Networks', 'OOPs', 'Python', 'C++'].map((sub, sIdx) => (
                <span key={sIdx} className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 font-mono text-[11px] text-slate-300">
                  ✓ {sub}
                </span>
              ))}
            </div>
          </div>

          {/* Secondary Grid: Intermediate & Matriculation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Intermediate */}
            <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-purple-400 font-bold">2024</span>
                <span className="font-mono text-xs text-purple-300 font-bold px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/20">
                  73% SCORE
                </span>
              </div>
              <h4 className="font-display font-bold text-lg text-slate-100">
                Intermediate (12th Grade)
              </h4>
              <div className="font-sans text-xs text-slate-400">
                Senior Secondary Schooling — Physics, Chemistry, Mathematics (PCM) focus.
              </div>
            </div>

            {/* Matriculation */}
            <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-cyan-400 font-bold">2021</span>
                <span className="font-mono text-xs text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                  82% SCORE
                </span>
              </div>
              <h4 className="font-display font-bold text-lg text-slate-100">
                Matriculation (10th Grade)
              </h4>
              <div className="font-sans text-xs text-slate-400">
                Secondary Board Education — Strong foundational mathematics & science results.
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
