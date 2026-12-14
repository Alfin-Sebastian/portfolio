import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import { useExperienceMode } from '../../context/ExperienceModeContext';
import { SPATIAL_CHAPTERS } from '../spatial/spatialConfig';
import SpatialStageCanvas from '../spatial/SpatialStageCanvas';
import {
  SpatialTopBar,
  FloatingGalleryDock,
  ExhibitionSpotlight,
  SpatialIndexOverlay,
} from '../spatial/SpatialChrome';
import ChapterOverture from '../spatial/ChapterOverture';
import ChapterSwipeRide from '../spatial/ChapterSwipeRide';
import ChapterUrbanServe from '../spatial/ChapterUrbanServe';
import ChapterArchitecture from '../spatial/ChapterArchitecture';
import ChapterArchivePitch from '../spatial/ChapterArchivePitch';
import ChapterColophon from '../spatial/ChapterColophon';

function normalizeAct(actId) {
  if (!actId) return 'overture';
  const map = {
    hero: 'overture',
    projects: 'swiperide',
    swiperide: 'swiperide',
    urbanserve: 'urbanserve',
    architecture: 'architecture',
    skills: 'architecture',
    archive: 'archive',
    credentials: 'archive',
    education: 'archive',
    passions: 'archive',
    contact: 'dispatch',
    dispatch: 'dispatch',
  };
  if (map[actId]) return map[actId];
  const exists = SPATIAL_CHAPTERS.some((c) => c.id === actId);
  return exists ? actId : 'overture';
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

  // Normalized active wing ID and numeric index 0..5
  const initialAct = normalizeAct(pendingScrollAct || activeWorld);
  const [activeChapterId, setActiveChapterId] = useState(initialAct);
  const [focusTarget, setFocusTarget] = useState(null);
  const [indexOpen, setIndexOpen] = useState(false);
  const [finderOpen, setFinderOpen] = useState(false);
  const [tourPlaying, setTourPlaying] = useState(false);
  const [tourProgress, setTourProgress] = useState(0);
  const [slideDir, setSlideDir] = useState(1);

  const stageScrollRef = useRef(null);
  const chapterTimelineRef = useRef(
    Math.max(0, SPATIAL_CHAPTERS.findIndex((c) => c.id === initialAct))
  );
  const overtureStateRef = useRef({ spinSpeed: 1, palette: 'lime' });
  const swipeStateRef = useRef({ matchMode: 'swipe', rideStage: 1, sosActive: false });
  const urbanStateRef = useRef({ activeRoleIdx: 0 });
  const archStateRef = useRef({ activeLayerIdx: 0, scenarioIdx: 0 });
  const touchStartRef = useRef(null);

  const activeIdx = Math.max(
    0,
    SPATIAL_CHAPTERS.findIndex((c) => c.id === activeChapterId)
  );
  const activeChapter = SPATIAL_CHAPTERS[activeIdx] || SPATIAL_CHAPTERS[0];
  const isLightChapter = activeChapter.tone === 'light';

  const flyToWing = useCallback(
    (rawTargetId, nextFocus = null) => {
      const targetId = normalizeAct(rawTargetId);
      const nextIdx = Math.max(
        0,
        SPATIAL_CHAPTERS.findIndex((c) => c.id === targetId)
      );

      setActiveChapterId((prevId) => {
        const prevIdx = Math.max(
          0,
          SPATIAL_CHAPTERS.findIndex((c) => c.id === prevId)
        );
        setSlideDir(nextIdx >= prevIdx ? 1 : -1);
        return targetId;
      });

      setActiveWorld(targetId, { instant: true });

      if (nextFocus) {
        setFocusTarget({ ...nextFocus, ts: Date.now() });
      } else {
        setFocusTarget(null);
      }

      // Reset wing internal scroll smoothly to top on room switch
      if (stageScrollRef.current) {
        stageScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }

      // Fly Three.js spatial camera smoothly along the Z corridor
      gsap.killTweensOf(chapterTimelineRef);
      gsap.to(chapterTimelineRef, {
        current: nextIdx,
        duration: 1.05,
        ease: 'power3.inOut',
      });
    },
    [setActiveWorld]
  );

  // Sync external navigation triggers (e.g. from Mode switch / Terminal command)
  useEffect(() => {
    if (!pendingScrollAct) return;
    flyToWing(pendingScrollAct);
    clearPendingScroll();
  }, [pendingScrollAct, flyToWing, clearPendingScroll]);

  // Also keep activeChapterId aligned if Context URL/activeWorld changes externally
  useEffect(() => {
    const normalized = normalizeAct(activeWorld);
    if (normalized !== activeChapterId) {
      flyToWing(normalized);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeWorld]);

  // Auto Guided Tour loop
  useEffect(() => {
    if (!tourPlaying || indexOpen || finderOpen || terminalOpen || resumeOpen || adminOpen) {
      return undefined;
    }
    const durationMs = 7500;
    const stepMs = 100;
    let elapsed = 0;
    const timer = window.setInterval(() => {
      elapsed += stepMs;
      setTourProgress(elapsed / durationMs);
      if (elapsed >= durationMs) {
        elapsed = 0;
        const nextIdx = (activeIdx + 1) % SPATIAL_CHAPTERS.length;
        flyToWing(SPATIAL_CHAPTERS[nextIdx].id);
      }
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [
    tourPlaying,
    activeIdx,
    flyToWing,
    indexOpen,
    finderOpen,
    terminalOpen,
    resumeOpen,
    adminOpen,
  ]);

  // Keyboard navigation across Wings, Finder (/ or Ctrl+K), Map (M), Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      const targetTag = (e.target?.tagName || '').toLowerCase();
      const inInput =
        targetTag === 'input' || targetTag === 'textarea' || e.target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIndexOpen(false);
        setFinderOpen((v) => !v);
        return;
      }

      if (e.key === 'Escape') {
        if (finderOpen) setFinderOpen(false);
        else if (indexOpen) setIndexOpen(false);
        return;
      }

      if (inInput || terminalOpen || resumeOpen || adminOpen) return;

      if (e.key === '/') {
        e.preventDefault();
        setIndexOpen(false);
        setFinderOpen(true);
        return;
      }

      if (e.key.toLowerCase() === 'm' && !finderOpen) {
        e.preventDefault();
        setIndexOpen((v) => !v);
        return;
      }

      if (indexOpen || finderOpen) return;

      if (e.key === 'ArrowRight' || e.key === ']') {
        e.preventDefault();
        setTourPlaying(false);
        if (activeIdx < SPATIAL_CHAPTERS.length - 1) {
          flyToWing(SPATIAL_CHAPTERS[activeIdx + 1].id);
        }
      } else if (e.key === 'ArrowLeft' || e.key === '[') {
        e.preventDefault();
        setTourPlaying(false);
        if (activeIdx > 0) {
          flyToWing(SPATIAL_CHAPTERS[activeIdx - 1].id);
        }
      } else if (e.key >= '1' && e.key <= '6') {
        e.preventDefault();
        setTourPlaying(false);
        const chap = SPATIAL_CHAPTERS[Number(e.key) - 1];
        if (chap) flyToWing(chap.id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIdx, flyToWing, indexOpen, finderOpen, terminalOpen, resumeOpen, adminOpen]);

  // Project extraction preserved safely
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

  // State bridges to Three.js SpatialStageCanvas
  const syncOvertureState = useCallback((next) => {
    overtureStateRef.current = { ...overtureStateRef.current, ...next };
  }, []);
  const syncSwipeState = useCallback((next) => {
    swipeStateRef.current = { ...swipeStateRef.current, ...next };
  }, []);
  const syncUrbanState = useCallback((next) => {
    urbanStateRef.current = { ...urbanStateRef.current, ...next };
  }, []);
  const syncArchState = useCallback((next) => {
    archStateRef.current = { ...archStateRef.current, ...next };
  }, []);

  const handleTouchStart = (e) => {
    if (e.touches?.length === 1) {
      touchStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
    }
  };
  const handleTouchEnd = (e) => {
    if (!touchStartRef.current || e.changedTouches?.length !== 1) return;
    // Ignore swipe inside draggable card decks or horizontally scrollable areas
    if (
      e.target?.closest?.(
        '[data-swipe-deck="true"], .overflow-x-auto, [data-no-wing-swipe="true"]'
      )
    ) {
      touchStartRef.current = null;
      return;
    }
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 78 && Math.abs(dx) > Math.abs(dy) * 1.8) {
      setTourPlaying(false);
      if (dx < 0 && activeIdx < SPATIAL_CHAPTERS.length - 1) {
        flyToWing(SPATIAL_CHAPTERS[activeIdx + 1].id);
      } else if (dx > 0 && activeIdx > 0) {
        flyToWing(SPATIAL_CHAPTERS[activeIdx - 1].id);
      }
    }
  };

  return (
    <div
      data-exhibition-root="true"
      data-exhibition-light={isLightChapter ? 'true' : 'false'}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`fixed inset-0 z-10 overflow-hidden transition-colors duration-700 ${
        isLightChapter ? 'bg-[#F4F3EA] text-[#111214]' : 'bg-[#07080D] text-[#F5F5EC]'
      }`}
    >
      {/* Persistent Three.js 3D Exhibition Backdrop */}
      <SpatialStageCanvas
        chapterTimelineRef={chapterTimelineRef}
        overtureStateRef={overtureStateRef}
        swipeStateRef={swipeStateRef}
        urbanStateRef={urbanStateRef}
        archStateRef={archStateRef}
      />

      {/* Light Alabaster Wash Overlay for Wing III (UrbanServe) so dark WebGL melts cleanly */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-[1] pointer-events-none transition-opacity duration-700 ${
          isLightChapter ? 'opacity-90' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(ellipse 90% 80% at 75% 22%, rgba(201,243,29,0.16), transparent 58%), linear-gradient(180deg, rgba(244,243,234,0.92), rgba(244,243,234,0.88))',
        }}
      />

      {/* Top Museum HUD Bar */}
      <SpatialTopBar
        activeChapter={activeChapter}
        activeIdx={activeIdx}
        totalChapters={SPATIAL_CHAPTERS.length}
        isLightChapter={isLightChapter}
        isAdminLoggedIn={isAdminLoggedIn}
        tourPlaying={tourPlaying}
        onToggleTour={() => {
          setTourPlaying((v) => !v);
          setTourProgress(0);
        }}
        onOpenFinder={() => setFinderOpen(true)}
        onOpenIndex={() => setIndexOpen(true)}
        onOpenTerminal={onOpenTerminal}
        onOpenResume={() => setResumeOpen(true)}
        onExitToSimple={() => switchMode('simple')}
        onOpenAdminDashboard={() => {
          onOpenAdminDashboard?.();
        }}
      />

      {/* Spatial Interactive Theater Stage */}
      <main
        ref={stageScrollRef}
        className="relative z-10 h-full w-full overflow-y-auto overflow-x-hidden px-4 sm:px-8 lg:px-10 pt-[74px] sm:pt-20 pb-24 sm:pb-28 flex flex-col"
      >
        <div className="max-w-[1400px] w-full mx-auto my-auto">
          <AnimatePresence mode="wait" custom={slideDir}>
            <motion.div
              key={activeChapterId}
              custom={slideDir}
              initial={{
                opacity: 0,
                x: slideDir > 0 ? 48 : -48,
                scale: 0.98,
                filter: 'blur(4px)',
              }}
              animate={{
                opacity: 1,
                x: 0,
                scale: 1,
                filter: 'blur(0px)',
              }}
              exit={{
                opacity: 0,
                x: slideDir > 0 ? -48 : 48,
                scale: 0.98,
                filter: 'blur(4px)',
              }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              {activeChapterId === 'overture' && (
                <ChapterOverture
                  personal={data?.personal}
                  stats={data?.personal?.stats || []}
                  onAdvance={() => flyToWing('swiperide')}
                  onJumpAct={(id) => flyToWing(id)}
                  onSyncOvertureState={syncOvertureState}
                />
              )}

              {activeChapterId === 'swiperide' && (
                <ChapterSwipeRide
                  project={swipeProject}
                  focusTarget={focusTarget}
                  onSyncSwipeState={syncSwipeState}
                />
              )}

              {activeChapterId === 'urbanserve' && (
                <ChapterUrbanServe
                  project={urbanProject}
                  extraProjects={extraProjects}
                  focusTarget={focusTarget}
                  onSyncUrbanState={syncUrbanState}
                />
              )}

              {activeChapterId === 'architecture' && (
                <ChapterArchitecture
                  skillsData={data?.skills?.categories || data?.skillCategories || []}
                  focusTarget={focusTarget}
                  onSyncArchState={syncArchState}
                />
              )}

              {activeChapterId === 'archive' && (
                <ChapterArchivePitch
                  education={data?.education || []}
                  experience={data?.experience || []}
                  events={data?.events || []}
                  certifications={data?.certifications || []}
                  languages={data?.languages || []}
                  interests={data?.interests || []}
                  focusTarget={focusTarget}
                />
              )}

              {activeChapterId === 'dispatch' && (
                <ChapterColophon
                  personal={data?.personal}
                  onOpenTerminal={onOpenTerminal}
                  onOpenResume={() => setResumeOpen(true)}
                  onJumpAct={(id) => flyToWing(id)}
                  onTriggerAdmin={() => {
                    if (isAdminLoggedIn) onOpenAdminDashboard?.();
                    else onOpenAdminLogin?.();
                  }}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Bottom Floating Gallery Dock */}
      <FloatingGalleryDock
        activeIdx={activeIdx}
        isLightChapter={isLightChapter}
        tourPlaying={tourPlaying}
        tourProgress={tourProgress}
        onSelectChapter={(id) => {
          setTourPlaying(false);
          flyToWing(id);
        }}
        onPrev={() => {
          setTourPlaying(false);
          if (activeIdx > 0) flyToWing(SPATIAL_CHAPTERS[activeIdx - 1].id);
        }}
        onNext={() => {
          setTourPlaying(false);
          if (activeIdx < SPATIAL_CHAPTERS.length - 1) {
            flyToWing(SPATIAL_CHAPTERS[activeIdx + 1].id);
          }
        }}
        onToggleTour={() => {
          setTourPlaying((v) => !v);
          setTourProgress(0);
        }}
      />

      {/* Spotlight Search & Deep Teleport */}
      <ExhibitionSpotlight
        isOpen={finderOpen}
        onClose={() => setFinderOpen(false)}
        data={data}
        onTeleport={(wingId, nextFocus) => {
          setTourPlaying(false);
          flyToWing(wingId, nextFocus);
        }}
      />

      {/* Interactive 6-Room Gallery Floorplan */}
      <SpatialIndexOverlay
        isOpen={indexOpen}
        onClose={() => setIndexOpen(false)}
        activeChapterId={activeChapterId}
        onSelectChapter={(id) => {
          setTourPlaying(false);
          flyToWing(id);
        }}
      />
    </div>
  );
}
