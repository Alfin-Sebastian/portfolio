import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Compass,
  MoveHorizontal,
} from 'lucide-react';
import { MagneticWrap } from '../MotionPrimitives';

function PrismTelemetryArt({ motif, accent }) {
  const stroke = accent || '#C9F31D';

  if (motif === 'radar') {
    return (
      <svg viewBox="0 0 240 110" className="w-full h-24 sm:h-28">
        <path
          d="M 18 86 C 72 72, 92 22, 142 42 C 180 54, 196 22, 224 20"
          fill="none"
          stroke={stroke}
          strokeWidth="2.4"
          strokeDasharray="6 4"
        />
        <circle cx="18" cy="86" r="5" fill="#F5F5EC" />
        <circle cx="224" cy="20" r="6" fill={stroke} />
        <circle r="6" fill={stroke}>
          <animateMotion
            dur="2.8s"
            repeatCount="indefinite"
            path="M 18 86 C 72 72, 92 22, 142 42 C 180 54, 196 22, 224 20"
          />
        </circle>
      </svg>
    );
  }

  if (motif === 'pitch') {
    return (
      <svg viewBox="0 0 240 110" className="w-full h-24 sm:h-28">
        <rect
          x="14"
          y="10"
          width="212"
          height="90"
          rx="8"
          fill="rgba(16,185,129,0.08)"
          stroke={stroke}
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />
        <line x1="120" y1="10" x2="120" y2="100" stroke={stroke} strokeOpacity="0.35" strokeWidth="1" />
        <circle cx="120" cy="55" r="16" fill="none" stroke={stroke} strokeOpacity="0.35" strokeWidth="1" />
        <path
          d="M 42 26 Q 112 22 154 38 L 204 52"
          fill="none"
          stroke="#C9F31D"
          strokeWidth="2.2"
          strokeDasharray="4 3"
        />
        <circle cx="42" cy="26" r="4.8" fill="#C9F31D" />
        <circle cx="154" cy="38" r="4.5" fill={stroke} />
        <circle cx="114" cy="55" r="4.5" fill="#FB7185" />
        <circle cx="174" cy="62" r="4.5" fill="#FB7185" />
        <circle r="4.8" fill="#FFFFFF">
          <animateMotion dur="2.4s" repeatCount="indefinite" path="M 42 26 Q 112 22 154 38 L 204 52" />
        </circle>
      </svg>
    );
  }

  if (motif === 'lattice') {
    return (
      <svg viewBox="0 0 240 110" className="w-full h-24 sm:h-28">
        {[
          [42, 24],
          [120, 18],
          [198, 24],
          [64, 86],
          [176, 86],
        ].map(([x, y], idx) => (
          <React.Fragment key={idx}>
            <line x1={x} y1={y} x2="120" y2="55" stroke={stroke} strokeOpacity="0.5" strokeWidth="1.4" />
            <rect x={x - 12} y={y - 8} width="24" height="16" rx="4" fill="#090A0F" stroke={stroke} strokeWidth="1.5" />
          </React.Fragment>
        ))}
        <rect x="104" y="44" width="32" height="22" rx="5" fill={stroke} />
      </svg>
    );
  }

  if (motif === 'orbit') {
    return (
      <svg viewBox="0 0 240 110" className="w-full h-24 sm:h-28">
        <ellipse cx="120" cy="55" rx="84" ry="28" fill="none" stroke={stroke} strokeOpacity="0.55" strokeWidth="1.4" />
        <ellipse
          cx="120"
          cy="55"
          rx="54"
          ry="18"
          fill="none"
          stroke="#F5F5EC"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          transform="rotate(-22 120 55)"
        />
        <circle cx="120" cy="55" r="8" fill={stroke} />
        <circle cx="204" cy="55" r="4.5" fill="#F5F5EC" />
        <circle cx="54" cy="34" r="4.5" fill={stroke} />
      </svg>
    );
  }

  if (motif === 'seal') {
    return (
      <svg viewBox="0 0 240 110" className="w-full h-24 sm:h-28">
        <polygon points="120,10 158,32 158,78 120,100 82,78 82,32" fill="none" stroke={stroke} strokeWidth="1.8" />
        <polygon
          points="120,24 146,39 146,71 120,86 94,71 94,39"
          fill={stroke}
          fillOpacity="0.16"
          stroke={stroke}
          strokeOpacity="0.65"
          strokeWidth="1.3"
        />
        <circle cx="120" cy="55" r="8" fill={stroke} />
      </svg>
    );
  }

  if (motif === 'monolith') {
    return (
      <svg viewBox="0 0 240 110" className="w-full h-24 sm:h-28">
        <rect x="44" y="62" width="36" height="34" rx="4" fill="none" stroke="#F5F5EC" strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="102" y="40" width="36" height="56" rx="4" fill="none" stroke={stroke} strokeOpacity="0.7" strokeWidth="1.7" />
        <rect x="160" y="16" width="36" height="80" rx="4" fill={stroke} fillOpacity="0.2" stroke={stroke} strokeWidth="1.9" />
      </svg>
    );
  }

  if (motif === 'pulse') {
    return (
      <svg viewBox="0 0 240 110" className="w-full h-24 sm:h-28">
        <circle cx="120" cy="55" r="40" fill="none" stroke={stroke} strokeOpacity="0.22" strokeWidth="1.3" />
        <circle cx="120" cy="55" r="24" fill="none" stroke={stroke} strokeOpacity="0.55" strokeWidth="1.5" />
        <circle cx="120" cy="55" r="7" fill={stroke} />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 110" className="w-full h-24 sm:h-28">
      <circle cx="120" cy="55" r="40" fill="none" stroke={stroke} strokeOpacity="0.38" strokeDasharray="5 4" strokeWidth="1.4" />
      <polygon points="120,14 162,55 120,96 78,55" fill="none" stroke={stroke} strokeWidth="1.8" />
      <circle cx="120" cy="55" r="7" fill={stroke} />
    </svg>
  );
}

export default function ExhibitionGallery({
  cards,
  activeIndex,
  onChangeIndex,
  onOpenExhibit,
  personal,
}) {
  const prefersReduced = useReducedMotion();
  const prismRef = useRef(null);
  const wheelLockRef = useRef(0);
  const dragRef = useRef({ active: false, startX: 0, startY: 0, moved: false });
  const [prismTilt, setPrismTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, hover: false });
  const [dragOffsetPx, setDragOffsetPx] = useState(0);

  const stepTo = useCallback(
    (nextIdx) => {
      const clamped = (nextIdx + cards.length) % cards.length;
      onChangeIndex(clamped);
    },
    [cards.length, onChangeIndex]
  );

  const handlePrismMove = (e) => {
    if (prefersReduced) return;
    if (window.matchMedia?.('(pointer: coarse)').matches) return;
    const rect = prismRef.current?.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) return;
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    setPrismTilt({
      rx: Number((((yPct / 100) - 0.5) * -10).toFixed(2)),
      ry: Number((((xPct / 100) - 0.5) * 12).toFixed(2)),
      mx: Number(xPct.toFixed(1)),
      my: Number(yPct.toFixed(1)),
      hover: true,
    });
  };

  const handlePrismLeave = () => {
    setPrismTilt({ rx: 0, ry: 0, mx: 50, my: 50, hover: false });
  };

  const handleStageWheel = (e) => {
    const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(delta) < 18) return;
    const now = performance.now();
    if (now - wheelLockRef.current < 220) return;
    wheelLockRef.current = now;
    if (delta > 0) stepTo(activeIndex + 1);
    else stepTo(activeIndex - 1);
  };

  const handlePointerDown = (e) => {
    if (e.button && e.button !== 0) return;
    if (e.target?.closest?.('button, a')) return;
    dragRef.current = { active: true, startX: e.clientX, startY: e.clientY, moved: false };
  };

  const handlePointerMove = (e) => {
    const d = dragRef.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    const primary = Math.abs(dx) > Math.abs(dy) ? dx : dy;
    if (Math.abs(primary) > 10) {
      d.moved = true;
      setDragOffsetPx(Math.max(-140, Math.min(140, dx)));
    }
  };

  const finishPointer = (e) => {
    const d = dragRef.current;
    if (!d.active) return;
    d.active = false;
    if (d.moved) {
      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;
      const primary = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      if (primary < -45) stepTo(activeIndex + 1);
      else if (primary > 45) stepTo(activeIndex - 1);
    }
    setDragOffsetPx(0);
  };

  useEffect(() => {
    const onArrowKey = (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        stepTo(activeIndex + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        stepTo(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', onArrowKey);
    return () => window.removeEventListener('keydown', onArrowKey);
  }, [activeIndex, stepTo]);

  const activeCard = cards[activeIndex] || cards[0];
  const nameWords = (personal?.name || 'Alfin Sebastian').split(' ');

  return (
    <div
      onWheel={handleStageWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={finishPointer}
      onPointerCancel={finishPointer}
      className="relative h-full w-full flex flex-col justify-between pt-[76px] sm:pt-[86px] pb-5 px-4 sm:px-8 select-none overflow-hidden font-sans"
    >
      {/* Top Editorial Arrival Band */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto flex flex-wrap items-end justify-between gap-4 shrink-0">
        <div className="space-y-1.5">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="text-xs font-mono text-[#9EA3B5] flex flex-wrap items-center gap-2"
          >
            <span className="font-semibold text-[#C9F31D]">
              {personal?.title || 'AI-Native Full-Stack Developer'}
            </span>
            <span aria-hidden="true">·</span>
            <span>{personal?.location || 'Kottayam, India'}</span>
            <span aria-hidden="true">·</span>
            <span>BCA 2026</span>
          </motion.div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl leading-none tracking-tight text-[#F5F5EC] flex flex-wrap items-baseline gap-x-3">
            {nameWords.map((word, idx) => (
              <motion.span
                key={word}
                initial={prefersReduced ? false : { y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={idx === 1 ? 'font-serif italic font-semibold' : ''}
                style={{ color: idx === 1 ? activeCard.accent : '#F5F5EC' }}
              >
                {word}
              </motion.span>
            ))}
          </h1>
        </div>

        <div className="hidden md:flex items-center gap-3 text-xs font-mono text-[#9096A8]">
          <MoveHorizontal className="w-4 h-4" style={{ color: activeCard.accent }} />
          <span>Scroll wheel, drag, or arrow keys to spin the orbital dial</span>
        </div>
      </div>

      {/* Main Split Stage: Left Active 3D Spotlight Prism + Right Revolving Chapter Wheel */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center my-2 min-h-[380px]">
        {/* Left/Center (7 cols): Interactive 3D Focal Prism */}
        <div
          ref={prismRef}
          onMouseMove={handlePrismMove}
          onMouseLeave={handlePrismLeave}
          style={{ perspective: '1600px' }}
          className="lg:col-span-7 flex items-center justify-center"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCard.id}
              layoutId={`exhibit-card-${activeCard.id}`}
              initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 18 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                x: dragOffsetPx * 0.25,
                rotateX: prismTilt.rx,
                rotateY: prismTilt.ry + dragOffsetPx * 0.06,
              }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.94, y: -14 }}
              transition={{ type: 'spring', stiffness: 240, damping: 24 }}
              onClick={() => onOpenExhibit(activeCard.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenExhibit(activeCard.id);
                }
              }}
              className="group relative w-full max-w-[740px] rounded-[28px] overflow-hidden border bg-[#0C0E14] cursor-pointer shadow-[0_32px_90px_rgba(0,0,0,0.72)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9F31D]"
              style={{
                borderColor: `${activeCard.accent}70`,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Artwork Backdrop + Contrast Scrim + Cursor Spotlight */}
              <div className="relative h-48 sm:h-60 overflow-hidden border-b border-white/[0.08]">
                <img
                  src={activeCard.artwork}
                  alt={activeCard.artworkAlt}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{
                    filter: 'brightness(0.76) contrast(1.08)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0C0E14] via-[#0C0E14]/35 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: `radial-gradient(320px circle at ${prismTilt.mx}% ${prismTilt.my}%, ${activeCard.accent}35, transparent 62%)`,
                  }}
                />

                {/* Top Unboxed Chapter Index Line */}
                <div className="absolute top-4 left-6 right-6 flex items-center justify-between text-xs font-mono">
                  <span className="font-bold tabular-nums" style={{ color: activeCard.accent }}>
                    Chapter {activeCard.index}
                  </span>
                  <span className="text-[#D4D8E5]">{activeCard.eyebrow}</span>
                </div>

                {/* Floating Live Telemetry Miniature */}
                <div className="absolute bottom-3 left-6 right-6 rounded-xl bg-[#07080D]/80 backdrop-blur-md border border-white/[0.08] px-4 py-1.5">
                  <PrismTelemetryArt motif={activeCard.motif} accent={activeCard.accent} />
                </div>
              </div>

              {/* Editorial Typography & Direct Launch Trigger */}
              <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                <div className="space-y-1.5 max-w-lg">
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#F5F5EC] leading-none">
                    {activeCard.title}
                  </h2>
                  <p className="text-sm text-[#B8BECE] leading-relaxed">
                    {activeCard.tagline}
                  </p>
                  <div className="text-xs font-mono text-[#8A90A4] pt-1">
                    {activeCard.metaLine}
                  </div>
                </div>

                <MagneticWrap strength={0.18}>
                  <span
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs font-mono font-bold text-[#090A0F] whitespace-nowrap shrink-0 shadow-lg transition-transform group-hover:scale-[1.03]"
                    style={{
                      backgroundColor: activeCard.accent,
                      boxShadow: `0 12px 30px -8px ${activeCard.accent}90`,
                    }}
                  >
                    <span>{activeCard.cta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </MagneticWrap>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right (5 cols): Kinetic Revolving Chapter Dial */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-2.5">
          <div className="flex items-center justify-between px-2 text-xs font-mono text-[#8A90A4]">
            <span className="inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" style={{ color: activeCard.accent }} />
              <span>Chapter Dial</span>
            </span>
            <span className="tabular-nums">
              {activeCard.index} / 0{cards.length}
            </span>
          </div>

          <div className="relative space-y-1 border-t border-white/[0.08] pt-2">
            {cards.map((card, idx) => {
              const isSelected = idx === activeIndex;
              const rawDist = Math.abs(idx - activeIndex);
              const wrappedDist = Math.min(rawDist, cards.length - rawDist);
              const indentPx = Math.max(0, 18 - wrappedDist * 5);

              return (
                <motion.button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    if (isSelected) onOpenExhibit(card.id);
                    else stepTo(idx);
                  }}
                  animate={{
                    x: isSelected ? 10 : indentPx,
                    opacity: isSelected ? 1 : Math.max(0.45, 0.9 - wrappedDist * 0.14),
                  }}
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className={`w-full text-left px-4 py-2.5 rounded-xl flex items-center justify-between gap-3 transition-colors border ${
                    isSelected
                      ? 'bg-white/[0.06] border-white/[0.22]'
                      : 'border-transparent hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className="text-xs font-mono font-bold tabular-nums w-5 shrink-0"
                      style={{ color: isSelected ? card.accent : '#7A8094' }}
                    >
                      {card.index}
                    </span>
                    <div className="min-w-0">
                      <div
                        className={`text-sm sm:text-base font-display tracking-tight truncate ${
                          isSelected ? 'font-extrabold text-[#F5F5EC]' : 'font-semibold text-[#C8CCD8]'
                        }`}
                      >
                        {card.title}
                      </div>
                      {isSelected && (
                        <div className="text-[11px] font-mono text-[#9EA3B5] truncate">
                          {card.metaLine}
                        </div>
                      )}
                    </div>
                  </div>

                  <span
                    className="text-[11px] font-mono whitespace-nowrap shrink-0 flex items-center gap-1"
                    style={{ color: isSelected ? card.accent : '#6E7487' }}
                  >
                    {isSelected ? (
                      <>
                        <span>Enter</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </>
                    ) : (
                      <span>Select</span>
                    )}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Precision Scrubber & Controls */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/[0.08] shrink-0">
        <div className="flex items-center gap-2 text-xs font-mono text-[#9096A8]">
          <span style={{ color: activeCard.accent }} className="font-bold tabular-nums">
            {activeCard.index}
          </span>
          <span className="text-[#F5F5EC] font-medium">{activeCard.title}</span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5" role="tablist" aria-label="Chapter Index">
          {cards.map((card, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => stepTo(idx)}
                aria-label={`Select ${card.title}`}
                aria-selected={active}
                className="py-2 px-0.5 focus:outline-none"
              >
                <span
                  className="block h-1.5 rounded-full transition-all duration-300"
                  style={{
                    width: active ? '28px' : '8px',
                    backgroundColor: active ? card.accent : 'rgba(255,255,255,0.2)',
                  }}
                />
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => stepTo(activeIndex - 1)}
            aria-label="Previous Chapter"
            className="w-10 h-10 rounded-xl border border-white/[0.12] hover:border-white/35 text-[#F5F5EC] flex items-center justify-center transition-colors"
          >
            <ArrowLeft className="w-4 h-4 hidden sm:block" />
            <ArrowUp className="w-4 h-4 sm:hidden" />
          </button>

          <button
            type="button"
            onClick={() => onOpenExhibit(activeCard.id)}
            className="px-4 h-10 rounded-xl text-xs font-mono font-bold text-[#090A0F] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-transform hover:scale-[1.02]"
            style={{ backgroundColor: activeCard.accent }}
          >
            <span>{activeCard.cta}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => stepTo(activeIndex + 1)}
            aria-label="Next Chapter"
            className="w-10 h-10 rounded-xl border border-white/[0.12] hover:border-white/35 text-[#F5F5EC] flex items-center justify-center transition-colors"
          >
            <ArrowRight className="w-4 h-4 hidden sm:block" />
            <ArrowDown className="w-4 h-4 sm:hidden" />
          </button>
        </div>
      </div>
    </div>
  );
}
