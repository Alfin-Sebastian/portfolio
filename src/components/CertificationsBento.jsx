import React, { useRef, useState } from 'react';
import {
  Award,
  Sparkles,
  Cpu,
  BarChart3,
  ShieldCheck,
  ExternalLink,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Layers,
  Compass,
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Reveal, SpotlightCard } from './MotionPrimitives';
import { useExperienceMode } from '../context/ExperienceModeContext';
import certAiCraftImg from '../assets/images/cert_ai_craft_visual_1796723906130.jpg';

function CertVisualBanner({ cert, prefersReduced }) {
  const title = (cert?.title || '').toLowerCase();
  const issuer = (cert?.issuer || '').toLowerCase();

  if (issuer.includes('anthropic') || title.includes('claude')) {
    return (
      <div className="h-44 sm:h-48 w-full rounded-2xl border border-hairline relative overflow-hidden flex items-end px-6 py-5 text-[#F5F5EC] bg-[#090A0F]">
        <img
          src={certAiCraftImg}
          alt="Optical glass prism studio visual representing Anthropic AI credentials"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-tr from-[#090A0F]/95 via-[#090A0F]/75 to-[#090A0F]/35"
        />
        <div className="space-y-1.5 relative z-10 max-w-[75%]">
          <span className="text-[11px] font-mono text-[#C9F31D] font-bold">
            Anthropic Academy
          </span>
          <div className="text-xl sm:text-2xl font-display font-extrabold text-[#F5F5EC] leading-tight">
            {cert.badge || 'Verified Credential'}
          </div>
          <div className="text-xs font-mono text-[#D4D4D8] tabular-nums">
            Issued {cert.date} · {cert.highlight}
          </div>
        </div>
      </div>
    );
  }

  if (issuer.includes('tata') || title.includes('analytics')) {
    return (
      <div className="h-44 sm:h-48 w-full rounded-2xl bg-canvas studio-grid-bg border border-hairline relative overflow-hidden flex items-center justify-between px-6 py-4 text-ink">
        <div className="space-y-1.5 relative z-10 max-w-[56%]">
          <span className="text-[11px] font-mono text-accent font-bold">
            TATA Forage Simulation
          </span>
          <div className="text-lg sm:text-xl font-display font-extrabold text-ink leading-tight">
            {cert.badge || 'Analytics Simulation'}
          </div>
          <div className="text-xs font-mono text-ink-muted tabular-nums">
            Issued {cert.date} · {cert.highlight}
          </div>
        </div>

        <svg viewBox="0 0 150 120" className="w-32 sm:w-40 h-full shrink-0" aria-hidden="true">
          <rect x="16" y="72" width="18" height="30" rx="3" fill="var(--border-hairline)" />
          <rect x="44" y="54" width="18" height="48" rx="3" fill="var(--accent-primary)" fillOpacity="0.4" />
          <rect x="72" y="38" width="18" height="64" rx="3" fill="var(--accent-primary)" />
          <rect x="100" y="22" width="18" height="80" rx="3" fill="#C9F31D" stroke="var(--text-primary)" strokeWidth="1.2" />
          <path d="M25 64 L53 46 L81 30 L109 16" fill="none" stroke="var(--text-primary)" strokeWidth="2" strokeLinecap="round" strokeDasharray="5 4" className="animate-dash-flow" />
          <circle cx="109" cy="16" r="4" fill="#C9F31D" stroke="var(--text-primary)" strokeWidth="1.4" />
        </svg>
      </div>
    );
  }

  if (issuer.includes('deloitte')) {
    return (
      <div className="h-44 sm:h-48 w-full rounded-2xl bg-canvas studio-grid-bg border border-hairline relative overflow-hidden flex items-center justify-between px-6 py-4 text-ink">
        <div className="space-y-1.5 relative z-10 max-w-[58%]">
          <span className="text-[11px] font-mono text-accent font-bold">
            Deloitte Australia · Forage
          </span>
          <div className="text-lg sm:text-xl font-display font-extrabold text-ink leading-tight">
            {cert.badge || 'Enterprise Simulation'}
          </div>
          <div className="text-xs font-mono text-ink-muted tabular-nums">
            Issued {cert.date} · {cert.highlight}
          </div>
        </div>

        <svg viewBox="0 0 140 120" className="w-28 sm:w-36 h-full shrink-0" aria-hidden="true">
          <circle cx="70" cy="60" r="44" fill="none" stroke="var(--accent-primary)" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="4 4">
            {!prefersReduced && (
              <animateTransform attributeName="transform" type="rotate" from="0 70 60" to="360 70 60" dur="28s" repeatCount="indefinite" />
            )}
          </circle>
          <path d="M70 22 L102 34 V60 C102 79 86 93 70 99 C54 93 38 79 38 60 V34 Z" fill="#C9F31D" fillOpacity="0.25" stroke="var(--text-primary)" strokeWidth="1.8" />
          <polyline points="55,60 66,71 87,48" fill="none" stroke="var(--text-primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }

  return (
    <div className="h-44 sm:h-48 w-full rounded-2xl bg-canvas studio-grid-bg border border-hairline relative overflow-hidden flex items-center justify-between px-6 py-4 text-ink">
      <div className="space-y-1.5 relative z-10 max-w-[58%]">
        <span className="text-[11px] font-mono text-accent font-bold">
          EF Standard English Test
        </span>
        <div className="text-lg sm:text-xl font-display font-extrabold text-ink leading-tight">
          {cert.badge || 'CEFR Top Tier'}
        </div>
        <div className="text-xs font-mono text-ink-muted tabular-nums">
          Issued {cert.date} · {cert.highlight}
        </div>
      </div>

      <svg viewBox="0 0 140 120" className="w-28 sm:w-36 h-full shrink-0" aria-hidden="true">
        <circle cx="70" cy="60" r="44" fill="none" stroke="var(--accent-primary)" strokeOpacity="0.4" strokeWidth="1.3" strokeDasharray="5 5">
          {!prefersReduced && (
            <animateTransform attributeName="transform" type="rotate" from="0 70 60" to="360 70 60" dur="30s" repeatCount="indefinite" />
          )}
        </circle>
        <circle cx="70" cy="60" r="32" fill="#C9F31D" fillOpacity="0.25" stroke="var(--text-primary)" strokeWidth="1.6" />
        <text x="70" y="69" textAnchor="middle" fontSize="26" fontWeight="800" fill="var(--text-primary)">C2</text>
      </svg>
    </div>
  );
}

const ISSUER_FILTERS = [
  { id: 'all', label: 'All Issuers' },
  { id: 'anthropic', label: 'Anthropic' },
  { id: 'forage', label: 'Deloitte & TATA' },
  { id: 'efset', label: 'EF SET' },
];

export default function CertificationsBento({ certs }) {
  const { openWorld } = useExperienceMode();
  const allCerts = certs || [];
  const [issuerFilter, setIssuerFilter] = useState('all');

  const certList = allCerts.filter((c) => {
    const issuer = (c.issuer || '').toLowerCase();
    if (issuerFilter === 'anthropic') return issuer.includes('anthropic');
    if (issuerFilter === 'forage') return issuer.includes('deloitte') || issuer.includes('tata');
    if (issuerFilter === 'efset') return issuer.includes('ef standard') || issuer.includes('ef set');
    return true;
  });

  const defaultId =
    certList.find((c) => c.id === 'claude-code-101-1796016538849')?.id || certList[0]?.id;
  const [selectedId, setSelectedId] = useState(defaultId);
  const prefersReduced = useReducedMotion();

  const [dragOffsetX, setDragOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ active: false, startX: 0 });

  const rawIndex = certList.findIndex((c) => c.id === selectedId);
  const activeIdx = rawIndex >= 0 ? rawIndex : 0;
  const activeCert = certList[activeIdx];
  const nextCert = certList.length > 1 ? certList[(activeIdx + 1) % certList.length] : null;

  const goPrev = () => {
    if (certList.length < 2) return;
    const prevIdx = (activeIdx - 1 + certList.length) % certList.length;
    setSelectedId(certList[prevIdx].id);
  };

  const goNext = () => {
    if (certList.length < 2) return;
    const nextIdx = (activeIdx + 1) % certList.length;
    setSelectedId(certList[nextIdx].id);
  };

  const handleFilterChange = (filterId) => {
    setIssuerFilter(filterId);
    const filtered = allCerts.filter((c) => {
      const issuer = (c.issuer || '').toLowerCase();
      if (filterId === 'anthropic') return issuer.includes('anthropic');
      if (filterId === 'forage') return issuer.includes('deloitte') || issuer.includes('tata');
      if (filterId === 'efset') return issuer.includes('ef standard') || issuer.includes('ef set');
      return true;
    });
    if (filtered[0]) setSelectedId(filtered[0].id);
  };

  const handleDeckPointerDown = (e) => {
    if (e.target.closest('a, button')) return;
    dragStartRef.current = { active: true, startX: e.clientX };
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handleDeckPointerMove = (e) => {
    if (!dragStartRef.current.active) return;
    const dx = Math.max(-160, Math.min(160, e.clientX - dragStartRef.current.startX));
    setDragOffsetX(dx);
  };

  const handleDeckPointerEnd = (e) => {
    if (!dragStartRef.current.active) return;
    dragStartRef.current.active = false;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    if (dragOffsetX <= -60) {
      setDragOffsetX(0);
      goNext();
    } else if (dragOffsetX >= 60) {
      setDragOffsetX(0);
      goPrev();
    } else {
      setDragOffsetX(0);
    }
  };

  const handleCardKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  const getIcon = (iconName, active) => {
    const colorClass = active ? 'text-[#090A0F]' : 'text-accent';
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className={`w-4 h-4 ${colorClass}`} />;
      case 'Cpu':
        return <Cpu className={`w-4 h-4 ${colorClass}`} />;
      case 'Award':
        return <Award className={`w-4 h-4 ${colorClass}`} />;
      case 'BarChart3':
        return <BarChart3 className={`w-4 h-4 ${colorClass}`} />;
      case 'ShieldCheck':
        return <ShieldCheck className={`w-4 h-4 ${colorClass}`} />;
      default:
        return <BadgeCheck className={`w-4 h-4 ${colorClass}`} />;
    }
  };

  if (!activeCert) return null;

  const liftProgress = Math.min(Math.abs(dragOffsetX) / 140, 1);

  return (
    <section id="certifications" className="py-16 sm:py-20 scroll-mt-24 relative border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="text-xs font-mono text-accent tracking-wide uppercase font-semibold">
              Verified Credentials ({allCerts.length})
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
              Certifications &amp;{' '}
              <span className="text-accent">Credential Gallery</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Verified credentials from Anthropic Academy, Deloitte Australia, TATA Forage, and EF SET.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start shrink-0">
            <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-subtle border border-hairline">
            {ISSUER_FILTERS.map((f) => {
              const active = issuerFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => handleFilterChange(f.id)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'text-[#090A0F] font-bold' : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="cert-issuer-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-lime border border-[#090A0F]/15"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
            </div>
            <button
              type="button"
              onClick={() => openWorld('archive')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface hover:bg-subtle border border-hairline hover:border-accent text-xs font-semibold text-ink transition-colors whitespace-nowrap"
            >
              <Compass className="w-3.5 h-3.5 text-accent" />
              <span>Archive Dossier in Act V</span>
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Interactive Drag-to-Shuffle Specimen Deck Stage */}
          <Reveal delay={60} className="lg:col-span-7 flex pb-6">
            <div className="relative w-full">
              {certList.length > 2 && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-3xl border border-hairline bg-subtle/70 pointer-events-none transition-transform duration-300 ease-out"
                  style={{
                    transform: `translate3d(0, ${(18 - liftProgress * 6).toFixed(1)}px, 0) scale(${(
                      0.94 +
                      liftProgress * 0.02
                    ).toFixed(3)})`,
                    opacity: 0.72,
                  }}
                />
              )}

              {certList.length > 1 && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-3xl border border-hairline bg-surface shadow-sm pointer-events-none transition-transform duration-300 ease-out"
                  style={{
                    transform: `translate3d(0, ${(9 - liftProgress * 4).toFixed(1)}px, 0) scale(${(
                      0.97 +
                      liftProgress * 0.015
                    ).toFixed(3)})`,
                    opacity: 0.9,
                  }}
                >
                  {nextCert && (
                    <div className="absolute bottom-3 left-6 text-[11px] font-mono text-ink-muted">
                      Next in gallery: {nextCert.title}
                    </div>
                  )}
                </div>
              )}

              <div
                tabIndex={0}
                onKeyDown={handleCardKeyDown}
                onPointerDown={handleDeckPointerDown}
                onPointerMove={handleDeckPointerMove}
                onPointerUp={handleDeckPointerEnd}
                onPointerCancel={handleDeckPointerEnd}
                aria-label="Interactive certificate deck. Use left or right arrow keys or drag to switch cards."
                className={`relative z-10 h-full touch-pan-y select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-3xl ${
                  isDragging ? 'cursor-grabbing' : 'cursor-grab'
                }`}
                style={{
                  transform: `translate3d(${dragOffsetX}px, ${(
                    Math.abs(dragOffsetX) * 0.04
                  ).toFixed(1)}px, 0) rotate(${(dragOffsetX * 0.035).toFixed(2)}deg) scale(${(
                    1 -
                    Math.min(Math.abs(dragOffsetX) / 900, 0.04)
                  ).toFixed(3)})`,
                  transition: isDragging
                    ? 'none'
                    : 'transform 0.42s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              >
                <SpotlightCard
                  tilt={!isDragging}
                  as="article"
                  className="w-full h-full rounded-3xl bg-surface border border-hairline overflow-hidden flex flex-col justify-between shadow-sm"
                >
                  <div className="p-5 sm:p-6 bg-subtle/40 border-b border-hairline relative">
                    {Math.abs(dragOffsetX) > 16 && (
                      <div
                        className={`absolute top-8 z-20 px-3 py-1 rounded-lg border-2 font-mono text-xs font-extrabold uppercase tracking-wider bg-surface shadow-sm pointer-events-none ${
                          dragOffsetX < 0
                            ? 'right-8 border-[#090A0F] text-[#090A0F] bg-lime rotate-[6deg]'
                            : 'left-8 border-ink text-ink -rotate-[6deg]'
                        }`}
                        style={{ opacity: Math.min(Math.abs(dragOffsetX) / 60, 1) }}
                      >
                        {dragOffsetX < 0 ? 'Next Card →' : '← Prev Card'}
                      </div>
                    )}

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeCert.id}
                        initial={prefersReduced ? false : { opacity: 0.45, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReduced ? undefined : { opacity: 0.45 }}
                        transition={{ duration: 0.2 }}
                      >
                        <CertVisualBanner cert={activeCert} prefersReduced={prefersReduced} />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ink-muted">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-accent font-semibold">
                            {activeCert.issuer}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{activeCert.date}</span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] text-ink-muted">
                          <Layers className="w-3 h-3 text-accent" />
                          <span className="tabular-nums">
                            {activeIdx + 1} / {certList.length}
                          </span>
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-display font-bold text-ink leading-tight">
                        {activeCert.title}
                      </h3>

                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {activeCert.description}
                      </p>

                      {activeCert.tags && (
                        <div className="text-xs font-mono text-ink-muted pt-1">
                          Focus Areas: {activeCert.tags.join(' · ')}
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={goPrev}
                          className="p-2.5 rounded-xl bg-canvas hover:bg-subtle border border-hairline text-ink transition-transform active:scale-95"
                          aria-label="Previous credential card"
                          title="Previous card"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={goNext}
                          className="p-2.5 rounded-xl bg-canvas hover:bg-subtle border border-hairline text-ink transition-transform active:scale-95"
                          aria-label="Next credential card"
                          title="Next card"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>

                      {activeCert.credentialUrl ? (
                        <a
                          href={activeCert.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-lime hover:bg-lime-400 text-[#090A0F] border border-[#090A0F]/15 font-bold text-xs transition-all hover:-translate-y-0.5 whitespace-nowrap shadow-sm"
                        >
                          <span>Verify Credential</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span className="text-xs font-mono text-ink-muted">Verified</span>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            </div>
          </Reveal>

          {/* Right: Hairline-Ruled Credential Gallery Index (Eliminates Repetitive Stacked White Cards) */}
          <div className="lg:col-span-5 border-y border-hairline divide-y divide-hairline self-start">
            {certList.map((cert, idx) => {
              const isSelected = cert.id === activeCert.id;
              return (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => setSelectedId(cert.id)}
                  className={`group w-full text-left py-4 px-3 sm:px-4 transition-colors flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-surface'
                      : 'hover:bg-surface/50'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`text-xs font-mono tabular-nums shrink-0 w-5 ${
                        isSelected ? 'text-accent font-bold' : 'text-ink-muted'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div
                      className={`p-2 rounded-xl border transition-transform duration-200 group-hover:scale-105 shrink-0 ${
                        isSelected
                          ? 'bg-lime border-[#090A0F]/15'
                          : 'bg-canvas border-hairline'
                      }`}
                    >
                      {getIcon(cert.icon, isSelected)}
                    </div>
                    <div className="min-w-0">
                      <div className={`text-sm font-display font-bold truncate ${isSelected ? 'text-ink' : 'text-ink-secondary group-hover:text-ink'}`}>
                        {cert.title}
                      </div>
                      <div className="text-[11px] font-mono text-ink-muted truncate mt-0.5">
                        {cert.issuer} · {cert.date}
                      </div>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isSelected
                        ? 'text-accent translate-x-0.5'
                        : 'text-ink-muted group-hover:translate-x-0.5'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
