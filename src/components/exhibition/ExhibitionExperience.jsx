import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useExperienceMode } from '../../context/ExperienceModeContext';
import { SPATIAL_CHAPTERS } from '../spatial/spatialConfig';
import SpatialStageCanvas from '../spatial/SpatialStageCanvas';
import SpatialChrome from '../spatial/SpatialChrome';
import ChapterOverture from '../spatial/ChapterOverture';
import ChapterSwipeRide from '../spatial/ChapterSwipeRide';
import ChapterUrbanServe from '../spatial/ChapterUrbanServe';
import ChapterArchitecture from '../spatial/ChapterArchitecture';
import ChapterArchivePitch from '../spatial/ChapterArchivePitch';
import ChapterColophon from '../spatial/ChapterColophon';

export default function ExhibitionExperience({
  data,
  terminalOpen,
  resumeOpen,
  adminOpen,
  onOpenTerminal,
  onOpenAdminLogin,
  onOpenAdminDashboard,
}) {
  const { activeWorld, setActiveWorld, pendingScrollAct, clearPendingScroll } =
    useExperienceMode();
  const [observedAct, setObservedAct] = useState(activeWorld || 'overture');

  const scrollProgressRef = useRef(0);
  const chapterTimelineRef = useRef(0);
  const activeChapterRef = useRef(activeWorld || 'overture');
  const swipeStateRef = useRef({
    matchMode: 'swipe',
    rideStage: 1,
    sosActive: false,
  });
  const urbanStateRef = useRef({ activeRoleIdx: 0 });
  const archStateRef = useRef({ activeLayerIdx: 0, scenarioIdx: 0 });

  const handleSyncSwipeState = useCallback((nextState) => {
    swipeStateRef.current = nextState;
  }, []);

  const handleSyncUrbanState = useCallback((nextState) => {
    urbanStateRef.current = nextState;
  }, []);

  const handleSyncArchState = useCallback((nextState) => {
    archStateRef.current = nextState;
  }, []);

  const scrollToAct = useCallback(
    (actId) => {
      const el = document.getElementById(`act-${actId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setObservedAct(actId);
      activeChapterRef.current = actId;
      setActiveWorld(actId, { scroll: false });
    },
    [setActiveWorld]
  );

  // Scroll to target act when arriving from Simple Mode section CTA or URL ?act=...
  useEffect(() => {
    if (!pendingScrollAct) return undefined;
    const timer = setTimeout(() => {
      const el = document.getElementById(`act-${pendingScrollAct}`);
      if (el) {
        el.scrollIntoView({ behavior: 'auto', block: 'start' });
        setObservedAct(pendingScrollAct);
        activeChapterRef.current = pendingScrollAct;
      }
      clearPendingScroll();
    }, 60);
    return () => clearTimeout(timer);
  }, [pendingScrollAct, clearPendingScroll]);

  // Continuously update global scrollProgressRef + deterministic per-chapter timeline (0.0 -> 5.0)
  useEffect(() => {
    const sections = SPATIAL_CHAPTERS.map((a) =>
      document.getElementById(`act-${a.id}`)
    ).filter(Boolean);
    if (sections.length === 0) return undefined;

    const updateFromScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const scrollY = window.scrollY;
      scrollProgressRef.current = Math.min(Math.max(scrollY / maxScroll, 0), 1);

      // Map scroll probe position deterministically to section indices [0..N-1]
      const tops = sections.map((sec) => sec.getBoundingClientRect().top + scrollY);
      const probeScroll = scrollY + window.innerHeight * 0.28;
      let timelineVal = 0;
      if (probeScroll >= tops[tops.length - 1]) {
        timelineVal = tops.length - 1;
      } else {
        for (let i = 0; i < tops.length - 1; i++) {
          if (probeScroll >= tops[i] && probeScroll < tops[i + 1]) {
            const span = Math.max(tops[i + 1] - tops[i], 1);
            timelineVal = i + (probeScroll - tops[i]) / span;
            break;
          }
        }
      }
      chapterTimelineRef.current = timelineVal;

      const probeY = window.innerHeight * 0.3;
      let current = sections[0].getAttribute('data-act') || 'overture';
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          current = sec.getAttribute('data-act') || current;
          break;
        }
      }
      if (activeChapterRef.current !== current) {
        activeChapterRef.current = current;
        setObservedAct(current);
      }
    };

    let rafId = null;
    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(() => {
          rafId = null;
          updateFromScroll();
        });
      }
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  // Keyboard shortcuts 1-6 jump straight to chapters I-VI
  useEffect(() => {
    const onKeyDown = (e) => {
      if (terminalOpen || resumeOpen || adminOpen) return;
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
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= SPATIAL_CHAPTERS.length) {
        e.preventDefault();
        scrollToAct(SPATIAL_CHAPTERS[n - 1].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [terminalOpen, resumeOpen, adminOpen, scrollToAct]);

  const projects = data?.projects || [];
  const swipeRide = projects.find((p) => p.id === 'swiperide') || projects[0];
  const urbanServe = projects.find((p) => p.id === 'urbanserve') || projects[1];
  const extraProjects = projects.filter(
    (p) => p.id !== swipeRide?.id && p.id !== urbanServe?.id
  );

  return (
    <div className="min-h-screen bg-[#07080D] text-[#F5F5EC] selection:bg-[#C9F31D] selection:text-[#090A0F]">
      {/* Persistent Full-Viewport WebGL Camera Corridor */}
      <SpatialStageCanvas
        chapterTimelineRef={chapterTimelineRef}
        swipeStateRef={swipeStateRef}
        urbanStateRef={urbanStateRef}
        archStateRef={archStateRef}
      />

      <SpatialChrome
        activeChapterId={observedAct}
        scrollProgressRef={scrollProgressRef}
        onSelectChapter={scrollToAct}
        onOpenTerminal={onOpenTerminal}
        onOpenAdminLogin={onOpenAdminLogin}
        onOpenAdminDashboard={onOpenAdminDashboard}
      />

      <main className="relative z-10">
        <ChapterOverture
          personal={data?.personal || {}}
          onAdvance={() => scrollToAct('swiperide')}
        />

        <ChapterSwipeRide
          project={swipeRide}
          onSyncSwipeState={handleSyncSwipeState}
        />

        <ChapterUrbanServe
          project={urbanServe}
          extraProjects={extraProjects}
          onSyncUrbanState={handleSyncUrbanState}
        />

        <ChapterArchitecture
          skillsData={data?.skills}
          onSyncArchState={handleSyncArchState}
        />

        <ChapterArchivePitch
          education={data?.education || []}
          experience={data?.experience || []}
          events={data?.events || []}
          certifications={data?.certifications || []}
          languages={data?.languages || []}
          interests={data?.interests || []}
        />

        <ChapterColophon
          personal={data?.personal || {}}
          onOpenTerminal={onOpenTerminal}
        />
      </main>
    </div>
  );
}
