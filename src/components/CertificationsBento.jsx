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
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Reveal, SpotlightCard } from './MotionPrimitives';

function CertVisualBanner({ cert }) {
  const title = (cert?.title || '').toLowerCase();
  const issuer = (cert?.issuer || '').toLowerCase();

  if (issuer.includes('anthropic') || title.includes('claude')) {
    return (
      <div className="h-44 sm:h-52 w-full rounded-2xl bg-canvas border border-hairline studio-grid-bg relative overflow-hidden flex items-center justify-center p-4">
        <svg viewBox="0 0 280 120" className="w-full h-full max-w-[300px]" aria-hidden="true">
          <circle cx="72" cy="60" r="34" fill="#C9F31D" fillOpacity="0.1" stroke="#C9F31D" strokeOpacity="0.4" strokeWidth="1" />
          <polygon points="72,28 80,52 104,60 80,68 72,92 64,68 40,60 64,52" fill="#C9F31D" className="animate-float-slow" />
          <path d="M124 38 L244 38 M124 60 L226 60 M124 82 L236 82" stroke="#C9F31D" strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="7 6" className="animate-dash-flow" />
          <circle cx="226" cy="60" r="11" fill="none" stroke="#C9F31D" strokeWidth="1.5" className="animate-ring-ripple" />
          <circle cx="226" cy="60" r="5" fill="#C9F31D" />
        </svg>
        <div className="absolute bottom-3 left-4 text-[11px] font-mono text-accent">
          Anthropic Academy · Verified Credential
        </div>
      </div>
    );
  }

  if (issuer.includes('tata') || title.includes('analytics')) {
    return (
      <div className="h-44 sm:h-52 w-full rounded-2xl bg-canvas border border-hairline studio-grid-bg relative overflow-hidden flex items-center justify-center p-4">
        <svg viewBox="0 0 280 120" className="w-full h-full max-w-[300px]" aria-hidden="true">
          <rect x="34" y="68" width="20" height="32" rx="4" fill="#222531" stroke="#C9F31D" strokeOpacity="0.4" />
          <rect x="66" y="52" width="20" height="48" rx="4" fill="#222531" stroke="#C9F31D" strokeOpacity="0.6" />
          <rect x="98" y="36" width="20" height="64" rx="4" fill="#C9F31D" fillOpacity="0.45" />
          <rect x="130" y="22" width="20" height="78" rx="4" fill="#C9F31D" />
          <path d="M44 58 L76 42 L108 26 L140 16 L236 30" fill="none" stroke="#F5F5F0" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="8 5" className="animate-dash-flow" />
          <circle cx="236" cy="30" r="10" fill="none" stroke="#C9F31D" strokeWidth="1.5" className="animate-ring-ripple" />
          <circle cx="236" cy="30" r="5" fill="#C9F31D" />
        </svg>
        <div className="absolute bottom-3 left-4 text-[11px] font-mono text-accent">
          TATA Forage · GenAI Analytics Simulation
        </div>
      </div>
    );
  }

  if (issuer.includes('deloitte')) {
    return (
      <div className="h-44 sm:h-52 w-full rounded-2xl bg-canvas border border-hairline studio-grid-bg relative overflow-hidden flex items-center justify-center p-4">
        <svg viewBox="0 0 280 120" className="w-full h-full max-w-[300px]" aria-hidden="true">
          <path d="M74 22 L106 34 V60 C106 79 90 93 74 99 C58 93 42 79 42 60 V34 Z" fill="#C9F31D" fillOpacity="0.14" stroke="#C9F31D" strokeWidth="2" className="animate-float-slow" />
          <polyline points="59,60 70,71 91,48" fill="none" stroke="#C9F31D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="196" cy="60" r="34" fill="none" stroke="#222531" strokeWidth="1.5" />
          <circle cx="196" cy="60" r="26" fill="none" stroke="#C9F31D" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="4 4" className="animate-spin-very-slow" />
          <circle cx="196" cy="60" r="9" fill="#C9F31D" fillOpacity="0.35" />
        </svg>
        <div className="absolute bottom-3 left-4 text-[11px] font-mono text-accent">
          Deloitte Australia · Enterprise Simulation
        </div>
      </div>
    );
  }

  return (
    <div className="h-44 sm:h-52 w-full rounded-2xl bg-canvas border border-hairline studio-grid-bg relative overflow-hidden flex items-center justify-center p-4">
      <svg viewBox="0 0 280 120" className="w-full h-full max-w-[300px]" aria-hidden="true">
        <circle cx="84" cy="60" r="38" fill="none" stroke="#C9F31D" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="5 5" className="animate-spin-very-slow" />
        <circle cx="84" cy="60" r="28" fill="none" stroke="#C9F31D" strokeWidth="2" />
        <ellipse cx="84" cy="60" rx="12" ry="28" fill="none" stroke="#C9F31D" strokeOpacity="0.65" strokeWidth="1.5" />
        <line x1="56" y1="60" x2="112" y2="60" stroke="#C9F31D" strokeOpacity="0.65" strokeWidth="1.5" />
        <text x="154" y="71" fontSize="34" fontWeight="800" fill="#C9F31D">C2</text>
        <circle cx="222" cy="60" r="14" fill="#C9F31D" fillOpacity="0.16" className="animate-float-slow" />
      </svg>
      <div className="absolute bottom-3 left-4 text-[11px] font-mono text-accent">
        EF Standard English Test · CEFR Top Tier
      </div>
    </div>
  );
}

