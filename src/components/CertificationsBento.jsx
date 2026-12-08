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
import { Reveal, SpotlightCard } from './MotionPrimitives';
import certPrismImg from '../assets/images/cert_ai_craft_visual_1796723906130.jpg';

function CertVisualBanner({ cert, tall = false }) {
  const title = (cert?.title || '').toLowerCase();
  const issuer = (cert?.issuer || '').toLowerCase();
  const heightClass = tall ? 'h-48 sm:h-64' : 'h-24';

  if (issuer.includes('anthropic') || title.includes('claude')) {
    return (
      <div className={`${heightClass} w-full rounded-xl bg-gradient-to-br from-amber-500/15 via-cobalt-600/15 to-subtle border border-hairline relative overflow-hidden flex items-center justify-center p-4`}>
        <svg viewBox="0 0 240 120" className="w-full h-full max-w-[260px]" aria-hidden="true">
          <circle cx="66" cy="60" r="36" fill="#F59E0B" fillOpacity="0.18" className="animate-ring-ripple" />
          <polygon points="66,24 75,49 100,60 75,71 66,96 57,71 32,60 57,49" fill="#F59E0B" className="animate-float-slow" />
          <path d="M116 36 L220 36 M116 60 L205 60 M116 84 L212 84" stroke="#2563EB" strokeOpacity="0.5" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 7" className="animate-dash-flow" />
          <circle cx="205" cy="60" r="10" fill="none" stroke="#2563EB" strokeWidth="1.5" className="animate-ring-ripple" />
          <circle cx="205" cy="60" r="6" fill="#2563EB" />
        </svg>
      </div>
    );
  }

  if (issuer.includes('tata') || title.includes('analytics')) {
    return (
      <div className={`${heightClass} w-full rounded-xl bg-gradient-to-br from-emerald-500/15 via-cobalt-600/15 to-subtle border border-hairline relative overflow-hidden flex items-center justify-center p-4`}>
        <svg viewBox="0 0 240 120" className="w-full h-full max-w-[260px]" aria-hidden="true">
          <rect x="28" y="68" width="18" height="34" rx="4" fill="#10B981" fillOpacity="0.55" />
          <rect x="58" y="52" width="18" height="50" rx="4" fill="#10B981" fillOpacity="0.75" />
          <rect x="88" y="36" width="18" height="66" rx="4" fill="#2563EB" fillOpacity="0.85" />
          <rect x="118" y="22" width="18" height="80" rx="4" fill="#2563EB" />
          <path d="M35 58 L67 42 L97 26 L127 16 L206 30" fill="none" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" strokeDasharray="10 6" className="animate-dash-flow" />
          <circle cx="206" cy="30" r="10" fill="none" stroke="#F59E0B" strokeWidth="1.75" className="animate-ring-ripple" />
          <circle cx="206" cy="30" r="5" fill="#F59E0B" />
        </svg>
      </div>
    );
  }

  if (issuer.includes('deloitte')) {
    return (
      <div className={`${heightClass} w-full rounded-xl bg-gradient-to-br from-cobalt-600/15 via-sky-500/15 to-subtle border border-hairline relative overflow-hidden flex items-center justify-center p-4`}>
        <svg viewBox="0 0 240 120" className="w-full h-full max-w-[260px]" aria-hidden="true">
          <path d="M62 20 L92 32 V58 C92 77 77 91 62 97 C47 91 32 77 32 58 V32 Z" fill="#2563EB" fillOpacity="0.2" stroke="#2563EB" strokeWidth="2.5" className="animate-float-slow" />
          <polyline points="48,59 58,69 77,48" fill="none" stroke="#10B981" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="168" cy="60" r="34" fill="none" stroke="#2563EB" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="5 5" className="animate-spin-very-slow" />
          <circle cx="168" cy="60" r="20" fill="none" stroke="#2563EB" strokeWidth="1.75" className="animate-ring-ripple" />
          <circle cx="168" cy="60" r="12" fill="#2563EB" fillOpacity="0.28" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`${heightClass} w-full rounded-xl bg-gradient-to-br from-cobalt-600/15 via-amber-500/15 to-subtle border border-hairline relative overflow-hidden flex items-center justify-center p-4`}>
      <svg viewBox="0 0 240 120" className="w-full h-full max-w-[260px]" aria-hidden="true">
        <circle cx="72" cy="60" r="38" fill="none" stroke="#2563EB" strokeOpacity="0.3" strokeWidth="1.75" strokeDasharray="5 5" className="animate-spin-very-slow" />
        <circle cx="72" cy="60" r="30" fill="none" stroke="#2563EB" strokeWidth="2.25" />
        <ellipse cx="72" cy="60" rx="13" ry="30" fill="none" stroke="#2563EB" strokeOpacity="0.65" strokeWidth="1.75" />
        <line x1="42" y1="60" x2="102" y2="60" stroke="#2563EB" strokeOpacity="0.65" strokeWidth="1.75" />
        <text x="134" y="70" fontSize="30" fontWeight="800" fill="#2563EB">C2</text>
        <circle cx="196" cy="60" r="18" fill="#F59E0B" fillOpacity="0.28" className="animate-float-slow" />
      </svg>
    </div>
  );
}

