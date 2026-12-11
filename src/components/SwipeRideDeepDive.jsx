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
  SlidersHorizontal,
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
  Database,
  Server,
  Shield,
  BadgeCheck,
  QrCode,
  Play,
  Pause,
  ChevronDown,
} from 'lucide-react';
import { motion, useMotionValue, useTransform, useReducedMotion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Reveal, KineticTextReveal } from './MotionPrimitives';

const DEMO_DRIVERS = [
  {
    name: 'Rahul V.',
    rating: 4.8,
    vehicle: 'White Swift',
    plate: 'KL 05 AJ 4412',
    eta: '3 min',
    price: '₹12/km',
    distance: '0.8 km',
    activeLoad: '0 active rides',
    smartScore: '96/100',
    breakdown: 'Ranked by Rating (4.8★) · Distance (0.8 km) · Active Ride Load (0)',
    verified: true,
  },
  {
    name: 'Priya M.',
    rating: 4.6,
    vehicle: 'Silver Wagon R',
    plate: 'KL 07 BH 2290',
    eta: '5 min',
    price: '₹11/km',
    distance: '1.2 km',
    activeLoad: '0 active rides',
    smartScore: '91/100',
    breakdown: 'Ranked by Rating (4.6★) · Distance (1.2 km) · Active Ride Load (0)',
    verified: true,
  },
  {
    name: 'Suresh K.',
    rating: 4.9,
    vehicle: 'Blue Dzire',
    plate: 'KL 09 CD 8821',
    eta: '7 min',
    price: '₹13/km',
    distance: '1.6 km',
    activeLoad: '1 finishing trip',
    smartScore: '89/100',
    breakdown: 'Ranked by Rating (4.9★) · Distance (1.6 km) · Active Ride Load (1)',
    verified: true,
  },
];

const MODES = [
  { key: 'quick', label: 'Quick Match', icon: Zap, desc: 'Auto-assigns the nearest available verified driver.' },
  { key: 'swipe', label: 'Swipe Match', icon: Hand, desc: 'Browse driver cards; skipped drivers stay excluded for that trip.' },
  { key: 'smart', label: 'Smart Match', icon: SlidersHorizontal, desc: 'Ranks drivers by proximity, star rating, and active ride load.' },
];

const ARCH_NODES = [
  {
    id: 'react',
    title: 'Web Interface',
    sub: 'React + Maps',
    role: 'Passenger, Driver, Admin, and shareable Guest Tracking views with live map routes and analytics charts.',
    icon: Cpu,
  },
  {
    id: 'express',
    title: 'App Server',
    sub: 'Node + Express',
    role: 'Handles login permissions, ride matching rules, fare calculation settings, and secure upload links.',
    icon: Server,
  },
  {
    id: 'socket',
    title: 'Live Sync',
    sub: 'Socket.io',
    role: 'Streams instant ride requests, live vehicle location coordinates, and direct passenger-driver chat.',
    icon: Radio,
  },
  {
    id: 'mongo',
    title: 'Trip Database',
    sub: 'MongoDB',
    role: 'Stores users, verified driver profiles, ride stages, skipped driver lists, chat messages, and trip reports.',
    icon: Database,
  },
  {
    id: 's3',
    title: 'Safety Vault',
    sub: 'AWS S3',
    role: 'Securely stores uploaded driver license proofs and SOS safety audio clips using temporary access links.',
    icon: Shield,
  },
];

