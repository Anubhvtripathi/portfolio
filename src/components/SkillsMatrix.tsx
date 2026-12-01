import React, { useState } from 'react';
import { BrainCircuit, Code2, Database, Globe, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import type { SkillItem } from '../types';
import { handleSpotlightMove, useReveal } from '../hooks/useReveal';

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  web: Globe,
  databases: Database,
  tools: Wrench,
  ai: BrainCircuit,
};

export const SkillsMatrix: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');
  const [selectedSkill, setSelectedSkill] = useState<{
    category: string;
    skill: SkillItem;
  }>({
    category: SKILL_CATEGORIES[0].category,
    skill: SKILL_CATEGORIES[0].skills[3], // Python default focus
  });

  const { ref, visible } = useReveal();

  const visibleCategories =
    activeCategoryId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeCategoryId);

  return (
    <section
      id="skills"
      ref={ref}
      className={`py-20 sm:py-24 border-b border-white/[0.07] reveal-base ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-wider text-sky-400">
              02 / Technical Stack
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-50">
              Skills &amp; Engineering Tools
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Core languages, web fundamentals, databases, and AI/analytics platforms grounded in shipped projects and formal coursework — without arbitrary proficiency bars.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategoryId === 'all'}
            onClick={() => setActiveCategoryId('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              activeCategoryId === 'all'
                ? 'bg-zinc-100 text-zinc-950 border-zinc-100'
                : 'bg-[#111216] border-white/[0.08] text-zinc-400 hover:text-zinc-100'
            }`}
          >
            All Categories
          </button>

          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategoryId === cat.id}
              onClick={() => setActiveCategoryId(cat.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                activeCategoryId === cat.id
                  ? 'bg-zinc-100 text-zinc-950 border-zinc-100'
                  : 'bg-[#111216] border-white/[0.08] text-zinc-400 hover:text-zinc-100'
              }`}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {/* Skill Category Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCategories.map((cat) => {
            const IconComp = CATEGORY_ICONS[cat.id] ?? Code2;
            return (
              <div
                key={cat.id}
                onMouseMove={handleSpotlightMove}
                className="panel-surface spotlight-card rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-sky-400">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <h3 className="font-display text-base font-semibold text-zinc-100">
                        {cat.category}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {cat.skills.length}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed">{cat.summary}</p>

                  {/* Interactive Skill Chips (Click, Keyboard & Hover accessible) */}
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => {
                      const isSelected =
                        selectedSkill.skill.name === skill.name &&
                        selectedSkill.category === cat.category;

                      return (
                        <button
                          key={`${cat.id}-${skill.name}`}
                          type="button"
                          onClick={() => setSelectedSkill({ category: cat.category, skill })}
                          onMouseEnter={() => setSelectedSkill({ category: cat.category, skill })}
                          className={`px-3 py-1.5 rounded-lg font-mono text-xs border transition-colors ${
                            isSelected
                              ? 'bg-sky-400/15 border-sky-400/50 text-sky-200'
                              : 'bg-[#09090b] border-white/[0.08] text-zinc-300 hover:border-white/[0.2] hover:text-white'
                          }`}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Skill Context Inspector */}
        <div className="panel-surface rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-sky-400">{selectedSkill.category}</span>
              <span className="text-zinc-600" aria-hidden="true">•</span>
              <span className="font-display text-base font-semibold text-zinc-100">
                {selectedSkill.skill.name}
              </span>
            </div>
            <p className="text-sm text-zinc-300">{selectedSkill.skill.context}</p>
          </div>

          <div className="flex flex-wrap gap-1.5 shrink-0">
            {selectedSkill.skill.appliedIn.map((item) => (
              <span
                key={item}
                className="px-2.5 py-1 rounded-md bg-[#09090b] border border-white/[0.08] font-mono text-[11px] text-zinc-400"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
