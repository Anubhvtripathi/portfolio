import React from 'react';
import { Award, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-20 bg-[#080b15] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30">
            <Award className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-xs font-semibold text-cyan-300 tracking-wider uppercase">
              // CREDENTIALS & SPECIALIZED TRAINING
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-100 tracking-tight">
            TRAINING & <span className="text-cyan-glow">CERTIFICATIONS</span>
          </h2>
          <p className="text-slate-400 text-base font-sans">
            Formal technical certifications and intensive launchpad training programs verified by Infosys, Neo Colab, and Lovely Professional University.
          </p>
        </div>

        {/* Floating Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTIFICATIONS.map((item, idx) => {
            const isTraining = item.type === 'training';
            return (
              <div
                key={idx}
                className={`glass-panel rounded-3xl p-6 border transition-all duration-300 relative group flex flex-col justify-between ${
                  isTraining
                    ? 'border-purple-500/40 bg-purple-950/20 shadow-[0_0_25px_rgba(139,92,246,0.15)] hover:border-purple-400'
                    : 'border-slate-800 hover:border-cyan-500/40 hover:shadow-[0_0_25px_rgba(0,240,255,0.15)]'
                }`}
              >
                <div>
                  {/* Badge & Date */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase font-bold border ${
                      isTraining
                        ? 'bg-purple-500/20 text-purple-300 border-purple-400/50'
                        : 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                    }`}>
                      {isTraining ? 'SPECIALIZED TRAINING' : 'CERTIFICATION'}
                    </span>
                    <span className="font-mono text-xs text-slate-400 font-semibold">
                      {item.date}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-xl text-slate-100 mb-1 leading-snug">
                    {item.title}
                  </h3>

                  {/* Issuer */}
                  <div className="font-mono text-xs text-cyan-400 font-medium mb-4">
                    Issued by: {item.issuer}
                  </div>

                  {/* Skills Learned Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {item.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 font-mono text-[10px] text-slate-300"
                      >
                        ✓ {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Verification Badge */}
                <div className="mt-6 pt-3 border-t border-slate-800/80 font-mono text-[10px] text-slate-500 flex items-center justify-between">
                  <span>VERIFICATION CODE: INF_{idx + 104}</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    VERIFIED
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
