import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ProblemSolvingSection } from './components/ProblemSolvingSection';
import { ExperienceEducation } from './components/ExperienceEducation';
import { ContactSection } from './components/ContactSection';
import { RecruiterMode } from './components/RecruiterMode';
import { ResumeModal } from './components/ResumeModal';
import { Footer } from './components/Footer';

export function App() {
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 relative font-sans antialiased selection:bg-sky-400/20 selection:text-sky-200 flex flex-col">
      {/* Skip Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[110] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-zinc-100 focus:text-zinc-950 focus:text-xs focus:font-semibold"
      >
        Skip to content
      </a>

      {/* Sticky Navigation Header */}
      <Navbar
        recruiterMode={recruiterMode}
        setRecruiterMode={setRecruiterMode}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      {/* Main View or 10-Second Recruiter Brief */}
      <div id="main-content" className="flex-1">
        {recruiterMode ? (
          <RecruiterMode
            onExit={() => setRecruiterMode(false)}
            onOpenResume={() => setResumeModalOpen(true)}
          />
        ) : (
          <main>
            <Hero onOpenResume={() => setResumeModalOpen(true)} />
            <ProjectsSection />
            <SkillsMatrix />
            <ProblemSolvingSection />
            <ExperienceEducation />
            <ContactSection onOpenResume={() => setResumeModalOpen(true)} />
          </main>
        )}
      </div>

      {/* Footer */}
      <Footer />

      {/* Printable & Downloadable Resume Modal */}
      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </div>
  );
}

export default App;
