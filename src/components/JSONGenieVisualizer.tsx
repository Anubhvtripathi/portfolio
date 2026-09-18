import React, { useState } from 'react';
import { ArrowRight, RefreshCw, CheckCircle2 } from 'lucide-react';
import type { Project } from '../types';

interface JSONGenieVisualizerProps {
  project: Project;
  onOpenDetail: () => void;
}

export const JSONGenieVisualizer: React.FC<JSONGenieVisualizerProps> = ({ project, onOpenDetail }) => {
  const samplePrompts = [
    "John is 21 years old and studies Computer Science.",
    "Dr. Sarah Connor, Senior AI Researcher at Cyberdyne Systems, email: sarah@cyberdyne.ai",
    "Order #4092 placed on 2026-09-18 by Anubhav for $149.99 with status DELIVERED"
  ];

  const sampleOutputs = [
    `{\n  "name": "John",\n  "age": 21,\n  "field": "Computer Science",\n  "validated_by": "Pydantic_v2"\n}`,
    `{\n  "name": "Dr. Sarah Connor",\n  "role": "Senior AI Researcher",\n  "organization": "Cyberdyne Systems",\n  "contact_email": "sarah@cyberdyne.ai"\n}`,
    `{\n  "order_id": 4092,\n  "date": "2026-09-18",\n  "customer": "Anubhav",\n  "amount_usd": 149.99,\n  "status": "DELIVERED"\n}`
  ];

  const [activePromptIdx, setActivePromptIdx] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleTransform = (idx: number) => {
    setIsProcessing(true);
    setActivePromptIdx(idx);
    setTimeout(() => {
      setIsProcessing(false);
    }, 600);
  };

  return (
    <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-slate-800 hover:border-cyan-500/30 transition-all space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 font-mono text-xs font-bold border border-purple-500/30">
              {project.badge}
            </span>
            <span className="font-mono text-xs text-cyan-400 font-semibold">
              // NATURAL LANGUAGE PARSING ENGINE
            </span>
          </div>
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-100">
            {project.title}
          </h3>
          <p className="font-mono text-xs text-purple-300 font-medium">
            {project.subtitle} — Python • Pydantic • Streamlit
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 hover:border-purple-400 text-slate-200 font-mono text-xs font-semibold transition-all"
          >
            [ REPOSITORY ]
          </a>
          <button
            onClick={onOpenDetail}
            className="px-4 py-2 rounded-lg bg-purple-950 border border-purple-500/50 hover:bg-purple-900 text-purple-200 font-mono text-xs font-semibold transition-all"
          >
            VIEW DETAILS
          </button>
        </div>
      </div>

      <p className="text-slate-300 text-sm leading-relaxed font-sans">
        {project.description}
      </p>

      {/* Interactive Transformation Visualizer */}
      <div className="space-y-3">
        <div className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-widest flex items-center justify-between">
          <span>// INTERACTIVE TEXT → PYDANTIC TRANSFORMATION DEMO</span>
          <span className="text-[10px] text-slate-500">SELECT INPUT SAMPLE BELOW</span>
        </div>

        {/* Input Prompts Picker */}
        <div className="flex flex-wrap gap-2 mb-4">
          {samplePrompts.map((_, pIdx) => (
            <button
              key={pIdx}
              onClick={() => handleTransform(pIdx)}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs text-left transition-all border ${
                activePromptIdx === pIdx
                  ? 'bg-purple-500/20 text-purple-200 border-purple-400 font-semibold shadow-[0_0_15px_rgba(139,92,246,0.2)]'
                  : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              Sample #{pIdx + 1}
            </button>
          ))}
        </div>

        {/* Transformation Arena */}
        <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
          
          {/* Left: Input Text */}
          <div className="md:col-span-5 bg-slate-950 rounded-xl p-4 border border-slate-800 space-y-2">
            <div className="font-mono text-[10px] text-slate-500 uppercase font-semibold flex items-center justify-between">
              <span>UNSTRUCTURED NATURAL LANGUAGE</span>
              <span className="text-purple-400">INPUT</span>
            </div>
            <div className="font-sans text-sm text-slate-200 min-h-[90px] flex items-center p-3 rounded bg-slate-900/70 border border-slate-800/80">
              "{samplePrompts[activePromptIdx]}"
            </div>
          </div>

          {/* Center: Animated Arrow / Process Indicator */}
          <div className="md:col-span-1 flex flex-col items-center justify-center py-2">
            <div className={`p-3 rounded-full bg-purple-500/20 border border-purple-400 text-purple-300 transition-all ${
              isProcessing ? 'animate-spin' : 'animate-pulse'
            }`}>
              {isProcessing ? <RefreshCw className="w-5 h-5" /> : <ArrowRight className="w-5 h-5" />}
            </div>
            <span className="font-mono text-[9px] text-purple-400 mt-1 uppercase font-bold text-center">
              {isProcessing ? 'PYDANTIC VALIDATING' : 'PYDANTIC ENGINE'}
            </span>
          </div>

          {/* Right: Output JSON */}
          <div className="md:col-span-5 bg-slate-950 rounded-xl p-4 border border-cyan-500/30 space-y-2">
            <div className="font-mono text-[10px] text-slate-500 uppercase font-semibold flex items-center justify-between">
              <span>VALIDATED STRUCTURED JSON</span>
              <span className="text-cyan-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                PYDANTIC PASSED
              </span>
            </div>
            <pre className="font-mono text-xs text-cyan-300 bg-slate-900/90 p-3 rounded border border-slate-800/80 overflow-x-auto min-h-[90px]">
              {isProcessing ? "// Parsing tokens & evaluating schema type constraints..." : sampleOutputs[activePromptIdx]}
            </pre>
          </div>

        </div>
      </div>

      {/* Architecture Pipeline Flow */}
      <div className="pt-2 border-t border-slate-800">
        <div className="font-mono text-[11px] text-slate-400 uppercase font-bold mb-3">
          // TRANSFORMATION PIPELINE FLOW
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 font-mono text-[10px] text-center">
          {project.architectureSteps.map((step, sIdx) => (
            <div key={sIdx} className="p-2 rounded bg-slate-900 border border-slate-800 text-slate-300 font-semibold">
              {sIdx + 1}. {step}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
