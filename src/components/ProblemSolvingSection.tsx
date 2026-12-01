import React, { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { CODING_PROFILES, DSA_DOMAINS, WORKFLOW_STAGES } from '../data/portfolioData';
import { handleSpotlightMove, useReveal } from '../hooks/useReveal';
import { HackerRankIcon, LeetCodeIcon } from './Icons';

export const ProblemSolvingSection: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState(WORKFLOW_STAGES[0].id);
  const [selectedDomainIdx, setSelectedDomainIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const { ref, visible } = useReveal();

  const currentStage = WORKFLOW_STAGES.find((s) => s.id === activeStageId) ?? WORKFLOW_STAGES[0];
  const currentDomain = DSA_DOMAINS[selectedDomainIdx] ?? DSA_DOMAINS[0];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(currentDomain.snippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="problem-solving"
      ref={ref}
      className={`py-20 sm:py-24 border-b border-white/[0.07] reveal-base ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="space-y-3 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-wider text-sky-400">
            03 / Algorithmic Foundations &amp; Approach
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-50">
            Problem Solving &amp; Competitive Coding
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            How I break down engineering problems, paired with core Data Structures &amp; Algorithms patterns in C++ and competitive programming profiles.
          </p>
        </div>

        {/* 1. LeetCode & HackerRank + Neo Colab Foundations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {CODING_PROFILES.map((profile) => {
            const IconComp = profile.platform === 'LeetCode' ? LeetCodeIcon : HackerRankIcon;
            return (
              <div
                key={profile.platform}
                onMouseMove={handleSpotlightMove}
                className="panel-surface spotlight-card rounded-2xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-[#09090b] border border-white/[0.09] text-sky-400">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-zinc-100">
                          {profile.platform}
                        </h3>
                        <p className="font-mono text-xs text-zinc-400">
                          {profile.handle ? `@${profile.handle}` : 'DSA & Language Practice'}
                        </p>
                      </div>
                    </div>

                    {profile.profileUrl ? (
                      <a
                        href={profile.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-[#171920] border border-white/[0.1] hover:border-sky-400/50 text-xs font-medium text-zinc-200 inline-flex items-center gap-1.5 transition-colors"
                      >
                        <span>View Profile</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="px-2.5 py-1 rounded-md bg-[#09090b] border border-white/[0.08] font-mono text-[11px] text-zinc-400">
                        Link Pending Handle
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {profile.focusAreas.map((topic) => (
                      <span
                        key={topic}
                        className="px-2.5 py-1 rounded-md bg-[#09090b] border border-white/[0.07] font-mono text-[11px] text-zinc-300"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 font-mono">
                  <span>Languages: {profile.languages.join(' · ')}</span>
                  {!profile.profileUrl && <span>{profile.statusNote}</span>}
                </div>
              </div>
            );
          })}
        </div>

        {/* 2. Interactive Engineering Workflow Strip */}
        <div className="panel-surface rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-zinc-100">
              Engineering Workflow
            </h3>
            <span className="font-mono text-xs text-zinc-500">
              Stage {currentStage.step} of 0{WORKFLOW_STAGES.length}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {WORKFLOW_STAGES.map((stage) => {
              const active = stage.id === activeStageId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageId(stage.id)}
                  className={`p-3 rounded-xl border text-left transition-colors ${
                    active
                      ? 'bg-sky-400/10 border-sky-400/50 text-zinc-100'
                      : 'bg-[#09090b] border-white/[0.07] text-zinc-400 hover:border-white/[0.16] hover:text-zinc-200'
                  }`}
                >
                  <div className="font-mono text-[10px] text-sky-400">{stage.step}</div>
                  <div className="mt-1 text-xs font-medium">{stage.title}</div>
                </button>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-[#09090b] border border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="text-sm font-medium text-zinc-100">{currentStage.principle}</div>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                {currentStage.details}
              </p>
            </div>
          </div>
        </div>

        {/* 3. Interactive DSA Domain & C++ Pattern Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-2.5">
            <div className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-3">
              Core DSA Patterns (Click to inspect implementation)
            </div>

            {DSA_DOMAINS.map((domain, idx) => {
              const selected = idx === selectedDomainIdx;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => {
                    setSelectedDomainIdx(idx);
                    setCopied(false);
                  }}
                  className={`w-full p-3.5 rounded-xl border text-left transition-colors ${
                    selected
                      ? 'bg-[#171920] border-sky-400/50 text-zinc-100'
                      : 'bg-[#111216] border-white/[0.07] text-zinc-400 hover:border-white/[0.16] hover:text-zinc-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-medium text-zinc-100">{domain.name}</span>
                    <span className="font-mono text-[10px] text-sky-300">{domain.complexity}</span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-400 leading-relaxed">{domain.topics}</p>
                </button>
              );
            })}
          </div>

          {/* Code Viewer */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0c0d11] border border-white/[0.09] overflow-hidden">
            <div className="px-4 py-3 bg-[#111216] border-b border-white/[0.07] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs text-zinc-200">{currentDomain.filename}</span>
                <span className="px-2 py-0.5 rounded bg-white/[0.05] font-mono text-[10px] text-zinc-400">
                  {currentDomain.language}
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopyCode}
                className="px-2.5 py-1 rounded-md bg-[#171920] border border-white/[0.1] hover:border-white/[0.2] text-xs font-mono text-zinc-300 inline-flex items-center gap-1.5 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <pre className="p-4 sm:p-5 font-mono text-xs text-zinc-200 leading-relaxed overflow-x-auto">
              {currentDomain.snippet}
            </pre>

            <div className="px-4 py-2.5 bg-[#111216] border-t border-white/[0.07] flex items-center justify-between font-mono text-[11px] text-zinc-400">
              <span>{currentDomain.name}</span>
              <span className="text-sky-300">{currentDomain.complexity}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
