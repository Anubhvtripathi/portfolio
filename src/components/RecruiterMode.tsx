import React, { useEffect } from 'react';
import { ExternalLink, FileText, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_ITEMS,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

interface RecruiterModeProps {
  onExit: () => void;
  onOpenResume: () => void;
}

export const RecruiterMode: React.FC<RecruiterModeProps> = ({ onExit, onOpenResume }) => {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onExit();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onExit]);

  const currentEdu = EDUCATION_ITEMS[0];

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 pt-24 pb-16 px-4 sm:px-6 lg:px-8 animate-fadeIn">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Top Brief Header */}
        <div className="panel-surface rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 border-sky-400/30">
          <div>
            <div className="font-mono text-xs text-sky-400 uppercase tracking-wider">
              10-Second Recruiter Brief
            </div>
            <div className="text-xs text-zinc-400 mt-0.5">
              Condensed single-screen overview of education, shipped projects, and core skills.
            </div>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="px-3.5 py-2 rounded-lg bg-[#171920] border border-white/[0.12] hover:border-white/[0.24] text-xs font-medium text-zinc-200 inline-flex items-center gap-1.5 transition-colors"
          >
            <X className="w-4 h-4" />
            <span>Back to Full Portfolio</span>
          </button>
        </div>

        {/* Identity Card */}
        <div className="panel-surface rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-zinc-50">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-sm text-sky-400 mt-1">{PERSONAL_INFO.title}</p>
            </div>

            <button
              type="button"
              onClick={onOpenResume}
              className="px-4 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View / Download Resume</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-[#09090b] border border-white/[0.07]">
              <div className="font-mono text-[10px] uppercase text-zinc-500">Education</div>
              <div className="mt-1 font-medium text-zinc-100">{currentEdu.specialization}</div>
              <div className="text-zinc-400">{currentEdu.institution}</div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#09090b] border border-white/[0.07]">
              <div className="font-mono text-[10px] uppercase text-zinc-500">CGPA &amp; Period</div>
              <div className="mt-1 font-semibold text-zinc-100">{currentEdu.score}</div>
              <div className="text-zinc-400">{currentEdu.period}</div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#09090b] border border-white/[0.07]">
              <div className="font-mono text-[10px] uppercase text-zinc-500">Contact</div>
              <div className="mt-1 font-medium text-sky-300 truncate">{PERSONAL_INFO.email}</div>
              <div className="text-zinc-400">{PERSONAL_INFO.phone}</div>
            </div>
          </div>
        </div>

        {/* Projects */}
        <div className="space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
            Selected Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PROJECTS.map((proj) => (
              <div
                key={proj.id}
                className="panel-surface rounded-2xl p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="font-mono text-[11px] text-sky-400">{proj.badge}</div>
                  <h3 className="font-display text-lg font-semibold text-zinc-100">{proj.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{proj.description}</p>
                </div>

                <div className="pt-3 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="text-zinc-400">{proj.techStack.slice(0, 3).join(' · ')}</span>
                  <div className="flex items-center gap-3">
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-300 hover:underline inline-flex items-center gap-1"
                      >
                        Live <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sky-300 hover:underline inline-flex items-center gap-1"
                      >
                        Repo <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Matrix */}
        <div className="panel-surface rounded-2xl p-6 space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.id} className="p-3.5 rounded-xl bg-[#09090b] border border-white/[0.07]">
                <div className="text-xs font-semibold text-zinc-100 mb-2">{cat.category}</div>
                <div className="text-xs text-zinc-400 leading-relaxed">
                  {cat.skills.map((s) => s.name).join(' · ')}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="panel-surface rounded-2xl p-6 space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
            Certifications &amp; Training
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            {CERTIFICATIONS.map((c) => (
              <div
                key={c.title}
                className="p-3 rounded-lg bg-[#09090b] border border-white/[0.07] flex items-center justify-between gap-2"
              >
                <span className="text-zinc-200">{c.title}</span>
                <span className="font-mono text-zinc-500 shrink-0">{c.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
