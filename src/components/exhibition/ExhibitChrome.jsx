import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  Database,
  FileText,
  GitBranch,
  GraduationCap,
  Layers,
  LayoutGrid,
  Search,
  Settings,
  Sparkles,
  Terminal,
  Award,
  X,
} from 'lucide-react';
import { EXHIBITION_CARDS } from './exhibitionConfig';
import { MagneticWrap } from '../MotionPrimitives';

export function ExhibitTopBar({
  activeCard,
  expandedCard,
  onBackToGallery,
  onSelectExhibit,
  onOpenDirectory,
  onOpenFinder,
  onOpenResume,
  onOpenTerminal,
  onExitToSimple,
  isAdminLoggedIn,
  onOpenAdminDashboard,
}) {
  const currentCard = expandedCard || activeCard || EXHIBITION_CARDS[0];

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-8 pt-3 sm:pt-4 pointer-events-none">
      <div className="max-w-[1440px] mx-auto h-14 px-4 sm:px-5 rounded-2xl flex items-center justify-between gap-6 bg-[#090A0F]/82 border border-white/[0.1] text-[#F5F5EC] backdrop-blur-2xl shadow-[0_18px_50px_rgba(0,0,0,0.5)] pointer-events-auto">
        {/* Zone 1: Wordmark or Back Trigger */}
        <div className="flex items-center gap-3 min-w-0 shrink-0">
          {expandedCard ? (
            <MagneticWrap strength={0.16}>
              <button
                type="button"
                onClick={onBackToGallery}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-xs font-mono font-semibold text-[#F5F5EC] transition-colors whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" style={{ color: currentCard.accent }} />
                <span>Atlas Orbit</span>
              </button>
            </MagneticWrap>
          ) : (
            <button
              type="button"
              onClick={onOpenDirectory}
              className="text-base sm:text-lg font-display font-extrabold tracking-tight text-[#F5F5EC] hover:text-[#C9F31D] transition-colors whitespace-nowrap shrink-0"
              title="Open Chapters Index (M)"
            >
              Alfin Sebastian
            </button>
          )}
        </div>

        {/* Zone 2: Clean Architectural Chapter Links / Stepper */}
        <nav
          aria-label="Interactive Chapters"
          className="hidden lg:flex items-center gap-5 text-xs font-sans font-medium text-[#9EA3B5]"
        >
          {[
            { id: 'about', label: 'Profile' },
            { id: 'swiperide', label: 'SwipeRide' },
            { id: 'urbanserve', label: 'UrbanServe' },
            { id: 'skills', label: 'Stack' },
            { id: 'journey', label: 'Playbook' },
          ].map((item) => {
            const isActive = currentCard.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectExhibit?.(item.id)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#F5F5EC]' : 'hover:text-[#F5F5EC]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="top-chapter-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full"
                    style={{ backgroundColor: currentCard.accent }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Compact Utility Controls + Primary Mode Switch */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenFinder}
            title="Search Exhibits (/ or Ctrl+K)"
            aria-label="Search Exhibits"
            className="inline-flex items-center justify-center w-9 h-9 sm:w-auto sm:px-3 rounded-xl text-xs font-mono text-[#D2D6E4] hover:text-white hover:bg-white/[0.06] transition-colors whitespace-nowrap shrink-0"
          >
            <Search className="w-3.5 h-3.5" style={{ color: currentCard.accent }} />
            <span className="hidden sm:inline ml-1.5">Search</span>
          </button>

          <button
            type="button"
            onClick={onOpenDirectory}
            title="All 8 Chapters (M)"
            aria-label="All Chapters"
            className="inline-flex items-center justify-center w-9 h-9 sm:w-auto sm:px-3 rounded-xl text-xs font-mono text-[#D2D6E4] hover:text-white hover:bg-white/[0.06] transition-colors whitespace-nowrap shrink-0"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span className="hidden md:inline ml-1.5">Chapters</span>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            title="Open 1-Page ATS Resume"
            aria-label="Open Resume"
            className="inline-flex items-center justify-center w-9 h-9 sm:w-auto sm:px-3 rounded-xl text-xs font-mono text-[#D2D6E4] hover:text-white hover:bg-white/[0.06] transition-colors whitespace-nowrap shrink-0"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline ml-1.5">CV</span>
          </button>

          <button
            type="button"
            onClick={onOpenTerminal}
            title="CLI Terminal"
            aria-label="Open Terminal"
            className="inline-flex items-center justify-center w-9 h-9 rounded-xl text-[#D2D6E4] hover:text-white hover:bg-white/[0.06] transition-colors shrink-0"
          >
            <Terminal className="w-3.5 h-3.5" />
          </button>

          {isAdminLoggedIn && (
            <button
              type="button"
              onClick={onOpenAdminDashboard}
              title="Open Admin Dashboard"
              aria-label="Open Admin Dashboard"
              className="inline-flex items-center justify-center w-9 h-9 rounded-xl text-[#C9F31D] hover:bg-[#C9F31D]/15 transition-colors shrink-0"
            >
              <Settings className="w-3.5 h-3.5" />
            </button>
          )}

          <MagneticWrap strength={0.14}>
            <button
              type="button"
              onClick={onExitToSimple}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-bold bg-[#C9F31D] text-[#090A0F] hover:bg-[#daf95a] transition-colors whitespace-nowrap shrink-0"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Simple Mode</span>
            </button>
          </MagneticWrap>
        </div>
      </div>
    </header>
  );
}

export function ExhibitSectionFooter({
  expandedCard,
  onBackToGallery,
  onPrevExhibit,
  onNextExhibit,
}) {
  const idx = EXHIBITION_CARDS.findIndex((c) => c.id === expandedCard?.id);
  const prevCard = idx > 0 ? EXHIBITION_CARDS[idx - 1] : null;
  const nextCard = idx >= 0 && idx < EXHIBITION_CARDS.length - 1 ? EXHIBITION_CARDS[idx + 1] : null;

  return (
    <footer className="mt-12 pt-6 border-t border-white/[0.1] flex flex-wrap items-center justify-between gap-4 font-sans">
      <div>
        {prevCard ? (
          <button
            type="button"
            onClick={() => onPrevExhibit(prevCard.id)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/[0.1] hover:border-white/30 text-xs font-mono text-[#D2D6E4] transition-colors whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="w-4 h-4" style={{ color: prevCard.accent }} />
            <span>
              {prevCard.index}. {prevCard.title}
            </span>
          </button>
        ) : (
          <span className="text-xs font-mono text-[#7C8296]">Chapter 01 of 08</span>
        )}
      </div>

      <button
        type="button"
        onClick={onBackToGallery}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#C9F31D]/45 hover:bg-[#C9F31D] hover:text-[#090A0F] text-xs font-mono font-bold text-[#C9F31D] transition-colors whitespace-nowrap shrink-0"
      >
        <LayoutGrid className="w-3.5 h-3.5" />
        <span>Return to Spatial Atlas</span>
      </button>

      <div>
        {nextCard ? (
          <button
            type="button"
            onClick={() => onNextExhibit(nextCard.id)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/[0.1] hover:border-white/30 text-xs font-mono text-[#D2D6E4] transition-colors whitespace-nowrap shrink-0"
          >
            <span>
              {nextCard.index}. {nextCard.title}
            </span>
            <ChevronRight className="w-4 h-4" style={{ color: nextCard.accent }} />
          </button>
        ) : (
          <span className="text-xs font-mono text-[#7C8296]">End of Atlas</span>
        )}
      </div>
    </footer>
  );
}

export function ExhibitDirectoryOverlay({
  isOpen,
  onClose,
  activeId,
  onSelectExhibit,
  onReturnToGallery,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-[#07080D]/95 backdrop-blur-2xl text-[#F5F5EC] overflow-y-auto px-4 sm:px-8 py-6 sm:py-10 font-sans"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Chapters Index"
        >
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.1] pb-4">
              <div>
                <div className="text-xs font-mono text-[#C9F31D]">
                  Atlas Index · 8 Interactive Chapters
                </div>
                <h2 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight mt-1">
                  Jump Directly to Any Room
                </h2>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onReturnToGallery();
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C9F31D] text-[#090A0F] text-xs font-mono font-bold hover:bg-[#daf95a] transition-colors whitespace-nowrap shrink-0"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Spatial Atlas</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/[0.15] text-xs font-mono hover:border-white/40 transition-colors whitespace-nowrap shrink-0"
                >
                  <X className="w-4 h-4" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {EXHIBITION_CARDS.map((card) => {
                const isSelected = card.id === activeId;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => {
                      onSelectExhibit(card.id);
                      onClose();
                    }}
                    className={`group text-left rounded-2xl overflow-hidden border transition-all bg-[#0D1017] ${
                      isSelected
                        ? 'border-[#C9F31D]'
                        : 'border-white/[0.1] hover:border-white/30'
                    }`}
                  >
                    <div className="relative h-32 overflow-hidden">
                      <img
                        src={card.artwork}
                        alt={card.artworkAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D1017] via-[#0D1017]/40 to-transparent" />
                      <div
                        className="absolute top-3 left-4 text-xs font-mono font-bold tabular-nums"
                        style={{ color: card.accent }}
                      >
                        {card.index}
                      </div>
                    </div>
                    <div className="p-4 space-y-1">
                      <div className="text-[11px] font-mono text-[#9096A8]">{card.eyebrow}</div>
                      <div className="text-base font-display font-bold text-[#F5F5EC]">
                        {card.title}
                      </div>
                      <p className="text-xs text-[#AEB4C4] line-clamp-2">{card.tagline}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ExhibitFinderModal({ isOpen, onClose, data, onTeleport }) {
  const [query, setQuery] = useState('');
  const [filterKind, setFilterKind] = useState('all');
  const [cursorIdx, setCursorIdx] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setCursorIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
      setFilterKind('all');
    }
  }, [isOpen]);

  const items = useMemo(() => {
    const list = [];

    EXHIBITION_CARDS.forEach((card) => {
      list.push({
        id: `exhibit-${card.id}`,
        title: `${card.index}. ${card.title}`,
        subtitle: `${card.eyebrow} · ${card.metaLine}`,
        kind: 'exhibit',
        badge: 'Chapter',
        exhibitId: card.id,
        focusTarget: null,
        keywords: `${card.title} ${card.eyebrow} ${card.tagline}`,
      });
    });

    list.push({
      id: 'feat-swipe-lab',
      title: 'SwipeRide — Hybrid Matching Simulator',
      subtitle: 'Quick, Swipe Deck & Smart driver ranking simulator',
      kind: 'project',
      badge: 'Simulator',
      exhibitId: 'swiperide',
      focusTarget: { kind: 'mode', id: 'swipe' },
      keywords: 'swiperide quick swipe smart rejectionList driver match mern',
    });
    list.push({
      id: 'feat-swipe-sos',
      title: 'SwipeRide — SOS Emergency Audio & AWS S3',
      subtitle: 'Encrypted mic recording streamed to private S3 bucket',
      kind: 'project',
      badge: 'SOS / S3',
      exhibitId: 'swiperide',
      focusTarget: { kind: 'stage', id: 4, sos: true },
      keywords: 'sos emergency audio s3 aws recording safety',
    });

    const tables = [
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
        title: `UrbanServe 3NF Table: ${tbl}`,
        subtitle: 'Inspect Primary Key, Foreign Key & role portal',
        kind: 'schema',
        badge: '3NF Table',
        exhibitId: 'urbanserve',
        focusTarget: { kind: 'table', id: tbl },
        keywords: `urbanserve mysql php 3nf sql ${tbl}`,
      });
    });

    const cats = data?.skills?.categories || [];
    cats.forEach((cat) => {
      (cat.skills || []).forEach((sk) => {
        list.push({
          id: `skill-${sk.name}`,
          title: sk.name,
          subtitle: `${cat.name} · ${sk.tag || 'Stack Tool'}`,
          kind: 'skill',
          badge: cat.name,
          exhibitId: 'skills',
          focusTarget: { kind: 'skill', id: sk.name, categoryId: cat.id },
          keywords: `${sk.name} ${cat.name} ${sk.detail || ''}`,
        });
      });
    });

    (data?.certifications || []).forEach((cert) => {
      list.push({
        id: `cert-${cert.id || cert.title}`,
        title: cert.title,
        subtitle: `${cert.issuer} · ${cert.date || ''}`,
        kind: 'credential',
        badge: 'Certificate',
        exhibitId: 'certifications',
        focusTarget: { kind: 'cert', id: cert.id || cert.title },
        keywords: `${cert.title} ${cert.issuer} ${(cert.tags || []).join(' ')}`,
      });
    });

    list.push({
      id: 'playbook-pitch',
      title: 'Ao Ashi Two-Team Pitch — Attacking Fullback Lab',
      subtitle: 'Inverted FB playmaking, Ashito overlapping finish & live 2-team possession',
      kind: 'project',
      badge: 'Interactive Pitch',
      exhibitId: 'journey',
      focusTarget: null,
      keywords: 'ao ashi attacking fullback playmaker finishing football pitch offside crimson',
    });

    (data?.education || []).forEach((edu, idx) => {
      list.push({
        id: `edu-${idx}`,
        title: edu.degree,
        subtitle: `${edu.institution} · ${edu.status || edu.period}`,
        kind: 'education',
        badge: 'Education',
        exhibitId: 'education',
        focusTarget: { kind: 'edu', id: idx },
        keywords: `${edu.degree} ${edu.institution} ${(edu.coursework || []).join(' ')}`,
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
        onTeleport(chosen.exhibitId, chosen.focusTarget);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, cursorIdx, onTeleport, onClose]);

  const KIND_ICONS = {
    exhibit: Compass,
    project: Sparkles,
    schema: Database,
    skill: Code2,
    credential: Award,
    workflow: GitBranch,
    education: GraduationCap,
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
          className="fixed inset-0 z-50 bg-[#05060B]/85 backdrop-blur-xl p-4 sm:p-8 flex items-start justify-center pt-16 sm:pt-24 font-sans"
          role="dialog"
          aria-modal="true"
          aria-label="Exhibition Search"
        >
          <motion.div
            initial={{ y: -14, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -8, scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-[#0D1017]/95 border border-white/[0.14] text-[#F5F5EC] shadow-[0_30px_90px_rgba(0,0,0,0.65)] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.08]">
              <Search className="w-5 h-5 text-[#C9F31D] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search rooms, SwipeRide, MySQL tables, skills, certs, Git..."
                className="w-full bg-transparent text-sm sm:text-base text-[#F5F5EC] placeholder-[#717586] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-white/[0.08] text-[#9497A6]"
                aria-label="Close Search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-1.5 px-5 py-2.5 border-b border-white/[0.06] overflow-x-auto bg-black/25">
              {[
                { id: 'all', label: 'All' },
                { id: 'exhibit', label: 'Chapters' },
                { id: 'project', label: 'Project Labs' },
                { id: 'schema', label: '3NF Tables' },
                { id: 'skill', label: 'Skills' },
                { id: 'credential', label: 'Certs' },
                { id: 'education', label: 'Education' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterKind(tab.id)}
                  className={`px-3 py-1 rounded-lg text-[11px] font-mono whitespace-nowrap shrink-0 transition-colors ${
                    filterKind === tab.id
                      ? 'bg-[#C9F31D] text-[#090A0F] font-bold'
                      : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="max-h-[52vh] overflow-y-auto p-2.5 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-12 text-center text-sm text-[#8F93A4]">
                  No chapters matched “{query}”.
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
                        onTeleport(item.exhibitId, item.focusTarget);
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
                        className={`text-[11px] font-mono shrink-0 ${
                          active ? 'text-[#C9F31D]' : 'text-[#8B8F9E]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
