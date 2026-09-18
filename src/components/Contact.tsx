import React, { useState } from 'react';
import { Mail, Phone, FileText, Check, Copy, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Github, Linkedin } from './Icons';

interface ContactProps {
  onOpenResume: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <section id="contact" className="py-24 bg-[#05070c] relative overflow-hidden">
      {/* Background spotlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass-panel-glow rounded-3xl p-8 sm:p-12 border border-cyan-400/40 text-center max-w-4xl mx-auto space-y-8 relative overflow-hidden shadow-[0_0_60px_rgba(0,240,255,0.15)]">
          <div className="scanline-effect" />

          {/* Label */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30">
            <Send className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-mono text-xs font-semibold text-cyan-300 tracking-wider uppercase">
              // RECRUITER & COLLABORATION INQUIRIES
            </span>
          </div>

          {/* Heading */}
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-100 tracking-tight">
            LET'S <span className="text-cyan-glow">BUILD SOMETHING.</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-sans leading-relaxed">
            I am available for AI Engineering, Software Development, and Data Science internship or entry-level technical roles. Feel free to connect directly via email, mobile, GitHub, or LinkedIn.
          </p>

          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto font-mono text-xs">
            {/* Email Card */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-left overflow-hidden">
                  <div className="text-[10px] text-slate-500 uppercase">DIRECT EMAIL</div>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-cyan-300 font-semibold truncate block hover:underline">
                    {PERSONAL_INFO.email}
                  </a>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-cyan-300 transition-colors"
                title="Copy Email Address"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Mobile Card */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="text-left overflow-hidden">
                  <div className="text-[10px] text-slate-500 uppercase">PHONE / MOBILE</div>
                  <a href={`tel:${PERSONAL_INFO.phone}`} className="text-purple-300 font-semibold truncate block hover:underline">
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>
              <button
                onClick={handleCopyPhone}
                className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-purple-300 transition-colors"
                title="Copy Phone Number"
              >
                {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap justify-center items-center gap-3 pt-4">
            {/* EMAIL ME */}
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-slate-950 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:scale-105 active:scale-95 transition-all"
              data-cursor="EMAIL"
            >
              <Mail className="w-4 h-4" />
              <span>[ EMAIL ME ]</span>
            </a>

            {/* GITHUB */}
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl glass-panel border border-slate-700 hover:border-cyan-400 text-slate-200 font-mono text-xs font-semibold flex items-center gap-2 hover:bg-slate-900 transition-all"
              data-cursor="GITHUB"
            >
              <Github className="w-4 h-4 text-cyan-400" />
              <span>[ GITHUB ]</span>
            </a>

            {/* LINKEDIN */}
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl glass-panel border border-slate-700 hover:border-purple-400 text-slate-200 font-mono text-xs font-semibold flex items-center gap-2 hover:bg-slate-900 transition-all"
              data-cursor="LINKEDIN"
            >
              <Linkedin className="w-4 h-4 text-purple-400" />
              <span>[ LINKEDIN ]</span>
            </a>

            {/* DOWNLOAD RESUME */}
            <button
              onClick={onOpenResume}
              className="px-5 py-3 rounded-xl bg-purple-950/50 border border-purple-500/40 text-purple-200 font-mono text-xs font-semibold flex items-center gap-2 hover:bg-purple-900/50 transition-all"
              data-cursor="RESUME"
            >
              <FileText className="w-4 h-4 text-purple-400" />
              <span>[ DOWNLOAD RESUME ]</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};
