import React, { useState } from 'react';
import { Terminal, Play, CheckCircle2, Copy } from 'lucide-react';
import { DSA_CATEGORIES, CODE_SNIPPET } from '../data/portfolioData';

export const ProblemSolving: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [selectedCategoryIdx, setSelectedCategoryIdx] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [runOutput, setRunOutput] = useState<string[]>([]);

  const handleCopy = () => {
    navigator.clipboard.writeText(CODE_SNIPPET);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunCode = () => {
    setIsRunning(true);
    setRunOutput([]);
    const logs = [
      "Compiling solution with g++ -std=c++17 -O3 main.cpp...",
      "[SYSTEM TRACE] Starting Agent Execution Graph from: Orchestrator",
      " -> Delegating sub-task to agent: PlanningAgent",
      " -> Delegating sub-task to agent: ReasoningAgent",
      " -> Delegating sub-task to agent: FileManagementAgent",
      "[SUCCESS] Graph traversal complete. Memory overhead: < 1.2 MB. Execution Time: 0.04ms"
    ];

    logs.forEach((log, index) => {
      setTimeout(() => {
        setRunOutput((prev) => [...prev, log]);
        if (index === logs.length - 1) setIsRunning(false);
      }, (index + 1) * 450);
    });
  };

  return (
    <section id="problem-solving" className="py-20 bg-[#05070c] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30">
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-xs font-semibold text-cyan-300 tracking-wider uppercase">
              // DATA STRUCTURES & ALGORITHMIC CORE
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-100 tracking-tight">
            PROBLEM <span className="text-cyan-glow">SOLVING</span>
          </h2>
          <p className="text-slate-400 text-base font-sans">
            Rigorous algorithmic foundations in C++ & Python across core computer science data structures and complexity bounds.
          </p>
        </div>

        {/* Two Column Layout: Algorithm Categories & Code Terminal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Algorithm Categories */}
          <div className="lg:col-span-5 space-y-4">
            <div className="font-mono text-xs text-cyan-400 font-bold uppercase tracking-widest flex items-center justify-between">
              <span>// ALGORITHMIC DOMAINS & COMPLEXITY</span>
              <span className="text-slate-500 text-[10px]">C++ / PYTHON</span>
            </div>

            <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
              {DSA_CATEGORIES.map((cat, idx) => {
                const isSelected = selectedCategoryIdx === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedCategoryIdx(idx)}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all duration-200 ${
                      isSelected
                        ? 'bg-cyan-500/15 border-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.2)]'
                        : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                    }`}
                    data-cursor={cat.name}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-display font-bold text-sm text-slate-100">
                        {cat.name}
                      </h4>
                      <span className="font-mono text-[10px] font-semibold text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                        {cat.timeComplexity}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-slate-400">
                      {cat.topic}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Code Editor & Terminal Emulator */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Editor Window */}
            <div className="bg-[#0b0e17] rounded-2xl border border-slate-800 shadow-[0_0_30px_rgba(0,0,0,0.8)] overflow-hidden">
              
              {/* Window Header */}
              <div className="bg-slate-900/90 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="ml-2 font-mono text-xs text-slate-400 font-semibold">
                    GraphOrchestrator.cpp — C++17
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="p-1.5 rounded bg-slate-800 text-slate-300 hover:text-cyan-300 text-xs font-mono flex items-center gap-1 transition-all"
                  >
                    {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'COPIED' : 'COPY'}</span>
                  </button>

                  <button
                    onClick={handleRunCode}
                    disabled={isRunning}
                    className="px-3 py-1.5 rounded bg-gradient-to-r from-cyan-500 to-cyan-600 text-slate-950 font-mono text-xs font-bold flex items-center gap-1.5 hover:scale-105 active:scale-95 transition-all shadow-[0_0_10px_#00f0ff]"
                  >
                    <Play className="w-3.5 h-3.5 fill-slate-950" />
                    <span>{isRunning ? 'RUNNING...' : 'EXECUTE'}</span>
                  </button>
                </div>
              </div>

              {/* Editor Code Display */}
              <pre className="p-4 font-mono text-xs text-slate-300 leading-relaxed overflow-x-auto bg-[#070910]">
                {CODE_SNIPPET}
              </pre>

              {/* Integrated Terminal Console */}
              <div className="border-t border-slate-800 bg-slate-950 p-4 font-mono text-xs space-y-1 min-h-[130px]">
                <div className="text-[10px] text-slate-500 flex items-center justify-between border-b border-slate-900 pb-1 mb-2">
                  <span>TERMINAL CONSOLE OUTPUT</span>
                  <span className="text-cyan-400">g++ v13.2</span>
                </div>

                {runOutput.length === 0 && !isRunning && (
                  <div className="text-slate-600 italic">
                    Press [ EXECUTE ] to compile C++ code and trace memory & graph traversal execution.
                  </div>
                )}

                {runOutput.map((out, oIdx) => (
                  <div key={oIdx} className="text-cyan-300 animate-fadeIn">
                    {out}
                  </div>
                ))}
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