export default function SwipeRideDeepDive({ project, onInspectSpecs }) {
  const [activeStage, setActiveStage] = useState(1);
  const [autoPlay, setAutoPlay] = useState(false);
  const [sosPhase, setSosPhase] = useState('idle');
  const [sosSeconds, setSosSeconds] = useState(0);
  const [selectedMode, setSelectedMode] = useState('swipe');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [swipeCardIdx, setSwipeCardIdx] = useState(0);
  const [matched, setMatched] = useState(false);
  const [activeRole, setActiveRole] = useState('passenger');
  const [showSpecs, setShowSpecs] = useState(false);
  const [activeArchNode, setActiveArchNode] = useState('socket');
  const [rideRating, setRideRating] = useState(5);
  const [ratingSubmitted, setRatingSubmitted] = useState(false);
  const [chatReplies, setChatReplies] = useState([
    { from: 'Driver', text: 'Reaching MG University main gate in 2 mins.' },
  ]);
  const prefersReduced = useReducedMotion();
  const intervalRef = useRef(null);

  // Physical Framer Motion drag values for Swipe Deck
  const dragX = useMotionValue(0);
  const cardRotate = useTransform(dragX, [-160, 0, 160], [-14, 0, 14]);
  const requestOpacity = useTransform(dragX, [15, 75], [0, 1]);
  const skipOpacity = useTransform(dragX, [-75, -15], [1, 0]);
  const backScale = useTransform(dragX, [-140, 0, 140], [1, 0.94, 1]);

  const stages = project?.rideStages || [];
  const currentStageData = stages.find((s) => s.stage === activeStage) || stages[0] || {};
  const selectedArchInfo = ARCH_NODES.find((n) => n.id === activeArchNode) || ARCH_NODES[0];

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev < 4 ? prev + 1 : 1));
    }, 2400);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const handleTriggerSOS = () => {
    if (sosPhase !== 'idle') {
      setSosPhase('idle');
      setSosSeconds(0);
      clearInterval(intervalRef.current);
      return;
    }
    setSosPhase('recording');
    setSosSeconds(0);
    confetti({ particleCount: 25, spread: 55, origin: { y: 0.6 }, colors: ['#EF4444', '#C9F31D', '#F5F5EC'] });

    let s = 0;
    intervalRef.current = setInterval(() => {
      s++;
      setSosSeconds(s);
      if (s >= 5) {
        clearInterval(intervalRef.current);
        setSosPhase('uploading');
        setTimeout(() => {
          setSosPhase('done');
        }, 1400);
      }
    }, 1000);
  };

  useEffect(() => () => clearInterval(intervalRef.current), []);

  const handleSwipe = (dir) => {
    if (matched) return;
    dragX.set(0);
    if (dir === 'right') {
      setMatched(true);
      setActiveStage(2);
      confetti({ particleCount: 40, spread: 65, origin: { y: 0.5 }, colors: ['#C9F31D', '#090A0F'] });
    } else {
      setSwipeCardIdx((prev) => (prev + 1) % DEMO_DRIVERS.length);
    }
  };

  const resetSwipe = () => {
    setMatched(false);
    setSwipeCardIdx(0);
    dragX.set(0);
  };

  const currentDriver = DEMO_DRIVERS[swipeCardIdx % DEMO_DRIVERS.length];
  const nextDriver = DEMO_DRIVERS[(swipeCardIdx + 1) % DEMO_DRIVERS.length];

  const stageLabel =
    activeStage === 1
      ? 'Stage 1 · Ride Request'
      : activeStage === 2
      ? 'Stage 2 · Driver Acceptance'
      : activeStage === 3
      ? 'Stage 3 · Ride Started'
      : 'Stage 4 · Ride Completed';

  return (
    <article
      id="deep-dive"
      className="rounded-3xl bg-surface text-ink border border-hairline p-6 sm:p-10 shadow-sm space-y-8 relative"
    >
      {/* Editorial Case Study Header */}
      <Reveal>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-hairline">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-ink-muted">
              <span className="text-accent font-bold uppercase tracking-wider">Case Study 01</span>
              <span aria-hidden="true">·</span>
              <span>BCA Major Project · April 2026 (16 Weeks)</span>
              <span aria-hidden="true">·</span>
              <span className="text-ink font-medium">Interactive Product Demo</span>
            </div>
            <h3 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
              <KineticTextReveal text="SwipeRide — Hybrid Ride-Matching" accentWord="Ride-Matching" />
            </h3>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              A multi-role mobility platform built with React, Express, MongoDB, Socket.io, and private AWS S3 storage.
              Drag driver cards inside the device preview, watch the live route radar animate, and step through all four stages.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-mono font-semibold transition-colors ${
                autoPlay
                  ? 'bg-lime border-[#090A0F]/20 text-[#090A0F]'
                  : 'bg-canvas border-hairline text-ink hover:border-accent'
              }`}
            >
              {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-accent" />}
              <span>{autoPlay ? 'Pause Auto-Ride' : 'Auto-Play Journey'}</span>
            </button>

            {onInspectSpecs && (
              <button
                type="button"
                onClick={onInspectSpecs}
                className="px-4 py-2.5 rounded-xl bg-canvas hover:bg-subtle border border-hairline text-xs font-semibold text-ink transition-colors"
              >
                Full Project Brief
              </button>
            )}
            <a
              href={project?.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-lime hover:bg-lime-400 text-[#090A0F] border border-[#090A0F]/15 text-xs font-bold transition-colors whitespace-nowrap"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </Reveal>

      {/* Main Split: Left Editorial Controls + Right Realistic Mobile Device Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Clean Hairline-Structured Controls & Journey */}
        <div className="lg:col-span-7 space-y-7">
          {/* End-to-End Architecture Strip (Lightweight Inline Hairline Flow) */}
          <div className="space-y-3 pb-6 border-b border-hairline">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono text-accent font-semibold uppercase tracking-wider">
                System Flow Path
              </span>
              <span className="text-[11px] font-mono text-ink-muted">Click any stage node</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {ARCH_NODES.map((node) => {
                const Icon = node.icon;
                const isSelected = activeArchNode === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveArchNode(node.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-lime text-[#090A0F] border-[#090A0F]/20 shadow-sm'
                        : 'bg-canvas border-hairline hover:border-accent/50 text-ink'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-[#090A0F]' : 'text-accent'}`} />
                      <span
                        className={`text-[10px] font-mono ${
                          isSelected ? 'text-[#090A0F]/75 font-semibold' : 'text-ink-muted'
                        }`}
                      >
                        {node.sub}
                      </span>
                    </div>
                    <div className="text-xs font-display font-bold truncate">{node.title}</div>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={selectedArchInfo.id}
                initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="text-xs text-ink-secondary leading-relaxed pt-1"
              >
                <span className="font-mono font-bold text-accent mr-2">{selectedArchInfo.title}:</span>
                {selectedArchInfo.role}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* 3 Hybrid Matching Modes + Payment Selector */}
          <div className="space-y-4 pb-6 border-b border-hairline">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-base font-display font-bold text-ink">
                  3 Hybrid Matching Modes
                </h4>
                <p className="text-xs text-ink-secondary">
                  Rule-based ranking using proximity, driver rating, and active ride load
                </p>
              </div>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-canvas border border-hairline">
                <Wallet className="w-3.5 h-3.5 text-ink-muted ml-2 mr-1" />
                {['UPI', 'Cash'].map((pm) => (
                  <button
                    key={pm}
                    type="button"
                    onClick={() => setPaymentMethod(pm)}
                    className={`px-3 py-1 rounded-md text-xs font-mono transition-colors whitespace-nowrap ${
                      paymentMethod === pm
                        ? 'bg-lime text-[#090A0F] font-bold'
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
                    className={`p-3.5 rounded-xl border text-left transition-all ${
                      active
                        ? 'bg-canvas border-accent shadow-sm'
                        : 'bg-surface border-hairline hover:border-accent/45'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <Icon className="w-4 h-4 text-accent" />
                      {active && (
                        <span className="text-[10px] font-mono font-bold text-accent">
                          Active
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-bold text-ink">{m.label}</div>
                    <div className="text-xs text-ink-secondary mt-1 leading-snug">{m.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4-Stage Interactive Journey */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Navigation className="w-4 h-4 text-accent" />
                <h4 className="text-base font-display font-bold text-ink">
                  4-Stage Ride Journey (Simulated)
                </h4>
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
                    onClick={() => {
                      setAutoPlay(false);
                      setActiveStage(stg.stage);
                    }}
                    className={`p-3 rounded-xl text-left border transition-all ${
                      isActive
                        ? 'bg-lime text-[#090A0F] border-[#090A0F]/20 shadow-sm'
                        : 'bg-canvas border-hairline text-ink-secondary hover:text-ink hover:border-accent/45'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono mb-1 tabular-nums">
                      <span className={isActive ? 'text-[#090A0F] font-bold' : 'text-ink-muted'}>
                        0{stg.stage}
                      </span>
                      {isActive && <CheckCircle2 className="w-3.5 h-3.5 text-[#090A0F]" />}
                    </div>
                    <div className={`text-xs font-bold ${isActive ? 'text-[#090A0F]' : 'text-ink'}`}>
                      {stg.name}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Inspector across Passenger / Driver / Admin */}
            <motion.div
              key={`${activeStage}-${activeRole}`}
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="p-5 rounded-2xl bg-canvas border border-hairline space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-accent">{stageLabel}</span>
                <div className="flex items-center gap-1 p-1 rounded-lg bg-surface border border-hairline">
                  {['passenger', 'driver', 'admin'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setActiveRole(r)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize transition-colors whitespace-nowrap ${
                        activeRole === r
                          ? 'bg-lime text-[#090A0F] font-bold'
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
                    ? 'What the Passenger sees'
                    : activeRole === 'driver'
                    ? 'What the Driver sees'
                    : 'What the Admin monitors'}
                </div>
                <p className="text-sm text-ink leading-relaxed">
                  {activeRole === 'passenger'
                    ? currentStageData.riderPrompt
                    : activeRole === 'driver'
                    ? currentStageData.driverPrompt
                    : activeStage === 1
                    ? 'Configures base fare rules, reviews driver license documents stored in private AWS S3, and oversees incoming ride requests.'
                    : activeStage === 2
                    ? 'Monitors live driver acceptance, declined-driver exclusions, and active driver availability status in real time.'
                    : activeStage === 3
                    ? 'Tracks ongoing trip status and receives any simulated SOS alerts along with coordinates and private S3 audio playback.'
                    : 'Logs completed trips for analytics charts and handles any submitted user complaints or trip reports.'}
                </p>
              </div>

              <div className="pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-ink-secondary">{currentStageData.techDetail}</span>
                <button
                  type="button"
                  onClick={() => {
                    setAutoPlay(false);
                    setActiveStage((prev) => (prev < 4 ? prev + 1 : 1));
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-lime text-[#090A0F] border border-[#090A0F]/15 text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{activeStage < 4 ? 'Next Stage' : 'Restart Journey'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Minimal Hairline Capabilities Disclosure */}
          <div className="pt-2 border-t border-hairline">
            <button
              type="button"
              onClick={() => setShowSpecs((v) => !v)}
              className="w-full py-2.5 flex items-center justify-between text-left"
              aria-expanded={showSpecs}
            >
              <span className="text-xs font-mono font-semibold text-ink">
                Implemented Capabilities &amp; Factual Scope ({(project?.highlights || []).length})
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-accent">
                <span>{showSpecs ? 'Hide' : 'Expand'}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showSpecs ? 'rotate-180' : ''}`} />
              </span>
            </button>
            {showSpecs && (
              <div className="space-y-2.5 pt-3">
                {(project?.highlights || []).map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-ink-secondary leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-accent" />
                    <span>{h}</span>
                  </div>
                ))}
                <p className="text-[11px] font-mono text-ink-muted pt-2 border-t border-hairline">
                  Note: Demo interface uses simulated ride data. Smart Match uses proximity, rating, and active ride load rules (not AI). SOS audio uploads to private AWS S3 for Admin console playback without claiming automated dispatch or real payment gateway settlement.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Authentic Mobile Device Product Viewport */}
        <div className="lg:col-span-5">
          <div className="mx-auto max-w-sm rounded-[2.25rem] p-3.5 bg-[#090A0F] border border-[#222531] shadow-2xl text-[#F5F5EC]">
            <div className="w-24 h-4 rounded-full mx-auto mb-3 bg-[#141720] border border-[#222531] flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full bg-[#242938]" />
            </div>

            <div className="rounded-2xl bg-[#11131A] border border-[#222531] p-4 space-y-3.5 min-h-[545px] flex flex-col">
              {/* App Bar */}
              <div className="flex items-center justify-between text-xs font-mono pb-2.5 border-b border-[#222531]">
                <span className="font-bold text-[#F5F5EC]">SwipeRide Demo</span>
                <div className="flex items-center gap-2 text-[#A1A1AA]">
                  <span>{paymentMethod}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#C9F31D] font-semibold flex items-center gap-1">
                    <Radio className="w-3 h-3" /> Stage 0{activeStage}
                  </span>
                </div>
              </div>

              {/* Animated Live Vector City Grid & Route Radar */}
              <div className="relative h-36 rounded-xl border border-[#222531] bg-[#090A0F] overflow-hidden">
                <svg viewBox="0 0 280 120" className="w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <g stroke="#222531" strokeWidth="1" fill="none" opacity="0.85">
                    <line x1="0" y1="24" x2="280" y2="24" />
                    <line x1="0" y1="58" x2="280" y2="58" />
                    <line x1="0" y1="92" x2="280" y2="92" />
                    <line x1="48" y1="0" x2="48" y2="120" />
                    <line x1="118" y1="0" x2="118" y2="120" />
                    <line x1="194" y1="0" x2="194" y2="120" />
                    <line x1="252" y1="0" x2="252" y2="120" />
                  </g>

                  {!prefersReduced && (
                    <>
                      <circle cx="38" cy="84" r="18" fill="none" stroke="#C9F31D" strokeOpacity="0.22" strokeWidth="1">
                        <animate attributeName="r" values="8;48" dur="2.6s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.65;0" dur="2.6s" repeatCount="indefinite" />
                      </circle>
                      <circle r="3" fill="#A1A1AA" opacity="0.75">
                        <animateMotion dur="7s" repeatCount="indefinite" path="M 48 24 L 194 24 L 194 92 L 48 92 Z" />
                      </circle>
                      <circle r="3" fill="#C9F31D" opacity="0.65">
                        <animateMotion dur="5.5s" repeatCount="indefinite" path="M 118 92 L 252 92 L 252 24 L 118 24 Z" />
                      </circle>
                    </>
                  )}

                  <path d="M 38 84 C 95 24, 175 94, 240 36" fill="none" stroke="#C9F31D" strokeOpacity="0.18" strokeWidth="6" strokeLinecap="round" />
                  <path d="M 38 84 C 95 24, 175 94, 240 36" fill="none" stroke="#C9F31D" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 6" className="animate-dash-flow" />

                  {!prefersReduced && activeStage === 3 && (
                    <g>
                      <circle r="6" fill="#C9F31D">
                        <animateMotion dur="3.4s" repeatCount="indefinite" path="M 38 84 C 95 24, 175 94, 240 36" />
                      </circle>
                      <circle r="11" fill="none" stroke="#C9F31D" strokeWidth="1.2">
                        <animateMotion dur="3.4s" repeatCount="indefinite" path="M 38 84 C 95 24, 175 94, 240 36" />
                      </circle>
                    </g>
                  )}

                  <circle cx="38" cy="84" r="5" fill="#C9F31D" stroke="#090A0F" strokeWidth="1.5" />
                  <text x="38" y="106" textAnchor="middle" className="text-[9px] font-mono fill-[#F5F5EC] font-semibold">MG Univ</text>

                  <circle cx="240" cy="36" r="10" fill="none" stroke="#F5F5EC" strokeWidth="1.2" className="animate-ring-ripple" />
                  <circle cx="240" cy="36" r="5" fill="#F5F5EC" stroke="#090A0F" strokeWidth="1.5" />
                  <text x="230" y="20" textAnchor="middle" className="text-[9px] font-mono fill-[#F5F5EC] font-semibold">Kottayam Stn</text>
                </svg>

                {activeStage !== 3 && (
                  <div
                    className="absolute transition-all duration-700 ease-out pointer-events-none"
                    style={{
                      left: activeStage === 1 ? '10%' : activeStage === 2 ? '38%' : '80%',
                      top: activeStage === 1 ? '60%' : activeStage === 2 ? '34%' : '20%',
                    }}
                  >
                    <div className="p-1.5 rounded-full bg-[#11131A] border border-[#C9F31D] shadow-md">
                      <Car className="w-3.5 h-3.5 text-[#C9F31D]" />
                    </div>
                  </div>
                )}
              </div>

              {/* Guest Tracking & Chat Status Strip */}
              <div className="flex items-center justify-between text-[11px] font-mono px-3 py-2 rounded-lg bg-[#090A0F] border border-[#222531] text-[#A1A1AA]">
                <span className="flex items-center gap-1.5">
                  <Link2 className="w-3.5 h-3.5 text-[#C9F31D]" />
                  <span>Guest Tracking Link</span>
                </span>
                <span className="flex items-center gap-1.5 text-[#F5F5EC]">
                  <MessageSquare className="w-3.5 h-3.5 text-[#C9F31D]" />
                  <span>Live Chat Ready</span>
                </span>
              </div>

              {/* Stage-Driven Interactive Body */}
              {activeStage === 4 ? (
                <div className="p-4 rounded-xl bg-[#090A0F] border border-[#222531] space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#C9F31D] font-bold">Ride Completed</span>
                      <span className="text-[#A1A1AA]">{paymentMethod} Flow</span>
                    </div>
                    <div className="text-sm font-bold text-[#F5F5EC]">
                      Arrived at Kottayam Railway Station
                    </div>
                    <p className="text-xs text-[#A1A1AA]">
                      Driver: {currentDriver.name} ({currentDriver.vehicle}) · Demo Fare: ₹185.00
                    </p>
                  </div>

                  {paymentMethod === 'UPI' && (
                    <div className="p-2.5 rounded-lg bg-[#11131A] border border-[#222531] flex items-center gap-3 text-xs">
                      <QrCode className="w-7 h-7 text-[#C9F31D] shrink-0" />
                      <div className="text-[11px] text-[#A1A1AA]">
                        Driver UPI QR shown for direct app payment (Cash option also available).
                      </div>
                    </div>
                  )}

                  <div className="p-3 rounded-lg bg-[#11131A] border border-[#222531] space-y-2">
                    <div className="text-[11px] font-mono text-[#A1A1AA]">Rate your trip (Demo)</div>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => {
                            setRideRating(s);
                            setRatingSubmitted(true);
                          }}
                          aria-label={`Rate ${s} stars`}
                          className="p-1"
                        >
                          <Star
                            className={`w-5 h-5 ${
                              s <= rideRating ? 'text-[#C9F31D] fill-[#C9F31D]' : 'text-[#71717A]'
                            }`}
                          />
                        </button>
                      ))}
                      {ratingSubmitted && (
                        <span className="text-[11px] font-mono text-[#C9F31D] ml-2">
                          Rated {rideRating}/5
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setAutoPlay(false);
                      setActiveStage(1);
                      resetSwipe();
                      setRatingSubmitted(false);
                    }}
                    className="w-full py-2 rounded-lg bg-[#C9F31D] text-[#090A0F] font-bold text-xs"
                  >
                    Restart Demo Ride
                  </button>
                </div>
              ) : activeStage === 3 ? (
                <div className="p-4 rounded-xl bg-[#090A0F] border border-[#222531] space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#F5F5EC]">Live Transit &amp; In-Ride Chat</span>
                      <span className="font-mono text-[#C9F31D]">Active Trip</span>
                    </div>
                    <div className="space-y-1.5 max-h-24 overflow-y-auto">
                      {chatReplies.map((msg, i) => (
                        <div key={i} className="text-[11px] p-2 rounded-lg bg-[#11131A] border border-[#222531] text-[#A1A1AA]">
                          <span className="text-[#C9F31D] font-semibold mr-1.5">{msg.from}:</span>
                          <span>{msg.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setChatReplies((prev) => [
                          ...prev.slice(-2),
                          { from: 'Passenger', text: 'On my way out now, see you!' },
                        ])
                      }
                      className="flex-1 py-1.5 px-2.5 rounded-lg bg-[#161923] hover:bg-[#1E2230] border border-[#222531] text-[11px] text-[#F5F5EC] transition-colors"
                    >
                      Send Quick Reply
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveStage(4)}
                      className="py-1.5 px-3 rounded-lg bg-[#C9F31D] text-[#090A0F] font-bold text-[11px]"
                    >
                      Arrive →
                    </button>
                  </div>
                </div>
              ) : selectedMode === 'swipe' && activeStage <= 2 ? (
                <div className="relative flex-1 flex flex-col justify-center select-none">
                  {!matched ? (
                    <div className="space-y-3">
                      <div className="text-[11px] font-mono text-center text-[#A1A1AA]">
                        Drag Driver Card Left (Skip) or Right (Request)
                      </div>

                      <div className="relative h-[132px]">
                        <motion.div
                          style={{ scale: backScale }}
                          className="absolute inset-x-2 top-2 bottom-0 rounded-xl bg-[#090A0F]/65 border border-[#222531]/80 p-3 opacity-60 pointer-events-none"
                          aria-hidden="true"
                        >
                          <div className="text-xs font-bold text-[#A1A1AA]">Next: {nextDriver.name}</div>
                          <div className="text-[11px] text-[#71717A]">{nextDriver.vehicle} · {nextDriver.eta}</div>
                        </motion.div>

                        <motion.div
                          key={swipeCardIdx}
                          drag="x"
                          dragConstraints={{ left: 0, right: 0 }}
                          dragElastic={0.8}
                          style={{ x: dragX, rotate: cardRotate }}
                          onDragEnd={(_, info) => {
                            if (info.offset.x > 65 || info.velocity.x > 300) {
                              handleSwipe('right');
                            } else if (info.offset.x < -65 || info.velocity.x < -300) {
                              handleSwipe('left');
                            }
                          }}
                          whileDrag={{ scale: 1.02 }}
                          className="relative z-10 p-3.5 rounded-xl bg-[#090A0F] border border-[#222531] space-y-3 cursor-grab active:cursor-grabbing shadow-xl"
                        >
                          <motion.div
                            style={{ opacity: requestOpacity }}
                            className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md border-2 border-[#C9F31D] text-[#C9F31D] font-mono font-extrabold text-[10px] tracking-wider -rotate-12 bg-[#11131A] pointer-events-none z-10"
                          >
                            REQUEST
                          </motion.div>
                          <motion.div
                            style={{ opacity: skipOpacity }}
                            className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md border-2 border-rose-500 text-rose-400 font-mono font-extrabold text-[10px] tracking-wider rotate-12 bg-[#11131A] pointer-events-none z-10"
                          >
                            SKIP
                          </motion.div>

                          <div className="flex items-center justify-between">
                            <div>
                              <div className="text-sm font-bold text-[#F5F5EC] flex items-center gap-1.5">
                                <span>{currentDriver.name}</span>
                                {currentDriver.verified && (
                                  <BadgeCheck className="w-3.5 h-3.5 text-[#C9F31D]" title="License Verified" />
                                )}
                              </div>
                              <div className="text-xs text-[#A1A1AA]">
                                {currentDriver.vehicle} · {currentDriver.plate}
                              </div>
                            </div>
                            <div className="flex items-center gap-1 text-[#C9F31D] font-bold text-xs tabular-nums">
                              <Star className="w-3.5 h-3.5 fill-[#C9F31D]" />
                              <span>{currentDriver.rating}</span>
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-2 text-center">
                            {[
                              { label: 'ETA', val: currentDriver.eta },
                              { label: 'Rate', val: currentDriver.price },
                              { label: 'Dist', val: currentDriver.distance },
                            ].map((d) => (
                              <div key={d.label} className="p-2 rounded-lg bg-[#11131A] border border-[#222531]">
                                <div className="text-[10px] font-mono text-[#71717A]">{d.label}</div>
                                <div className="text-xs font-bold text-[#F5F5EC] tabular-nums">{d.val}</div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      </div>

                      <div className="flex justify-center gap-6 pt-1">
                        <button
                          type="button"
                          onClick={() => handleSwipe('left')}
                          className="w-11 h-11 rounded-full bg-rose-500/10 border border-rose-500/35 flex items-center justify-center hover:bg-rose-500/20 hover:scale-105 transition-all"
                          title="Skip driver"
                          aria-label="Skip driver"
                        >
                          <X className="w-4 h-4 text-rose-400" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSwipe('right')}
                          className="w-11 h-11 rounded-full bg-[#C9F31D]/15 border border-[#C9F31D]/45 flex items-center justify-center hover:bg-[#C9F31D]/25 hover:scale-105 transition-all"
                          title="Request this driver"
                          aria-label="Request this driver"
                        >
                          <Check className="w-4 h-4 text-[#C9F31D]" />
                        </button>
                      </div>
                      <div className="text-[10px] font-mono text-center text-[#71717A]">
                        <ChevronLeft className="inline w-3 h-3" /> Skip &nbsp;&nbsp; Request <ChevronRight className="inline w-3 h-3" />
                      </div>
                    </div>
                  ) : (
                    <motion.div
                      initial={prefersReduced ? false : { scale: 0.94, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="p-4 rounded-xl bg-[#C9F31D]/10 border border-[#C9F31D]/35 text-center space-y-2"
                    >
                      <CheckCircle2 className="w-8 h-8 mx-auto text-[#C9F31D]" />
                      <div className="text-sm font-bold text-[#F5F5EC]">Driver Accepted: {currentDriver.name}</div>
                      <div className="text-xs text-[#A1A1AA]">
                        {currentDriver.vehicle} · ETA {currentDriver.eta} · {paymentMethod}
                      </div>
                      <div className="flex items-center justify-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setActiveStage(3)}
                          className="px-3.5 py-1.5 rounded-lg bg-[#C9F31D] text-[#090A0F] text-xs font-bold"
                        >
                          Start Ride →
                        </button>
                        <button
                          type="button"
                          onClick={resetSwipe}
                          className="text-xs font-mono text-[#A1A1AA] hover:text-[#F5F5EC]"
                        >
                          Reset
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-[#090A0F] border border-[#222531] space-y-3 flex-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#F5F5EC]">Ride Status</span>
                    <span className="font-mono font-semibold text-[#C9F31D]">
                      {currentStageData.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">{currentStageData.riderPrompt}</p>
                  {selectedMode === 'smart' && (
                    <div className="p-2.5 rounded-lg bg-[#11131A] border border-[#222531] space-y-1">
                      <div className="text-[11px] font-mono text-[#C9F31D] flex items-center justify-between">
                        <span>Smart Match Rule Fit</span>
                        <span>{currentDriver.smartScore}</span>
                      </div>
                      <div className="text-[11px] text-[#A1A1AA]">
                        {currentDriver.breakdown}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* SOS Safety Audio Workflow (Simulated Demo) */}
              <div
                className={`p-3.5 rounded-xl border transition-all ${
                  sosPhase !== 'idle'
                    ? 'bg-rose-950/90 border-rose-500 text-white'
                    : 'bg-rose-500/5 border-rose-500/25 text-[#F5F5EC]'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-rose-400">
                    <ShieldAlert className="w-4 h-4" />
                    <span className={sosPhase !== 'idle' ? 'text-rose-200' : ''}>SOS Audio Alert (Demo)</span>
                  </div>
                  {sosPhase === 'recording' && <span className="text-[10px] font-mono text-rose-200 font-semibold">RECORDING</span>}
                  {sosPhase === 'uploading' && <span className="text-[10px] font-mono text-[#C9F31D] font-semibold">SAVING CLOUD</span>}
                  {sosPhase === 'done' && <span className="text-[10px] font-mono text-[#C9F31D] font-semibold">ADMIN NOTIFIED</span>}
                </div>

                <p className={`text-[11px] mb-2.5 leading-snug ${sosPhase !== 'idle' ? 'text-rose-100' : 'text-[#A1A1AA]'}`}>
                  {sosPhase === 'idle' && 'Simulated demo: Captures audio clip → uploads to private AWS S3 → notifies the Admin SOS console.'}
                  {sosPhase === 'recording' && `Recording simulated SOS audio... ${sosSeconds}s / 5s with ride location.`}
                  {sosPhase === 'uploading' && 'Uploading encrypted audio clip to private AWS S3 storage...'}
                  {sosPhase === 'done' && 'Audio stored in private AWS S3. Admin console notified with location & playback link.'}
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
                  <div className="flex items-center gap-2 mb-2.5 text-[10px] font-mono text-[#C9F31D]">
                    <Upload className="w-3.5 h-3.5 animate-bounce" />
                    <div className="flex-1 h-1.5 rounded-full overflow-hidden bg-black/40">
                      <div className="h-full w-full bg-[#C9F31D] rounded-full origin-left animate-pulse" />
                    </div>
                    <Cloud className="w-3.5 h-3.5" />
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleTriggerSOS}
                  className={`w-full py-2 px-3 rounded-lg font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                    sosPhase !== 'idle'
                      ? 'bg-rose-600 text-white hover:bg-rose-700'
                      : 'bg-rose-600/10 hover:bg-rose-600/20 text-rose-400 border border-rose-500/30'
                  }`}
                >
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>{sosPhase !== 'idle' ? 'Reset SOS Demo' : 'Test SOS Audio Pipeline'}</span>
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-[#71717A] tabular-nums">
                <span>Demo Fare ({paymentMethod}): ₹185.00</span>
                <span className="text-[#C9F31D] font-semibold">ETA: {currentDriver.eta}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
