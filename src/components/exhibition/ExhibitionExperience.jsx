import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, LayoutGroup, useReducedMotion } from 'framer-motion';
import { useExperienceMode } from '../../context/ExperienceModeContext';
import {
  EXHIBITION_CARDS,
  getExhibitById,
  normalizeExhibitId,
} from './exhibitionConfig';
import ExhibitionAmbientCanvas from './ExhibitionAmbientCanvas';
import ExhibitionGallery from './ExhibitionGallery';
import {
  ExhibitTopBar,
  ExhibitSectionFooter,
  ExhibitDirectoryOverlay,
  ExhibitFinderModal,
} from './ExhibitChrome';
import ExhibitAbout from './ExhibitAbout';
import ExhibitSwipeRide from './ExhibitSwipeRide';
import ExhibitUrbanServe from './ExhibitUrbanServe';
import ExhibitSkills from './ExhibitSkills';
import ExhibitCertifications from './ExhibitCertifications';
import ExhibitJourney from './ExhibitJourney';
import ExhibitEducation from './ExhibitEducation';
import ExhibitContact from './ExhibitContact';

function PortalVectorTrace({ motif, accent }) {
  const stroke = accent || '#C9F31D';
  const paths = {
    overture: 'M 20 50 L 90 15 L 160 50 L 90 85 Z',
    radar: 'M 15 80 C 55 70, 72 20, 112 36 C 142 46, 152 22, 168 18',
    lattice: 'M 25 25 L 90 50 L 155 25 M 40 78 L 90 50 L 140 78',
    orbit: 'M 20 50 A 70 24 0 1 0 160 50 A 70 24 0 1 0 20 50',
    seal: 'M 90 12 L 130 35 L 130 70 L 90 92 L 50 70 L 50 35 Z',
    pitch: 'M 20 75 Q 72 18 118 34 L 160 48',
    branch: 'M 20 72 L 160 72 M 50 72 C 66 72, 70 26, 92 26 L 122 26 C 138 26, 140 72, 152 72',
    monolith: 'M 30 82 L 30 52 L 58 52 L 58 82 M 76 82 L 76 34 L 104 34 L 104 82 M 122 82 L 122 14 L 150 14 L 150 82',
    pulse: 'M 20 50 L 55 50 L 72 24 L 90 76 L 108 38 L 124 50 L 160 50',
  };

  return (
    <svg viewBox="0 0 180 100" className="w-40 h-22 mx-auto">
      <motion.path
        d={paths[motif] || paths.overture}
        fill="none"
        stroke={stroke}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0.3 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

export default function ExhibitionExperience({
  data,
  isAdminLoggedIn = false,
  terminalOpen,
  resumeOpen,
  adminOpen,
  onOpenTerminal,
  onOpenAdminLogin,
  onOpenAdminDashboard,
}) {
  const {
    activeWorld,
    setActiveWorld,
    pendingScrollAct,
    clearPendingScroll,
    setResumeOpen,
    switchMode,
  } = useExperienceMode();

  const prefersReduced = useReducedMotion();
  const initialExhibit = normalizeExhibitId(pendingScrollAct || activeWorld);

  const [expandedId, setExpandedId] = useState(initialExhibit);
  const [galleryIndex, setGalleryIndex] = useState(() => {
    if (!initialExhibit) return 0;
    const idx = EXHIBITION_CARDS.findIndex((c) => c.id === initialExhibit);
    return idx >= 0 ? idx : 0;
  });
  const [focusTarget, setFocusTarget] = useState(null);
  const [directoryOpen, setDirectoryOpen] = useState(false);
  const [finderOpen, setFinderOpen] = useState(false);
  const [introVisible, setIntroVisible] = useState(!prefersReduced && !initialExhibit);
  const [portalCard, setPortalCard] = useState(null);

  const sectionScrollRef = useRef(null);
  const portalTimerRef = useRef(null);

  useEffect(() => {
    if (!introVisible) return undefined;
    const timer = window.setTimeout(() => setIntroVisible(false), 580);
    return () => window.clearTimeout(timer);
  }, [introVisible]);

  useEffect(() => {
    return () => {
      if (portalTimerRef.current) window.clearTimeout(portalTimerRef.current);
    };
  }, []);

  const openExhibit = useCallback(
    (exhibitId, nextFocus = null) => {
      const normalized = normalizeExhibitId(exhibitId) || 'about';
      const idx = EXHIBITION_CARDS.findIndex((c) => c.id === normalized);
      const targetCard = getExhibitById(normalized);

      if (idx >= 0) setGalleryIndex(idx);

      if (!prefersReduced) {
        if (portalTimerRef.current) window.clearTimeout(portalTimerRef.current);
        setPortalCard(targetCard);
        portalTimerRef.current = window.setTimeout(() => {
          setExpandedId(normalized);
          setActiveWorld(normalized, { scroll: false });
          setFocusTarget(nextFocus ? { ...nextFocus, ts: Date.now() } : null);
          window.setTimeout(() => {
            sectionScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
          }, 16);
        }, 180);

        window.setTimeout(() => {
          setPortalCard(null);
        }, 500);
      } else {
        setExpandedId(normalized);
        setActiveWorld(normalized, { scroll: false });
        setFocusTarget(nextFocus ? { ...nextFocus, ts: Date.now() } : null);
      }
    },
    [prefersReduced, setActiveWorld]
  );

  const returnToGallery = useCallback(() => {
    setExpandedId(null);
    setFocusTarget(null);
    setActiveWorld('overture', { scroll: false });
  }, [setActiveWorld]);

  useEffect(() => {
    if (!pendingScrollAct) return;
    const normalized = normalizeExhibitId(pendingScrollAct);
    if (normalized) {
      openExhibit(normalized);
    } else {
      returnToGallery();
    }
    clearPendingScroll();
  }, [pendingScrollAct, openExhibit, returnToGallery, clearPendingScroll]);

  useEffect(() => {
    const normalized = normalizeExhibitId(activeWorld);
    if (!normalized && expandedId !== null && activeWorld === 'overture') {
      setExpandedId(null);
    } else if (normalized && normalized !== expandedId && !portalCard) {
      const idx = EXHIBITION_CARDS.findIndex((c) => c.id === normalized);
      if (idx >= 0) setGalleryIndex(idx);
      setExpandedId(normalized);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeWorld]);

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = (e.target?.tagName || '').toLowerCase();
      const inInput = tag === 'input' || tag === 'textarea' || e.target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setDirectoryOpen(false);
        setFinderOpen((v) => !v);
        return;
      }

      if (e.key === 'Escape') {
        if (finderOpen) setFinderOpen(false);
        else if (directoryOpen) setDirectoryOpen(false);
        else if (expandedId) returnToGallery();
        return;
      }

      if (inInput || terminalOpen || resumeOpen || adminOpen) return;

      if (e.key === '/') {
        e.preventDefault();
        setDirectoryOpen(false);
        setFinderOpen(true);
        return;
      }

      if (e.key.toLowerCase() === 'm' && !e.shiftKey && !finderOpen) {
        e.preventDefault();
        setDirectoryOpen((v) => !v);
        return;
      }

      if (finderOpen || directoryOpen) return;

      if (!expandedId) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          setGalleryIndex((prev) => (prev + 1) % EXHIBITION_CARDS.length);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setGalleryIndex((prev) => (prev - 1 + EXHIBITION_CARDS.length) % EXHIBITION_CARDS.length);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          const activeCard = EXHIBITION_CARDS[galleryIndex];
          if (activeCard) openExhibit(activeCard.id);
        }
      }

      if (e.key >= '1' && e.key <= '8') {
        e.preventDefault();
        const card = EXHIBITION_CARDS[Number(e.key) - 1];
        if (card) {
          if (expandedId) openExhibit(card.id);
          else setGalleryIndex(Number(e.key) - 1);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    expandedId,
    galleryIndex,
    finderOpen,
    directoryOpen,
    terminalOpen,
    resumeOpen,
    adminOpen,
    openExhibit,
    returnToGallery,
  ]);

  const activeCard = EXHIBITION_CARDS[galleryIndex] || EXHIBITION_CARDS[0];
  const expandedCard = expandedId ? getExhibitById(expandedId) : null;
  const ambientCard = portalCard || expandedCard || activeCard;

  const projects = useMemo(
    () => (Array.isArray(data?.projects) ? data.projects : []),
    [data?.projects]
  );
  const swipeProject = useMemo(
    () => projects.find((p) => /swipe/i.test(p.title || '')) || projects[0] || null,
    [projects]
  );
  const urbanProject = useMemo(
    () => projects.find((p) => /urban/i.test(p.title || '')) || projects[1] || null,
    [projects]
  );
  const extraProjects = useMemo(
    () => projects.filter((p) => p !== swipeProject && p !== urbanProject),
    [projects, swipeProject, urbanProject]
  );

  return (
    <div
      data-exhibition-root="true"
      data-exhibition-light="false"
      className="fixed inset-0 z-10 overflow-hidden bg-[#07080D] text-[#F5F5EC] font-sans"
    >
      <ExhibitionAmbientCanvas
        accentHex={ambientCard.accent}
        secondaryHex={ambientCard.secondaryAccent}
        isExpanded={Boolean(expandedCard)}
        activeIndex={galleryIndex}
      />

      {/* Opening Curtain Reveal */}
      <AnimatePresence>
        {introVisible && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#07080D] flex items-center justify-center pointer-events-none"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-center space-y-2.5"
            >
              <PortalVectorTrace motif="overture" accent="#C9F31D" />
              <div className="font-display font-extrabold text-3xl sm:text-5xl text-[#F5F5EC] tracking-tight">
                {data?.personal?.name || 'Alfin Sebastian'}
              </div>
              <div className="text-xs font-mono text-[#C9F31D] tracking-[0.2em]">
                Spatial Motion Atlas
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Thematic Aperture Transition Between Chapters */}
      <AnimatePresence>
        {portalCard && (
          <motion.div
            key={`portal-${portalCard.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-[#07080D]/95 flex items-center justify-center pointer-events-none"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.06, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="text-center space-y-2 px-6"
            >
              <PortalVectorTrace motif={portalCard.motif} accent={portalCard.accent} />
              <div className="text-xs font-mono font-bold" style={{ color: portalCard.accent }}>
                Chapter {portalCard.index}
              </div>
              <div className="font-display font-extrabold text-3xl sm:text-5xl text-[#F5F5EC]">
                {portalCard.title}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Minimal 3-Zone Top Bar */}
      <ExhibitTopBar
        activeCard={activeCard}
        expandedCard={expandedCard}
        onBackToGallery={returnToGallery}
        onSelectExhibit={(id) => openExhibit(id)}
        onOpenDirectory={() => setDirectoryOpen(true)}
        onOpenFinder={() => setFinderOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        onOpenTerminal={onOpenTerminal}
        onExitToSimple={() => switchMode('simple')}
        isAdminLoggedIn={isAdminLoggedIn}
        onOpenAdminDashboard={onOpenAdminDashboard}
      />

      <LayoutGroup>
        <AnimatePresence mode="wait">
          {!expandedCard ? (
            <motion.div
              key="gallery-stage"
              initial={prefersReduced ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 h-full w-full"
            >
              <ExhibitionGallery
                cards={EXHIBITION_CARDS}
                activeIndex={galleryIndex}
                onChangeIndex={setGalleryIndex}
                onOpenExhibit={(id) => openExhibit(id)}
                personal={data?.personal}
              />
            </motion.div>
          ) : (
            <motion.main
              key={`exhibit-${expandedCard.id}`}
              ref={sectionScrollRef}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: 10 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 h-full w-full overflow-y-auto overflow-x-hidden px-4 sm:px-8 lg:px-10 pt-[88px] sm:pt-[98px] pb-14"
            >
              <motion.div
                layoutId={`exhibit-card-${expandedCard.id}`}
                className="max-w-[1380px] w-full mx-auto"
              >
                {expandedCard.id === 'about' && (
                  <ExhibitAbout
                    personal={data?.personal}
                    languages={data?.languages || []}
                    interests={data?.interests || []}
                    onNavigateExhibit={(id) => openExhibit(id)}
                    onOpenResume={() => setResumeOpen(true)}
                  />
                )}

                {expandedCard.id === 'swiperide' && (
                  <ExhibitSwipeRide project={swipeProject} focusTarget={focusTarget} />
                )}

                {expandedCard.id === 'urbanserve' && (
                  <ExhibitUrbanServe
                    project={urbanProject}
                    extraProjects={extraProjects}
                    focusTarget={focusTarget}
                  />
                )}

                {expandedCard.id === 'skills' && (
                  <ExhibitSkills
                    skillsData={data?.skills?.categories || data?.skillCategories || []}
                    focusTarget={focusTarget}
                  />
                )}

                {expandedCard.id === 'certifications' && (
                  <ExhibitCertifications
                    certifications={data?.certifications || []}
                    focusTarget={focusTarget}
                  />
                )}

                {expandedCard.id === 'journey' && (
                  <ExhibitJourney
                    events={data?.events || []}
                    experience={data?.experience || []}
                    interests={data?.interests || []}
                  />
                )}

                {expandedCard.id === 'education' && (
                  <ExhibitEducation
                    education={data?.education || []}
                    focusTarget={focusTarget}
                  />
                )}

                {expandedCard.id === 'contact' && (
                  <ExhibitContact
                    personal={data?.personal}
                    onOpenTerminal={onOpenTerminal}
                    onOpenResume={() => setResumeOpen(true)}
                    onTriggerAdmin={() => {
                      if (isAdminLoggedIn) onOpenAdminDashboard?.();
                      else onOpenAdminLogin?.();
                    }}
                  />
                )}

                <ExhibitSectionFooter
                  expandedCard={expandedCard}
                  onBackToGallery={returnToGallery}
                  onPrevExhibit={(id) => openExhibit(id)}
                  onNextExhibit={(id) => openExhibit(id)}
                />
              </motion.div>
            </motion.main>
          )}
        </AnimatePresence>
      </LayoutGroup>

      <ExhibitFinderModal
        isOpen={finderOpen}
        onClose={() => setFinderOpen(false)}
        data={data}
        onTeleport={(exhibitId, nextFocus) => openExhibit(exhibitId, nextFocus)}
      />

      <ExhibitDirectoryOverlay
        isOpen={directoryOpen}
        onClose={() => setDirectoryOpen(false)}
        activeId={expandedCard?.id || activeCard.id}
        onSelectExhibit={(id) => openExhibit(id)}
        onReturnToGallery={returnToGallery}
      />
    </div>
  );
}
