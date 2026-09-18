import React, { useState } from 'react';
import { Cpu, Zap, Brain, Database, Wrench, Sparkles } from 'lucide-react';

export const AIAgents: React.FC = () => {
  const [selectedAgentNode, setSelectedAgentNode] = useState<string>('orchestrator');

  const agentNodes = [
    {
      id: 'orchestrator',
      name: 'AI ORCHESTRATOR',
      role: 'LangGraph Root Graph Manager',
      desc: 'Controls execution flow, state transitions, and context propagation between specialized agent nodes.',
      icon: Cpu,
      color: '#00f0ff'
    },
    {
      id: 'reasoning',
      name: 'REASONING',
      role: 'LLM Evaluator & Intent Parser',
      desc: 'Interprets user prompt semantics, extracts entity constraints, and formulates logical sub-hypotheses.',
      icon: Brain,
      color: '#8b5cf6'
    },
    {
      id: 'planning',
      name: 'PLANNING',
      role: 'DAG Task Planner',
      desc: 'Constructs directed acyclic graphs of sub-tasks with strict fallback strategies and priority weights.',
      icon: Zap,
      color: '#38bdf8'
    },
    {
      id: 'coding',
      name: 'CODING',
      role: 'Script & Macro Generator',
      desc: 'Generates sandbox Python scripts, Shell commands, and automated code patches for desktop actions.',
      icon: Sparkles,
      color: '#ec4899'
    },
    {
      id: 'memory',
      name: 'MEMORY',
      role: 'Persistent Vector Context',
      desc: 'Maintains long-term semantic context, user preferences, and historical execution traces.',
      icon: Database,
      color: '#10b981'
    },
    {
      id: 'tools',
      name: 'TOOLS',
      role: 'OCR / Web / System API',
      desc: 'Direct hardware and web browser interfaces (Tesseract OCR, Selenium/Playwright, OS File I/O).',
      icon: Wrench,
      color: '#f59e0b'
    }
  ];

  const activeNodeData = agentNodes.find((n) => n.id === selectedAgentNode)!;

  return (
    <section id="ai-agents" className="py-20 bg-[#070a13] relative overflow-hidden">
      {/* Background spotlights */}
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-purple-500/30">
            <Brain className="w-3.5 h-3.5 text-purple-400" />
            <span className="font-mono text-xs font-semibold text-purple-300 tracking-wider uppercase">
              // LOAI LAUNCHPAD & AGENTIC ARCHITECTURE
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-100 tracking-tight">
            EXPLORING <span className="text-purple-glow">INTELLIGENT SYSTEMS</span>
          </h2>
          <p className="text-slate-400 text-base font-sans">
            Bridging foundational LLM prompt engineering with stateful multi-agent orchestration, LangGraph graph execution, and semantic search.
          </p>
        </div>

        {/* Visual Multi-Agent Network Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: Interactive Multi-Agent Network Nodes */}
          <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[440px] flex items-center justify-center glass-panel rounded-3xl p-6 border border-purple-500/20 shadow-[0_0_30px_rgba(0,0,0,0.6)]">
            
            {/* Center Node: AI Orchestrator */}
            <button
              onClick={() => setSelectedAgentNode('orchestrator')}
              className={`absolute z-20 w-32 h-32 rounded-full flex flex-col items-center justify-center p-3 text-center transition-all duration-300 border ${
                selectedAgentNode === 'orchestrator'
                  ? 'bg-cyan-500/30 border-cyan-400 text-cyan-200 shadow-[0_0_35px_rgba(0,240,255,0.5)] scale-110'
                  : 'bg-slate-900/90 border-cyan-500/40 text-slate-200 hover:border-cyan-400'
              }`}
            >
              <div className="w-3 h-3 rounded-full bg-cyan-400 animate-ping mb-1" />
              <Cpu className="w-7 h-7 text-cyan-400 mb-0.5" />
              <span className="font-display font-extrabold text-[11px] leading-tight text-white uppercase">
                AI ORCHESTRATOR
              </span>
              <span className="font-mono text-[8px] text-cyan-300">LANGGRAPH</span>
            </button>

            {/* Orbiting Satellite Sub-Agents */}
            {agentNodes.filter(n => n.id !== 'orchestrator').map((node, idx) => {
              const angles = [0, 72, 144, 216, 288];
              const rad = (angles[idx] * Math.PI) / 180;
              const distance = 145; // radius distance
              const x = Math.cos(rad) * distance;
              const y = Math.sin(rad) * distance;
              const isSelected = selectedAgentNode === node.id;
              const IconComp = node.icon;

              return (
                <button
                  key={node.id}
                  onClick={() => setSelectedAgentNode(node.id)}
                  className={`absolute z-10 p-3 rounded-2xl border transition-all duration-300 flex items-center gap-2 max-w-[150px] text-left ${
                    isSelected
                      ? 'bg-purple-500/30 border-purple-400 text-white shadow-[0_0_25px_rgba(139,92,246,0.4)] scale-110 z-30'
                      : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                  }}
                >
                  <div
                    className="p-2 rounded-xl shrink-0"
                    style={{ backgroundColor: `${node.color}20`, border: `1px solid ${node.color}50` }}
                  >
                    <IconComp className="w-4 h-4" style={{ color: node.color }} />
                  </div>
                  <div>
                    <div className="font-display font-bold text-[11px] leading-tight">
                      {node.name}
                    </div>
                    <div className="font-mono text-[8px] text-slate-400 truncate">
                      ACTIVE NODE
                    </div>
                  </div>
                </button>
              );
            })}

            {/* Decorative Orbit Rings */}
            <div className="absolute w-[290px] h-[290px] rounded-full border border-purple-500/20 border-dashed animate-spin-slow pointer-events-none" />
          </div>

          {/* Right: Selected Node Deep Dive Details */}
          <div className="lg:col-span-5 space-y-4">
            <div className="glass-panel-glow rounded-3xl p-6 border border-purple-400/40 relative space-y-4 animate-fadeIn">
              <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                <div
                  className="p-3 rounded-2xl"
                  style={{ backgroundColor: `${activeNodeData.color}25`, border: `1px solid ${activeNodeData.color}60` }}
                >
                  {React.createElement(activeNodeData.icon, { className: 'w-6 h-6', style: { color: activeNodeData.color } })}
                </div>
                <div>
                  <div className="font-mono text-[10px] text-purple-400 uppercase font-semibold">
                    SUB-AGENT NETWORK NODE
                  </div>
                  <h3 className="font-display font-extrabold text-2xl text-slate-100">
                    {activeNodeData.name}
                  </h3>
                </div>
              </div>

              <div>
                <div className="font-mono text-xs font-semibold text-cyan-300 mb-1">
                  ROLE: {activeNodeData.role}
                </div>
                <p className="font-sans text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activeNodeData.desc}
                </p>
              </div>

              {/* Training Connection Banner */}
              <div className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/30 text-xs font-mono space-y-1">
                <div className="text-purple-300 font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                  <span>TRAINING INTEGRATION // LOAI LAUNCHPAD</span>
                </div>
                <div className="text-slate-400 text-[11px]">
                  Direct application of LLM & Agentic AI training at Lovely Professional University into JarvisOS multi-agent graph architecture.
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