export default function CertificationsBento({ certs }) {
  const certList = certs || [];
  const defaultId = certList.find((c) => c.id === 'claude-101')?.id || certList[0]?.id;
  const [selectedId, setSelectedId] = useState(defaultId);
  const [imgError, setImgError] = useState(false);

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

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-4 h-4 text-amber-500" />;
      case 'Cpu':
        return <Cpu className="w-4 h-4 text-cobalt-600 dark:text-cobalt-500" />;
      case 'Award':
        return <Award className="w-4 h-4 text-cobalt-600 dark:text-cobalt-500" />;
      case 'BarChart3':
        return <BarChart3 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-4 h-4 text-cobalt-600 dark:text-cobalt-500" />;
      default:
        return <BadgeCheck className="w-4 h-4 text-cobalt-600 dark:text-cobalt-500" />;
    }
  };

  if (!activeCert) return null;

  const liftProgress = Math.min(Math.abs(dragOffsetX) / 140, 1);

  return (
    <section id="certifications" className="py-20 relative border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-mono text-cobalt-600 dark:text-cobalt-500 font-semibold">
              05. Verified Credentials ({certList.length})
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
              Credential{' '}
              <span className="font-serif italic font-semibold text-cobalt-600 dark:text-cobalt-500">
                Elastic Deck
              </span>
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Drag the active credential card or use the shuffle deck controls to flip through verified certificates.
            </p>
          </div>
        </Reveal>

        {/* Elastic Stack Shuffle Deck + Selector Rail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Elastic Stack Shuffle Deck Stage */}
          <Reveal delay={70} className="lg:col-span-7 flex pb-6">
            <div className="relative w-full">
              {/* Back-most Depth Card (Layer 3) */}
              {certList.length > 2 && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-2xl border border-hairline bg-subtle/70 pointer-events-none transition-transform duration-300 ease-out"
                  style={{
                    transform: `translate3d(0, ${(20 - liftProgress * 6).toFixed(1)}px, 0) scale(${(
                      0.94 +
                      liftProgress * 0.02
                    ).toFixed(3)})`,
                    opacity: 0.72,
                  }}
                />
              )}

              {/* Middle Depth Card (Layer 2) */}
              {certList.length > 1 && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-2xl border border-hairline bg-surface/90 shadow-sm pointer-events-none transition-transform duration-300 ease-out"
                  style={{
                    transform: `translate3d(0, ${(10 - liftProgress * 5).toFixed(1)}px, 0) scale(${(
                      0.97 +
                      liftProgress * 0.015
                    ).toFixed(3)})`,
                    opacity: 0.9,
                  }}
                >
                  {nextCert && (
                    <div className="absolute bottom-3 left-6 text-[11px] font-mono text-ink-muted opacity-65">
                      Next in deck: {nextCert.title}
                    </div>
                  )}
                </div>
              )}

              {/* Active Front Deck Card (Interactive Drag & Spring Entrance) */}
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
                    : 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)',
                }}
              >
                <SpotlightCard
                  tilt={!isDragging}
                  key={activeCert.id}
                  as="article"
                  className="aurora-card w-full h-full rounded-2xl studio-card overflow-hidden flex flex-col justify-between animate-card-shuffle"
                >
                  <div className="p-5 sm:p-6 bg-subtle/40 border-b border-hairline relative">
                    {/* Deck Drag / Next Indicator */}
                    {Math.abs(dragOffsetX) > 16 && (
                      <div
                        className={`absolute top-8 z-20 px-3 py-1 rounded-lg border-2 font-mono text-xs font-extrabold uppercase tracking-wider bg-surface/95 shadow-sm pointer-events-none ${
                          dragOffsetX < 0
                            ? 'right-8 border-cobalt-600 text-cobalt-600 rotate-[6deg]'
                            : 'left-8 border-amber-500 text-amber-600 -rotate-[6deg]'
                        }`}
                        style={{ opacity: Math.min(Math.abs(dragOffsetX) / 60, 1) }}
                      >
                        {dragOffsetX < 0 ? 'Next Card →' : '← Prev Card'}
                      </div>
                    )}

                    {activeCert.id === 'claude-101' && !imgError ? (
                      <div className="relative h-48 sm:h-64 rounded-xl overflow-hidden bg-subtle border border-hairline">
                        <img
                          src={certPrismImg}
                          alt="Precision brushed aluminum and prism light refraction"
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                          onError={() => setImgError(true)}
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03] pointer-events-none"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute bottom-4 left-4 text-white text-xs font-mono text-amber-300">
                          Featured · Anthropic Academy
                        </div>
                      </div>
                    ) : (
                      <CertVisualBanner cert={activeCert} tall />
                    )}
                  </div>

                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ink-muted">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-cobalt-600 dark:text-cobalt-500 font-semibold">
                            {activeCert.issuer}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{activeCert.badge || 'Verified'}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{activeCert.date}</span>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] text-ink-muted">
                          <Layers className="w-3 h-3 text-cobalt-600 dark:text-cobalt-500" />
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
                          className="p-2 rounded-lg bg-subtle hover:bg-hairline border border-hairline text-ink transition-transform active:scale-95"
                          aria-label="Previous credential card"
                          title="Previous card"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={goNext}
                          className="p-2 rounded-lg bg-subtle hover:bg-hairline border border-hairline text-ink transition-transform active:scale-95"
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
                          className="btn-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cobalt-600 hover:bg-cobalt-700 text-white font-semibold text-xs transition-all hover:-translate-y-0.5 whitespace-nowrap"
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

          {/* Right: Kinetic Selector List */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-2.5">
            {certList.map((cert, idx) => {
              const isSelected = cert.id === activeCert.id;
              return (
                <Reveal key={cert.id} delay={idx * 55} y={22}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(cert.id)}
                    className={`group w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-surface border-cobalt-600 shadow-md translate-x-1'
                        : 'bg-surface/65 hover:bg-surface border-hairline hover:border-cobalt-600/40 hover:translate-x-1'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className={`p-2.5 rounded-lg border transition-transform duration-200 group-hover:scale-110 shrink-0 ${
                          isSelected
                            ? 'bg-cobalt-600/10 border-cobalt-600/30'
                            : 'bg-subtle border-hairline'
                        }`}
                      >
                        {getIcon(cert.icon)}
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
                          ? 'text-cobalt-600 translate-x-0.5'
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