export default function CertificationsBento({ certs }) {
  const certList = certs || [];
  const defaultId = certList.find((c) => c.id === 'claude-code-101-1796016538849')?.id || certList[0]?.id;
  const [selectedId, setSelectedId] = useState(defaultId);
  const prefersReduced = useReducedMotion();

  // Elastic Stack Shuffle Deck state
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

  const handleDeckPointerDown = (e) => {
    if (e.target.closest('a, button')) return;
    dragStartRef.current = { active: true, startX: e.clientX };
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore on unsupported inputs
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

  const getIcon = (iconName, active) => {
    const colorClass = active ? 'text-accent-ink' : 'text-accent';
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
    <section id="certifications" className="py-24 relative border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-mono text-accent tracking-wide uppercase">
              05 · Verified Credentials ({certList.length})
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
              Certifications &amp;{' '}
              <span className="text-accent">Elastic Deck</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Industry-verified credentials from Anthropic Academy, Deloitte Australia, TATA Forage, and EF SET. Drag or click through the deck to inspect and verify each certificate.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Elastic Stack Shuffle Deck Stage */}
          <Reveal delay={60} className="lg:col-span-7 flex pb-6">
            <div className="relative w-full">
              {certList.length > 2 && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-3xl border border-hairline bg-subtle/60 pointer-events-none transition-transform duration-300 ease-out"
                  style={{
                    transform: `translate3d(0, ${(18 - liftProgress * 6).toFixed(1)}px, 0) scale(${(
                      0.94 +
                      liftProgress * 0.02
                    ).toFixed(3)})`,
                    opacity: 0.65,
                  }}
                />
              )}

              {certList.length > 1 && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-3xl border border-hairline bg-surface/90 shadow-sm pointer-events-none transition-transform duration-300 ease-out"
                  style={{
                    transform: `translate3d(0, ${(9 - liftProgress * 4).toFixed(1)}px, 0) scale(${(
                      0.97 +
                      liftProgress * 0.015
                    ).toFixed(3)})`,
                    opacity: 0.88,
                  }}
                >
                  {nextCert && (
                    <div className="absolute bottom-3 left-6 text-[11px] font-mono text-ink-muted opacity-65">
                      Next in deck: {nextCert.title}
                    </div>
                  )}
                </div>
              )}

              <div
                onPointerDown={handleDeckPointerDown}
                onPointerMove={handleDeckPointerMove}
                onPointerUp={handleDeckPointerEnd}
                onPointerCancel={handleDeckPointerEnd}
                className={`relative z-10 h-full touch-pan-y select-none ${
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
                  className="w-full h-full rounded-3xl studio-card overflow-hidden flex flex-col justify-between"
                >
                  <div className="p-5 sm:p-6 bg-subtle/40 border-b border-hairline relative">
                    {Math.abs(dragOffsetX) > 16 && (
                      <div
                        className={`absolute top-8 z-20 px-3 py-1 rounded-lg border-2 font-mono text-xs font-extrabold uppercase tracking-wider bg-surface/95 shadow-sm pointer-events-none ${
                          dragOffsetX < 0
                            ? 'right-8 border-accent text-accent rotate-[6deg]'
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
                        initial={prefersReduced ? false : { opacity: 0.4, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReduced ? undefined : { opacity: 0.4 }}
                        transition={{ duration: 0.2 }}
                      >
                        <CertVisualBanner cert={activeCert} />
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
                          <span>{activeCert.badge || 'Verified'}</span>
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
                          {activeCert.tags.join(' · ')}
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={goPrev}
                          className="p-2.5 rounded-xl bg-subtle hover:bg-hairline border border-hairline text-ink transition-transform active:scale-95"
                          aria-label="Previous credential card"
                          title="Previous card"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={goNext}
                          className="p-2.5 rounded-xl bg-subtle hover:bg-hairline border border-hairline text-ink transition-transform active:scale-95"
                          aria-label="Next credential card"
                          title="Next card"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                        <span className="text-xs font-mono text-ink-muted ml-1 hidden sm:inline">
                          {activeCert.highlight}
                        </span>
                      </div>

                      {activeCert.credentialUrl ? (
                        <a
                          href={activeCert.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent hover:bg-lime-400 text-accent-ink font-bold text-xs transition-all hover:-translate-y-0.5 whitespace-nowrap"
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

          {/* Right: Credential Selector Rail */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-2.5">
            {certList.map((cert, idx) => {
              const isSelected = cert.id === activeCert.id;
              return (
                <Reveal key={cert.id} delay={idx * 45} y={16}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(cert.id)}
                    className={`group w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-surface border-accent shadow-lg translate-x-1'
                        : 'bg-surface/65 hover:bg-surface border-hairline hover:border-accent/40 hover:translate-x-1'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`p-2.5 rounded-xl border transition-transform duration-200 group-hover:scale-105 shrink-0 ${
                          isSelected
                            ? 'bg-accent border-accent'
                            : 'bg-subtle border-hairline'
                        }`}
                      >
                        {getIcon(cert.icon, isSelected)}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-display font-bold text-ink truncate">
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
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
