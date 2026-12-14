import React, { useState, useEffect } from 'react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { ThemeProvider } from './context/ThemeContext';
import { ExperienceModeProvider, useExperienceMode } from './context/ExperienceModeContext';
import { ScrollProgressBar, CursorAura, CursorTrail } from './components/MotionPrimitives';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import ArchitectureSection from './components/ArchitectureSection';
import SkillsMatrix from './components/SkillsMatrix';
import CertificationsBento from './components/CertificationsBento';
import EducationTimeline from './components/EducationTimeline';
import PassionsSection from './components/PassionsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import InteractiveTerminal from './components/InteractiveTerminal';
import AdminLoginModal from './components/AdminLoginModal';
import AdminDashboard from './components/AdminDashboard';
import ResumeDrawer from './components/ResumeDrawer';
import ModeTransitionOverlay from './components/ModeTransitionOverlay';
import ExhibitionExperience from './components/exhibition/ExhibitionExperience';

function PortfolioContent() {
  const { data, loading, saveStatus, isAdminLoggedIn } = usePortfolio();
  const { mode, switchMode, resumeOpen, setResumeOpen } = useExperienceMode();
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false);

  const anyOverlayOpen =
    terminalOpen || resumeOpen || adminLoginOpen || adminDashboardOpen;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) ||
        (e.altKey && (e.key === 'A' || e.key === 'a'))
      ) {
        e.preventDefault();
        if (isAdminLoggedIn) {
          setAdminDashboardOpen(true);
        } else {
          setAdminLoginOpen(true);
        }
        return;
      }

      if (anyOverlayOpen) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (
        e.target &&
        (e.target.tagName === 'INPUT' ||
          e.target.tagName === 'TEXTAREA' ||
          e.target.tagName === 'SELECT' ||
          e.target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'm' || e.key === 'M') {
        if (mode === 'simple') {
          e.preventDefault();
          switchMode('interactive', 'overture');
        } else if (e.shiftKey) {
          e.preventDefault();
          switchMode('simple');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAdminLoggedIn, anyOverlayOpen, mode, switchMode]);

  if (loading) {
    return (
      <div className="min-h-screen bg-canvas text-ink flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-10 h-10 border-2 border-accent/25 border-t-accent rounded-full animate-spin mx-auto" />
          <p className="text-xs font-mono text-ink-muted tracking-wider uppercase">
            Initializing Studio
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div id="app-shell-root">
        <CursorTrail />
        <ModeTransitionOverlay />

        {mode === 'interactive' ? (
          <ExhibitionExperience
            data={data}
            isAdminLoggedIn={isAdminLoggedIn}
            terminalOpen={terminalOpen}
            resumeOpen={resumeOpen}
            adminOpen={adminLoginOpen || adminDashboardOpen}
            onOpenTerminal={() => setTerminalOpen(true)}
            onOpenAdminLogin={() => setAdminLoginOpen(true)}
            onOpenAdminDashboard={() => setAdminDashboardOpen(true)}
          />
        ) : (
          <div className="min-h-screen relative bg-canvas text-ink font-sans">
            <ScrollProgressBar />
            <CursorAura />

            <Navbar
              onOpenTerminal={() => setTerminalOpen(true)}
              onOpenAdminLogin={() => setAdminLoginOpen(true)}
              onOpenAdminDashboard={() => setAdminDashboardOpen(true)}
            />

            <main className="relative z-10">
              <Hero data={data} onOpenTerminal={() => setTerminalOpen(true)} />

              <ProjectsSection projects={data.projects} />

              <ArchitectureSection />

              <SkillsMatrix skillsData={data.skills} />

              <CertificationsBento certs={data.certifications} />

              <EducationTimeline
                experience={data.experience || []}
                education={data.education || []}
                events={data.events || []}
                languages={data.languages || []}
              />

              <PassionsSection interests={data.interests} />

              <ContactSection personal={data.personal} />
            </main>

            <Footer personal={data.personal} onOpenTerminal={() => setTerminalOpen(true)} />
          </div>
        )}

        <InteractiveTerminal
          isOpen={terminalOpen}
          onClose={() => setTerminalOpen(false)}
          data={data}
          onTriggerAdminLogin={() => {
            if (isAdminLoggedIn) {
              setAdminDashboardOpen(true);
            } else {
              setAdminLoginOpen(true);
            }
          }}
          onSwitchMode={(nextMode) => switchMode(nextMode)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <AdminLoginModal
          isOpen={adminLoginOpen}
          onClose={() => setAdminLoginOpen(false)}
          onLoginSuccess={() => setAdminDashboardOpen(true)}
        />

        <AdminDashboard
          isOpen={adminDashboardOpen}
          onClose={() => setAdminDashboardOpen(false)}
        />

        {saveStatus && (
          <div
            className={`fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl text-xs font-mono border shadow-xl transition-all bg-surface ${
              saveStatus === 'saving'
                ? 'border-accent/50 text-accent'
                : saveStatus === 'saved'
                ? 'border-emerald-600/40 text-emerald-700 dark:text-emerald-400'
                : 'border-rose-600/40 text-rose-700 dark:text-rose-400'
            }`}
          >
            {saveStatus === 'saving' && 'Saving changes...'}
            {saveStatus === 'saved' && 'Saved — changes are live'}
            {saveStatus === 'error' && 'Save failed — check connection'}
          </div>
        )}
      </div>

      {/* Rendered outside #app-shell-root so @media print isolates #printable-resume-sheet cleanly */}
      <ResumeDrawer
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        data={data}
      />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioProvider>
        <ExperienceModeProvider>
          <PortfolioContent />
        </ExperienceModeProvider>
      </PortfolioProvider>
    </ThemeProvider>
  );
}
