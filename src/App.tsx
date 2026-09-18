import { useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SystemStatus } from './components/SystemStatus';
import { About } from './components/About';
import { SkillsUniverse } from './components/SkillsUniverse';
import { FeaturedProjects } from './components/FeaturedProjects';
import { HowIThink } from './components/HowIThink';
import { ProblemSolving } from './components/ProblemSolving';
import { AIAgents } from './components/AIAgents';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { ProofOfWork } from './components/ProofOfWork';
import { RecruiterMode } from './components/RecruiterMode';
import { ResumeModal } from './components/ResumeModal';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#05070c] text-slate-100 relative font-sans antialiased selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Custom Minimal Glowing Cursor */}
      <CustomCursor />

      {/* Navigation Header */}
      <Navbar
        recruiterMode={recruiterMode}
        setRecruiterMode={setRecruiterMode}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      {/* Conditional View: Recruiter Fast-Scan Mode vs Main Storytelling Portfolio */}
      {recruiterMode ? (
        <RecruiterMode
          onExit={() => setRecruiterMode(false)}
          onOpenResume={() => setResumeModalOpen(true)}
        />
      ) : (
        <main className="space-y-0">
          {/* Section 1: Hero & Futuristic AI Hologram */}
          <Hero onOpenResume={() => setResumeModalOpen(true)} />

          {/* Section 2: Developer System Status Console */}
          <SystemStatus />

          {/* Section 3: About the Builder & Visual Timeline */}
          <About />

          {/* Section 4: Technology Constellation Universe */}
          <SkillsUniverse />

          {/* Section 5: Featured Production Systems & Flagship JarvisOS */}
          <FeaturedProjects />

          {/* Section 6: How I Approach Problems Pipeline */}
          <HowIThink />

          {/* Section 7: Data Structures & Algorithmic Problem Solving Terminal */}
          <ProblemSolving />

          {/* Section 8: Exploring Intelligent Systems & Multi-Agent Network */}
          <AIAgents />

          {/* Section 9: Academic Background */}
          <Education />

          {/* Section 10: Specialized Training & Certifications */}
          <Certifications />

          {/* Section 11: Proof of Work (GitHub Repositories) */}
          <ProofOfWork />

          {/* Section 12: Recruiter Contact & Action CTAs */}
          <Contact onOpenResume={() => setResumeModalOpen(true)} />
        </main>
      )}

      {/* Footer */}
      <Footer />

      {/* Resume View & Download Modal */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}

export default App;
