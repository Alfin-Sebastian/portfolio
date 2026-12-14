import React, { useState, useEffect } from 'react';
import { Menu, X, Compass, Settings, Terminal, Sun, Moon, FileText } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import { useTheme } from '../context/ThemeContext';
import { useExperienceMode } from '../context/ExperienceModeContext';
import { MagneticWrap } from './MotionPrimitives';

const NAV_LINKS = [
  { name: 'Work', href: '#projects' },
  { name: 'Architecture', href: '#architecture' },
  { name: 'Stack', href: '#skills' },
  { name: 'Credentials', href: '#certifications' },
  { name: 'Journey', href: '#timeline' },
];

export default function Navbar({ onOpenTerminal, onOpenAdminLogin, onOpenAdminDashboard }) {
  const { isAdminLoggedIn } = usePortfolio();
  const { isLight, toggleTheme } = useTheme();
  const { switchMode, setResumeOpen } = useExperienceMode();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [, setClickCount] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const tracked = [
      { id: 'projects', href: '#projects' },
      { id: 'architecture', href: '#architecture' },
      { id: 'skills', href: '#skills' },
      { id: 'certifications', href: '#certifications' },
      { id: 'timeline', href: '#timeline' },
      { id: 'passions', href: '#journey-end' },
      { id: 'contact', href: '#contact' },
    ];

    let rafId = null;
    const updateActive = () => {
      rafId = null;
      const scrollY = window.scrollY || 0;
      if (scrollY < 100) {
        setActiveSection('');
        return;
      }

      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 120;
      if (nearBottom) {
        setActiveSection('#contact');
        return;
      }

      const thresholdY = window.innerHeight * 0.35;
      let current = '';
      for (const item of tracked) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= thresholdY) {
          current = item.href;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#admin') {
        if (isAdminLoggedIn) {
          onOpenAdminDashboard();
        } else {
          onOpenAdminLogin();
        }
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, [isAdminLoggedIn, onOpenAdminLogin, onOpenAdminDashboard]);

  const handleLogoClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setClickCount((prev) => {
      const next = prev + 1;
      if (next >= 3) {
        if (isAdminLoggedIn) {
          onOpenAdminDashboard();
        } else {
          onOpenAdminLogin();
        }
        return 0;
      }
      return next;
    });

    setTimeout(() => {
      setClickCount(0);
    }, 1200);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'pt-3 px-3 sm:px-6' : 'pt-0 px-0'
      }`}
    >
      <div
        className={`mx-auto transition-all duration-300 ${
          scrolled
            ? 'max-w-6xl rounded-2xl bg-surface/95 backdrop-blur-md border border-hairline shadow-md px-4 sm:px-5 py-2.5'
            : 'max-w-7xl px-4 sm:px-6 lg:px-8 py-5 bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            onClick={handleLogoClick}
            className="inline-flex items-center gap-2 sm:gap-2.5 group whitespace-nowrap shrink-0 select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
            title="Alfin Sebastian"
          >
            <span className="w-8 h-8 rounded-lg bg-[#090A0F] text-[#C9F31D] font-display font-extrabold text-xs flex items-center justify-center border border-[#090A0F]/20 group-hover:scale-105 transition-transform">
              AS
            </span>
            <span className="font-display font-extrabold text-sm sm:text-lg tracking-tight text-ink group-hover:text-accent transition-colors">
              Alfin Sebastian
            </span>
          </a>

          {/* Zone 2: Primary Navigation (5 crisp links) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 group ${
                    isActive ? 'text-ink font-semibold' : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={prefersReduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-lime rounded-full"
                    />
                  ) : (
                    <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent/60 transition-all duration-200 group-hover:w-full rounded-full" />
                  )}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="relative py-1.5 text-[13px] font-medium text-ink-secondary hover:text-ink transition-colors whitespace-nowrap shrink-0"
            >
              Resume
            </button>
          </nav>

          {/* Zone 3: Mode Switcher & Utilities */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {isAdminLoggedIn && (
              <button
                type="button"
                onClick={onOpenAdminDashboard}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-subtle text-ink text-xs font-medium border border-hairline hover:border-accent transition-colors whitespace-nowrap shrink-0"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Admin</span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenTerminal}
              className="p-2 rounded-lg bg-surface border border-hairline text-ink-secondary hover:text-ink hover:border-accent/50 transition-colors"
              aria-label="Open CLI Console"
              title="Open CLI Console"
            >
              <Terminal className="w-4 h-4 text-accent" />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-surface border border-hairline text-ink-secondary hover:text-ink hover:border-accent/50 transition-colors"
              aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
              title={isLight ? 'Dark Studio Mode' : 'Warm Ivory Mode'}
            >
              {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            <MagneticWrap strength={0.18}>
              <button
                type="button"
                onClick={() => switchMode('interactive', 'overture')}
                className="btn-shimmer inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-lime hover:bg-lime-400 text-[#090A0F] border border-[#090A0F]/15 text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 shadow-sm"
                title="Enter The Exhibition — Director's Cut (Shortcut: M)"
              >
                <Compass className="w-4 h-4" />
                <span>Director&apos;s Cut</span>
              </button>
            </MagneticWrap>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => switchMode('interactive', 'overture')}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-lime text-[#090A0F] border border-[#090A0F]/15 text-[11px] font-bold whitespace-nowrap"
              title="Enter The Exhibition — Director's Cut"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Exhibition</span>
            </button>
            {isAdminLoggedIn && (
              <button
                type="button"
                onClick={onOpenAdminDashboard}
                className="p-2 rounded-lg bg-surface border border-hairline text-ink"
                aria-label="Open Admin Dashboard"
              >
                <Settings className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-surface border border-hairline text-ink"
              aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="p-2 rounded-lg bg-surface border border-hairline text-ink"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden mt-2 mx-3 rounded-2xl px-4 pt-4 pb-5 bg-surface/95 backdrop-blur-xl border border-hairline shadow-2xl space-y-3"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors border ${
                      isActive
                        ? 'bg-lime text-[#090A0F] border-[#090A0F]/20 font-bold'
                        : 'bg-subtle border-hairline text-ink hover:border-accent/40'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setResumeOpen(true);
                }}
                className="px-3.5 py-2.5 rounded-xl bg-subtle border border-hairline text-xs font-medium text-ink text-left hover:border-accent/40 transition-colors flex items-center gap-2"
              >
                <FileText className="w-3.5 h-3.5 text-accent" />
                <span>Resume</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTerminal();
                }}
                className="col-span-2 px-3.5 py-2.5 rounded-xl bg-subtle border border-hairline text-xs font-mono text-ink text-left hover:border-accent/40 transition-colors flex items-center gap-2"
              >
                <Terminal className="w-3.5 h-3.5 text-accent" />
                <span>Open CLI Console</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                switchMode('interactive', 'overture');
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-lime text-[#090A0F] border border-[#090A0F]/15 text-xs font-bold"
            >
              <Compass className="w-4 h-4" />
              <span>Enter The Exhibition — Director&apos;s Cut</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

