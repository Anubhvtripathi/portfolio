import React, { useState } from 'react';
import { Search, GitFork, Layers, Code2, CheckCircle2, Zap } from 'lucide-react';
import { PROBLEM_SOLVING_PIPELINE } from '../data/portfolioData';

export const HowIThink: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<string>('understand');

  const getIcon = (name: string) => {
    switch (name) {
      case 'Search': return Search;
      case 'GitFork': return GitFork;
      case 'Layers': return Layers;
      case 'Code2': return Code2;
      case 'CheckCircle2': return CheckCircle2;
      case 'Zap': return Zap;
      default: return Code2;
    }
  };

  return (
    <section id="how-i-think" className="py-20 bg-[#080c16] relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-cyber-grid opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-xs font-semibold text-cyan-300 tracking-wider uppercase">
              // ENGINEERING MINDSET & METHODOLOGY
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-100 tracking-tight">
            HOW I <span className="text-cyan-glow">APPROACH PROBLEMS</span>
          </h2>
          <p className="text-slate-400 text-base font-sans">
            A structured 6-stage engineering pipeline designed to translate high ambiguity into high-reliability software systems.
          </p>
        </div>

        {/* Interactive Pipeline Bar */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
          {PROBLEM_SOLVING_PIPELINE.map((stage) => {
            const IconComp = getIcon(stage.iconName);
            const isActive = activeStageId === stage.id;
            return (
              <button
                key={stage.id}
                onClick={() => setActiveStageId(stage.id)}
                onMouseEnter={() => setActiveStageId(stage.id)}
                className={`p-4 rounded-2xl border text-left transition-all duration-300 relative group flex flex-col justify-between min-h-[140px] ${
                  isActive
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-[0_0_25px_rgba(0,240,255,0.3)] -translate-y-1'
                    : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
                data-cursor={stage.title}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs font-bold text-cyan-400">
                      STAGE {stage.step}
                    </span>
                    <IconComp className={`w-4 h-4 ${isActive ? 'text-cyan-300 animate-pulse' : 'text-slate-500'}`} />
                  </div>
                  <h3 className="font-display font-bold text-sm tracking-wider text-slate-100">
                    {stage.title}
                  </h3>
                </div>

                <div className="font-mono text-[10px] text-slate-500 line-clamp-1">
                  {stage.quote}
                </div>

                {isActive && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-cyan-400 rounded-t-full shadow-[0_0_10px_#00f0ff]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Stage Deep Dive Card */}
        {(() => {
          const currentStage = PROBLEM_SOLVING_PIPELINE.find((s) => s.id === activeStageId)!;
          const IconComp = getIcon(currentStage.iconName);
          return (
            <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-cyan-400/40 relative overflow-hidden animate-fadeIn">
              <div className="scanline-effect" />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                
                <div className="lg:col-span-4 flex items-center gap-4 border-b lg:border-b-0 lg:border-r border-slate-800 pb-6 lg:pb-0 lg:pr-6">
                  <div className="p-4 rounded-2xl bg-cyan-500/20 border border-cyan-400 text-cyan-300 shadow-[0_0_20px_rgba(0,240,255,0.3)]">
                    <IconComp className="w-8 h-8" />
                  </div>
                  <div>
                    <div className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-wider">
                      STAGE {currentStage.step} EXECUTION
                    </div>
                    <h3 className="font-display font-extrabold text-2xl text-slate-100">
                      {currentStage.title}
                    </h3>
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-3">
                  <blockquote className="font-mono text-base text-cyan-300 font-semibold italic border-l-2 border-cyan-400 pl-4 py-1">
                    "{currentStage.quote}"
                  </blockquote>
                  <p className="font-sans text-sm sm:text-base text-slate-300 leading-relaxed">
                    {currentStage.details}
                  </p>
                </div>

              </div>
            </div>
          );
        })()}

      </div>
    </section>
  );
};
