import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';

const ExperienceModeContext = createContext(null);

export const VALID_ACTS = [
  'overture',
  'gallery',
  'about',
  'swiperide',
  'urbanserve',
  'skills',
  'certifications',
  'journey',
  'education',
  'contact',
  'architecture',
  'archive',
  'dispatch',
];

export function resolveActId(input = '', projectFocus = 'swiperide') {
  const key = String(input || '').toLowerCase();
  if (key === 'hub' || key === 'overture' || key === 'gallery') return 'overture';
  if (key === 'about' || key === 'personal') return 'about';
  if (key === 'projects') {
    return projectFocus === 'urbanserve' ? 'urbanserve' : 'swiperide';
  }
  if (key === 'swiperide') return 'swiperide';
  if (key === 'urbanserve') return 'urbanserve';
  if (key === 'tech' || key === 'architecture' || key === 'skills' || key === 'git' || key === 'testing' || key === 'git-testing') return 'skills';
  if (key === 'certifications' || key === 'certs' || key === 'credentials') return 'certifications';
  if (key === 'learning' || key === 'journey' || key === 'archive' || key === 'passions') {
    return 'journey';
  }
  if (key === 'education') return 'education';
  if (key === 'contact' || key === 'dispatch') return 'contact';
  return 'overture';
}

function getInitialStateFromUrl() {
  if (typeof window === 'undefined') {
    return { mode: 'simple', act: 'overture', projectFocus: 'swiperide' };
  }
  const params = new URLSearchParams(window.location.search);
  const rawMode = (params.get('mode') || '').toLowerCase();
  const rawAct = params.get('act') || params.get('world') || 'overture';
  const rawProject = (params.get('project') || 'swiperide').toLowerCase();

  const isInteractive =
    rawMode === 'interactive' || rawMode === 'exhibition' || rawMode === 'atlas';
  const mode = isInteractive ? 'interactive' : 'simple';
  const projectFocus = rawProject === 'urbanserve' ? 'urbanserve' : 'swiperide';
  const act = resolveActId(rawAct, projectFocus);

  return { mode, act, projectFocus };
}

export function ExperienceModeProvider({ children }) {
  const initial = getInitialStateFromUrl();
  const [mode, setMode] = useState(initial.mode);
  const [activeWorld, setActiveWorldState] = useState(initial.act);
  const [pendingScrollAct, setPendingScrollAct] = useState(
    initial.mode === 'interactive' && initial.act !== 'overture' ? initial.act : null
  );
  const [projectFocus, setProjectFocus] = useState(initial.projectFocus);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [transitionState, setTransitionState] = useState({ active: false, targetMode: null });
  const transitionTimerRef = useRef(null);

  const syncUrl = useCallback((nextMode, nextAct) => {
    if (typeof window === 'undefined') return;
    try {
      const url = new URL(window.location.href);
      if (nextMode === 'interactive') {
        url.searchParams.set('mode', 'exhibition');
        url.searchParams.delete('world');
        if (nextAct && nextAct !== 'overture') {
          url.searchParams.set('act', nextAct);
        } else {
          url.searchParams.delete('act');
        }
      } else {
        url.searchParams.delete('mode');
        url.searchParams.delete('world');
        url.searchParams.delete('act');
      }
      window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    } catch {
      // ignore history errors
    }
  }, []);

  const setActiveWorld = useCallback(
    (actOrWorld, options = {}) => {
      const resolved = resolveActId(actOrWorld, options.projectFocus || projectFocus);
      setActiveWorldState(resolved);
      if (mode === 'interactive') {
        syncUrl('interactive', resolved);
      }
      if (options.scroll !== false) {
        setPendingScrollAct(resolved);
      }
    },
    [mode, projectFocus, syncUrl]
  );

  const switchMode = useCallback(
    (nextMode, targetAct = 'overture', options = {}) => {
      const focus = options.projectFocus || projectFocus;
      if (options.projectFocus) {
        setProjectFocus(options.projectFocus);
      }
      const resolvedAct = resolveActId(targetAct, focus);
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      if (nextMode === mode) {
        setActiveWorldState(resolvedAct);
        syncUrl(nextMode, resolvedAct);
        if (nextMode === 'interactive') {
          setPendingScrollAct(resolvedAct);
        }
        return;
      }

      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
      }

      if (prefersReduced || options.immediate) {
        setMode(nextMode);
        setActiveWorldState(resolvedAct);
        syncUrl(nextMode, resolvedAct);
        if (nextMode === 'simple') {
          window.scrollTo({ top: 0, behavior: 'auto' });
        } else {
          setPendingScrollAct(resolvedAct);
        }
        return;
      }

      setTransitionState({ active: true, targetMode: nextMode });
      transitionTimerRef.current = setTimeout(() => {
        setMode(nextMode);
        setActiveWorldState(resolvedAct);
        syncUrl(nextMode, resolvedAct);
        if (nextMode === 'simple') {
          window.scrollTo({ top: 0, behavior: 'auto' });
        } else {
          setPendingScrollAct(resolvedAct);
        }
        transitionTimerRef.current = setTimeout(() => {
          setTransitionState({ active: false, targetMode: null });
        }, 260);
      }, 210);
    },
    [mode, projectFocus, syncUrl]
  );

  const openWorld = useCallback(
    (worldId, options = {}) => {
      const focus = options.projectFocus || projectFocus;
      if (options.projectFocus) {
        setProjectFocus(options.projectFocus);
      }
      const resolvedAct = resolveActId(worldId, focus);
      if (mode !== 'interactive') {
        switchMode('interactive', resolvedAct, options);
      } else {
        setActiveWorldState(resolvedAct);
        syncUrl('interactive', resolvedAct);
        setPendingScrollAct(resolvedAct);
      }
    },
    [mode, projectFocus, switchMode, syncUrl]
  );

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);
    };
  }, []);

  return (
    <ExperienceModeContext.Provider
      value={{
        mode,
        activeWorld,
        setActiveWorld,
        pendingScrollAct,
        clearPendingScroll: () => setPendingScrollAct(null),
        projectFocus,
        setProjectFocus,
        resumeOpen,
        setResumeOpen,
        transitionState,
        switchMode,
        openWorld,
      }}
    >
      {children}
    </ExperienceModeContext.Provider>
  );
}

export function useExperienceMode() {
  const ctx = useContext(ExperienceModeContext);
  if (!ctx) {
    throw new Error('useExperienceMode must be used within ExperienceModeProvider');
  }
  return ctx;
}
