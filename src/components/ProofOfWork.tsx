import React from 'react';
import { FolderGit2, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import { Github } from './Icons';

export const ProofOfWork: React.FC = () => {
  return (
    <section id="proof-of-work" className="py-20 bg-[#05070c] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30">
            <Github className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-xs font-semibold text-cyan-300 tracking-wider uppercase">
              // OPEN SOURCE CODE REPOSITORIES
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-100 tracking-tight">
            PROOF OF <span className="text-cyan-glow">WORK</span>
          </h2>
          <p className="text-slate-400 text-base font-sans">
            Direct access to source code repositories, modular architectural implementations, and project documentation on GitHub.
          </p>
        </div>

        {/* GitHub Banner Card */}
        <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-cyan-400/40 relative max-w-5xl mx-auto space-y-8">
          
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-slate-800 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-slate-900 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                <Github className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-2xl text-slate-100">
                  {PERSONAL_INFO.githubHandle}
                </h3>
                <div className="font-mono text-xs text-cyan-300 font-semibold">
                  GitHub Profile • Public Repositories & Systems Code
                </div>
              </div>
            </div>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-slate-950 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(0,240,255,0.3)]"
              data-cursor="GITHUB"
            >
              <span>[ VISIT GITHUB PROFILE ]</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Repositories Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {PROJECTS.map((repo, rIdx) => (
              <a
                key={rIdx}
                href={repo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-400/50 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <FolderGit2 className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                    <span className="font-mono text-[10px] text-slate-500 uppercase">PUBLIC REPO</span>
                  </div>
                  <h4 className="font-display font-bold text-lg text-slate-100 group-hover:text-cyan-300 transition-colors">
                    {repo.title}
                  </h4>
                  <p className="font-sans text-xs text-slate-400 mt-1 line-clamp-2">
                    {repo.subtitle}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-900 font-mono text-[10px] text-cyan-400 flex items-center justify-between">
                  <span>PYTHON / C++</span>
                  <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    VIEW CODE →
                  </span>
                </div>
              </a>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
