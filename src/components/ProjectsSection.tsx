import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, ExternalLink, Lock } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { Project } from '../types';
import { handleSpotlightMove, useReveal } from '../hooks/useReveal';
import { Github } from './Icons';
import { JSONGeniePreview } from './JSONGeniePreview';
import { DisasterScopePreview, JarvisTopologyPreview, TrafficPreview } from './ProjectPreviews';
import { ProjectDetailModal } from './ProjectDetailModal';

type FilterType = 'all' | 'ai' | 'data';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<FilterType>('all');
  const { ref, visible } = useReveal();

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'ai') return p.category === 'ai' || p.category === 'systems';
    return p.category === 'datascience' || p.category === 'analytics';
  });

  const renderPreview = (type: Project['previewType']) => {
    switch (type) {
      case 'jsongenie':
        return <JSONGeniePreview />;
      case 'traffic':
        return <TrafficPreview />;
      case 'disasterscope':
        return <DisasterScopePreview />;
      case 'jarvis':
        return <JarvisTopologyPreview />;
    }
  };

  return (
    <section
      id="projects"
      ref={ref}
      className={`py-20 sm:py-24 border-b border-white/[0.07] reveal-base ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-wider text-sky-400">
              01 / Selected Engineering Work
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-50">
              Projects &amp; Case Studies
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Practical software tools, data science investigations, and BI dashboards built with explicit schemas, clean separation of concerns, and verifiable repositories.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="inline-flex p-1 rounded-lg bg-[#111216] border border-white/[0.08] self-start">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'ai', label: 'AI & Software' },
              { id: 'data', label: 'Data & BI' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as FilterType)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  filter === tab.id
                    ? 'bg-white/[0.09] text-zinc-100'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Case Study Cards */}
        <div className="space-y-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onMouseMove={handleSpotlightMove}
              className="panel-surface spotlight-card rounded-2xl p-6 sm:p-8 space-y-7"
            >
              {/* Header Row */}
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 pb-6 border-b border-white/[0.07]">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs text-zinc-500">{project.index}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-sky-300">
                      {project.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-zinc-50">
                    {project.title}
                  </h3>

                  <p className="text-sm text-zinc-400">{project.subtitle}</p>
                </div>

                {/* Action Links */}
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-lg bg-[#171920] hover:bg-white/[0.08] border border-white/[0.1] text-zinc-200 text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <span className="px-3 py-2 rounded-lg bg-[#09090b] border border-white/[0.08] font-mono text-[11px] text-zinc-400 inline-flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5" />
                      Local / Private
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="px-3.5 py-2 rounded-lg border border-white/[0.1] hover:border-sky-400/50 text-zinc-200 hover:text-sky-300 text-xs font-medium inline-flex items-center gap-1 transition-colors"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Overview + Problem + Highlights */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 space-y-5">
                  <div className="space-y-1.5">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Overview
                    </div>
                    <p className="text-sm text-zinc-300 leading-relaxed">{project.description}</p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Problem Solved
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed">{project.problemSolved}</p>
                  </div>

                  {/* Key Metrics Strip */}
                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="p-2.5 rounded-lg bg-[#09090b] border border-white/[0.07]"
                      >
                        <div className="font-mono text-[10px] uppercase text-zinc-500">{m.label}</div>
                        <div className="mt-0.5 text-xs font-semibold text-zinc-100 truncate">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right: Important Features & Tech Stack */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="space-y-2">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Key Capabilities
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {project.keyFeatures.slice(0, 4).map((feat) => (
                        <li
                          key={feat}
                          className="p-2.5 rounded-lg bg-[#09090b] border border-white/[0.06] flex items-start gap-2 text-xs text-zinc-300 leading-snug"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] font-mono text-[11px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interactive Preview Component */}
              {renderPreview(project.previewType)}
            </article>
          ))}
        </div>
      </div>

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
};
