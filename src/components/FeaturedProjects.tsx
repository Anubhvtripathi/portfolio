import React, { useState } from 'react';
import { FolderGit2 } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { Project } from '../types';
import { JarvisOSArchitecture } from './JarvisOSArchitecture';
import { JSONGenieVisualizer } from './JSONGenieVisualizer';
import { TrafficIncidentDashboard } from './TrafficIncidentDashboard';
import { ProjectDetailModal } from './ProjectDetailModal';

export const FeaturedProjects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const jarvisProject = PROJECTS.find((p) => p.id === 'jarvisos')!;
  const jsonGenieProject = PROJECTS.find((p) => p.id === 'json-genie')!;
  const trafficProject = PROJECTS.find((p) => p.id === 'traffic-incident-analysis')!;

  return (
    <section id="projects" className="py-24 bg-[#060911] relative overflow-hidden">
      {/* Background spotlights */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30">
            <FolderGit2 className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-xs font-semibold text-cyan-300 tracking-wider uppercase">
              // PRODUCTION SYSTEMS & SHOWCASES
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-100 tracking-tight">
            FEATURED <span className="text-cyan-glow">PROJECTS</span>
          </h2>
          <p className="text-slate-400 text-base font-sans">
            Treating projects like real software products — complete with architecture diagrams, state orchestration, validation schemas, and empirical metrics.
          </p>
        </div>

        {/* PROJECT 1: JARVISOS (HERO FLAGSHIP) */}
        <JarvisOSArchitecture
          project={jarvisProject}
          onOpenDetail={() => setSelectedProject(jarvisProject)}
        />

        {/* GRID FOR PROJECT 2 & PROJECT 3 */}
        <div className="grid grid-cols-1 gap-12">
          {/* JSON GENIE */}
          <JSONGenieVisualizer
            project={jsonGenieProject}
            onOpenDetail={() => setSelectedProject(jsonGenieProject)}
          />

          {/* TRAFFIC INCIDENT ANALYSIS */}
          <TrafficIncidentDashboard
            project={trafficProject}
            onOpenDetail={() => setSelectedProject(trafficProject)}
          />
        </div>

      </div>

      {/* Immersive Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
