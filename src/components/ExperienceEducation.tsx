import React from 'react';
import { Award, ExternalLink, GraduationCap, Trophy } from 'lucide-react';
import { ACCOMPLISHMENTS, CERTIFICATIONS, EDUCATION_ITEMS, PERSONAL_INFO } from '../data/portfolioData';
import { handleSpotlightMove, useReveal } from '../hooks/useReveal';

export const ExperienceEducation: React.FC = () => {
  const { ref, visible } = useReveal();

  return (
    <section
      id="education"
      ref={ref}
      className={`py-20 sm:py-24 border-b border-white/[0.07] reveal-base ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <div className="space-y-3 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-wider text-sky-400">
            04 / Credentials &amp; Background
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-50">
            Education, Certifications &amp; Milestones
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Academic foundation in Computer Science Engineering (Data Science) alongside verified technical certifications and applied deliverables.
          </p>
        </div>

        {/* Two-Column Split: Education Timeline + Accomplishments */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Education Timeline */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
              <GraduationCap className="w-4 h-4 text-sky-400" />
              <span>Academic Timeline</span>
            </div>

            <div className="relative pl-6 border-l border-white/[0.12] space-y-6">
              {EDUCATION_ITEMS.map((item) => (
                <div key={item.title} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full border ${
                      item.isCurrent
                        ? 'bg-sky-400 border-sky-200'
                        : 'bg-[#09090b] border-zinc-500'
                    }`}
                  />

                  <div
                    onMouseMove={handleSpotlightMove}
                    className={`panel-surface spotlight-card rounded-2xl p-5 space-y-2.5 ${
                      item.isCurrent ? 'border-white/[0.14]' : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-sky-400">{item.period}</span>
                      <span className="px-2.5 py-0.5 rounded-md bg-[#09090b] border border-white/[0.08] font-mono text-xs font-medium text-zinc-200">
                        {item.score}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-semibold text-zinc-100">
                        {item.title}
                      </h3>
                      {item.specialization && (
                        <div className="text-sm font-medium text-zinc-200">
                          {item.specialization}
                        </div>
                      )}
                      <div className="text-xs text-zinc-400 mt-0.5">{item.institution}</div>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {item.details}
                    </p>

                    {item.highlights && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07] font-mono text-[11px] text-zinc-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Academic & Engineering Accomplishments */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
              <Trophy className="w-4 h-4 text-sky-400" />
              <span>Academic &amp; Engineering Highlights</span>
            </div>

            <div className="space-y-4">
              {ACCOMPLISHMENTS.map((acc) => (
                <div
                  key={acc.title}
                  onMouseMove={handleSpotlightMove}
                  className="panel-surface spotlight-card rounded-2xl p-5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-sky-400">{acc.period}</span>
                    <span className="text-zinc-500">{acc.context}</span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-zinc-100">
                    {acc.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{acc.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Technical Certifications Grid */}
        <div className="space-y-5 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
              <Award className="w-4 h-4 text-sky-400" />
              <span>Technical Certifications &amp; Specialized Training</span>
            </div>

            <a
              href={PERSONAL_INFO.certificateRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-sky-400 hover:text-sky-300 inline-flex items-center gap-1 transition-colors"
            >
              <span>Browse Certificate Files on GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.title}
                onMouseMove={handleSpotlightMove}
                className="panel-surface spotlight-card rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] uppercase tracking-wider text-zinc-300">
                      {cert.type === 'training' ? 'Specialized Training' : 'Certification'}
                    </span>
                    <span className="font-mono text-xs text-zinc-400">{cert.date}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-zinc-100 leading-snug">
                      {cert.title}
                    </h3>
                    <div className="text-xs text-sky-400 mt-1">{cert.issuer}</div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded bg-[#09090b] border border-white/[0.07] font-mono text-[11px] text-zinc-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {cert.credentialUrl && (
                  <div className="pt-3 border-t border-white/[0.06]">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-zinc-300 hover:text-sky-300 inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>View Credential File</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
