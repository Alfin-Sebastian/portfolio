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
  Database,
  Server,
  Shield,
} from 'lucide-react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Reveal, SpotlightCard } from './MotionPrimitives';

const DEMO_DRIVERS = [
  {
    name: 'Rahul V.',
    rating: 4.8,
    vehicle: 'White Swift',
    plate: 'KL 05 AJ 4412',
    eta: '3 min',
    price: '₹12/km',
    distance: '0.8 km',
    smartScore: '96/100',
    breakdown: 'Rating 4.8 · Nearest 0.8km · Sedan match',
  },
  {
    name: 'Priya M.',
    rating: 4.6,
    vehicle: 'Silver Wagon R',
    plate: 'KL 07 BH 2290',
    eta: '5 min',
    price: '₹11/km',
    distance: '1.2 km',
    smartScore: '91/100',
    breakdown: 'Rating 4.6 · Budget ₹11/km · Verified',
  },
  {
    name: 'Suresh K.',
    rating: 4.9,
    vehicle: 'Blue Dzire',
    plate: 'KL 09 CD 8821',
    eta: '7 min',
    price: '₹13/km',
    distance: '1.6 km',
    smartScore: '93/100',
    breakdown: 'Top Rating 4.9 · Sedan comfort',
  },
];

const MODES = [
  { key: 'quick', label: 'Quick', icon: Zap, desc: 'Auto-assign nearest available driver' },
  { key: 'swipe', label: 'Swipe', icon: Hand, desc: 'Browse driver cards · rejectionList queue' },
  { key: 'smart', label: 'Smart', icon: Brain, desc: 'Filter by rating, distance & vehicle' },
];

