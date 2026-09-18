import React, { useState } from 'react';
import { Cpu, Info } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const SkillsUniverse: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [hoveredSkill, setHoveredSkill] = useState<{
    name: string;
    level?: string;
    detail?: string;
    category: string;
  } | null>(null);

  const categories = ['All', 'Languages', 'Libraries & Frameworks', 'Tools & Platforms', 'Core Computer Science'];

  return (
    <section id="skills" className="py-20 bg-[#080b14] relative overflow-hidden">
      {/* Background spotlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-xs font-semibold text-cyan-300 tracking-wider uppercase">
              // TECHNICAL CONSTELLATION
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-100 tracking-tight">
            INTERACTIVE <span className="text-cyan-glow">SKILLS UNIVERSE</span>
          </h2>
          <p className="text-slate-400 text-base font-sans">
            Hover over any technology node to inspect its proficiency level, system usage context, and architectural relationships.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full font-mono text-xs font-semibold transition-all duration-300 border ${
                activeCategory === cat
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.2)]'
                  : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
              }`}
              data-cursor={cat}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Constellation Grid Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_CATEGORIES.filter((cat) => activeCategory === 'All' || cat.category === activeCategory).map((cat, catIdx) => (
            <div
              key={catIdx}
              className="glass-panel rounded-2xl p-6 border border-slate-800 hover:border-cyan-500/30 transition-all duration-300 relative group flex flex-col justify-between"
            >
              <div>
                {/* Category Title */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
                  <h3 className="font-display font-bold text-lg text-slate-100 flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: cat.color, boxShadow: `0 0 10px ${cat.color}` }}
                    />
                    <span>{cat.category}</span>
                  </h3>
                  <span className="font-mono text-xs text-slate-500">
                    {cat.skills.length} NODES
                  </span>
                </div>

                {/* Skill Node Badges */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, sIdx) => {
                    const isHovered = hoveredSkill?.name === skill.name;
                    return (
                      <div
                        key={sIdx}
                        onMouseEnter={() =>
                          setHoveredSkill({
                            name: skill.name,
                            level: skill.level,
                            detail: skill.detail,
                            category: cat.category,
                          })
                        }
                        onMouseLeave={() => setHoveredSkill(null)}
                        className={`px-3 py-1.5 rounded-lg font-mono text-xs font-medium cursor-pointer transition-all duration-200 flex items-center gap-1.5 border ${
                          isHovered
                            ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.3)] scale-105 z-10'
                            : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-700'
                        }`}
                        data-cursor={skill.name}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: cat.color }}
                        />
                        <span>{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Node status footer */}
              <div className="mt-6 pt-3 border-t border-slate-900/80 font-mono text-[10px] text-slate-500 flex justify-between">
                <span>SYSTEM NODE #{catIdx + 1}</span>
                <span className="text-cyan-400">VERIFIED</span>
              </div>
            </div>
          ))}
        </div>

        {/* Hover Information Tooltip Card */}
        <div className="mt-8 max-w-2xl mx-auto min-h-[90px]">
          {hoveredSkill ? (
            <div className="glass-panel-glow rounded-xl p-4 border border-cyan-400/40 animate-fadeIn flex items-start gap-3">
              <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400 mt-0.5">
                <Info className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-display font-bold text-base text-cyan-300">
                    {hoveredSkill.name}
                  </span>
                  <span className="font-mono text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                    {hoveredSkill.level}
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">
                    Category: {hoveredSkill.category}
                  </span>
                </div>
                <p className="font-sans text-xs text-slate-300">
                  {hoveredSkill.detail}
                </p>
              </div>
            </div>
          ) : (
            <div className="glass-panel rounded-xl p-4 border border-slate-800/80 text-center font-mono text-xs text-slate-500">
              [ HOVER OVER ANY NODE ABOVE TO INSPECT DETAILED TECHNICAL ARCHITECTURE USAGE ]
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
