import React, { useEffect, useState } from 'react';
import { Check, Download, FileText, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION_ITEMS,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadTxt = () => {
    const skillsLines = SKILL_CATEGORIES.map(
      (cat) => `- ${cat.category}: ${cat.skills.map((s) => s.name).join(', ')}`
    ).join('\n');

    const projectLines = PROJECTS.map(
      (p, i) =>
        `${i + 1}. ${p.title} (${p.techStack.join(', ')})\n   - ${p.description}${
          p.githubUrl ? `\n   - GitHub: ${p.githubUrl}` : ''
        }${p.liveUrl ? `\n   - Live Demo: ${p.liveUrl}` : ''}`
    ).join('\n\n');

    const certLines = CERTIFICATIONS.map(
      (c) => `- ${c.title} — ${c.issuer} (${c.date})`
    ).join('\n');

    const eduLines = EDUCATION_ITEMS.map(
      (e) =>
        `- ${e.title}${e.specialization ? ` in ${e.specialization}` : ''} | ${e.institution} | ${
          e.score
        } (${e.period})`
    ).join('\n');

    const resumeText = [
      '====================================================================',
      `${PERSONAL_INFO.name.toUpperCase()} — RESUME`,
      PERSONAL_INFO.title,
      `Email: ${PERSONAL_INFO.email} | Mobile: ${PERSONAL_INFO.phone} | Location: ${PERSONAL_INFO.location}`,
      `GitHub: ${PERSONAL_INFO.github}`,
      `LinkedIn: ${PERSONAL_INFO.linkedin}`,
      '====================================================================',
      '',
      'EDUCATION',
      eduLines,
      '',
      'TECHNICAL SKILLS',
      skillsLines,
      '',
      'PROJECTS',
      projectLines,
      '',
      'CERTIFICATIONS & TRAINING',
      certLines,
      '====================================================================',
    ].join('\n');

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Anubhav_Tripathi_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto animate-fadeIn print:p-0 print:bg-white print:static"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl bg-[#111216] border border-white/[0.12] rounded-2xl p-6 sm:p-8 shadow-[0_30px_90px_rgba(0,0,0,0.8)] max-h-[92vh] overflow-y-auto space-y-6 my-auto print:max-h-none print:border-none print:shadow-none print:bg-white print:text-black print:p-4"
      >
        {/* Modal Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4 print:hidden">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-sky-400" />
            <span id="resume-modal-title" className="font-mono text-xs font-medium uppercase tracking-wider text-zinc-200">
              Resume — {PERSONAL_INFO.name}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3.5 py-1.5 rounded-lg bg-[#171920] border border-white/[0.1] hover:border-white/[0.2] text-xs font-medium text-zinc-200 inline-flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-sky-400" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadTxt}
              className="px-3.5 py-1.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              {downloaded ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>{downloaded ? 'Downloaded' : 'Download TXT'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="p-1.5 rounded-lg bg-[#171920] border border-white/[0.1] text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Document */}
        <div className="space-y-6 text-zinc-200 print:text-black">
          <header className="text-center border-b border-white/[0.08] pb-5 print:border-zinc-300">
            <h1 className="font-display text-3xl font-bold text-zinc-50 print:text-black">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-sm text-sky-400 print:text-zinc-700 mt-1">{PERSONAL_INFO.title}</p>
            <div className="mt-2 flex flex-wrap justify-center gap-x-3 gap-y-1 font-mono text-xs text-zinc-400 print:text-zinc-700">
              <span>{PERSONAL_INFO.email}</span>
              <span aria-hidden="true">•</span>
              <span>{PERSONAL_INFO.phone}</span>
              <span aria-hidden="true">•</span>
              <span>{PERSONAL_INFO.location}</span>
            </div>
            <div className="mt-1.5 flex flex-wrap justify-center gap-x-4 gap-y-1 font-mono text-xs">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 underline print:text-black"
              >
                github.com/{PERSONAL_INFO.githubHandle}
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-400 underline print:text-black"
              >
                linkedin.com/in/{PERSONAL_INFO.linkedinHandle}
              </a>
            </div>
          </header>

          {/* Education */}
          <section className="space-y-2.5">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400 border-b border-white/[0.08] pb-1 print:text-black print:border-zinc-300">
              Education
            </h2>
            <div className="space-y-2 text-xs sm:text-sm">
              {EDUCATION_ITEMS.map((edu) => (
                <div key={edu.title} className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="font-semibold text-zinc-100 print:text-black">
                      {edu.title}
                      {edu.specialization ? ` — ${edu.specialization}` : ''}
                    </span>
                    <span className="text-zinc-400 print:text-zinc-700"> • {edu.institution}</span>
                  </div>
                  <div className="font-mono text-xs text-zinc-300 print:text-black">
                    {edu.score} ({edu.period})
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="space-y-2.5">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400 border-b border-white/[0.08] pb-1 print:text-black print:border-zinc-300">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.id} className="text-zinc-300 print:text-black">
                  <span className="font-semibold text-zinc-100 print:text-black">
                    {cat.category}:{' '}
                  </span>
                  {cat.skills.map((s) => s.name).join(', ')}
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="space-y-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400 border-b border-white/[0.08] pb-1 print:text-black print:border-zinc-300">
              Projects
            </h2>
            {PROJECTS.map((proj) => (
              <div key={proj.id} className="space-y-1 text-xs">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-semibold text-sm text-zinc-100 print:text-black">
                    {proj.title}
                  </span>
                  <span className="font-mono text-sky-300 print:text-zinc-700">
                    {proj.techStack.slice(0, 4).join(' · ')}
                  </span>
                </div>
                <p className="text-zinc-300 print:text-zinc-800 leading-relaxed">
                  {proj.description}
                </p>
              </div>
            ))}
          </section>

          {/* Certifications */}
          <section className="space-y-2">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-400 border-b border-white/[0.08] pb-1 print:text-black print:border-zinc-300">
              Certifications &amp; Training
            </h2>
            <div className="space-y-1.5 text-xs">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.title} className="flex flex-wrap justify-between gap-2 text-zinc-300 print:text-black">
                  <span>
                    • {cert.title} — <span className="text-zinc-400 print:text-zinc-700">{cert.issuer}</span>
                  </span>
                  <span className="font-mono text-zinc-400 print:text-zinc-700">{cert.date}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
