import React, { useState, useEffect, useRef } from 'react';
import {
  Car,
  ShieldAlert,
  Radio,
  CheckCircle2,
  Navigation,
  Mic,
  ExternalLink,
  Github,
  Cpu,
  ArrowRight,
  Zap,
  Hand,
  Brain,
  Star,
  Upload,
  Cloud,
  X,
  Check,
  ChevronLeft,
  ChevronRight,
  Wallet,
  MessageSquare,
  Link2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Reveal, SpotlightCard, ImageCurtainReveal } from './MotionPrimitives';
import swipeRideImg from '../assets/images/project_swiperide_showcase_1796723907065.jpg';

const MOCK_DRIVERS = [
  { name: 'Rahul V.', rating: 4.8, vehicle: 'White Swift', plate: 'KL 05 AJ 4412', eta: '3 min', price: '₹12/km', distance: '0.8 km' },
  { name: 'Priya M.', rating: 4.6, vehicle: 'Silver Wagon R', plate: 'KL 07 BH 2290', eta: '5 min', price: '₹11/km', distance: '1.2 km' },
  { name: 'Suresh K.', rating: 4.9, vehicle: 'Blue Dzire', plate: 'KL 09 CD 8821', eta: '7 min', price: '₹13/km', distance: '1.6 km' },
];

const MODES = [
  { key: 'quick', label: 'Quick', icon: Zap, desc: 'Auto-assign nearest available driver' },
  { key: 'swipe', label: 'Swipe', icon: Hand, desc: 'Browse driver cards · rejectionList queue' },
  { key: 'smart', label: 'Smart', icon: Brain, desc: 'Filter by rating, distance & vehicle' },
];

