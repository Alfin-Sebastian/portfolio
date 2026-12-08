import React, { useState, useEffect } from 'react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { ThemeProvider } from './context/ThemeContext';
import { ScrollProgressBar, CursorAura, KineticCursor } from './components/MotionPrimitives';
import ParticleBackground from './components/ParticleBackground';
import ThemeToggle from './components/ThemeToggle';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InteractiveLabsStage from './components/InteractiveLabsStage';
import ProjectsSection from './components/ProjectsSection';
import SkillsMatrix from './components/SkillsMatrix';
import CertificationsBento from './components/CertificationsBento';
import EducationTimeline from './components/EducationTimeline';
import PassionsSection from './components/PassionsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import InteractiveTerminal from './components/InteractiveTerminal';
import AdminLoginModal from './components/AdminLoginModal';
import AdminDashboard from './components/AdminDashboard';

function PortfolioContent() {
  const { data, loading, saveStatus, isAdminLoggedIn } = usePortfolio();
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);
  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false);
  const [activeLab, setActiveLab] = useState('swiperide');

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
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAdminLoggedIn]);

  if (loading) {
    return (
      <div className="min-h-screen bg-canvas text-ink flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-10 h-10 border-2 border-cobalt-600/20 border-t-cobalt-600 rounded-full animate-spin mx-auto" />
          <p className="text-sm font-mono text-ink-muted">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  const swipeRideProject = data.projects.find((p) => p.id === 'swiperide');
  const urbanServeProject = data.projects.find((p) => p.id === 'urbanserve');

  return (
    <div className="min-h-screen relative bg-canvas text-ink font-sans">
      <ScrollProgressBar />
      <CursorAura />
      <KineticCursor />
      <ThemeToggle />
      <ParticleBackground />

      <Navbar
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenAdminLogin={() => setAdminLoginOpen(true)}
        onOpenAdminDashboard={() => setAdminDashboardOpen(true)}
      />

      <main className="relative z-10">
        <Hero data={data} onOpenTerminal={() => setTerminalOpen(true)} />

        <InteractiveLabsStage
          activeLab={activeLab}
          onSelectLab={setActiveLab}
          swipeRideProject={swipeRideProject}
          urbanServeProject={urbanServeProject}
        />

        <ProjectsSection
          projects={data.projects}
          onLaunchLab={(labId) => {
            setActiveLab(labId);
            const target = document.getElementById('deep-dive');
            if (target) target.scrollIntoView({ behavior: 'smooth' });
          }}
        />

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
          className={`fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl text-xs font-mono border shadow-lg transition-all animate-fadeIn bg-surface ${
            saveStatus === 'saving'
              ? 'border-cobalt-600/40 text-cobalt-600 dark:text-cobalt-500'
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
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioProvider>
        <PortfolioContent />
      </PortfolioProvider>
    </ThemeProvider>
  );
}
