import React, { useState, useEffect } from 'react';
import { Terminal } from 'lucide-react';
import type { Project } from '../types';

interface JarvisOSArchitectureProps {
  project: Project;
  onOpenDetail: () => void;
}

export const JarvisOSArchitecture: React.FC<JarvisOSArchitectureProps> = ({ project, onOpenDetail }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [traceIndex, setTraceIndex] = useState(0);

  // Cycle active architecture node highlight
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 6);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  // Progressive terminal trace lines reveal
  useEffect(() => {
    if (!project.systemTrace) return;
    const timer = setInterval(() => {
      setTraceIndex((prev) => (prev < project.systemTrace!.length ? prev + 1 : prev));
    }, 900);
    return () => clearInterval(timer);
  }, [project.systemTrace]);

  const agentNodes = [
    { name: 'Planning Agent', desc: 'Decomposes complex requests into DAG sub-goals', color: '#00f0ff' },
    { name: 'Reasoning Agent', desc: 'LLM logical context evaluation & decision loop', color: '#8b5cf6' },
    { name: 'Coding Agent', desc: 'Generates & executes Python / Shell automation scripts', color: '#38bdf8' },
    { name: 'File Management Agent', desc: 'Handles disk operations, search & OCR text extraction', color: '#10b981' }
  ];

  return (
    <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-cyan-400/40 relative overflow-hidden space-y-8">
      {/* Background radial glow */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold border border-cyan-400/50 shadow-[0_0_15px_rgba(0,240,255,0.3)]">
              {project.badge}
            </span>
            <span className="font-mono text-xs text-purple-400 font-semibold">
              // MULTI-AGENT SYSTEM ARCHITECTURE
            </span>
          </div>
          <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-100 tracking-tight">
            {project.title}
          </h3>
          <p className="font-mono text-xs text-cyan-300 font-medium">
            {project.subtitle} — Python • LangGraph • Multi-Agent Graph
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-400 text-slate-200 font-mono text-xs font-semibold flex items-center gap-2 transition-all"
            data-cursor="GITHUB"
          >
            <span>[ REPOSITORY ]</span>
          </a>
          <button
            onClick={onOpenDetail}
            className="px-5 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-slate-950 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:scale-105 active:scale-95 transition-all"
            data-cursor="DEEP DIVE"
          >
            <span>FULL ARCHITECTURE</span>
          </button>
        </div>
      </div>

      {/* Description */}
      <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans max-w-4xl">
        {project.fullDescription}
      </p>

      {/* Interactive Multi-Agent Architecture Graph */}
      <div className="space-y-4">
        <div className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-widest flex items-center justify-between">
          <span>// LIVE AGENT ORCHESTRATION PIPELINE</span>
          <span className="text-[10px] text-slate-500">CYCLE STATE: #{activeStep + 1} / 6</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-3 relative">
          {project.architectureSteps.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <div
                key={idx}
                className={`p-3 rounded-xl border font-mono text-xs text-center transition-all duration-300 flex flex-col items-center justify-center min-h-[90px] relative ${
                  isActive
                    ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200 shadow-[0_0_20px_rgba(0,240,255,0.4)] scale-105 z-10'
                    : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="text-[10px] text-slate-500 mb-1 font-semibold">STAGE 0{idx + 1}</div>
                <div className="font-bold text-[11px] leading-tight text-slate-200">{step}</div>
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping absolute top-2 right-2" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Sub-Agents Grid & Peripheral Subsystems */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Left: 4 Specialized Agents */}
        <div className="md:col-span-7 space-y-3">
          <div className="font-mono text-xs text-purple-400 font-bold uppercase tracking-widest">
            // SPECIALIZED SUB-AGENTS (LangGraph Nodes)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {agentNodes.map((agent, aIdx) => (
              <div
                key={aIdx}
                className="p-3.5 rounded-xl glass-panel border border-slate-800 hover:border-purple-500/40 transition-all"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className="w-2 h-2 rounded-full animate-pulse"
                    style={{ backgroundColor: agent.color }}
                  />
                  <span className="font-display font-bold text-xs text-slate-100">
                    {agent.name}
                  </span>
                </div>
                <p className="font-sans text-[11px] text-slate-400 leading-tight">
                  {agent.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Subsystems pills */}
          <div className="pt-2 flex flex-wrap gap-2">
            {['Persistent Memory', 'Semantic Search', 'OCR Parsing', 'Web Automation', 'Task Scheduling'].map((sub, sIdx) => (
              <span
                key={sIdx}
                className="px-2.5 py-1 rounded-md bg-purple-950/40 text-purple-300 border border-purple-500/30 font-mono text-[10px] font-semibold"
              >
                ⚡ {sub}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Live System Trace Terminal */}
        <div className="md:col-span-5 space-y-2">
          <div className="flex items-center justify-between font-mono text-xs text-cyan-400 font-bold uppercase tracking-widest">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" />
              SYSTEM TRACE LOG
            </span>
            <button
              onClick={() => setTraceIndex(0)}
              className="text-[10px] text-slate-500 hover:text-cyan-300 underline"
            >
              REPLAY TRACE
            </button>
          </div>

          <div className="bg-slate-950 rounded-xl p-4 border border-cyan-500/30 font-mono text-[11px] space-y-2 min-h-[210px] shadow-inner">
            <div className="flex items-center justify-between text-[10px] text-slate-500 pb-2 border-b border-slate-900">
              <span>jarvisos@kernel:~# systemctl status jarvis</span>
              <span className="text-emerald-400">ONLINE</span>
            </div>

            {project.systemTrace?.slice(0, traceIndex).map((line, lIdx) => (
              <div key={lIdx} className="flex items-start gap-2 text-cyan-300 animate-fadeIn">
                <span className="text-slate-600 font-bold">&gt;</span>
                <span>{line}</span>
              </div>
            ))}

            {traceIndex < (project.systemTrace?.length || 0) && (
              <div className="flex items-center gap-2 text-slate-500 italic text-[10px]">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                <span>Executing agent graph initialization step...</span>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
