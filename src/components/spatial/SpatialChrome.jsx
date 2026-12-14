import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  FileText,
  Layers,
  LayoutGrid,
  ArrowLeft,
  ArrowRight,
  Search,
  Play,
  Pause,
  X,
  Settings,
  Sparkles,
  Compass,
  CarFront,
  Building2,
  Cpu,
  Trophy,
  Send,
  Database,
  Award,
  Code2,
} from 'lucide-react';
import { SPATIAL_CHAPTERS } from './spatialConfig';
import { ARCHITECTURE_LAYERS } from '../ArchitectureSection';

const WING_ICONS = {
  overture: Compass,
  swiperide: CarFront,
  urbanserve: Building2,
  architecture: Cpu,
  archive: Trophy,
  dispatch: Send,
};

/**
 * SpatialTopBar — Floating architectural gallery header for Exhibition Mode
 */
export function SpatialTopBar({
  activeChapter,
  activeIdx,
  totalChapters,
  isLightChapter,
  isAdminLoggedIn,
  tourPlaying,
  onToggleTour,
  onOpenFinder,
  onOpenIndex,
  onOpenTerminal,
  onOpenResume,
  onExitToSimple,
  onOpenAdminDashboard,
}) {
  return (
    <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`max-w-[1440px] mx-auto rounded-2xl px-3.5 sm:px-5 py-2.5 flex items-center justify-between gap-2 transition-colors duration-500 backdrop-blur-2xl border shadow-[0_12px_40px_rgba(0,0,0,0.22)] pointer-events-auto ${
          isLightChapter
            ? 'bg-[#F4F3EA]/90 border-[#111214]/15 text-[#111214]'
            : 'bg-[#090B12]/85 border-white/[0.12] text-[#F5F5EC]'
        }`}
      >
        {/* Brand + Active Wing Identity */}
        <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
          <button
            type="button"
            onClick={onOpenIndex}
            className="flex items-center gap-2 group text-left shrink-0"
            title="Open Spatial Gallery Map (M)"
          >
            <span className="w-8 h-8 rounded-xl bg-[#C9F31D] text-[#090A0F] font-display font-extrabold text-xs flex items-center justify-center shadow-[0_0_18px_rgba(201,243,29,0.45)] group-hover:scale-105 transition-transform">
              AS
            </span>
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span
                className={`text-[10px] font-mono uppercase tracking-[0.22em] font-semibold ${
                  isLightChapter ? 'text-[#4A600D]' : 'text-[#C9F31D]'
                }`}
              >
                Wing {activeChapter.roman} · 0{activeIdx + 1}/0{totalChapters}
              </span>
              {tourPlaying && (
                <span className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-[#C9F31D]/15 border border-[#C9F31D]/40 text-[9px] font-mono text-[#C9F31D] uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9F31D] animate-pulse" />
                  Auto Tour
                </span>
              )}
            </div>
            <div className="text-xs sm:text-sm font-display font-bold truncate">
              {activeChapter.title}
              <span
                className={`hidden md:inline font-mono text-[11px] font-normal ml-2 ${
                  isLightChapter ? 'text-[#5C5E68]' : 'text-[#9497A6]'
                }`}
              >
                — {activeChapter.subtitle}
              </span>
            </div>
          </div>
        </div>

        {/* Utility HUD Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenFinder}
            title="Search Exhibition Specimen (/ or Ctrl+K)"
            className={`inline-flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] font-mono border transition-all ${
              isLightChapter
                ? 'bg-[#111214]/[0.06] border-[#111214]/15 hover:bg-[#111214] hover:text-[#F4F3EA]'
                : 'bg-white/[0.06] border-white/[0.12] hover:bg-white/[0.14]'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Find</span>
            <kbd
              className={`hidden md:inline-block px-1 py-0.2 rounded text-[9px] border ${
                isLightChapter
                  ? 'border-[#111214]/20 bg-white/60'
                  : 'border-white/15 bg-black/30 text-[#9497A6]'
              }`}
            >
              /
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenIndex}
            title="Spatial Wing Map (M)"
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] font-mono border transition-all ${
              isLightChapter
                ? 'bg-[#111214]/[0.06] border-[#111214]/15 hover:bg-[#111214] hover:text-[#F4F3EA]'
                : 'bg-white/[0.06] border-white/[0.12] hover:bg-white/[0.14]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Map</span>
          </button>

          <button
            type="button"
            onClick={onToggleTour}
            title={tourPlaying ? 'Pause Guided Tour' : 'Start Guided Auto Tour'}
            className={`hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-mono border transition-all ${
              tourPlaying
                ? 'bg-[#C9F31D] text-[#090A0F] border-[#C9F31D] font-bold shadow-[0_0_18px_rgba(201,243,29,0.4)]'
                : isLightChapter
                ? 'bg-[#111214]/[0.06] border-[#111214]/15 hover:bg-[#111214] hover:text-[#F4F3EA]'
                : 'bg-white/[0.06] border-white/[0.12] hover:bg-white/[0.14]'
            }`}
          >
            {tourPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            <span>{tourPlaying ? 'Pause Tour' : 'Auto Tour'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            title="ATS Resume & Printable CV"
            aria-label="Open Resume"
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-[11px] font-mono border transition-all ${
              isLightChapter
                ? 'bg-[#111214]/[0.06] border-[#111214]/15 hover:bg-[#111214] hover:text-[#F4F3EA]'
                : 'bg-white/[0.06] border-white/[0.12] hover:bg-white/[0.14]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">CV</span>
          </button>

          <button
            type="button"
            onClick={onOpenTerminal}
            title="Interactive CLI Terminal"
            aria-label="Open Terminal"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-mono border transition-all ${
              isLightChapter
                ? 'bg-[#111214]/[0.06] border-[#111214]/15 hover:bg-[#111214] hover:text-[#F4F3EA]'
                : 'bg-white/[0.06] border-white/[0.12] hover:bg-white/[0.14]'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
          </button>

          {isAdminLoggedIn && (
            <button
              type="button"
              onClick={onOpenAdminDashboard}
              title="Open Admin Dashboard"
              aria-label="Open Admin Dashboard"
              className={`inline-flex items-center justify-center p-1.5 rounded-xl border transition-all ${
                isLightChapter
                  ? 'bg-[#111214]/[0.06] border-[#111214]/15 hover:bg-[#111214] hover:text-[#F4F3EA]'
                  : 'bg-white/[0.06] border-white/[0.12] text-[#C9F31D] hover:bg-white/[0.14]'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={onExitToSimple}
            className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-xl text-[11px] font-semibold border transition-all ${
              isLightChapter
                ? 'bg-[#111214] text-[#F4F3EA] border-[#111214] hover:bg-[#2a2d34]'
                : 'bg-[#C9F31D] text-[#090A0F] border-[#C9F31D] hover:bg-[#d8fb4e] shadow-[0_0_20px_rgba(201,243,29,0.28)]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Simple</span>
          </button>
        </div>
      </div>
    </header>
  );
}

/**
 * FloatingGalleryDock — Spatial room switcher dock anchored bottom center
 */
export function FloatingGalleryDock({
  activeIdx,
  isLightChapter,
  tourPlaying,
  tourProgress,
  onSelectChapter,
  onPrev,
  onNext,
  onToggleTour,
}) {
  const [hoveredId, setHoveredId] = useState(null);
  const hoveredChapter = SPATIAL_CHAPTERS.find((c) => c.id === hoveredId);

  return (
    <nav
      aria-label="Exhibition Wings Dock"
      className="fixed bottom-3 sm:bottom-5 inset-x-0 z-40 px-3 pointer-events-none flex flex-col items-center"
    >
      {/* Floating Wing Artwork Preview Card on Dock Hover */}
      <AnimatePresence>
        {hoveredChapter && (
          <motion.div
            key={hoveredChapter.id}
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ duration: 0.16 }}
            className={`hidden md:flex items-center gap-3 mb-2.5 p-2 pr-3.5 rounded-2xl border backdrop-blur-2xl shadow-2xl ${
              isLightChapter
                ? 'bg-[#F4F3EA]/95 border-[#111214]/15 text-[#111214]'
                : 'bg-[#090B12]/95 border-white/[0.14] text-[#F5F5EC]'
            }`}
          >
            <img
              src={hoveredChapter.previewImage}
              alt={hoveredChapter.title}
              className="w-12 h-9 rounded-xl object-cover border border-white/10"
            />
            <div>
              <div
                className={`text-[10px] font-mono uppercase tracking-[0.2em] font-semibold ${
                  isLightChapter ? 'text-[#4A600D]' : 'text-[#C9F31D]'
                }`}
              >
                Wing {hoveredChapter.roman} · z={hoveredChapter.cameraZ}m
              </div>
              <div className="text-xs font-display font-bold">{hoveredChapter.title}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Dock Pill */}
      <div
        className={`relative pointer-events-auto rounded-2xl p-1.5 flex items-center gap-1 border backdrop-blur-2xl shadow-[0_18px_50px_rgba(0,0,0,0.42)] transition-colors duration-500 max-w-full overflow-x-auto ${
          isLightChapter
            ? 'bg-[#F4F3EA]/90 border-[#111214]/15 text-[#111214]'
            : 'bg-[#0A0C14]/90 border-white/[0.12] text-[#F5F5EC]'
        }`}
      >
        {/* Tour Progress hairline */}
        {tourPlaying && (
          <div
            className="absolute top-0 left-3 right-3 h-[2px] rounded-full overflow-hidden bg-white/10 pointer-events-none"
            aria-hidden="true"
          >
            <div
              className="h-full bg-[#C9F31D] transition-all duration-150"
              style={{ width: `${Math.min(100, Math.max(0, tourProgress * 100))}%` }}
            />
          </div>
        )}

        <button
          type="button"
          onClick={onPrev}
          disabled={activeIdx === 0}
          aria-label="Previous Wing"
          className={`p-2 rounded-xl transition-all shrink-0 disabled:opacity-25 ${
            isLightChapter ? 'hover:bg-[#111214]/10' : 'hover:bg-white/[0.1]'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-1">
          {SPATIAL_CHAPTERS.map((chap, idx) => {
            const isActive = idx === activeIdx;
            const Icon = WING_ICONS[chap.id] || Compass;

            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => onSelectChapter(chap.id)}
                onMouseEnter={() => setHoveredId(chap.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`relative px-2.5 sm:px-3.5 py-2 rounded-xl text-[11px] font-mono flex items-center gap-1.5 transition-colors shrink-0 ${
                  isActive
                    ? isLightChapter
                      ? 'text-[#F4F3EA] font-bold'
                      : 'text-[#090A0F] font-bold'
                    : isLightChapter
                    ? 'text-[#3F4148] hover:text-[#111214]'
                    : 'text-[#A6AAB8] hover:text-[#F5F5EC]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="exhibition-dock-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className={`absolute inset-0 rounded-xl ${
                      isLightChapter
                        ? 'bg-[#111214]'
                        : 'bg-[#C9F31D] shadow-[0_0_22px_rgba(201,243,29,0.45)]'
                    }`}
                  />
                )}
                <Icon className="relative z-10 w-3.5 h-3.5" />
                <span className="relative z-10 hidden sm:inline">
                  {chap.index} {chap.id === 'architecture' ? 'Stack' : chap.title.split(' ')[0]}
                </span>
                <span className="relative z-10 sm:hidden">{chap.index}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onToggleTour}
          title={tourPlaying ? 'Pause Auto Tour' : 'Play Auto Tour'}
          aria-label={tourPlaying ? 'Pause Auto Tour' : 'Play Auto Tour'}
          className={`lg:hidden p-2 rounded-xl transition-all shrink-0 ${
            tourPlaying
              ? 'bg-[#C9F31D] text-[#090A0F]'
              : isLightChapter
              ? 'hover:bg-[#111214]/10'
              : 'hover:bg-white/[0.1]'
          }`}
        >
          {tourPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={activeIdx === SPATIAL_CHAPTERS.length - 1}
          aria-label="Next Wing"
          className={`p-2 rounded-xl transition-all shrink-0 disabled:opacity-25 ${
            isLightChapter ? 'hover:bg-[#111214]/10' : 'hover:bg-white/[0.1]'
          }`}
        >
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </nav>
  );
}

/**
 * ExhibitionSpotlight — Interactive Finder (Ctrl+K / /) across all Exhibits, Schema Tables, Skills & Certs
 */
export function ExhibitionSpotlight({ isOpen, onClose, data, onTeleport }) {
  const [query, setQuery] = useState('');
  const [filterKind, setFilterKind] = useState('all');
  const [cursorIdx, setCursorIdx] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setCursorIdx(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
      setFilterKind('all');
    }
  }, [isOpen]);

  const items = useMemo(() => {
    const list = [];

    // 1. Wings
    SPATIAL_CHAPTERS.forEach((chap) => {
      list.push({
        id: `wing-${chap.id}`,
        title: `Wing ${chap.roman}: ${chap.title}`,
        subtitle: `${chap.subtitle} · Camera Z ${chap.cameraZ}m`,
        kind: 'wing',
        badge: 'Wing',
        wingId: chap.id,
        focusTarget: null,
        keywords: `${chap.title} ${chap.subtitle} ${chap.meta}`,
      });
    });

    // 2. Projects & Sub-features
    const projects = Array.isArray(data?.projects) ? data.projects : [];
    const swipe = projects.find((p) => /swipe/i.test(p.title || '')) || projects[0];
    if (swipe) {
      list.push({
        id: 'feat-swipe-lab',
        title: 'SwipeRide — Hybrid Matching Simulator',
        subtitle: 'Interactive Quick / Swipe / Smart Deck & Live Route Radar',
        kind: 'project',
        badge: 'Project Lab',
        wingId: 'swiperide',
        focusTarget: { kind: 'mode', id: 'swipe', query: 'Swipe Match' },
        keywords: `${swipe.title} ${swipe.tagline || ''} ${(swipe.technologies || []).join(' ')}`,
      });
      list.push({
        id: 'feat-swipe-sos',
        title: 'SwipeRide — SOS Audio Capture & AWS S3 Bucket',
        subtitle: 'Emergency microphone capture streamed to S3 pre-signed URL',
        kind: 'project',
        badge: 'SOS / S3',
        wingId: 'swiperide',
        focusTarget: { kind: 'stage', id: 4, sos: true },
        keywords: 'sos emergency audio s3 aws recording safety',
      });
    }

    const urban = projects.find((p) => /urban/i.test(p.title || '')) || projects[1];
    if (urban) {
      list.push({
        id: 'feat-urban-portals',
        title: 'UrbanServe — Customer, Provider & Admin Portals',
        subtitle: urban.tagline || '11-Table 3NF PHP + MySQL Service Platform',
        kind: 'project',
        badge: 'Project Lab',
        wingId: 'urbanserve',
        focusTarget: { kind: 'role', id: 0 },
        keywords: `${urban.title} ${urban.tagline || ''} ${(urban.technologies || []).join(' ')}`,
      });
      const tables =
        Array.isArray(urban.schemaTables) && urban.schemaTables.length > 0
          ? urban.schemaTables
          : [
              'users',
              'providers',
              'provider_services',
              'service_categories',
              'services',
              'service_images',
              'bookings',
              'reviews',
              'favourites',
              'contact_messages',
              'message_replies',
            ];
      tables.forEach((tbl) => {
        list.push({
          id: `table-${tbl}`,
          title: `Table: urbanserve.${tbl}`,
          subtitle: 'Inspect Foreign Keys & Column Schema in 3NF Constellation',
          kind: 'schema',
          badge: '3NF Table',
          wingId: 'urbanserve',
          focusTarget: { kind: 'table', id: tbl },
          keywords: `mysql sql 3nf table ${tbl} urbanserve database`,
        });
      });
    }

    // 3. Architecture Layers
    (ARCHITECTURE_LAYERS || []).forEach((layer, idx) => {
      const label = layer.label
        ? layer.shortLabel
          ? `${layer.label} — ${layer.shortLabel}`
          : layer.label
        : layer.title || layer.name || layer.id;
      list.push({
        id: `arch-${layer.id || idx}`,
        title: `Layer 0${idx + 1}: ${label}`,
        subtitle: layer.responsibility || layer.summary || layer.description || '7-Layer System Stack Layer',
        kind: 'schema',
        badge: 'Architecture',
        wingId: 'architecture',
        focusTarget: { kind: 'layer', id: idx },
        keywords: `${label} ${(layer.tech || layer.technologies || []).join(' ')}`,
      });
    });

    // 4. Skills
    const skillCats = Array.isArray(data?.skills?.categories)
      ? data.skills.categories
      : Array.isArray(data?.skillCategories)
      ? data.skillCategories
      : [];
    skillCats.forEach((cat) => {
      const catLabel = cat.name || cat.title || 'Skills';
      (cat.skills || []).forEach((sk) => {
        list.push({
          id: `skill-${sk.name}`,
          title: sk.name,
          subtitle: `${catLabel} · Proficiency ${sk.level}%`,
          kind: 'skill',
          badge: 'Skill',
          wingId: 'architecture',
          focusTarget: { kind: 'skill', id: sk.name, category: catLabel },
          keywords: `${sk.name} ${catLabel}`,
        });
      });
    });

    // 5. Certifications
    (Array.isArray(data?.certifications) ? data.certifications : []).forEach((cert) => {
      list.push({
        id: `cert-${cert.id || cert.title}`,
        title: cert.title,
        subtitle: `${cert.issuer} · ${cert.date || ''}`,
        kind: 'credential',
        badge: 'Certificate',
        wingId: 'archive',
        focusTarget: { kind: 'cert', id: cert.id || cert.title, tab: 'certs' },
        keywords: `${cert.title} ${cert.issuer} ${cert.date}`,
      });
    });

    // 6. Interests / Ao Ashi Pitch / Events
    list.push({
      id: 'pitch-ao-ashi',
      title: 'Tactile Football Pitch — Ao Ashi Vision & Strategy',
      subtitle: 'Interactive Eagle-Eye Pitch Zone & Engineering Philosophy',
      kind: 'credential',
      badge: 'Interactive Pitch',
      wingId: 'archive',
      focusTarget: { kind: 'pitch', id: 'eagle-eye', tab: 'pitch' },
      keywords: 'ao ashi football manga anime sports philosophy pitch',
    });

    (Array.isArray(data?.events) ? data.events : []).forEach((ev) => {
      list.push({
        id: `event-${ev.id || ev.title}`,
        title: ev.title,
        subtitle: [ev.date, ev.type, ev.tag].filter(Boolean).join(' · ') || 'Milestone',
        kind: 'credential',
        badge: 'Milestone',
        wingId: 'archive',
        focusTarget: { kind: 'timeline', id: ev.id || ev.title, tab: 'timeline' },
        keywords: `${ev.title} ${ev.description || ''} ${ev.type || ''} ${ev.tag || ''}`,
      });
    });

    return list;
  }, [data]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filterKind !== 'all' && item.kind !== filterKind) return false;
      if (!q) return true;
      return `${item.title} ${item.subtitle} ${item.keywords}`.toLowerCase().includes(q);
    });
  }, [items, query, filterKind]);

  useEffect(() => {
    setCursorIdx(0);
  }, [query, filterKind]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setCursorIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setCursorIdx((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[cursorIdx]) {
        e.preventDefault();
        const chosen = filtered[cursorIdx];
        onTeleport(chosen.wingId, chosen.focusTarget);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, cursorIdx, onTeleport, onClose]);

  const KIND_ICONS = {
    wing: Compass,
    project: Sparkles,
    schema: Database,
    skill: Code2,
    credential: Award,
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#05060B]/80 backdrop-blur-xl p-4 sm:p-8 flex items-start justify-center pt-16 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Exhibition Spotlight Finder"
        >
          <motion.div
            initial={{ y: -14, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -8, scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-[#0D101A]/95 border border-white/[0.14] text-[#F5F5EC] shadow-[0_30px_90px_rgba(0,0,0,0.65)] overflow-hidden"
          >
            {/* Search Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.08]">
              <Search className="w-5 h-5 text-[#C9F31D] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to project lab, 3NF table, skill, certificate, Ao Ashi pitch..."
                className="w-full bg-transparent text-sm sm:text-base text-[#F5F5EC] placeholder-[#717586] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-white/[0.08] text-[#9497A6]"
                aria-label="Close Finder"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Filter Chips */}
            <div className="flex items-center gap-1.5 px-5 py-2.5 border-b border-white/[0.06] overflow-x-auto bg-black/25">
              {[
                { id: 'all', label: 'All Exhibits' },
                { id: 'wing', label: 'Wings' },
                { id: 'project', label: 'Labs' },
                { id: 'schema', label: '3NF & Stack' },
                { id: 'skill', label: 'Skills' },
                { id: 'credential', label: 'Certs & Pitch' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterKind(tab.id)}
                  className={`px-3 py-1 rounded-full text-[11px] font-mono shrink-0 transition-colors ${
                    filterKind === tab.id
                      ? 'bg-[#C9F31D] text-[#090A0F] font-bold'
                      : 'bg-white/[0.05] text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Results List */}
            <div className="max-h-[54vh] overflow-y-auto p-2.5 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-12 text-center text-sm text-[#8F93A4]">
                  No exhibits matched “{query}”. Try searching “SOS”, “bookings”, “React”, or “Ao Ashi”.
                </div>
              ) : (
                filtered.slice(0, 24).map((item, idx) => {
                  const Icon = KIND_ICONS[item.kind] || Compass;
                  const active = idx === cursorIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setCursorIdx(idx)}
                      onClick={() => {
                        onTeleport(item.wingId, item.focusTarget);
                        onClose();
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-2xl flex items-center justify-between gap-3 transition-all ${
                        active
                          ? 'bg-[#C9F31D]/15 border border-[#C9F31D]/45'
                          : 'border border-transparent hover:bg-white/[0.05]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                            active
                              ? 'bg-[#C9F31D] text-[#090A0F]'
                              : 'bg-white/[0.06] text-[#C9F31D]'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#F5F5EC] truncate">
                            {item.title}
                          </div>
                          <div className="text-[11px] font-mono text-[#9497A6] truncate">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0 border ${
                          active
                            ? 'border-[#C9F31D]/50 text-[#C9F31D]'
                            : 'border-white/10 text-[#8B8F9E]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Shortcuts */}
            <div className="px-5 py-2.5 border-t border-white/[0.06] bg-black/30 flex items-center justify-between text-[10px] font-mono text-[#7E8293]">
              <span>↑↓ Navigate · Enter to Fly Camera</span>
              <span>{filtered.length} Indexed Items</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * SpatialIndexOverlay — Interactive 6-Room Gallery Floorplan Map & Visual Wing Directory
 */
export function SpatialIndexOverlay({ isOpen, onClose, activeChapterId, onSelectChapter }) {
  const [hoveredPreview, setHoveredPreview] = useState(null);
  const currentChap =
    SPATIAL_CHAPTERS.find((c) => c.id === (hoveredPreview || activeChapterId)) ||
    SPATIAL_CHAPTERS[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-[#06070C]/95 backdrop-blur-2xl text-[#F5F5EC] overflow-y-auto px-4 sm:px-8 py-6 sm:py-10"
          role="dialog"
          aria-modal="true"
          aria-label="Spatial Exhibition Map"
        >
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.09] pb-4">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.26em] text-[#C9F31D]">
                  Spatial Floorplan · Six Gallery Wings
                </div>
                <h2 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight mt-1">
                  Architectural Exhibition Corridor
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.08] border border-white/[0.15] text-xs font-mono hover:bg-[#C9F31D] hover:text-[#090A0F] transition-colors"
              >
                <X className="w-4 h-4" /> Close Map (Esc)
              </button>
            </div>

            {/* Interactive SVG Corridor Flight Path */}
            <div className="rounded-3xl bg-white/[0.03] border border-white/[0.08] p-4 sm:p-5 overflow-hidden">
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#8E92A4] mb-3">
                <span>Camera Corridor Depth Axis (Z: 0m → -620m)</span>
                <span className="text-[#C9F31D]">Click any node to fly camera</span>
              </div>
              <svg viewBox="0 0 920 92" className="w-full h-20 sm:h-24">
                <line
                  x1="60"
                  y1="44"
                  x2="860"
                  y2="44"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
                {SPATIAL_CHAPTERS.map((chap, idx) => {
                  const x = 60 + idx * 160;
                  const active = chap.id === activeChapterId;
                  return (
                    <g
                      key={chap.id}
                      onClick={() => {
                        onSelectChapter(chap.id);
                        onClose();
                      }}
                      onMouseEnter={() => setHoveredPreview(chap.id)}
                      className="cursor-pointer"
                    >
                      {active && (
                        <circle
                          cx={x}
                          cy="44"
                          r="22"
                          fill="rgba(201,243,29,0.16)"
                          stroke="#C9F31D"
                          strokeWidth="1.2"
                        />
                      )}
                      <circle
                        cx={x}
                        cy="44"
                        r={active ? 11 : 8}
                        fill={active ? '#C9F31D' : chap.tone === 'light' ? '#F4F3EA' : '#181C2B'}
                        stroke={active ? '#C9F31D' : 'rgba(255,255,255,0.35)'}
                        strokeWidth="2"
                      />
                      <text
                        x={x}
                        y="48"
                        textAnchor="middle"
                        fontSize="9"
                        fontFamily="monospace"
                        fontWeight="bold"
                        fill={active || chap.tone === 'light' ? '#090A0F' : '#F5F5EC'}
                      >
                        {chap.index}
                      </text>
                      <text
                        x={x}
                        y="76"
                        textAnchor="middle"
                        fontSize="10"
                        fontFamily="monospace"
                        fill={active ? '#C9F31D' : '#9497A6'}
                      >
                        {chap.title.split(' ')[0]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Wing Cards + Live Selected Artwork Banner */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {SPATIAL_CHAPTERS.map((chap) => {
                  const active = chap.id === activeChapterId;
                  return (
                    <button
                      key={chap.id}
                      type="button"
                      onMouseEnter={() => setHoveredPreview(chap.id)}
                      onClick={() => {
                        onSelectChapter(chap.id);
                        onClose();
                      }}
                      className={`group text-left rounded-2xl p-3.5 border transition-all flex gap-3.5 items-center ${
                        active
                          ? 'bg-[#C9F31D]/15 border-[#C9F31D]'
                          : 'bg-white/[0.03] border-white/[0.08] hover:border-white/25 hover:bg-white/[0.06]'
                      }`}
                    >
                      <img
                        src={chap.previewImage}
                        alt={chap.title}
                        className="w-20 h-16 rounded-xl object-cover shrink-0 border border-white/10"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em]">
                          <span className={active ? 'text-[#C9F31D]' : 'text-[#9497A6]'}>
                            Wing {chap.roman}
                          </span>
                          <span className="text-[#5F6374]">· Z:{chap.cameraZ}m</span>
                        </div>
                        <div className="text-base font-display font-bold truncate mt-0.5">
                          {chap.title}
                        </div>
                        <div className="text-xs text-[#9FA3B2] truncate">{chap.subtitle}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Specimen Preview */}
              <div className="lg:col-span-4 rounded-3xl overflow-hidden border border-white/[0.1] bg-white/[0.03] flex flex-col">
                <div className="aspect-[16/10] w-full overflow-hidden relative">
                  <img
                    src={currentChap.previewImage}
                    alt={currentChap.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090A0F] via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 text-[10px] font-mono uppercase tracking-[0.22em] px-2.5 py-1 rounded-full bg-[#C9F31D] text-[#090A0F] font-bold">
                    Wing {currentChap.roman}
                  </span>
                </div>
                <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-lg font-display font-extrabold">{currentChap.title}</div>
                    <p className="text-xs text-[#A6AAB8] mt-1">{currentChap.previewCaption}</p>
                    <p className="text-[11px] font-mono text-[#7C8091] mt-2">{currentChap.meta}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectChapter(currentChap.id);
                      onClose();
                    }}
                    className="w-full mt-4 py-2.5 rounded-xl bg-[#C9F31D] text-[#090A0F] text-xs font-bold hover:bg-[#d8fb4e] transition-colors"
                  >
                    Enter {currentChap.title} →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
