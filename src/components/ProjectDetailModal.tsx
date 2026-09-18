import React from 'react';
import { X, Cpu, CheckCircle2, AlertTriangle, Lightbulb, Layers } from 'lucide-react';
import type { Project } from '../types';
import { Github } from './Icons';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/80 backdrop-blur-xl animate-fadeIn">
      {/* Modal Card */}
      <div className="relative w-full max-w-4xl bg-[#090d16] border border-cyan-500/30 rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(0,240,255,0.2)] max-h-[90vh] overflow-y-auto text-left space-y-8 my-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-900 border border-slate-700 text-slate-400 hover:text-cyan-300 hover:border-cyan-400 transition-all"
          data-cursor="CLOSE"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-3 border-b border-slate-800 pb-6 pr-10">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold border border-cyan-400/40">
              {project.badge}
            </span>
            <span className="font-mono text-xs text-purple-400 font-semibold">
              // IMMERSIVE PROJECT DEEP DIVE
            </span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-100 tracking-tight">
            {project.title}
          </h2>

          <p className="font-mono text-sm text-cyan-300 font-medium">
            {project.subtitle}
          </p>
        </div>

        {/* Overview */}
        <div className="space-y-3">
          <h3 className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-widest flex items-center gap-2">
            <Cpu className="w-4 h-4" />
            PROJECT OVERVIEW
          </h3>
          <p className="font-sans text-slate-300 text-sm sm:text-base leading-relaxed">
            {project.fullDescription}
          </p>
        </div>

        {/* Grid: Problem & Approach */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-2xl glass-panel border border-slate-800 space-y-2">
            <h4 className="font-display font-bold text-base text-purple-300 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-purple-400" />
              PROBLEM STATEMENT
            </h4>
            <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed">
              {project.problemSolved}
            </p>
          </div>

          <div className="p-5 rounded-2xl glass-panel border border-slate-800 space-y-2">
            <h4 className="font-display font-bold text-base text-cyan-300 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-cyan-400" />
              ENGINEERING APPROACH
            </h4>
            <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed">
              Designed with strict modular boundaries, decoupled sub-agents/pipelines, type validation, and clean interface abstraction to ensure system predictability.
            </p>
          </div>
        </div>

        {/* Architecture Steps */}
        <div className="space-y-3">
          <h3 className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-widest flex items-center gap-2">
            <Layers className="w-4 h-4" />
            SYSTEM ARCHITECTURE PIPELINE
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-6 gap-2">
            {project.architectureSteps.map((step, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center font-mono text-xs">
                <div className="text-[10px] text-cyan-400 font-bold mb-1">0{idx + 1}</div>
                <div className="text-slate-200 text-[11px] font-semibold leading-tight">{step}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Pills */}
        <div className="space-y-3">
          <h3 className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-widest">
            // TECH STACK & LIBRARIES
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-lg bg-slate-900 border border-cyan-500/30 text-cyan-300 font-mono text-xs font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Key Features List */}
        <div className="space-y-3">
          <h3 className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-widest">
            // KEY TECHNICAL FEATURES
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {project.keyFeatures.map((feat, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="font-sans text-xs text-slate-300">{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* What I Learned */}
        <div className="p-5 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 space-y-2">
          <h4 className="font-display font-bold text-sm text-cyan-300 uppercase tracking-wider">
            WHAT I LEARNED AS A BUILDER
          </h4>
          <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed">
            Building {project.title} deepened my understanding of system integration, multi-agent context management, edge case handling, and optimizing Python workflows for high reliability.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-slate-950 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 hover:scale-105 transition-all shadow-[0_0_20px_rgba(0,240,255,0.4)]"
            data-cursor="GITHUB"
          >
            <Github className="w-4 h-4" />
            <span>VIEW ON GITHUB</span>
          </a>

          <button
            onClick={onClose}
            className="px-6 py-3 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 font-mono text-xs font-semibold hover:border-slate-500 transition-all"
          >
            CLOSE WINDOW
          </button>
        </div>

      </div>
    </div>
  );
};
