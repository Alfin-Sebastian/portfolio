import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Settings, Terminal, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolio } from '../context/PortfolioContext';
import { useTheme } from '../context/ThemeContext';
import { MagneticWrap } from './MotionPrimitives';

const NAV_LINKS = [
  { name: 'Projects', href: '#projects' },
  { name: 'Architecture', href: '#architecture' },
  { name: 'Skills', href: '#skills' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Timeline', href: '#timeline' },
  { name: 'Beyond Code', href: '#passions' },
];

export default function Navbar({ onOpenTerminal, onOpenAdminLogin, onOpenAdminDashboard }) {
  const { isAdminLoggedIn } = usePortfolio();
  const { isLight, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const tracked = [
      { id: 'projects', href: '#projects' },
      { id: 'deep-dive', href: '#projects' },
      { id: 'architecture', href: '#architecture' },
      { id: 'skills', href: '#skills' },
      { id: 'certifications', href: '#certifications' },
      { id: 'timeline', href: '#timeline' },
      { id: 'passions', href: '#passions' },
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
            ? 'max-w-6xl rounded-2xl bg-surface/90 backdrop-blur-xl border border-hairline shadow-2xl px-4 sm:px-6 py-3'
            : 'max-w-7xl px-4 sm:px-6 lg:px-8 py-5 bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <a
            href="#top"
            onClick={handleLogoClick}
            className="font-display font-extrabold text-base sm:text-lg tracking-tight text-ink whitespace-nowrap shrink-0 hover:text-accent transition-colors select-none"
            title="Alfin Sebastian"
          >
            Alfin Sebastian
          </a>

          {/* Navigation Links with Framer Motion Animated Active Indicator */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 group ${
                    isActive ? 'text-ink' : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent rounded-full"
                    />
                  ) : (
                    <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-accent/70 transition-all duration-200 group-hover:w-full rounded-full" />
                  )}
                </a>
              );
            })}
            <button
              type="button"
              onClick={onOpenTerminal}
              className="relative py-1.5 text-[13px] font-mono text-ink-secondary hover:text-accent transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>CLI Console</span>
            </button>
          </nav>

          {/* Primary Action & Utility Controls */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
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
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-subtle/80 border border-hairline text-ink-secondary hover:text-ink hover:border-accent/50 transition-colors"
              aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
              title={isLight ? 'Dark Mode' : 'Light Mode'}
            >
              {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            <MagneticWrap strength={0.2}>
              <a
                href="#contact"
                className={`btn-shimmer inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent hover:bg-lime-400 text-accent-ink text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${
                  activeSection === '#contact' ? 'ring-2 ring-accent/50 ring-offset-2 ring-offset-canvas' : ''
                }`}
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </MagneticWrap>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            {isAdminLoggedIn && (
              <button
                type="button"
                onClick={onOpenAdminDashboard}
                className="p-2.5 rounded-lg bg-surface border border-hairline text-ink"
                aria-label="Open Admin Dashboard"
              >
                <Settings className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2.5 rounded-lg bg-surface border border-hairline text-ink"
              aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              {isLight ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="p-2.5 rounded-lg bg-surface border border-hairline text-ink"
              aria-label="Toggle navigation menu"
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
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden mt-2 mx-2 rounded-2xl px-4 pt-4 pb-5 bg-surface/95 backdrop-blur-xl border border-hairline shadow-2xl space-y-3"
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
                        ? 'bg-accent/15 border-accent/40 text-accent font-semibold'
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
                  onOpenTerminal();
                }}
                className="col-span-2 px-3.5 py-2.5 rounded-xl bg-subtle border border-hairline text-xs font-mono text-ink text-left hover:border-accent/40 transition-colors flex items-center gap-2"
              >
                <Terminal className="w-3.5 h-3.5 text-accent" />
                <span>CLI Console</span>
              </button>
            </div>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-accent text-accent-ink text-xs font-bold"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
