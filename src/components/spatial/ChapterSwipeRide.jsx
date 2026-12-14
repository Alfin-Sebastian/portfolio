import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap,
  HeartHandshake,
  BrainCircuit,
  ShieldAlert,
  Radio,
  CreditCard,
  Banknote,
  ExternalLink,
  RotateCcw,
  X,
  Check,
  Navigation,
  Volume2,
} from 'lucide-react';
import swiperideImg from '../../assets/images/project_swiperide_showcase_1796723907065.jpg';

const MATCH_MODES = [
  {
    id: 'quick',
    label: 'Quick Match',
    icon: Zap,
    eta: '1.2s Dispatch',
    desc: 'Nearest verified driver pinned automatically via geolocation radius.',
  },
  {
    id: 'swipe',
    label: 'Swipe Match',
    icon: HeartHandshake,
    eta: 'Mutual Lock',
    desc: 'Flick left to add driver to ride.rejectionList or right for mutual acceptance.',
  },
  {
    id: 'smart',
    label: 'Smart Match',
    icon: BrainCircuit,
    eta: 'Ranked Score',
    desc: 'Filters pool by vehicle rating, base fare weighting & acceptance ratio.',
  },
];

const DRIVER_CARDS = [
  {
    id: 'drv_01',
    name: 'Arjun Nair',
    vehicle: 'Maruti Swift Dzire · Sedan',
    plate: 'KL-33-M-4821',
    rating: '4.92 ★',
    trips: '410 rides',
    distance: '0.8 km away',
    fare: '₹185',
  },
  {
    id: 'drv_02',
    name: 'Nikhil Varghese',
    vehicle: 'Hyundai Aura · CNG',
    plate: 'KL-05-AT-1904',
    rating: '4.84 ★',
    trips: '285 rides',
    distance: '1.4 km away',
    fare: '₹170',
  },
  {
    id: 'drv_03',
    name: 'Deepak Thomas',
    vehicle: 'Maruti Baleno · Hatchback',
    plate: 'KL-33-K-7720',
    rating: '4.96 ★',
    trips: '620 rides',
    distance: '1.9 km away',
    fare: '₹195',
  },
];

const STAGES = [
  { id: 1, title: '01 Request & Fare', detail: 'SystemSettings base fare + Cash/UPI gate' },
  { id: 2, title: '02 Mutual Lock', detail: 'Swipe deck writes rejected ObjectIds to MongoDB' },
  { id: 3, title: '03 Live Socket GPS', detail: 'Leaflet coordinates streamed over Socket.io' },
  { id: 4, title: '04 SOS Audio + S3', detail: 'Mic capture uploaded to AWS S3 for Admin' },
];

