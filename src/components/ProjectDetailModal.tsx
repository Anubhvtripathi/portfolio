import React, { useEffect } from 'react';
import { CheckCircle2, ExternalLink, Lock, X } from 'lucide-react';
import type { Project } from '../types';
import { Github } from './Icons';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm overflow-y-auto animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-[#111216] border border-white/[0.12] rounded-2xl p-6 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.8)] max-h-[90vh] overflow-y-auto space-y-7 my-auto"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="space-y-1.5">
            <div className="font-mono text-xs text-sky-400">{project.badge}</div>
            <h2 id="project-modal-title" className="font-display text-2xl sm:text-3xl font-bold text-zinc-50">
              {project.title}
            </h2>
            <p className="text-sm text-zinc-400">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-2 rounded-lg bg-[#171920] border border-white/[0.1] text-zinc-400 hover:text-zinc-100 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Overview */}
        <div className="space-y-2">
          <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            Overview
          </h3>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            {project.fullDescription}
          </p>
        </div>

        {/* Problem & Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#09090b] border border-white/[0.08] space-y-1.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
              Problem Being Solved
            </h4>
            <p className="text-sm text-zinc-300 leading-relaxed">{project.problemSolved}</p>
          </div>

          <div className="p-4 rounded-xl bg-[#09090b] border border-white/[0.08] space-y-1.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
              Engineering Approach
            </h4>
            <p className="text-sm text-zinc-300 leading-relaxed">{project.engineeringApproach}</p>
          </div>
        </div>

        {/* Pipeline Flow */}
        <div className="space-y-2.5">
          <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            Architecture Flow
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
            {project.architectureSteps.map((step, idx) => (
              <div
                key={step}
                className="p-3 rounded-lg bg-[#09090b] border border-white/[0.08] text-left sm:text-center"
              >
                <div className="font-mono text-[10px] text-sky-400">0{idx + 1}</div>
                <div className="mt-1 text-xs font-medium text-zinc-200 leading-snug">{step}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <div className="space-y-2.5">
          <h3 className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            Important Features
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {project.keyFeatures.map((feature) => (
              <li
                key={feature}
                className="p-3 rounded-lg bg-[#09090b] border border-white/[0.07] flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Key Takeaway & Tech */}
        <div className="p-4 rounded-xl bg-[#09090b] border border-white/[0.08] space-y-2">
          <h4 className="font-mono text-[11px] uppercase tracking-wider text-sky-400">
            Engineering Reflection
          </h4>
          <p className="text-sm text-zinc-300 leading-relaxed">{project.learnings}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] font-mono text-xs text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <span>Open Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-[#171920] hover:bg-white/[0.08] border border-white/[0.12] text-zinc-100 text-xs font-medium inline-flex items-center gap-2 transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Source on GitHub</span>
              </a>
            ) : (
              <span className="px-3 py-2 rounded-lg bg-[#09090b] border border-white/[0.08] text-xs font-mono text-zinc-400 inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" />
                Private / Local Build
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-white/[0.1] text-xs font-medium text-zinc-300 hover:text-white transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
