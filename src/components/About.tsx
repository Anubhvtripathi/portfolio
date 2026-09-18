import React from 'react';
import { UserCheck, GraduationCap, Brain } from 'lucide-react';
import { PERSONAL_INFO, TIMELINE_ITEMS } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-[#05070c] relative overflow-hidden">
      {/* Subtle grid accent */}
      <div className="absolute inset-0 bg-cyber-grid opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30">
            <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-xs font-semibold text-cyan-300 tracking-wider uppercase">
              // ENGINEERING PROFILE
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-100 tracking-tight">
            ABOUT THE <span className="text-cyan-glow">BUILDER</span>
          </h2>
          <p className="text-slate-400 text-base font-sans">
            Computer Science Engineering student with a deep interest in building AI-native application systems, data analytical workflows, and robust software architectures.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Narrative Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-cyan-500/20 shadow-[0_0_30px_rgba(0,240,255,0.5)] relative">
              <div className="scanline-effect" />
              
              <h3 className="font-display font-bold text-xl text-slate-100 mb-4 flex items-center gap-2">
                <Brain className="w-5 h-5 text-cyan-400" />
                <span>Core Engineering Philosophy</span>
              </h3>

              <div className="space-y-4 text-slate-300 text-sm leading-relaxed font-sans">
                <p>
                  I believe that true software engineering isn't just about writing syntax — it's about solving real-world problems by designing end-to-end intelligent systems.
                </p>
                <p>
                  As a <strong className="text-cyan-300 font-semibold">Computer Science Engineering student at Lovely Professional University</strong>, I dedicate my focus to:
                </p>
                <ul className="space-y-2 font-mono text-xs text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">▸</span>
                    <span>Multi-Agent AI Systems (LangGraph & LangChain)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">▸</span>
                    <span>Data Analytics & Predictive Modeling (175K+ Record Pipelines)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">▸</span>
                    <span>Algorithmic Efficiency & Data Structures in C++ / Python</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">▸</span>
                    <span>Relational Database Management & System Design</span>
                  </li>
                </ul>
              </div>

              {/* Stat badges */}
              <div className="mt-8 pt-6 border-t border-slate-800 grid grid-cols-2 gap-4">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="font-mono text-xs text-slate-400">ACADEMIC CGPA</div>
                  <div className="font-display font-bold text-2xl text-cyan-300">{PERSONAL_INFO.cgpa}</div>
                  <div className="font-mono text-[10px] text-slate-500">B.Tech CSE @ LPU</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="font-mono text-xs text-slate-400">FLAGSHIP OS</div>
                  <div className="font-display font-bold text-2xl text-purple-400">JarvisOS</div>
                  <div className="font-mono text-[10px] text-slate-500">Multi-Agent AI</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Animated Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <div className="font-mono text-xs text-cyan-400 tracking-widest uppercase mb-4 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-cyan-400" />
              <span>// ACADEMIC & MILESTONE TIMELINE</span>
            </div>

            <div className="relative pl-6 sm:pl-8 border-l-2 border-cyan-500/30 space-y-8">
              {TIMELINE_ITEMS.map((item, idx) => (
                <div
                  key={idx}
                  className="relative group transition-all duration-300"
                >
                  {/* Timeline node dot */}
                  <div className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 ${
                    item.isMain
                      ? 'bg-cyan-400 border-slate-950 ring-4 ring-cyan-500/30 animate-pulse'
                      : 'bg-slate-900 border-cyan-400 group-hover:bg-cyan-400'
                  }`} />

                  {/* Card content */}
                  <div className={`glass-panel p-5 rounded-xl border transition-all duration-300 ${
                    item.isMain
                      ? 'border-cyan-400/40 bg-slate-900/90 shadow-[0_0_20px_rgba(0,240,255,0.15)]'
                      : 'border-slate-800 hover:border-cyan-500/40'
                  }`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-xs font-bold text-cyan-400 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
                        {item.period}
                      </span>
                      {item.score && (
                        <span className="font-mono text-xs font-semibold text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                          {item.score}
                        </span>
                      )}
                    </div>

                    <h4 className="font-display font-bold text-lg text-slate-100 mt-1">
                      {item.title}
                    </h4>
                    
                    <div className="font-sans text-xs text-cyan-300/80 mb-2 font-medium">
                      {item.institution}
                    </div>

                    {item.details && (
                      <p className="font-sans text-xs text-slate-400 leading-relaxed">
                        {item.details}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