export default function ChapterSwipeRide({ project, focusTarget, onSyncSwipeState }) {
  const [matchMode, setMatchMode] = useState('swipe');
  const [rideStage, setRideStage] = useState(2);
  const [sosActive, setSosActive] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [deckIdx, setDeckIdx] = useState(0);
  const [rejectionList, setRejectionList] = useState([]);
  const [matchedDriver, setMatchedDriver] = useState(null);

  // Focus teleport from Spotlight Finder
  useEffect(() => {
    if (!focusTarget) return;
    if (focusTarget.kind === 'mode' && focusTarget.id) {
      setMatchMode(focusTarget.id);
    }
    if (focusTarget.kind === 'stage' && focusTarget.id) {
      setRideStage(Number(focusTarget.id));
      if (typeof focusTarget.sos === 'boolean') {
        setSosActive(focusTarget.sos);
      }
    }
  }, [focusTarget]);

  useEffect(() => {
    onSyncSwipeState?.({ matchMode, rideStage, sosActive });
  }, [matchMode, rideStage, sosActive, onSyncSwipeState]);

  const currentDriver = DRIVER_CARDS[deckIdx % DRIVER_CARDS.length];

  const handleReject = () => {
    setRejectionList((prev) =>
      prev.includes(currentDriver.id) ? prev : [...prev, currentDriver.id]
    );
    setMatchedDriver(null);
    setDeckIdx((i) => i + 1);
  };

  const handleAccept = () => {
    setMatchedDriver(currentDriver);
    setRideStage(3);
  };

  const handleResetDeck = () => {
    setDeckIdx(0);
    setRejectionList([]);
    setMatchedDriver(null);
    setRideStage(2);
  };

  const accentColor = sosActive ? '#F43F5E' : '#C9F31D';

  return (
    <section aria-label="Wing II SwipeRide Hybrid System" className="space-y-4">
      {/* Header Row */}
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-white/[0.09] pb-3">
        <div className="space-y-1.5">
          <div
            className="text-[11px] font-mono uppercase tracking-[0.24em] flex items-center gap-2"
            style={{ color: accentColor }}
          >
            <span>Wing II // {project?.type || project?.timeline || 'Major Project · April 2026'}</span>
            {sosActive && (
              <span className="px-2 py-0.5 rounded-full bg-[#F43F5E]/20 border border-[#F43F5E]/50 text-[#F43F5E] animate-pulse">
                SOS AUDIO PIPELINE ARMED
              </span>
            )}
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#F5F5EC]">
            {project?.title || 'SwipeRide — Hybrid Ride-Matching System'}
          </h2>
          <p className="text-sm text-[#A1A6B6] max-w-2xl">
            {project?.tagline ||
              'Mutual swipe dispatch, Quick/Smart fallbacks, real-time Socket.io telemetry, Cash/UPI payments & S3 SOS audio evidence.'}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              const next = !sosActive;
              setSosActive(next);
              if (next) setRideStage(4);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold border transition-all ${
              sosActive
                ? 'bg-[#F43F5E] text-white border-[#F43F5E] shadow-[0_0_25px_rgba(244,63,94,0.45)]'
                : 'bg-[#F43F5E]/15 text-[#FDA4AF] border-[#F43F5E]/40 hover:bg-[#F43F5E]/25'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>{sosActive ? 'Disarm SOS Mode' : 'Trigger SOS Audio Sim'}</span>
          </button>

          {(project?.github || project?.githubUrl) && (
            <a
              href={project.github || project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono bg-white/[0.06] border border-white/[0.12] text-[#F5F5EC] hover:bg-white/[0.14] transition-all"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Interactive Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Column A (5 cols): Draggable Mutual-Swipe Card Stack & Match Engine */}
        <div className="lg:col-span-5 rounded-3xl border border-white/[0.1] bg-[#0B0E17]/90 backdrop-blur-2xl p-4 sm:p-5 flex flex-col justify-between space-y-3.5">
          {/* 3-Mode Match Tabs */}
          <div>
            <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[#878C9D] mb-2">
              <span>Hybrid Matching Engine</span>
              <span style={{ color: accentColor }}>
                {MATCH_MODES.find((m) => m.id === matchMode)?.eta}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-black/40 border border-white/[0.08]">
              {MATCH_MODES.map((m) => {
                const Icon = m.icon;
                const active = matchMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMatchMode(m.id)}
                    className={`py-2 px-2 rounded-xl text-[11px] font-mono flex items-center justify-center gap-1.5 transition-all ${
                      active ? 'bg-[#C9F31D] text-[#07080D] font-bold' : 'text-[#9DA2B3] hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{m.label.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#9CA1B2] mt-2">
              {MATCH_MODES.find((m) => m.id === matchMode)?.desc}
            </p>
          </div>

          {/* Interactive Matching Engine Stage (Quick / Swipe / Smart) */}
          <div data-swipe-deck="true" className="relative min-h-[210px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {matchedDriver ? (
                <motion.div
                  key="matched"
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.92, opacity: 0 }}
                  className="w-full rounded-2xl p-5 border border-[#C9F31D]/55 bg-[#C9F31D]/12 text-center space-y-3"
                >
                  <div className="w-10 h-10 rounded-full bg-[#C9F31D] text-[#07080D] flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#C9F31D]">
                      {matchMode === 'quick'
                        ? 'Quick Dispatch Locked · 1.2s'
                        : matchMode === 'smart'
                        ? 'Smart Ranked Driver Locked'
                        : 'Mutual Lock Confirmed · Socket Room Joined'}
                    </div>
                    <div className="text-lg font-display font-extrabold text-white mt-0.5">
                      {matchedDriver.name}
                    </div>
                    <div className="text-xs font-mono text-[#D2D6E2]">
                      {matchedDriver.vehicle} · {matchedDriver.plate} · {matchedDriver.fare}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleResetDeck}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-mono text-white"
                  >
                    <RotateCcw className="w-3 h-3" /> Reset Match Simulator
                  </button>
                </motion.div>
              ) : matchMode === 'quick' ? (
                <motion.div
                  key="quick-mode"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="w-full rounded-2xl p-4 sm:p-5 border border-[#38BDF8]/35 bg-gradient-to-br from-[#101829] to-[#0B0E17] space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#38BDF8]">
                        Nearest Geolocation Pin · 0.8 km
                      </span>
                      <h3 className="text-lg font-display font-extrabold text-white mt-0.5">
                        {DRIVER_CARDS[0].name}
                      </h3>
                      <p className="text-xs text-[#9FA4B5]">{DRIVER_CARDS[0].vehicle}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-xl bg-[#38BDF8]/15 border border-[#38BDF8]/35 text-[#38BDF8] text-xs font-mono font-bold">
                      {DRIVER_CARDS[0].fare}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-[#A8AEBF] bg-white/[0.04] rounded-xl p-2.5 border border-white/[0.06]">
                    Auto-dispatch bypasses manual card swipes and locks the nearest verified driver in ~1.2s.
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setMatchedDriver(DRIVER_CARDS[0]);
                      setRideStage(3);
                    }}
                    className="w-full py-2.5 rounded-xl bg-[#C9F31D] hover:bg-[#d8fb4e] text-[#07080D] text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Zap className="w-3.5 h-3.5" /> Auto-Assign Nearest Driver
                  </button>
                </motion.div>
              ) : matchMode === 'smart' ? (
                <motion.div
                  key="smart-mode"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="w-full space-y-2"
                >
                  {[...DRIVER_CARDS]
                    .sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating))
                    .map((drv, idx) => (
                      <button
                        key={drv.id}
                        type="button"
                        onClick={() => {
                          setMatchedDriver(drv);
                          setRideStage(3);
                        }}
                        className="w-full text-left rounded-xl p-3 border border-white/[0.12] bg-white/[0.04] hover:border-[#C9F31D] hover:bg-[#C9F31D]/10 transition-all flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#C9F31D]/15 text-[#C9F31D] font-bold">
                              #{idx + 1} Match
                            </span>
                            <span className="text-xs font-display font-bold text-white truncate">
                              {drv.name}
                            </span>
                          </div>
                          <div className="text-[10px] font-mono text-[#9CA1B2] mt-0.5 truncate">
                            {drv.rating} · {drv.trips} · {drv.distance}
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-lg bg-[#C9F31D] text-[#07080D] text-[11px] font-mono font-bold shrink-0">
                          {drv.fare}
                        </span>
                      </button>
                    ))}
                </motion.div>
              ) : (
                <motion.div
                  key={`${currentDriver.id}-${deckIdx}`}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.45}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -75 || info.velocity.x < -300) handleReject();
                    else if (info.offset.x > 75 || info.velocity.x > 300) handleAccept();
                  }}
                  initial={{ scale: 0.94, opacity: 0, y: 12 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.9, opacity: 0 }}
                  whileDrag={{ rotate: 2, scale: 1.02 }}
                  className="w-full cursor-grab active:cursor-grabbing rounded-2xl p-4 sm:p-5 border border-white/[0.15] bg-gradient-to-br from-[#131826] to-[#0B0E17] shadow-2xl space-y-3 select-none"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C9F31D]">
                        Drag Left Pass · Right Lock
                      </span>
                      <h3 className="text-lg font-display font-extrabold text-white mt-0.5">
                        {currentDriver.name}
                      </h3>
                      <p className="text-xs text-[#9FA4B5]">{currentDriver.vehicle}</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-xl bg-[#C9F31D]/15 border border-[#C9F31D]/35 text-[#C9F31D] text-xs font-mono font-bold">
                      {currentDriver.fare}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-[11px] font-mono pt-1">
                    <div className="rounded-xl bg-white/[0.04] px-2.5 py-1.5 border border-white/[0.06]">
                      <div className="text-[#7E8394] text-[9px]">RATING</div>
                      <div className="text-white font-semibold">{currentDriver.rating}</div>
                    </div>
                    <div className="rounded-xl bg-white/[0.04] px-2.5 py-1.5 border border-white/[0.06]">
                      <div className="text-[#7E8394] text-[9px]">ETA</div>
                      <div className="text-white font-semibold">{currentDriver.distance}</div>
                    </div>
                    <div className="rounded-xl bg-white/[0.04] px-2.5 py-1.5 border border-white/[0.06]">
                      <div className="text-[#7E8394] text-[9px]">PLATE</div>
                      <div className="text-white font-semibold truncate">{currentDriver.plate}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={handleReject}
                      className="py-2 rounded-xl border border-[#F43F5E]/35 bg-[#F43F5E]/10 hover:bg-[#F43F5E]/22 text-[#FDA4AF] text-xs font-mono font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" /> Skip Driver
                    </button>
                    <button
                      type="button"
                      onClick={handleAccept}
                      className="py-2 rounded-xl bg-[#C9F31D] hover:bg-[#d8fb4e] text-[#07080D] text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Check className="w-3.5 h-3.5" /> Mutual Accept
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Live rejectionList Mongoose Telemetry */}
          <div className="rounded-xl bg-black/45 border border-white/[0.08] px-3.5 py-2.5 font-mono text-[11px] flex items-center justify-between gap-2">
            <span className="text-[#888D9E] truncate">
              ride.rejectionList:{' '}
              <span className="text-[#C9F31D]">[{rejectionList.join(', ') || 'empty'}]</span>
            </span>
            <button
              type="button"
              onClick={handleResetDeck}
              className="text-[10px] text-[#A2A6B5] hover:text-white shrink-0"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Column B (7 cols): Animated City Route Radar + 4-Stage Pipeline + SOS S3 Monitor */}
        <div className="lg:col-span-7 space-y-4 flex flex-col justify-between">
          {/* Animated Route Vector Radar + Artwork Card */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-8 rounded-3xl border border-white/[0.1] bg-[#0B0E17]/90 backdrop-blur-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="inline-flex items-center gap-1.5 text-[#F5F5EC] font-semibold">
                  <Navigation className="w-3.5 h-3.5" style={{ color: accentColor }} />
                  Live Socket.io Corridor Radar (/tracking/:rideId)
                </span>
                <span style={{ color: accentColor }}>
                  {rideStage === 4 && sosActive ? 'EMERGENCY TELEMETRY' : 'GPS STREAM ACTIVE'}
                </span>
              </div>

              {/* Animated SVG Vector Route */}
              <div className="rounded-2xl bg-[#06080F] border border-white/[0.08] p-2.5 overflow-hidden">
                <svg viewBox="0 0 380 140" className="w-full h-24">
                  <defs>
                    <pattern id="swipeGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                      <path
                        d="M 24 0 L 0 0 0 24"
                        fill="none"
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="380" height="140" fill="url(#swipeGrid)" />

                  {/* Route Curve */}
                  <path
                    id="routeCurve"
                    d="M 38 106 C 110 96, 155 42, 232 62 C 282 75, 310 38, 342 32"
                    fill="none"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <motion.path
                    d="M 38 106 C 110 96, 155 42, 232 62 C 282 75, 310 38, 342 32"
                    fill="none"
                    stroke={accentColor}
                    strokeWidth="2.5"
                    strokeDasharray="8 6"
                    strokeLinecap="round"
                    animate={{ strokeDashoffset: [0, -56] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                  />

                  {/* Moving Cab Blip along curve using animateMotion */}
                  <circle r="6" fill={accentColor}>
                    <animateMotion
                      dur={rideStage >= 3 ? '3.5s' : '6.5s'}
                      repeatCount="indefinite"
                      path="M 38 106 C 110 96, 155 42, 232 62 C 282 75, 310 38, 342 32"
                    />
                  </circle>
                  <circle r="13" fill="none" stroke={accentColor} strokeWidth="1" opacity="0.55">
                    <animateMotion
                      dur={rideStage >= 3 ? '3.5s' : '6.5s'}
                      repeatCount="indefinite"
                      path="M 38 106 C 110 96, 155 42, 232 62 C 282 75, 310 38, 342 32"
                    />
                  </circle>

                  {/* Pickup Pin */}
                  <circle cx="38" cy="106" r="5" fill="#F5F5EC" />
                  <text x="20" y="128" fontSize="9" fontFamily="monospace" fill="#9FA4B5">
                    Changanacherry
                  </text>

                  {/* Drop Pin */}
                  <circle cx="342" cy="32" r="5" fill="#38BDF8" />
                  <text x="296" y="20" fontSize="9" fontFamily="monospace" fill="#38BDF8">
                    Kottayam Hub
                  </text>
                </svg>
              </div>

              {/* Cash vs UPI Switcher + Guest Track */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('UPI')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-mono border transition-colors ${
                      paymentMethod === 'UPI'
                        ? 'bg-[#C9F31D] text-[#07080D] border-[#C9F31D] font-bold'
                        : 'bg-white/[0.04] border-white/[0.1] text-[#9FA4B5]'
                    }`}
                  >
                    <CreditCard className="w-3.5 h-3.5" /> UPI QR · ₹185
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Cash')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-mono border transition-colors ${
                      paymentMethod === 'Cash'
                        ? 'bg-[#C9F31D] text-[#07080D] border-[#C9F31D] font-bold'
                        : 'bg-white/[0.04] border-white/[0.1] text-[#9FA4B5]'
                    }`}
                  >
                    <Banknote className="w-3.5 h-3.5" /> Cash Mode
                  </button>
                </div>
                <span className="text-[11px] font-mono text-[#8E93A4]">
                  Pay Gateway: <strong className="text-white">{paymentMethod}</strong>
                </span>
              </div>
            </div>

            {/* Exhibit Visual Preview */}
            <div className="sm:col-span-4 rounded-3xl overflow-hidden border border-white/[0.1] relative min-h-[210px]">
              <img
                src={swiperideImg}
                alt="SwipeRide Exhibition Specimen"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080D] via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3.5 right-3.5">
                <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#C9F31D]">
                  3D Camera Linked
                </div>
                <div className="text-xs font-semibold text-white">
                  Click stages below to reposition 3D Cab
                </div>
              </div>
            </div>
          </div>

          {/* 4-Stage Ride Lifecycle + SOS Audio Waveform Panel */}
          <div className="rounded-3xl border border-white/[0.1] bg-[#0B0E17]/90 backdrop-blur-2xl p-4 space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {STAGES.map((st) => {
                const active = rideStage === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      setRideStage(st.id);
                      setSosActive(st.id === 4);
                    }}
                    className={`text-left p-2.5 rounded-2xl border transition-all ${
                      active
                        ? sosActive && st.id === 4
                          ? 'bg-[#F43F5E]/20 border-[#F43F5E] text-white'
                          : 'bg-[#C9F31D]/15 border-[#C9F31D] text-white'
                        : 'bg-white/[0.03] border-white/[0.08] text-[#9CA1B2] hover:text-white'
                    }`}
                  >
                    <div
                      className="text-[11px] font-mono font-bold"
                      style={{
                        color: active ? (st.id === 4 && sosActive ? '#F43F5E' : '#C9F31D') : undefined,
                      }}
                    >
                      {st.title}
                    </div>
                    <div className="text-[10px] text-[#8E93A4] mt-0.5 leading-snug">{st.detail}</div>
                  </button>
                );
              })}
            </div>

            {/* SOS Audio S3 Waveform Strip when Stage 4 / SOS active */}
            {sosActive && (
              <div className="rounded-2xl border border-[#F43F5E]/40 bg-[#F43F5E]/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Volume2 className="w-5 h-5 text-[#F43F5E] animate-pulse shrink-0" />
                  <div>
                    <div className="text-xs font-mono font-bold text-white">
                      AWS S3 Bucket (ap-south-1) · recordingUrl Encrypted Upload
                    </div>
                    <div className="text-[11px] font-mono text-[#FDA4AF]">
                      Admin SOS Monitor receiving pre-signed audio playback & live GPS
                    </div>
                  </div>
                </div>
                <div className="flex items-end gap-1 h-6" aria-hidden="true">
                  {[0.4, 0.9, 0.6, 1.0, 0.5, 0.85, 0.7, 0.95, 0.45, 0.8].map((h, i) => (
                    <motion.span
                      key={i}
                      animate={{ height: [`${h * 8}px`, `${h * 22}px`, `${h * 10}px`] }}
                      transition={{ duration: 0.55 + i * 0.05, repeat: Infinity }}
                      className="w-1 rounded-full bg-[#F43F5E]"
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Stack Pills */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-white/[0.07]">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#7D8294] mr-1 flex items-center gap-1">
                <Radio className="w-3 h-3 text-[#C9F31D]" /> Stack:
              </span>
              {(project?.technologies || [
                'React.js',
                'Node.js',
                'Express.js',
                'MongoDB',
                'Socket.io',
                'AWS S3',
                'Leaflet.js',
                'JWT + Bcrypt',
              ]).map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-[10px] font-mono text-[#D0D4E2]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