const ARCH_NODES = [
  {
    id: 'react',
    title: 'React Client + Leaflet.js',
    role: 'Passenger, Driver, Admin & Guest (/tracking/:rideId) UIs with Framer Motion & Chart.js',
    icon: Cpu,
  },
  {
    id: 'express',
    title: 'Express API + JWT/Bcrypt',
    role: 'Role-protected REST endpoints, fare rules via SystemSettings, and pre-signed S3 generators',
    icon: Server,
  },
  {
    id: 'socket',
    title: 'Socket.io WebSockets',
    role: 'Bidirectional room events for live ride state, GPS currentLocation, and P2P chat',
    icon: Radio,
  },
  {
    id: 'mongo',
    title: 'MongoDB + Mongoose',
    role: '8 document models including Rides (with rejectionList[]), Conversations, and Reports',
    icon: Database,
  },
  {
    id: 's3',
    title: 'AWS S3 Private Vault',
    role: 'IAM pre-signed URLs for driver license verification & SOS emergency audio recordings',
    icon: Shield,
  },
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
  const [showSpecs, setShowSpecs] = useState(false);
  const [activeArchNode, setActiveArchNode] = useState('express');
  const [rideRating, setRideRating] = useState(5);
  const [ratingSubmitted, setRatingSubmitted] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef(0);
  const intervalRef = useRef(null);

  const stages = project?.rideStages || [];
  const currentStageData = stages.find((s) => s.stage === activeStage) || stages[0] || {};
  const selectedArchInfo = ARCH_NODES.find((n) => n.id === activeArchNode) || ARCH_NODES[0];

  const handleTriggerSOS = () => {
    if (sosPhase !== 'idle') {
      setSosPhase('idle');
      setSosSeconds(0);
      clearInterval(intervalRef.current);
      return;
    }
    setSosPhase('recording');
    setSosSeconds(0);
    confetti({ particleCount: 30, spread: 55, origin: { y: 0.6 }, colors: ['#EF4444', '#C9F31D', '#F5F5F0'] });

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
    if (swipeAnimating || matched) return;
    setIsDragging(false);
    setDragX(0);
    setSwipeDir(dir);
    setSwipeAnimating(true);
    setTimeout(() => {
      if (dir === 'right') {
        setMatched(true);
        setActiveStage(2);
        confetti({ particleCount: 45, spread: 70, origin: { y: 0.5 }, colors: ['#C9F31D', '#F5F5F0', '#2563EB'] });
      } else {
        setSwipeCardIdx((prev) => (prev + 1) % DEMO_DRIVERS.length);
      }
      setSwipeAnimating(false);
      setSwipeDir(null);
    }, 300);
  };

  const handlePointerDown = (e) => {
    if (swipeAnimating || matched) return;
    setIsDragging(true);
    dragStartRef.current = e.clientX;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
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

  const currentDriver = DEMO_DRIVERS[swipeCardIdx % DEMO_DRIVERS.length];
  const Wrapper = embedded ? 'div' : 'section';

  const stageLabel =
    activeStage === 1
      ? 'Passenger Ride Request'
      : activeStage === 2
      ? 'Driver Acceptance'
      : activeStage === 3
      ? 'Ride Start · Transit & SOS'
      : 'Ride Completion';

  return (
    <Wrapper id={embedded ? undefined : 'deep-dive'} className={embedded ? 'relative' : 'py-20 relative'}>
      <div className={embedded ? 'space-y-8' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10'}>
        {/* Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-ink-muted">
                <span className="text-accent font-semibold">01. Major Capstone</span>
                <span aria-hidden="true">·</span>
                <span>April 2026 (16 Weeks)</span>
                <span aria-hidden="true">·</span>
                <span>MERN + Socket.io + AWS S3</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-ink">
                SwipeRide <span className="text-accent">Hybrid Ride-Matching</span>
              </h3>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                Interactive product simulation with fictional demo ride data. Advance through the 4 lifecycle stages, test Quick/Swipe/Smart matching, and trigger the simulated SOS S3 upload pipeline.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {project?.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-shimmer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-accent-ink text-xs font-bold transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Live Demo</span>
                </a>
              )}
              <a
                href={project?.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface hover:bg-subtle border border-hairline text-ink text-xs font-semibold transition-all whitespace-nowrap"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Source</span>
                <ExternalLink className="w-3 h-3 text-ink-muted" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* Animated SwipeRide Architecture Diagram: React Client -> Express API -> MongoDB + Socket.io + AWS S3 */}
        <Reveal delay={60}>
          <SpotlightCard className="rounded-2xl studio-card p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-hairline">
              <div>
                <div className="text-xs font-mono text-accent font-semibold">SwipeRide Data &amp; Real-Time Topology</div>
                <div className="text-sm font-display font-bold text-ink mt-0.5">
                  React Client → Express API → MongoDB (with Socket.io &amp; AWS S3)
                </div>
              </div>
              <span className="text-[11px] font-mono text-ink-muted">Click any node to inspect responsibility</span>
            </div>

            {/* Flow Diagram Nodes */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-center">
              {ARCH_NODES.map((node, i) => {
                const Icon = node.icon;
                const isSelected = activeArchNode === node.id;
                return (
                  <div key={node.id} className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveArchNode(node.id)}
                      className={`w-full p-3.5 rounded-xl border text-left transition-all ${
                        isSelected
                          ? 'bg-accent/15 border-accent text-ink shadow-md'
                          : 'bg-canvas border-hairline hover:border-accent/40 text-ink-secondary'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <Icon className={`w-4 h-4 ${isSelected ? 'text-accent' : 'text-ink-muted'}`} />
                        <span className="text-[10px] font-mono text-ink-muted">0{i + 1}</span>
                      </div>
                      <div className="text-xs font-display font-bold text-ink leading-snug">{node.title}</div>
                    </button>
                    {i < ARCH_NODES.length - 1 && (
                      <svg width="18" height="12" viewBox="0 0 18 12" className="hidden md:block shrink-0 text-accent" aria-hidden="true">
                        <line x1="0" y1="6" x2="14" y2="6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" className="animate-dash-flow" />
                        <polygon points="13,3 18,6 13,9" fill="currentColor" />
                      </svg>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="p-3.5 rounded-xl bg-canvas border border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <span className="font-mono font-bold text-accent">{selectedArchInfo.title}</span>
              <span className="text-ink-secondary">{selectedArchInfo.role}</span>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Interactive Lab Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Controls & 4-Stage Lifecycle State Machine */}
          <div className="lg:col-span-7 space-y-6">
            {/* Mode & Payment Selector */}
            <div className="p-6 rounded-2xl studio-card space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h4 className="text-base font-display font-bold text-ink">
                  Hybrid Matching Modes
                </h4>
                <div className="flex items-center gap-1 p-1 rounded-lg bg-canvas border border-hairline">
                  <Wallet className="w-3.5 h-3.5 text-ink-muted ml-2 mr-1" />
                  {['UPI', 'Cash'].map((pm) => (
                    <button
                      key={pm}
                      type="button"
                      onClick={() => setPaymentMethod(pm)}
                      className={`px-3 py-1 rounded-md text-xs font-mono transition-colors whitespace-nowrap ${
                        paymentMethod === pm
                          ? 'bg-accent text-accent-ink font-bold'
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
                      className={`p-4 rounded-xl border text-left transition-all ${
                        active
                          ? 'bg-accent/10 border-accent text-ink'
                          : 'bg-canvas border-hairline hover:border-ink-muted/60 text-ink-secondary'
                      }`}
                    >
                      <Icon className={`w-5 h-5 mb-2 ${active ? 'text-accent' : 'text-ink-muted'}`} />
                      <div className="text-sm font-bold text-ink">{m.label} Match</div>
                      <div className="text-xs text-ink-secondary mt-1 leading-snug">{m.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4-Stage Ride Lifecycle State Machine */}
            <div className="p-6 rounded-2xl studio-card space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-accent" />
                  <h4 className="text-base font-display font-bold text-ink">Interactive Ride Lifecycle</h4>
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
                          ? 'bg-accent text-accent-ink border-accent shadow-sm'
                          : 'bg-canvas border-hairline text-ink-secondary hover:text-ink hover:border-accent/40'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono mb-1 tabular-nums">
                        <span className={isActive ? 'text-accent-ink font-bold' : 'text-ink-muted'}>
                          0{stg.stage}
                        </span>
                        {isActive && <CheckCircle2 className="w-3.5 h-3.5 text-accent-ink" />}
                      </div>
                      <div className={`text-xs font-bold ${isActive ? 'text-accent-ink' : 'text-ink'}`}>
                        {stg.name}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Stage Inspector */}
              <motion.div
                key={`${activeStage}-${activeRole}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="p-4 rounded-xl bg-canvas border border-hairline space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono font-semibold text-accent">
                    {stageLabel} · {currentStageData.status}
                  </span>
                  <div className="flex items-center gap-1 p-1 rounded-lg bg-surface border border-hairline">
                    {['passenger', 'driver', 'admin'].map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setActiveRole(r)}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize transition-colors whitespace-nowrap ${
                          activeRole === r
                            ? 'bg-accent text-accent-ink font-bold'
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
                      ? 'Live ride monitor active. Receives SOS console alerts with GPS coordinates and private S3 pre-signed audio playback.'
                      : 'Trip logged in MongoDB. Handles user Reports/Complaints resolution and renders analytics via Chart.js.'}
                  </p>
                </div>

                <div className="pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs font-mono text-ink-secondary flex items-center gap-2 min-w-0">
                    <Cpu className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span className="truncate">{currentStageData.techDetail}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveStage((prev) => (prev < 4 ? prev + 1 : 1))}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-accent text-accent-ink text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{activeStage < 4 ? 'Next Stage' : 'Restart Flow'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Collapsible Engineering Highlights Drawer */}
            <div className="p-5 rounded-2xl studio-card space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-display font-bold text-ink">
                  Architecture Highlights ({(project?.highlights || []).length})
                </h4>
                <button
                  type="button"
                  onClick={() => setShowSpecs((v) => !v)}
                  className="text-xs font-mono font-semibold text-accent hover:underline whitespace-nowrap"
                >
                  {showSpecs ? 'Hide Details' : 'Expand Specs'}
                </button>
              </div>
              {showSpecs && (
                <div className="space-y-2.5 pt-2 border-t border-hairline animate-fadeIn">
                  {(project?.highlights || []).map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-ink-secondary leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-accent" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Mobile Simulator synchronized with Stage */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-sm rounded-[2.25rem] p-3.5 bg-canvas border border-hairline shadow-2xl">
              {/* Speaker Notch */}
              <div className="w-24 h-4 rounded-full mx-auto mb-3 bg-surface border border-hairline flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-canvas" />
              </div>

              {/* Screen */}
              <div className="rounded-2xl bg-surface border border-hairline p-4 space-y-4 min-h-[540px] flex flex-col">
                {/* App Bar */}
                <div className="flex items-center justify-between text-xs font-mono pb-2.5 border-b border-hairline">
                  <span className="font-bold text-ink">SwipeRide</span>
                  <div className="flex items-center gap-2 text-ink-muted">
                    <span>{paymentMethod}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-accent font-semibold flex items-center gap-1">
                      <Radio className="w-3 h-3" /> Stage 0{activeStage}
                    </span>
                  </div>
                </div>

                {/* Live Animated Vector Map Route Graphic */}
                <div className="relative h-32 rounded-xl border border-hairline bg-canvas overflow-hidden">
                  <svg
                    viewBox="0 0 260 110"
                    className="w-full h-full"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                  >
                    <g stroke="currentColor" className="text-hairline" strokeWidth="1" fill="none" opacity="0.7">
                      <line x1="0" y1="24" x2="260" y2="24" />
                      <line x1="0" y1="58" x2="260" y2="58" />
                      <line x1="0" y1="88" x2="260" y2="88" />
                      <line x1="48" y1="0" x2="48" y2="110" />
                      <line x1="118" y1="0" x2="118" y2="110" />
                      <line x1="194" y1="0" x2="194" y2="110" />
                    </g>

                    <path
                      d="M 32 76 C 84 22, 160 88, 226 34"
                      fill="none"
                      stroke="#C9F31D"
                      strokeOpacity="0.2"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 32 76 C 84 22, 160 88, 226 34"
                      fill="none"
                      stroke="#C9F31D"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray="6 6"
                      className="animate-dash-flow"
                    />

                    <circle cx="32" cy="76" r="11" fill="none" stroke="#C9F31D" strokeWidth="1.5" className="animate-ring-ripple" />
                    <circle cx="32" cy="76" r="5" fill="#C9F31D" stroke="#090A0F" strokeWidth="1.5" />
                    <text x="32" y="96" textAnchor="middle" className="text-[9px] font-mono fill-current text-ink font-semibold">
                      MG Univ
                    </text>

                    <circle cx="226" cy="34" r="11" fill="none" stroke="#F5F5F0" strokeWidth="1.5" className="animate-ring-ripple" />
                    <circle cx="226" cy="34" r="5" fill="#F5F5F0" stroke="#090A0F" strokeWidth="1.5" />
                    <text x="218" y="20" textAnchor="middle" className="text-[9px] font-mono fill-current text-ink font-semibold">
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
                    <div className="p-1.5 rounded-full bg-surface border border-accent shadow-md">
                      <Car className="w-3.5 h-3.5 text-accent" />
                    </div>
                  </div>
                </div>

                {/* Guest Link & Socket.io Chat Bar */}
                <div className="flex items-center justify-between text-[11px] font-mono px-3 py-2 rounded-lg bg-canvas border border-hairline text-ink-secondary">
                  <span className="flex items-center gap-1.5">
                    <Link2 className="w-3.5 h-3.5 text-accent" />
                    <span>/tracking/:rideId</span>
                  </span>
                  <span className="flex items-center gap-1.5 text-ink">
                    <MessageSquare className="w-3.5 h-3.5 text-accent" />
                    <span>Socket.io Chat</span>
                  </span>
                </div>

                {/* Stage-Driven Interactive Body */}
                {activeStage === 4 ? (
                  <div className="p-4 rounded-xl bg-canvas border border-hairline space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-accent font-bold">Ride Completed</span>
                        <span className="text-ink-muted">{paymentMethod} Settled</span>
                      </div>
                      <div className="text-sm font-bold text-ink">
                        Arrived at Kottayam Railway Station
                      </div>
                      <p className="text-xs text-ink-secondary">
                        Driver: {currentDriver.name} ({currentDriver.vehicle}) · Final Fare: ₹185.00 (Demo)
                      </p>
                    </div>

                    <div className="p-3 rounded-lg bg-surface border border-hairline space-y-2">
                      <div className="text-[11px] font-mono text-ink-muted">Rate your driver</div>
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
                                s <= rideRating ? 'text-accent fill-accent' : 'text-ink-muted'
                              }`}
                            />
                          </button>
                        ))}
                        {ratingSubmitted && (
                          <span className="text-[11px] font-mono text-accent ml-2">Saved ({rideRating}/5)</span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveStage(1);
                        resetSwipe();
                        setRatingSubmitted(false);
                      }}
                      className="w-full py-2 rounded-lg bg-accent text-accent-ink font-bold text-xs"
                    >
                      Start New Demo Ride
                    </button>
                  </div>
                ) : selectedMode === 'swipe' && activeStage <= 2 ? (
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
                              ? 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease'
                              : 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                            transform: swipeAnimating
                              ? swipeDir === 'right'
                                ? 'translate3d(135px, 12px, 0) rotate(14deg)'
                                : 'translate3d(-135px, 12px, 0) rotate(-14deg)'
                              : `translate3d(${dragX}px, ${Math.abs(dragX) * 0.08}px, 0) rotate(${(dragX * 0.08).toFixed(2)}deg)`,
                            opacity: swipeAnimating ? 0 : 1,
                          }}
                        >
                          <div className="p-3.5 rounded-xl bg-canvas border border-hairline space-y-3 relative overflow-hidden">
                            {dragX > 12 && (
                              <div
                                className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md border-2 border-accent text-accent font-mono font-extrabold text-[10px] tracking-wider -rotate-12 bg-surface/95 pointer-events-none z-10"
                                style={{ opacity: Math.min(1, dragX / 68) }}
                              >
                                ACCEPT
                              </div>
                            )}
                            {dragX < -12 && (
                              <div
                                className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md border-2 border-rose-500 text-rose-400 font-mono font-extrabold text-[10px] tracking-wider rotate-12 bg-surface/95 pointer-events-none z-10"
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
                              <div className="flex items-center gap-1 text-accent font-bold text-xs tabular-nums">
                                <Star className="w-3.5 h-3.5 fill-accent" />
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
                            className="w-11 h-11 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center hover:bg-rose-500/20 hover:scale-105 transition-all"
                            title="Skip driver (adds to rejectionList)"
                            aria-label="Skip driver"
                          >
                            <X className="w-4 h-4 text-rose-400" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSwipe('right')}
                            className="w-11 h-11 rounded-full bg-accent/15 border border-accent/40 flex items-center justify-center hover:bg-accent/25 hover:scale-105 transition-all"
                            title="Request this driver"
                            aria-label="Request this driver"
                          >
                            <Check className="w-4 h-4 text-accent" />
                          </button>
                        </div>
                        <div className="text-[10px] font-mono text-center text-ink-muted">
                          <ChevronLeft className="inline w-3 h-3" /> Skip &nbsp;&nbsp; Request <ChevronRight className="inline w-3 h-3" />
                        </div>
                      </div>
                    ) : (
                      <div className="p-4 rounded-xl bg-accent/10 border border-accent/35 text-center space-y-2">
                        <CheckCircle2 className="w-8 h-8 mx-auto text-accent" />
                        <div className="text-sm font-bold text-ink">Driver Accepted: {currentDriver.name}</div>
                        <div className="text-xs text-ink-secondary">
                          {currentDriver.vehicle} · ETA {currentDriver.eta} · {paymentMethod}
                        </div>
                        <div className="flex items-center justify-center gap-3 pt-2">
                          <button
                            type="button"
                            onClick={() => setActiveStage(3)}
                            className="px-3 py-1.5 rounded-lg bg-accent text-accent-ink text-xs font-bold"
                          >
                            Start Ride →
                          </button>
                          <button
                            type="button"
                            onClick={resetSwipe}
                            className="text-xs font-mono text-ink-muted hover:text-ink"
                          >
                            Reset
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-canvas border border-hairline space-y-3 flex-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-ink">Live Ride Status</span>
                      <span className="font-mono font-semibold text-accent">
                        {currentStageData.status}
                      </span>
                    </div>
                    <p className="text-xs text-ink-secondary leading-relaxed">{currentStageData.riderPrompt}</p>
                    {selectedMode === 'smart' && (
                      <div className="p-2.5 rounded-lg bg-surface border border-hairline space-y-1">
                        <div className="text-[11px] font-mono text-accent flex items-center justify-between">
                          <span>Smart Match Fit (Demo)</span>
                          <span>{currentDriver.smartScore}</span>
                        </div>
                        <div className="text-[11px] font-mono text-ink-muted">
                          {currentDriver.breakdown}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* SOS Emergency Module (Scoped accurately to Audio -> S3 -> Admin Console) */}
                <div
                  className={`p-3.5 rounded-xl border transition-all ${
                    sosPhase !== 'idle'
                      ? 'bg-rose-950/90 border-rose-500 text-white'
                      : 'bg-rose-500/5 border-rose-500/25 text-ink'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-rose-400">
                      <ShieldAlert className="w-4 h-4" />
                      <span className={sosPhase !== 'idle' ? 'text-rose-200' : ''}>SOS Audio Workflow</span>
                    </div>
                    {sosPhase === 'recording' && (
                      <span className="text-[10px] font-mono text-rose-200 font-semibold">REC</span>
                    )}
                    {sosPhase === 'uploading' && (
                      <span className="text-[10px] font-mono text-accent font-semibold">UPLOADING S3</span>
                    )}
                    {sosPhase === 'done' && (
                      <span className="text-[10px] font-mono text-accent font-semibold">ADMIN ALERTED</span>
                    )}
                  </div>

                  <p className={`text-[11px] mb-2.5 leading-snug ${sosPhase !== 'idle' ? 'text-rose-100' : 'text-ink-secondary'}`}>
                    {sosPhase === 'idle' && 'Demo: Captures ride audio → uploads to private AWS S3 (pre-signed URL) → alerts Admin console.'}
                    {sosPhase === 'recording' && `Recording audio clip... ${sosSeconds}s / 5s with ride coordinates.`}
                    {sosPhase === 'uploading' && 'Uploading audio stream to private AWS S3 bucket...'}
                    {sosPhase === 'done' && 'Audio stored in private S3 bucket. Admin SOS console notified with coordinates & pre-signed URL.'}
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
                    <div className="flex items-center gap-2 mb-2.5 text-[10px] font-mono text-accent">
                      <Upload className="w-3.5 h-3.5 animate-bounce" />
                      <div className="flex-1 h-1.5 rounded-full overflow-hidden bg-black/40">
                        <div className="h-full w-full bg-accent rounded-full origin-left animate-pulse" />
                      </div>
                      <Cloud className="w-3.5 h-3.5" />
                    </div>
                  )}

                  {sosPhase === 'done' && (
                    <div className="flex items-center gap-1.5 mb-2.5 text-[10px] font-mono text-accent truncate">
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
                        : 'bg-rose-600/10 hover:bg-rose-600/20 text-rose-400 border border-rose-500/30'
                    }`}
                  >
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>{sosPhase !== 'idle' ? 'Reset SOS Demo' : 'Simulate SOS Audio Pipeline'}</span>
                  </button>
                </div>

                {/* Bottom Fare Summary */}
                <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted tabular-nums">
                  <span>Demo Fare ({paymentMethod}): ₹185.00</span>
                  <span className="text-accent font-semibold">ETA: {currentDriver.eta}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  );
}
