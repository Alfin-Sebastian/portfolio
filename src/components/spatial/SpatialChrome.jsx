import React, { useState, useEffect } from 'react';
import {
  X,
  ArrowUpRight,
  FileText,
  Terminal,
  Zap,
  Settings,
  Menu,
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { SPATIAL_CHAPTERS, getChapterById } from './spatialConfig';
import { useExperienceMode } from '../../context/ExperienceModeContext';
import { usePortfolio } from '../../context/PortfolioContext';

export default function SpatialChrome({
  activeChapterId,
  scrollProgressRef,
  onSelectChapter,
  onOpenTerminal,
  onOpenAdminLogin,
  onOpenAdminDashboard,
}) {
  const { switchMode, setResumeOpen } = useExperienceMode();
  const { isAdminLoggedIn } = usePortfolio();
  const [indexOpen, setIndexOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState(activeChapterId || 'overture');
  const [, setLogoClicks] = useState(0);
  const [progressPct, setProgressPct] = useState(0);
  const prefersReduced = useReducedMotion();

  const currentChapter = getChapterById(activeChapterId);
  const isLightSection = currentChapter.tone === 'light';
  const hoveredChapter = getChapterById(hoveredId);

  useEffect(() => {
    setHoveredId(activeChapterId);
  }, [activeChapterId]);

  useEffect(() => {
    let raf = 0;
    const syncBar = () => {
      raf = 0;
      const val = Math.round((scrollProgressRef?.current || 0) * 100);
      setProgressPct(val);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(syncBar);
    };
    syncBar();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [scrollProgressRef]);

  useEffect(() => {
    if (!indexOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIndexOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [indexOpen]);

  const handleStealthLogo = () => {
    setLogoClicks((prev) => {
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
    onSelectChapter('overture');
  };

  // NOTE: Intentionally uses translucent rgba surfaces (no backdrop-blur) over the live WebGL canvas
  // so hardware & software WebGL compositing remain stall-free.
  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 h-12 border-b transition-colors duration-300 px-3.5 sm:px-8 lg:px-12 ${
          isLightSection
            ? 'bg-[#F5F5EC]/95 border-[#090A0F]/15 text-[#090A0F]'
            : 'bg-[#07080D]/90 border-white/10 text-[#F5F5EC]'
        }`}
      >
        <div className="max-w-[1440px] h-full mx-auto flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Zone (single line + clean chapter wayfinder) */}
          <div className="inline-flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={handleStealthLogo}
              className="w-6 h-6 rounded-full bg-[#C9F31D] text-[#090A0F] font-display font-extrabold text-[10px] flex items-center justify-center shrink-0"
              title="Alfin Sebastian · Top"
            >
              AS
            </button>
            <span className="text-xs font-display font-bold tracking-tight hidden md:inline whitespace-nowrap">
              Alfin Sebastian
            </span>
            <span
              className={`text-[11px] font-mono whitespace-nowrap truncate ${
                isLightSection ? 'text-[#4A600D]' : 'text-[#C9F31D]'
              }`}
            >
              <span className="sm:hidden">{currentChapter.roman} · {currentChapter.title}</span>
              <span className="hidden sm:inline">
                {currentChapter.index} · {currentChapter.title}
              </span>
            </span>
          </div>

          {/* Right Controls */}
          <div className="inline-flex items-center gap-1 sm:gap-2 shrink-0">
            <span className="hidden xl:inline text-[10px] font-mono tabular-nums opacity-55 pr-2">
              {String(progressPct).padStart(2, '0')}%
            </span>

            <button
              type="button"
              onClick={() => setIndexOpen(true)}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                isLightSection
                  ? 'hover:bg-[#090A0F]/10 text-[#090A0F]'
                  : 'hover:bg-white/10 text-[#F5F5EC]'
              }`}
            >
              <Menu className="w-3.5 h-3.5" />
              <span>Index</span>
            </button>

            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              aria-label="Open Printable Resume"
              title="Resume"
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                isLightSection
                  ? 'hover:bg-[#090A0F]/10 text-[#090A0F]'
                  : 'hover:bg-white/10 text-[#F5F5EC]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Resume</span>
            </button>

            <button
              type="button"
              onClick={onOpenTerminal}
              aria-label="Open CLI Console"
              title="CLI Console"
              className={`hidden sm:inline-flex p-1.5 rounded-full transition-colors ${
                isLightSection
                  ? 'hover:bg-[#090A0F]/10 text-[#090A0F]'
                  : 'hover:bg-white/10 text-[#F5F5EC]'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
            </button>

            {isAdminLoggedIn && (
              <button
                type="button"
                onClick={onOpenAdminDashboard}
                aria-label="Open Admin Dashboard"
                className="inline-flex p-1.5 rounded-full bg-[#C9F31D] text-[#090A0F]"
              >
                <Settings className="w-3.5 h-3.5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => switchMode('simple')}
              className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1 rounded-full text-[11px] sm:text-xs font-bold transition-colors whitespace-nowrap ${
                isLightSection
                  ? 'bg-[#090A0F] text-[#F5F5EC] hover:bg-[#4A600D]'
                  : 'bg-[#F5F5EC] text-[#090A0F] hover:bg-[#C9F31D]'
              }`}
            >
              <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span className="sm:hidden">Simple</span>
              <span className="hidden sm:inline">Simple Mode</span>
            </button>
          </div>
        </div>
      </header>

      {/* Quiet Right-Edge Vertical Depth Rail */}
      <nav
        aria-label="Spatial chapters"
        className="hidden lg:flex fixed right-4 xl:right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3 pointer-events-auto"
      >
        {SPATIAL_CHAPTERS.map((chap) => {
          const isActive = chap.id === activeChapterId;
          return (
            <button
              key={chap.id}
              type="button"
              onClick={() => onSelectChapter(chap.id)}
              className="group flex items-center gap-2 py-0.5 focus:outline-none"
              aria-label={`Jump to ${chap.index}: ${chap.title}`}
            >
              <span
                className={`text-[10px] font-mono px-1.5 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none ${
                  isLightSection
                    ? 'bg-[#F5F5EC]/95 text-[#090A0F]'
                    : 'bg-[#07080D]/95 text-[#C9F31D]'
                }`}
              >
                {chap.title}
              </span>
              <span
                className={`text-[10px] font-mono tabular-nums transition-colors ${
                  isActive
                    ? isLightSection
                      ? 'text-[#090A0F] font-bold'
                      : 'text-[#C9F31D] font-bold'
                    : isLightSection
                    ? 'text-[#090A0F]/45 group-hover:text-[#090A0F]'
                    : 'text-white/40 group-hover:text-white'
                }`}
              >
                {chap.index}
              </span>
              <span
                className={`block h-[1.5px] transition-all duration-200 ${
                  isActive
                    ? isLightSection
                      ? 'w-5 bg-[#090A0F]'
                      : 'w-5 bg-[#C9F31D]'
                    : isLightSection
                    ? 'w-2 bg-[#090A0F]/30 group-hover:w-4'
                    : 'w-2 bg-white/30 group-hover:w-4'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Full-Screen Spatial Index Overlay */}
      <AnimatePresence>
        {indexOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Spatial Studio Index"
            className="fixed inset-0 z-50 bg-[#07080D] text-[#F5F5EC] overflow-y-auto"
          >
            <div className="min-h-screen max-w-7xl mx-auto px-5 sm:px-10 py-5 sm:py-8 flex flex-col justify-between gap-5">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-[#C9F31D]">
                    Alfin Sebastian · Spatial Studio
                  </div>
                  <div className="text-xl sm:text-2xl font-display font-extrabold tracking-tight">
                    Waypoints &amp; Worlds
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIndexOpen(false)}
                  aria-label="Close Index"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 hover:border-[#C9F31D] text-xs font-mono text-[#F5F5EC] hover:text-[#C9F31D] transition-colors"
                >
                  <span>Close</span>
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto py-2">
                <div className="lg:col-span-7 divide-y divide-white/10 border-y border-white/10">
                  {SPATIAL_CHAPTERS.map((chap) => {
                    const isCurrent = chap.id === activeChapterId;
                    const isHover = chap.id === hoveredId;
                    return (
                      <button
                        key={chap.id}
                        type="button"
                        onMouseEnter={() => setHoveredId(chap.id)}
                        onFocus={() => setHoveredId(chap.id)}
                        onClick={() => {
                          setIndexOpen(false);
                          onSelectChapter(chap.id);
                        }}
                        className="w-full text-left py-3.5 sm:py-4 px-1 sm:px-2 grid grid-cols-12 gap-x-3 gap-y-1 items-center group transition-colors"
                      >
                        <div className="col-span-2 sm:col-span-1">
                          <span
                            className={`text-xs sm:text-sm font-serif italic tabular-nums ${
                              isCurrent || isHover ? 'text-[#C9F31D]' : 'text-white/45'
                            }`}
                          >
                            {chap.roman}
                          </span>
                        </div>

                        <div className="col-span-9 sm:col-span-6 min-w-0 space-y-0.5">
                          <div
                            className={`font-display font-extrabold text-lg sm:text-xl xl:text-2xl tracking-tight leading-tight transition-colors ${
                              isHover ? 'text-[#C9F31D]' : 'text-[#F5F5EC]'
                            }`}
                          >
                            {chap.title}
                          </div>
                          <div className="font-serif italic text-sm text-white/60 leading-snug">
                            {chap.subtitle}
                          </div>
                        </div>

                        <div className="col-span-1 sm:col-span-5 flex items-center justify-end gap-3 shrink-0">
                          <span className="hidden md:inline text-[11px] font-mono text-white/50 text-right whitespace-nowrap">
                            {chap.meta}
                          </span>
                          <ArrowUpRight
                            className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-transform ${
                              isHover
                                ? 'text-[#C9F31D] translate-x-0.5 -translate-y-0.5'
                                : 'text-white/35'
                            }`}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="hidden lg:block lg:col-span-5 space-y-4">
                  <div className="aspect-[4/3] overflow-hidden border border-white/15 bg-[#11131A] relative">
                    <img
                      src={hoveredChapter.previewImage}
                      alt={hoveredChapter.previewCaption}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#07080D]/85 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-mono text-[#F5F5EC]">
                      <span>{hoveredChapter.previewCaption}</span>
                      <span className="text-[#C9F31D]">Stage {hoveredChapter.roman}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10 text-xs font-mono text-white/60">
                <div>Keys: 1–6 fly to stages · M switches modes · Esc closes</div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIndexOpen(false);
                      setResumeOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/20 hover:border-[#C9F31D] text-[#F5F5EC] transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#C9F31D]" />
                    <span>Printable Resume</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIndexOpen(false);
                      switchMode('simple');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C9F31D] text-[#090A0F] font-bold"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Switch to Simple Mode</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
