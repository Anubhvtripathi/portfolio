import React, { useState } from 'react';
import { X, Download, Printer, FileText, Check } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, CERTIFICATIONS } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [downloaded, setDownloaded] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    setDownloaded(true);
    // Create a plain text version of resume for download
    const resumeText = `
===================================================================
ANUBHAV TRIPATHI — RESUME
Computer Science Engineering Student | AI & Software Developer
Email: ${PERSONAL_INFO.email} | Mobile: ${PERSONAL_INFO.phone}
GitHub: ${PERSONAL_INFO.github} | LinkedIn: ${PERSONAL_INFO.linkedin}
Location: ${PERSONAL_INFO.location}
===================================================================

ACADEMIC BACKGROUND:
- Bachelor of Technology (B.Tech) — Computer Science & Engineering
  Lovely Professional University | CGPA: ${PERSONAL_INFO.cgpa} | Aug 2024 — Present
- Intermediate (12th Grade): 73% (2024)
- Matriculation (10th Grade): 82% (2021)

CORE SKILLS & TECHNOLOGIES:
- Languages: Python, C++, C, Java
- Libraries & AI Frameworks: LangGraph, LangChain, Pydantic, Scikit-learn, Pandas, NumPy, Matplotlib, Seaborn, SciPy
- Tools & Platforms: Git, GitHub, MySQL, Power BI, Streamlit, MS Excel, Vercel
- Core CS: Data Structures & Algorithms, Operating Systems, Computer Networks, DBMS, OOPs

FEATURED PROJECTS:
1. JarvisOS — AI-Powered Desktop Assistant
   - Python-based desktop assistant utilizing LangGraph multi-agent architecture.
   - Decomposes commands into Reasoning, Planning, Coding, and File Management agents.
   - Integrated OCR text extraction, persistent vector memory, and background scheduling.

2. JSON Genie — Text to Structured Data
   - Natural language to structured JSON transformation engine built with Pydantic & Streamlit.
   - Enforces strict data type validation and field schema extraction from freeform text.

3. Traffic Incident Analysis
   - Data science case study analyzing 175,000+ incident records.
   - Implemented EDA, data cleaning, correlation heatmaps, and trained Random Forest Classifier.

TRAINING & CERTIFICATIONS:
- LOAI Launchpad: Mastering LLMs and Agentic AI — Lovely Professional University (Aug 2026)
- Programming Using C++ — Infosys Springboard (Aug 2025)
- Database Management System — Infosys Springboard (Jul 2026)
- Data Structures & Algorithms — Neo Colab (Jan 2025)

===================================================================
    `.trim();

    const blob = new Blob([resumeText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Anubhav_Tripathi_Resume.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-950/85 backdrop-blur-2xl animate-fadeIn print:p-0 print:bg-white print:text-black">
      {/* Modal Box */}
      <div className="relative w-full max-w-4xl bg-[#090d16] border border-cyan-500/40 rounded-3xl p-6 sm:p-8 shadow-[0_0_60px_rgba(0,240,255,0.25)] max-h-[92vh] overflow-y-auto text-left space-y-6 my-auto print:max-h-none print:border-none print:shadow-none print:bg-white print:text-black">
        
        {/* Header Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 print:hidden">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-cyan-400" />
            <span className="font-mono text-sm font-bold text-slate-100 uppercase tracking-wider">
              CURRICULUM VITAE — ANUBHAV TRIPATHI
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-cyan-400 text-slate-300 font-mono text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              <Printer className="w-4 h-4 text-cyan-400" />
              <span>PRINT / SAVE PDF</span>
            </button>

            <button
              onClick={handleDownload}
              className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-mono text-xs font-bold flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,240,255,0.3)] hover:scale-105 transition-all"
            >
              {downloaded ? <Check className="w-4 h-4 text-emerald-300" /> : <Download className="w-4 h-4" />}
              <span>{downloaded ? 'DOWNLOADED' : 'DOWNLOAD TXT'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Document View */}
        <div className="space-y-6 text-slate-200 font-sans print:text-black">
          
          {/* Header Contact Header */}
          <div className="text-center border-b border-slate-800 pb-6 print:border-black">
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-100 print:text-black">
              ANUBHAV TRIPATHI
            </h1>
            <div className="font-mono text-xs sm:text-sm text-cyan-300 print:text-gray-800 mt-1">
              Computer Science Engineering Student • AI & Software Developer
            </div>
            <div className="mt-2 font-mono text-xs text-slate-400 print:text-gray-700 flex flex-wrap justify-center gap-3">
              <span>Email: {PERSONAL_INFO.email}</span>
              <span>•</span>
              <span>Mobile: {PERSONAL_INFO.phone}</span>
              <span>•</span>
              <span>Location: {PERSONAL_INFO.location}</span>
            </div>
            <div className="mt-1 font-mono text-xs text-slate-400 print:text-gray-700 flex flex-wrap justify-center gap-3">
              <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-cyan-400 underline print:text-black">
                GitHub: {PERSONAL_INFO.githubHandle}
              </a>
              <span>•</span>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-purple-400 underline print:text-black">
                LinkedIn: {PERSONAL_INFO.linkedinHandle}
              </a>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-2">
            <h2 className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest border-b border-slate-800 pb-1 print:border-black print:text-black">
              1. EDUCATION
            </h2>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between font-bold text-slate-100 print:text-black">
                <span>{PERSONAL_INFO.degree}</span>
                <span>Aug 2024 — Present</span>
              </div>
              <div className="flex justify-between text-slate-400 print:text-gray-700">
                <span>{PERSONAL_INFO.university}</span>
                <span className="text-cyan-300 font-bold print:text-black">CGPA: {PERSONAL_INFO.cgpa} / 10.0</span>
              </div>

              <div className="flex justify-between text-slate-300 pt-1 print:text-black">
                <span>Intermediate (12th Grade)</span>
                <span>2024 | Score: 73%</span>
              </div>
              <div className="flex justify-between text-slate-300 print:text-black">
                <span>Matriculation (10th Grade)</span>
                <span>2021 | Score: 82%</span>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-2">
            <h2 className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest border-b border-slate-800 pb-1 print:border-black print:text-black">
              2. TECHNICAL SKILLS & COMPETENCIES
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-300 print:text-black">
              <div><strong>Languages:</strong> Python, C++, C, Java</div>
              <div><strong>AI Frameworks:</strong> LangGraph, LangChain, Pydantic</div>
              <div><strong>Data Science:</strong> Scikit-learn, Pandas, NumPy, Seaborn, Matplotlib, SciPy</div>
              <div><strong>Tools & DB:</strong> Git, GitHub, MySQL, Streamlit, Power BI, MS Excel</div>
              <div><strong>Core CS:</strong> DSA, Operating Systems, DBMS, Networks, OOPs</div>
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-3">
            <h2 className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest border-b border-slate-800 pb-1 print:border-black print:text-black">
              3. FEATURED TECHNICAL PROJECTS
            </h2>
            {PROJECTS.map((proj, idx) => (
              <div key={idx} className="space-y-1 text-xs">
                <div className="flex justify-between font-bold text-slate-100 print:text-black">
                  <span>{proj.title} — {proj.subtitle}</span>
                  <span className="font-mono text-cyan-300 print:text-black">{proj.techStack.slice(0, 4).join(', ')}</span>
                </div>
                <p className="text-slate-300 print:text-gray-800 leading-relaxed">
                  {proj.description}
                </p>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="space-y-2">
            <h2 className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest border-b border-slate-800 pb-1 print:border-black print:text-black">
              4. TRAINING & CERTIFICATIONS
            </h2>
            <div className="space-y-1.5 text-xs text-slate-300 print:text-black font-mono">
              {CERTIFICATIONS.map((cert, cIdx) => (
                <div key={cIdx} className="flex justify-between">
                  <span>• {cert.title} ({cert.issuer})</span>
                  <span>{cert.date}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer Close */}
        <div className="pt-4 border-t border-slate-800 flex justify-end print:hidden">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 font-mono text-xs font-semibold hover:border-slate-500 transition-all"
          >
            CLOSE RESUME PREVIEW
          </button>
        </div>

      </div>
    </div>
  );
};