export default function SwipeRideDeepDive({ project, embedded = false }) {
  const [activeStage, setActiveStage] = useState(1);
  const [sosPhase, setSosPhase] = useState('idle');
  const [sosSeconds, setSosSeconds] = useState(0);
  const [selectedMode, setSelectedMode] = useState('swipe');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [swipeCardIdx, setSwipeCardIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState(null);
  const [swipeAnimating, setSwipeAnimating] = useState(false);
  const [matched, setMatched] = useState(false);
  const [activeRole, setActiveRole] = useState('passenger');
  const [imgError, setImgError] = useState(false);
  const [showSpecs, setShowSpecs] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef(0);
  const intervalRef = useRef(null);

  const stages = project?.rideStages || [];
  const currentStageData = stages.find((s) => s.stage === activeStage) || stages[0] || {};

  const handleTriggerSOS = () => {
    if (sosPhase !== 'idle') {
      setSosPhase('idle');
      setSosSeconds(0);
      clearInterval(intervalRef.current);
      return;
    }
    setSosPhase('recording');
    setSosSeconds(0);
    confetti({ particleCount: 35, spread: 60, origin: { y: 0.6 }, colors: ['#EF4444', '#F59E0B', '#2563EB'] });

    let s = 0;
    intervalRef.current = setInterval(() => {
      s++;
      setSosSeconds(s);
      if (s >= 5) {
        clearInterval(intervalRef.current);
        setSosPhase('uploading');
        setTimeout(() => {
          setSosPhase('done');
        }, 1500);
      }
    }, 1000);
  };

  useEffect(() => () => clearInterval(intervalRef.current), []);

  const handleSwipe = (dir) => {
    if (swipeAnimating || matched) return;
    setIsDragging(false);
    setDragX(0);
    setSwipeDir(dir);
    setSwipeAnimating(true);
    setTimeout(() => {
      if (dir === 'right') {
        setMatched(true);
        confetti({ particleCount: 55, spread: 75, origin: { y: 0.5 }, colors: ['#2563EB', '#F59E0B', '#10B981'] });
      } else {
        setSwipeCardIdx((prev) => (prev + 1) % MOCK_DRIVERS.length);
      }
      setSwipeAnimating(false);
      setSwipeDir(null);
    }, 320);
  };

  const handlePointerDown = (e) => {
    if (swipeAnimating || matched) return;
    setIsDragging(true);
    dragStartRef.current = e.clientX;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unsupported
    }
  };

  const handlePointerMove = (e) => {
    if (!isDragging || swipeAnimating || matched) return;
    const delta = e.clientX - dragStartRef.current;
    setDragX(Math.max(-160, Math.min(160, delta)));
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragX > 70) {
      handleSwipe('right');
    } else if (dragX < -70) {
      handleSwipe('left');
    } else {
      setDragX(0);
    }
  };

  const resetSwipe = () => {
    setMatched(false);
    setSwipeCardIdx(0);
    setDragX(0);
  };

  const currentDriver = MOCK_DRIVERS[swipeCardIdx % MOCK_DRIVERS.length];

  const Wrapper = embedded ? 'div' : 'section';

  return (
    <Wrapper id={embedded ? undefined : 'deep-dive'} className={embedded ? 'relative' : 'py-20 relative'}>
      <div className={embedded ? 'space-y-8' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10'}>
        {/* Editorial Section Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-ink-muted">
                <span className="text-cobalt-600 dark:text-cobalt-500 font-semibold">01. Major Capstone</span>
                <span aria-hidden="true">·</span>
                <span>April 2026</span>
                <span aria-hidden="true">·</span>
                <span>MERN + Socket.io + AWS S3</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-ink">
                SwipeRide{' '}
                <span className="font-serif italic font-semibold text-cobalt-600 dark:text-cobalt-500">
                  Hybrid Ride-Matching
                </span>
              </h3>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {project?.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-shimmer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cobalt-600 hover:bg-cobalt-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Demo</span>
                </a>
              )}
              <a
                href={project?.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface hover:bg-subtle border border-hairline text-ink text-xs font-semibold transition-all hover:-translate-y-0.5 whitespace-nowrap"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Source</span>
                <ExternalLink className="w-3 h-3 text-ink-muted" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* High-Impact Visual Banner + 4-Column Architecture Strip */}
        <Reveal delay={100}>
          <SpotlightCard tilt className="aurora-card rounded-2xl overflow-hidden border border-hairline bg-surface shadow-sm group">
            <ImageCurtainReveal className="relative h-64 sm:h-80 w-full bg-subtle">
              {!imgError ? (
                <img
                  src={swipeRideImg}
                  alt="SwipeRide mobile ride-matching showcase"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              ) : (
                <div className="w-full h-full studio-grid-bg flex flex-col items-center justify-center p-6 text-center">
                  <Car className="w-10 h-10 text-cobalt-600 mb-2" />
                  <span className="font-display font-bold text-lg text-ink">SwipeRide Mobility Architecture</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4 text-white">
                <div>
                  <div className="text-xs font-mono text-amber-400">Interactive Architecture Lab</div>
                  <div className="font-display font-bold text-lg sm:text-2xl">
                    Test live matching modes, lifecycle state transitions, and SOS audio upload
                  </div>
                </div>
              </div>
            </ImageCurtainReveal>

            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-hairline">
              {[
                { label: 'Database', value: 'MongoDB', sub: '8 Mongoose models' },
                { label: 'Real-Time', value: 'Socket.io', sub: 'Live GPS & chat' },
                { label: 'Security', value: 'JWT + Bcrypt', sub: '3 role-guarded flows' },
                { label: 'Cloud Storage', value: 'AWS S3 Private', sub: 'Pre-signed SOS audio' },
              ].map((item) => (
                <div key={item.label} className="p-5">
                  <div className="text-xs font-mono text-ink-muted">{item.label}</div>
                  <div className="text-base font-display font-bold text-ink mt-1">{item.value}</div>
                  <div className="text-xs text-ink-secondary mt-0.5">{item.sub}</div>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Interactive Lab Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Controls & State Machine */}
          <div className="lg:col-span-7 space-y-6">
            {/* Mode & Payment Selector */}
            <div className="p-6 rounded-2xl studio-card space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-base font-display font-bold text-ink">
                  Hybrid Matching Modes
                </h3>
                <div className="flex items-center gap-1 p-1 rounded-lg bg-subtle border border-hairline">
                  <Wallet className="w-3.5 h-3.5 text-ink-muted ml-2 mr-1" />
                  {['UPI', 'Cash'].map((pm) => (
                    <button
                      key={pm}
                      type="button"
                      onClick={() => setPaymentMethod(pm)}
                      className={`px-3 py-1 rounded-md text-xs font-mono transition-colors whitespace-nowrap ${
                        paymentMethod === pm
                          ? 'bg-surface text-cobalt-600 dark:text-cobalt-500 font-semibold shadow-sm'
                          : 'text-ink-secondary hover:text-ink'
                      }`}
                    >
                      {pm}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {MODES.map((m) => {
                  const Icon = m.icon;
                  const active = selectedMode === m.key;
                  return (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => setSelectedMode(m.key)}
                      className={`p-4 rounded-xl border text-left transition-all hover:-translate-y-0.5 ${
                        active
                          ? 'bg-cobalt-600/10 border-cobalt-600 text-ink shadow-sm'
                          : 'bg-subtle/60 border-hairline hover:border-ink-muted/50 text-ink-secondary'
                      }`}
                    >
                      <Icon className={`w-5 h-5 mb-2 transition-transform ${active ? 'text-cobalt-600 dark:text-cobalt-500 scale-110' : 'text-ink-muted'}`} />
                      <div className="text-sm font-bold text-ink">{m.label} Match</div>
                      <div className="text-xs text-ink-secondary mt-1 leading-snug">{m.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Ride Lifecycle State Machine */}
            <div className="p-6 rounded-2xl studio-card space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-cobalt-600 dark:text-cobalt-500" />
                  <h3 className="text-base font-display font-bold text-ink">Ride Lifecycle State Machine</h3>
                </div>
                <span className="text-xs font-mono text-ink-muted tabular-nums">
                  Stage {activeStage} of 4
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {stages.map((stg) => {
                  const isActive = stg.stage === activeStage;
                  return (
                    <button
                      key={stg.stage}
                      type="button"
                      onClick={() => setActiveStage(stg.stage)}
                      className={`p-3 rounded-xl text-left border transition-all ${
                        isActive
                          ? 'bg-cobalt-600 text-white border-cobalt-600 shadow-sm scale-[1.02]'
                          : 'bg-subtle/60 border-hairline text-ink-secondary hover:text-ink'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono mb-1 tabular-nums">
                        <span className={isActive ? 'text-white/90 font-semibold' : 'text-ink-muted'}>
                          0{stg.stage}
                        </span>
                        {isActive && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                      </div>
                      <div className={`text-xs font-semibold ${isActive ? 'text-white' : 'text-ink'}`}>
                        {stg.name}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Stage Inspector */}
              <div key={`${activeStage}-${activeRole}`} className="p-4 rounded-xl bg-subtle/60 border border-hairline space-y-4 animate-fadeIn">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono font-semibold text-cobalt-600 dark:text-cobalt-500">
                    {currentStageData.status}
                  </span>
                  <div className="flex items-center gap-1 p-1 rounded-lg bg-surface border border-hairline">
                    {['passenger', 'driver', 'admin'].map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setActiveRole(r)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize transition-colors whitespace-nowrap ${
                          activeRole === r
                            ? 'bg-cobalt-600 text-white'
                            : 'text-ink-secondary hover:text-ink'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="text-xs font-mono text-ink-muted">
                    {activeRole === 'passenger'
                      ? 'Passenger App View'
                      : activeRole === 'driver'
                      ? 'Driver App View'
                      : 'Admin Console View'}
                  </div>
                  <p className="text-sm text-ink leading-relaxed">
                    {activeRole === 'passenger'
                      ? currentStageData.riderPrompt
                      : activeRole === 'driver'
                      ? currentStageData.driverPrompt
                      : activeStage === 1
                      ? 'Monitors SystemSettings (base fare configuration), pending driver AWS S3 verifications, and active ride dispatches.'
                      : activeStage === 2
                      ? 'Tracks live matching state transitions, rejectionList counts, and active driver availability via Socket.io.'
                      : activeStage === 3
                      ? 'Live ride monitor active. Intercepts real-time SOS alerts with GPS coordinates and private S3 pre-signed audio playback.'
                      : 'Trip logged in MongoDB. Handles user Reports/Complaints resolution and renders analytics via Chart.js.'}
                  </p>
                </div>

                <div className="pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs font-mono text-ink-secondary flex items-center gap-2 min-w-0">
                    <Cpu className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-500 shrink-0" />
                    <span className="truncate">{currentStageData.techDetail}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveStage((prev) => (prev < 4 ? prev + 1 : 1))}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface hover:bg-subtle border border-hairline text-xs font-semibold text-ink transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{activeStage < 4 ? 'Next Stage' : 'Restart'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Collapsible Engineering Highlights Drawer */}
            <div className="p-5 rounded-2xl studio-card space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-display font-bold text-ink">
                  Architecture Highlights ({(project?.highlights || []).length})
                </h3>
                <button
                  type="button"
                  onClick={() => setShowSpecs((v) => !v)}
                  className="text-xs font-mono font-semibold text-cobalt-600 dark:text-cobalt-500 hover:underline whitespace-nowrap"
                >
                  {showSpecs ? 'Hide Details' : 'Expand Specs'}
                </button>
              </div>
              {showSpecs && (
                <div className="space-y-2.5 pt-2 border-t border-hairline animate-fadeIn">
                  {(project?.highlights || []).map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-ink-secondary leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-cobalt-600 dark:text-cobalt-500" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Mobile Simulator */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm rounded-[2.25rem] p-3.5 bg-slate-900 dark:bg-zinc-900 border border-slate-800 shadow-2xl">
              {/* Speaker Notch */}
              <div className="w-24 h-4 rounded-full mx-auto mb-3 bg-slate-800 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-950" />
              </div>

              {/* Screen */}
              <div className="rounded-2xl bg-surface border border-hairline p-4 space-y-4 min-h-[530px] flex flex-col">
                {/* App Bar */}
                <div className="flex items-center justify-between text-xs font-mono pb-2.5 border-b border-hairline">
                  <span className="font-bold text-ink">SwipeRide</span>
                  <div className="flex items-center gap-2 text-ink-muted">
                    <span>{paymentMethod}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                      <Radio className="w-3 h-3 animate-pulse" /> Live
                    </span>
                  </div>
                </div>

                {/* Live Animated Vector City-Map Route Graphic */}
                <div className="relative h-32 rounded-xl border border-hairline bg-subtle overflow-hidden">
                  <svg
                    viewBox="0 0 260 110"
                    className="w-full h-full"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                  >
                    {/* Subtle stylized street blocks */}
                    <g stroke="currentColor" className="text-hairline" strokeWidth="1" fill="none" opacity="0.7">
                      <line x1="0" y1="24" x2="260" y2="24" />
                      <line x1="0" y1="58" x2="260" y2="58" />
                      <line x1="0" y1="88" x2="260" y2="88" />
                      <line x1="48" y1="0" x2="48" y2="110" />
                      <line x1="118" y1="0" x2="118" y2="110" />
                      <line x1="194" y1="0" x2="194" y2="110" />
                    </g>

                    {/* Route shadow + animated dashed curve */}
                    <path
                      d="M 32 76 C 84 22, 160 88, 226 34"
                      fill="none"
                      stroke="#2563EB"
                      strokeOpacity="0.2"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 32 76 C 84 22, 160 88, 226 34"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray="6 6"
                      className="animate-dash-flow"
                    />

                    {/* Origin Ripple & Pin */}
                    <circle cx="32" cy="76" r="11" fill="none" stroke="#2563EB" strokeWidth="1.5" className="animate-ring-ripple" />
                    <circle cx="32" cy="76" r="5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
                    <text x="32" y="96" textAnchor="middle" className="text-[9px] font-mono fill-current text-ink font-semibold">
                      MG Univ
                    </text>

                    {/* Destination Ripple & Pin */}
                    <circle cx="226" cy="34" r="11" fill="none" stroke="#F59E0B" strokeWidth="1.5" className="animate-ring-ripple" />
                    <circle cx="226" cy="34" r="5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2" />
                    <text x="220" y="20" textAnchor="middle" className="text-[9px] font-mono fill-current text-ink font-semibold">
                      Kottayam Stn
                    </text>
                  </svg>

                  {/* Live Stage Car Marker */}
                  <div
                    className="absolute transition-all duration-700 ease-out pointer-events-none"
                    style={{
                      left: `${12 + ((activeStage - 1) / 3) * 68}%`,
                      top: activeStage === 1 ? '60%' : activeStage === 2 ? '34%' : activeStage === 3 ? '52%' : '24%',
                    }}
                  >
                    <div className="p-1 rounded-full bg-surface border border-cobalt-600/40 shadow-md">
                      <Car className="w-4 h-4 text-cobalt-600 dark:text-cobalt-500" />
                    </div>
                  </div>
                </div>

                {/* Guest Link & Direct Chat Bar */}
                <div className="flex items-center justify-between text-[11px] font-mono px-3 py-2 rounded-lg bg-subtle border border-hairline text-ink-secondary">
                  <span className="flex items-center gap-1.5">
                    <Link2 className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-500" />
                    <span>/tracking/:rideId</span>
                  </span>
                  <span className="flex items-center gap-1.5 text-ink">
                    <MessageSquare className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-500" />
                    <span>Direct Chat</span>
                  </span>
                </div>

                {/* Interactive Drag-to-Swipe Match Cards */}
                {selectedMode === 'swipe' ? (
                  <div className="relative flex-1 flex flex-col justify-center select-none">
                    {!matched ? (
                      <div className="space-y-3">
                        <div className="text-[11px] font-mono text-center text-ink-muted">
                          Drag Card Left / Right or Tap
                        </div>
                        <div
                          onPointerDown={handlePointerDown}
                          onPointerMove={handlePointerMove}
                          onPointerUp={handlePointerUp}
                          onPointerCancel={handlePointerUp}
                          className="relative touch-pan-y cursor-grab active:cursor-grabbing"
                          style={{
                            transition: isDragging
                              ? 'none'
                              : swipeAnimating
                              ? 'transform 0.32s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.32s ease'
                              : 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)',
                            transform: swipeAnimating
                              ? swipeDir === 'right'
                                ? 'translate3d(135px, 12px, 0) rotate(14deg)'
                                : 'translate3d(-135px, 12px, 0) rotate(-14deg)'
                              : `translate3d(${dragX}px, ${Math.abs(dragX) * 0.08}px, 0) rotate(${(dragX * 0.08).toFixed(2)}deg)`,
                            opacity: swipeAnimating ? 0 : 1,
                          }}
                        >
                          <div className="p-3.5 rounded-xl bg-subtle/80 border border-hairline space-y-3 relative overflow-hidden">
                            {/* Dynamic Request / Skip Stamp Overlays */}
                            {dragX > 12 && (
                              <div
                                className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md border-2 border-emerald-500 text-emerald-600 dark:text-emerald-400 font-mono font-extrabold text-[10px] tracking-wider -rotate-12 bg-surface/90 pointer-events-none z-10"
                                style={{ opacity: Math.min(1, dragX / 68) }}
                              >
                                REQUEST
                              </div>
                            )}
                            {dragX < -12 && (
                              <div
                                className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md border-2 border-rose-500 text-rose-600 dark:text-rose-400 font-mono font-extrabold text-[10px] tracking-wider rotate-12 bg-surface/90 pointer-events-none z-10"
                                style={{ opacity: Math.min(1, -dragX / 68) }}
                              >
                                SKIP
                              </div>
                            )}

                            <div className="flex items-center justify-between">
                              <div>
                                <div className="text-sm font-bold text-ink">{currentDriver.name}</div>
                                <div className="text-xs text-ink-secondary">
                                  {currentDriver.vehicle} · {currentDriver.plate}
                                </div>
                              </div>
                              <div className="flex items-center gap-1 text-amber-500 font-bold text-xs tabular-nums">
                                <Star className="w-3.5 h-3.5 fill-amber-500" />
                                <span>{currentDriver.rating}</span>
                              </div>
                            </div>
                            <div className="grid grid-cols-3 gap-2 text-center">
                              {[
                                { label: 'ETA', val: currentDriver.eta },
                                { label: 'Rate', val: currentDriver.price },
                                { label: 'Dist', val: currentDriver.distance },
                              ].map((d) => (
                                <div key={d.label} className="p-2 rounded-lg bg-surface border border-hairline">
                                  <div className="text-[10px] font-mono text-ink-muted">{d.label}</div>
                                  <div className="text-xs font-bold text-ink tabular-nums">{d.val}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="flex justify-center gap-6 pt-1">
                          <button
                            type="button"
                            onClick={() => handleSwipe('left')}
                            className="w-11 h-11 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center hover:bg-rose-500/20 hover:scale-110 transition-all"
                            title="Skip driver (adds to rejectionList)"
                            aria-label="Skip driver"
                          >
                            <X className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSwipe('right')}
                            className="w-11 h-11 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center hover:bg-emerald-500/20 hover:scale-110 transition-all"
                            title="Request this driver"
                            aria-label="Request this driver"
                          >
                            <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          </button>
                        </div>
                        <div className="text-[10px] font-mono text-center text-ink-muted">
                          <ChevronLeft className="inline w-3 h-3" /> Skip &nbsp;&nbsp; Request <ChevronRight className="inline w-3 h-3" />
                        </div>
                      </div>
                    ) : (
                      <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-2">
                        <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-600 dark:text-emerald-400" />
                        <div className="text-sm font-bold text-ink">Matched with {currentDriver.name}</div>
                        <div className="text-xs text-ink-secondary">
                          {currentDriver.vehicle} · ETA {currentDriver.eta} · {paymentMethod}
                        </div>
                        <button
                          type="button"
                          onClick={resetSwipe}
                          className="text-xs font-mono font-semibold text-cobalt-600 dark:text-cobalt-500 hover:underline pt-1"
                        >
                          Reset demo
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-subtle/80 border border-hairline space-y-2 flex-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-ink">Ride Status</span>
                      <span className="font-mono font-semibold text-cobalt-600 dark:text-cobalt-500">
                        {currentStageData.status}
                      </span>
                    </div>
                    <p className="text-xs text-ink-secondary leading-relaxed">{currentStageData.riderPrompt}</p>
                    {selectedMode === 'smart' && (
                      <div className="text-[11px] font-mono text-ink-muted pt-2 border-t border-hairline">
                        Filters: Rating ≥ 4.5 · Radius &lt; 2km · Sedan/Hatch
                      </div>
                    )}
                  </div>
                )}

                {/* SOS Emergency Module */}
                <div
                  className={`p-3.5 rounded-xl border transition-all ${
                    sosPhase !== 'idle'
                      ? 'bg-rose-950 border-rose-600 text-white'
                      : 'bg-rose-500/5 border-rose-500/25 text-ink'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400">
                      <ShieldAlert className="w-4 h-4" />
                      <span className={sosPhase !== 'idle' ? 'text-rose-200' : ''}>SOS Emergency Engine</span>
                    </div>
                    {sosPhase === 'recording' && (
                      <span className="text-[10px] font-mono text-rose-200 font-semibold">REC</span>
                    )}
                    {sosPhase === 'uploading' && (
                      <span className="text-[10px] font-mono text-amber-300 font-semibold">UPLOADING S3</span>
                    )}
                    {sosPhase === 'done' && (
                      <span className="text-[10px] font-mono text-emerald-300 font-semibold">SENT</span>
                    )}
                  </div>

                  <p className={`text-[11px] mb-2.5 leading-snug ${sosPhase !== 'idle' ? 'text-rose-100' : 'text-ink-secondary'}`}>
                    {sosPhase === 'idle' && 'Records audio → uploads to private AWS S3 (IAM pre-signed URL) → alerts Admin.'}
                    {sosPhase === 'recording' && `Recording audio... ${sosSeconds}s / 5s — GPS coordinates captured.`}
                    {sosPhase === 'uploading' && 'Uploading audio stream to private AWS S3 bucket...'}
                    {sosPhase === 'done' && 'Audio stored in S3. Admin SOS console alerted with location & pre-signed URL.'}
                  </p>

                  {sosPhase === 'recording' && (
                    <div className="flex items-center justify-center gap-1.5 h-8 mb-2.5 bg-black/40 rounded-lg px-3">
                      <Mic className="w-3.5 h-3.5 text-rose-400" />
                      <div className="flex items-center gap-0.5 h-6">
                        {[6, 18, 24, 12, 28, 16, 22, 10, 26, 14].map((_, i) => (
                          <span
                            key={i}
                            className="w-1 bg-rose-400 rounded-full soundwave-bar"
                            style={{ animationDelay: `${i * 0.12}s` }}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] font-mono text-rose-200 ml-1 tabular-nums">00:0{sosSeconds}s</span>
                    </div>
                  )}

                  {sosPhase === 'uploading' && (
                    <div className="flex items-center gap-2 mb-2.5 text-[10px] font-mono text-amber-300">
                      <Upload className="w-3.5 h-3.5 animate-bounce" />
                      <div className="flex-1 h-1.5 rounded-full overflow-hidden bg-black/40">
                        <div className="h-full w-full bg-amber-400 rounded-full origin-left animate-pulse" />
                      </div>
                      <Cloud className="w-3.5 h-3.5" />
                    </div>
                  )}

                  {sosPhase === 'done' && (
                    <div className="flex items-center gap-1.5 mb-2.5 text-[10px] font-mono text-emerald-300 truncate">
                      <Cloud className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">s3://swiperide-sos/audio_ride_[signed].webm</span>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleTriggerSOS}
                    className={`w-full py-2 px-3 rounded-lg font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                      sosPhase !== 'idle'
                        ? 'bg-rose-600 text-white hover:bg-rose-700'
                        : 'bg-rose-600/10 hover:bg-rose-600/20 text-rose-700 dark:text-rose-300 border border-rose-500/30'
                    }`}
                  >
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>{sosPhase !== 'idle' ? 'Stop SOS Demo' : 'Test SOS Audio Demo'}</span>
                  </button>
                </div>

                {/* Bottom Fare Summary */}
                <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted tabular-nums">
                  <span>Base Fare ({paymentMethod}): ₹185.00</span>
                  <span className="text-cobalt-600 dark:text-cobalt-500 font-semibold">ETA: 3 min</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  );
}
