import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Settings, Sun, Moon } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useTheme } from '../context/ThemeContext';
import { MagneticWrap } from './MotionPrimitives';

export default function Navbar({ onOpenTerminal, onOpenAdminLogin, onOpenAdminDashboard }) {
  const { isAdminLoggedIn } = usePortfolio();
  const { isLight, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['deep-dive', 'urbanserve-deep-dive', 'projects', 'skills', 'certifications', 'timeline', 'education'];
    const els = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (els.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          const id = visible.target.id;
          if (id === 'urbanserve-deep-dive' || id === 'deep-dive') {
            setActiveSection('#deep-dive');
          } else if (id === 'timeline' || id === 'education') {
            setActiveSection('#education');
          } else {
            setActiveSection(`#${id}`);
          }
        }
      },
      { threshold: [0.15, 0.45], rootMargin: '-20% 0px -45% 0px' }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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

  const navLinks = [
    { name: 'Projects', href: '#projects' },
    { name: 'Interactive Labs', href: '#deep-dive' },
    { name: 'Skills', href: '#skills' },
    { name: 'Credentials', href: '#certifications' },
    { name: 'Journey', href: '#education' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-canvas/90 backdrop-blur-md border-b border-hairline py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={handleLogoClick}
            className="font-display font-bold text-lg tracking-tight text-ink whitespace-nowrap shrink-0 hover:text-cobalt-600 dark:hover:text-cobalt-500 transition-colors select-none"
            title="Alfin Sebastian"
          >
            Alfin Sebastian
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 relative py-1 group ${
                    isActive ? 'text-ink font-semibold' : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-cobalt-600 dark:bg-cobalt-500 transition-all duration-200 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {isAdminLoggedIn && (
              <button
                type="button"
                onClick={onOpenAdminDashboard}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-subtle text-ink text-xs font-medium border border-hairline hover:border-cobalt-600 transition-colors whitespace-nowrap shrink-0"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Admin</span>
              </button>
            )}
            <MagneticWrap strength={0.22}>
              <a
                href="#contact"
                className="btn-shimmer inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cobalt-600 hover:bg-cobalt-700 text-white text-sm font-semibold transition-all whitespace-nowrap shrink-0 shadow-sm"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </MagneticWrap>
          </div>

          {/* Mobile Controls (Compact, under 15% viewport height) */}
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

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 px-4 pt-4 pb-6 bg-surface border-b border-hairline shadow-xl space-y-4 animate-fadeIn">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-lg bg-subtle text-sm font-medium text-ink hover:text-cobalt-600 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTerminal();
              }}
              className="px-3.5 py-2.5 rounded-lg bg-subtle text-sm font-medium text-ink text-left hover:text-cobalt-600 transition-colors"
            >
              CLI Console
            </button>
          </div>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-cobalt-600 hover:bg-cobalt-700 text-white text-sm font-semibold"
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
