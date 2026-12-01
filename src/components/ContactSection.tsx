import React, { useState } from 'react';
import { Check, Copy, FileText, Mail, Phone, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { Github, Linkedin } from './Icons';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'draft' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const { ref, visible } = useReveal();

  const copyValue = async (value: string, field: 'email' | 'phone' | 'draft') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const buildDraftBody = () =>
    `Hi Anubhav,\n\n${message.trim()}\n\nBest regards,\n${senderName.trim()}${
      senderEmail.trim() ? `\nEmail: ${senderEmail.trim()}` : ''
    }`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) {
      setFormNotice('Please enter your name, email address, and message.');
      return;
    }

    const emailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim()}`
    );
    const emailBody = encodeURIComponent(buildDraftBody());
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${emailSubject}&body=${emailBody}`;
    setFormNotice('Opening your email client with the pre-filled inquiry.');
  };

  const handleCopyDraft = () => {
    if (!message.trim()) {
      setFormNotice('Enter a message first if you want to copy it.');
      return;
    }
    copyValue(
      `To: ${PERSONAL_INFO.email}\nSubject: ${
        subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Recruiter'}`
      }\n\n${buildDraftBody()}`,
      'draft'
    );
    setFormNotice('Formatted message copied to clipboard.');
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-20 sm:py-24 reveal-base ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-3 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-wider text-sky-400">
            05 / Get in Touch
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-50">
            Let&apos;s Connect
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            Open to Software Engineering, AI Engineering, and Data Science internships or entry-level opportunities. Reach out directly by email or compose a message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="panel-surface rounded-2xl p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-lg bg-[#09090b] border border-white/[0.08] text-sky-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Email
                  </div>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-sm font-medium text-zinc-100 hover:text-sky-300 truncate block transition-colors"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyValue(PERSONAL_INFO.email, 'email')}
                aria-label="Copy email address"
                className="p-2 rounded-lg bg-[#09090b] border border-white/[0.08] text-zinc-400 hover:text-zinc-100 transition-colors shrink-0"
              >
                {copiedField === 'email' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="panel-surface rounded-2xl p-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 rounded-lg bg-[#09090b] border border-white/[0.08] text-sky-400 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Phone
                  </div>
                  <a
                    href={`tel:${PERSONAL_INFO.phone}`}
                    className="text-sm font-medium text-zinc-100 hover:text-sky-300 truncate block transition-colors"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => copyValue(PERSONAL_INFO.phone, 'phone')}
                aria-label="Copy phone number"
                className="p-2 rounded-lg bg-[#09090b] border border-white/[0.08] text-zinc-400 hover:text-zinc-100 transition-colors shrink-0"
              >
                {copiedField === 'phone' ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-1">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="panel-surface rounded-xl p-3.5 flex flex-col items-center justify-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white"
              >
                <Github className="w-4 h-4 text-zinc-300" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="panel-surface rounded-xl p-3.5 flex flex-col items-center justify-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white"
              >
                <Linkedin className="w-4 h-4 text-sky-400" />
                <span>LinkedIn</span>
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="panel-surface rounded-xl p-3.5 flex flex-col items-center justify-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white"
              >
                <FileText className="w-4 h-4 text-zinc-300" />
                <span>Resume</span>
              </button>
            </div>
          </div>

          {/* Right: Working Email Composer */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 panel-surface rounded-2xl p-6 space-y-4"
            noValidate
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full rounded-lg bg-[#09090b] border border-white/[0.1] focus:border-sky-400/60 focus:outline-none px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="jane@company.com"
                  className="w-full rounded-lg bg-[#09090b] border border-white/[0.1] focus:border-sky-400/60 focus:outline-none px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-subject" className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Software Engineering Internship Opportunity"
                className="w-full rounded-lg bg-[#09090b] border border-white/[0.1] focus:border-sky-400/60 focus:outline-none px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="block font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details about the role, team, or project..."
                className="w-full rounded-lg bg-[#09090b] border border-white/[0.1] focus:border-sky-400/60 focus:outline-none px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send via Email Client</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="px-4 py-2.5 rounded-lg bg-[#171920] border border-white/[0.1] hover:border-white/[0.2] text-zinc-200 text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
                >
                  {copiedField === 'draft' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>

              {formNotice && (
                <p className="text-xs text-sky-300" role="status">
                  {formNotice}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
