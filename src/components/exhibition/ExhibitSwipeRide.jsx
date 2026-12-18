import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import {
  Banknote,
  BrainCircuit,
  Check,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  HeartHandshake,
  MessageSquare,
  Navigation,
  RotateCcw,
  Send,
  ShieldAlert,
  Volume2,
  X,
  Zap,
} from 'lucide-react';
import swiperideImg from '../../assets/images/project_swiperide_showcase_1796723907065.jpg';

const MATCH_MODES = [
  {
    id: 'quick',
    label: 'Quick Match',
    icon: Zap,
    desc: 'Auto-assigns nearest verified driver in one tap via geolocation radius.',
  },
  {
    id: 'swipe',
    label: 'Swipe Match',
    icon: HeartHandshake,
    desc: 'Swipe right to request or swipe left to append driver ID to MongoDB rejectionList.',
  },
  {
    id: 'smart',
    label: 'Smart Match',
    icon: BrainCircuit,
    desc: 'Ranks available drivers by rating, proximity, and vehicle type cleanly.',
  },
];

const DRIVER_POOL = [
  {
    id: 'drv_1',
    name: 'Rahul V.',
    vehicle: 'White Suzuki Swift',
    plate: 'KL-05-AX-4412',
    rating: '4.9 ★',
    trips: '480 rides',
    distance: '0.8 km',
    fare: '₹185',
  },
  {
    id: 'drv_2',
    name: 'Anandhu S.',
    vehicle: 'Silver Honda Amaze',
    plate: 'KL-05-BH-9021',
    rating: '4.8 ★',
    trips: '310 rides',
    distance: '1.2 km',
    fare: '₹190',
  },
  {
    id: 'drv_3',
    name: 'Nikhil P.',
    vehicle: 'Blue Hyundai i20',
    plate: 'KL-05-CK-2218',
    rating: '4.95 ★',
    trips: '620 rides',
    distance: '1.9 km',
    fare: '₹195',
  },
];

export default function ExhibitSwipeRide({ project, focusTarget }) {
  const [matchMode, setMatchMode] = useState('swipe');
  const [rideStage, setRideStage] = useState(2);
  const [sosActive, setSosActive] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [deckIdx, setDeckIdx] = useState(0);
  const [rejectionList, setRejectionList] = useState([]);
  const [matchedDriver, setMatchedDriver] = useState(null);
  const [chatLog, setChatLog] = useState([
    { from: 'driver', text: 'Near MG University Gate — arriving in 3 mins.' },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [showSpecs, setShowSpecs] = useState(false);

  const dragX = useMotionValue(0);
  const swipeRotate = useTransform(dragX, [-160, 0, 160], [-10, 0, 10]);
  const rejectStampOpacity = useTransform(dragX, [-120, -30, 0], [1, 0.25, 0]);
  const acceptStampOpacity = useTransform(dragX, [0, 30, 120], [0, 0.25, 1]);

  const stages =
    Array.isArray(project?.rideStages) && project.rideStages.length > 0
      ? project.rideStages
      : [
          {
            stage: 1,
            name: 'Ride Request',
            status: 'Choosing Match & Payment',
            techDetail: 'Ride record saved with Quick/Swipe/Smart mode and Cash/UPI preference.',
          },
          {
            stage: 2,
            name: 'Driver Acceptance',
            status: 'Matching & Confirmation',
            techDetail: 'Declined drivers written to rejectionList while guest tracking initializes.',
          },
          {
            stage: 3,
            name: 'Ride Started',
            status: 'Live Transit & Chat',
            techDetail: 'Real-time Leaflet.js coordinates & P2P Socket.io messaging active.',
          },
          {
            stage: 4,
            name: 'Ride Completed',
            status: 'Settled & Reviewed',
            techDetail: 'Cash/UPI settlement, 1–5 star review & optional SOS S3 audio pipeline.',
          },
        ];

  useEffect(() => {
    if (!focusTarget) return;
    if (focusTarget.kind === 'mode' && focusTarget.id) setMatchMode(focusTarget.id);
    if (focusTarget.kind === 'stage' && focusTarget.id) {
      setRideStage(Number(focusTarget.id));
      if (typeof focusTarget.sos === 'boolean') setSosActive(focusTarget.sos);
    }
  }, [focusTarget]);

  const currentDriver = DRIVER_POOL[deckIdx % DRIVER_POOL.length];
  const currentStage = stages.find((s) => s.stage === rideStage) || stages[1];
  const accentColor = sosActive ? '#F43F5E' : '#C9F31D';

  const handleReject = () => {
    dragX.set(0);
    setRejectionList((prev) =>
      prev.includes(currentDriver.id) ? prev : [...prev, currentDriver.id]
    );
    setMatchedDriver(null);
    setDeckIdx((i) => i + 1);
  };

  const handleAccept = (drv = currentDriver) => {
    dragX.set(0);
    setMatchedDriver(drv);
    setRideStage(3);
  };

  const handleReset = () => {
    dragX.set(0);
    setDeckIdx(0);
    setRejectionList([]);
    setMatchedDriver(null);
    setSosActive(false);
    setRideStage(2);
  };

  const sendChatMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const msg = chatInput.trim();
    setChatLog((prev) => [...prev, { from: 'passenger', text: msg }]);
    setChatInput('');
  };

  return (
    <section aria-label="SwipeRide Interactive Theater" className="space-y-8 font-sans">
      {/* Top Hero Banner with Artwork Scrim */}
      <div className="relative rounded-3xl overflow-hidden border border-white/[0.12] bg-[#0B0D13] p-6 sm:p-8">
        <img
          src={swiperideImg}
          alt="SwipeRide platform artwork"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: sosActive
              ? 'linear-gradient(90deg, #07080D 25%, rgba(244,63,94,0.24) 100%)'
              : 'linear-gradient(90deg, #07080D 30%, rgba(7,8,13,0.68) 100%)',
          }}
        />

        <div className="relative z-10 flex flex-wrap items-end justify-between gap-5">
          <div className="space-y-2 max-w-3xl">
            <div className="text-xs font-mono font-bold" style={{ color: accentColor }}>
              Chapter 02 · {project?.type || 'Major Project · Apr 2026 (16 Weeks)'}
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#F5F5EC]">
              {project?.title || 'SwipeRide — Hybrid Ride-Matching System'}
            </h1>
            <p className="text-xs sm:text-sm text-[#C8CCD8] leading-relaxed">
              {project?.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setShowSpecs((v) => !v)}
              className="px-4 py-2.5 rounded-xl text-xs font-mono border border-white/[0.16] bg-black/50 text-[#E5E7F0] hover:border-white/40 transition-colors whitespace-nowrap shrink-0"
            >
              {showSpecs ? 'Hide Architecture Specs' : 'View MERN Specs'}
            </button>

            {project?.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono bg-[#C9F31D] text-[#090A0F] font-bold hover:bg-[#daf95a] transition-colors whitespace-nowrap shrink-0"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>

      {showSpecs && Array.isArray(project?.highlights) && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 border-y border-white/[0.1] py-5"
        >
          {project.highlights.map((h, i) => (
            <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D1D5E2]">
              <CheckCircle2 className="w-4 h-4 text-[#C9F31D] shrink-0 mt-0.5" />
              <span>{h}</span>
            </div>
          ))}
        </motion.div>
      )}

      {/* Main Split Interactive Playground */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Live Telemetry Route Radar + Ride Stage + SOS Recorder (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
          {/* 4-Stage Trip Lifecycle Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.1]">
            <div className="flex flex-wrap gap-1.5">
              {stages.map((st) => {
                const active = st.stage === rideStage;
                return (
                  <button
                    key={st.stage}
                    type="button"
                    onClick={() => setRideStage(st.stage)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#C9F31D] text-[#090A0F] font-bold'
                        : 'border border-white/[0.1] text-[#A2A7B8] hover:text-white'
                    }`}
                  >
                    {st.stage}. {st.name}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setSosActive((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold border transition-all whitespace-nowrap shrink-0 ${
                sosActive
                  ? 'bg-[#F43F5E] text-white border-[#F43F5E]'
                  : 'border-[#F43F5E]/40 text-[#FDA4AF] hover:bg-[#F43F5E]/15'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>{sosActive ? 'SOS Recording' : 'Trigger SOS'}</span>
            </button>
          </div>

          {/* Animated SVG Route Telemetry Map */}
          <div className="relative rounded-3xl bg-[#0B0E15] border border-white/[0.1] overflow-hidden p-5">
            <svg viewBox="0 0 640 225" className="w-full h-48 sm:h-56 select-none">
              <defs>
                <pattern id="sr-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                  <path
                    d="M 32 0 L 0 0 0 32"
                    fill="none"
                    stroke="rgba(255,255,255,0.045)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="640" height="225" fill="url(#sr-grid)" />

              <path
                d="M 70 165 C 190 155, 210 62, 340 94 C 445 120, 495 55, 570 50"
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <motion.path
                d="M 70 165 C 190 155, 210 62, 340 94 C 445 120, 495 55, 570 50"
                fill="none"
                stroke={accentColor}
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={{ pathLength: 0.25 }}
                animate={{
                  pathLength:
                    rideStage === 1 ? 0.28 : rideStage === 2 ? 0.52 : rideStage === 3 ? 0.82 : 1,
                }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              />

              <circle cx="70" cy="165" r="9" fill="#07080D" stroke="#38BDF8" strokeWidth="3" />
              <text x="70" y="192" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontFamily="monospace">
                MG Univ. Campus
              </text>

              <circle cx="570" cy="50" r="9" fill="#07080D" stroke="#C9F31D" strokeWidth="3" />
              <text x="530" y="28" textAnchor="middle" fill="#C9F31D" fontSize="11" fontFamily="monospace">
                Kottayam Rly Stn
              </text>

              {rideStage >= 2 && (
                <circle r="9" fill={accentColor}>
                  <animateMotion
                    dur={rideStage === 3 ? '3.4s' : '6s'}
                    repeatCount="indefinite"
                    path="M 70 165 C 190 155, 210 62, 340 94 C 445 120, 495 55, 570 50"
                  />
                </circle>
              )}
            </svg>

            <div className="mt-3 pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 text-[#38BDF8]">
                <Navigation className="w-3.5 h-3.5" />
                <span>Guest Tracking: /tracking/ride_402</span>
              </span>
              <span className="text-[#B2B7C6]">{currentStage.techDetail}</span>
            </div>
          </div>

          {/* Conditional Interactive Panels: SOS Waveform OR P2P Chat OR UPI QR */}
          {sosActive ? (
            <div className="rounded-2xl border border-[#F43F5E]/50 bg-[#F43F5E]/10 p-5 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="inline-flex items-center gap-2 font-bold text-[#FDA4AF]">
                  <Volume2 className="w-4 h-4 text-[#F43F5E]" />
                  SOS Emergency Mic -&gt; AWS S3 Audio Stream
                </span>
                <span className="text-[#F43F5E] font-bold">Pre-Signed PutObject</span>
              </div>
              <div className="flex items-end gap-1.5 h-10">
                {[35, 65, 92, 48, 86, 55, 96, 40, 74, 88, 52, 79, 44, 90, 60].map((h, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [`${h * 0.45}%`, `${h}%`, `${h * 0.5}%`] }}
                    transition={{ duration: 0.75 + (i % 4) * 0.14, repeat: Infinity }}
                    className="flex-1 rounded-full bg-[#F43F5E]"
                  />
                ))}
              </div>
              <p className="text-xs text-[#FECDD3]">
                Streams microphone recording directly to a private AWS S3 bucket and notifies the Admin SOS console with live coordinates.
              </p>
            </div>
          ) : rideStage === 4 ? (
            <div className="rounded-2xl border border-[#C9F31D]/40 bg-[#0B0E15] p-5 flex items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-mono font-bold text-[#C9F31D]">
                  Fare Settlement · {paymentMethod}
                </div>
                <div className="text-lg font-display font-bold text-white">
                  {matchedDriver ? matchedDriver.fare : '₹185.00'} Completed
                </div>
                <p className="text-xs text-[#9EA3B3]">
                  Trip recorded cleanly with completion timestamp, star rating, and optional report flow.
                </p>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-white p-1.5 shrink-0 flex items-center justify-center">
                <div className="w-full h-full grid grid-cols-4 gap-0.5">
                  {Array.from({ length: 16 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={idx % 3 === 0 || idx === 5 || idx === 10 ? 'bg-[#090A0F]' : 'bg-transparent'}
                    />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-white/[0.08] bg-[#0B0E15] p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-mono text-[#8E94A6]">
                <span className="inline-flex items-center gap-1.5 text-[#38BDF8] font-semibold">
                  <MessageSquare className="w-3.5 h-3.5" /> Socket.io Ride Chat
                </span>
                <span>Driver ↔ Passenger Room</span>
              </div>
              <div className="space-y-1.5 max-h-20 overflow-y-auto text-xs">
                {chatLog.map((msg, i) => (
                  <div
                    key={i}
                    className={`px-3 py-1.5 rounded-xl w-fit max-w-[85%] ${
                      msg.from === 'passenger'
                        ? 'ml-auto bg-[#C9F31D] text-[#090A0F] font-semibold'
                        : 'bg-[#11131A] border border-white/[0.1] text-[#D1D5E2]'
                    }`}
                  >
                    {msg.text}
                  </div>
                ))}
              </div>
              <form onSubmit={sendChatMessage} className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Try sending a rider message..."
                  className="flex-1 rounded-xl bg-[#07080D] border border-white/[0.1] px-3 py-2 text-xs text-white placeholder-[#686D7E] focus:outline-none focus:border-[#C9F31D]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#C9F31D] text-[#090A0F] text-xs font-mono font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <Send className="w-3 h-3" />
                  <span>Send</span>
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Right: Draggable Physics Driver Match Deck (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between lg:border-l border-white/[0.1] lg:pl-8 space-y-5">
          <div className="space-y-2.5">
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#0B0D13] border border-white/[0.08]">
              {MATCH_MODES.map((m) => {
                const Icon = m.icon;
                const active = matchMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMatchMode(m.id)}
                    className={`py-2 rounded-xl text-xs font-mono flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                      active ? 'bg-[#C9F31D] text-[#090A0F] font-bold' : 'text-[#9EA3B3] hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{m.label.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-[#A3A8B8]">
              {MATCH_MODES.find((m) => m.id === matchMode)?.desc}
            </p>
          </div>

          <div data-swipe-deck="true" className="relative min-h-[245px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {matchedDriver ? (
                <motion.div
                  key="matched"
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="w-full rounded-2xl p-6 border border-[#C9F31D]/55 bg-[#C9F31D]/10 text-center space-y-3"
                >
                  <div className="w-10 h-10 rounded-full bg-[#C9F31D] text-[#090A0F] flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <div className="text-xs font-mono text-[#C9F31D] font-bold">
                    Mutual Lock Confirmed
                  </div>
                  <div className="text-xl font-display font-extrabold text-white">
                    {matchedDriver.name}
                  </div>
                  <div className="text-xs font-mono text-[#D1D5E2]">
                    {matchedDriver.vehicle} · {matchedDriver.plate} · {matchedDriver.fare}
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-mono text-white"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset Match Deck
                  </button>
                </motion.div>
              ) : matchMode === 'quick' ? (
                <motion.div
                  key="quick"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full rounded-2xl p-6 border border-[#38BDF8]/35 bg-[#0B0D13] space-y-4"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-xs font-mono text-[#38BDF8] font-bold">
                        Nearest Driver · 0.8 km
                      </div>
                      <div className="text-xl font-display font-bold text-white mt-0.5">
                        {DRIVER_POOL[0].name}
                      </div>
                      <div className="text-xs text-[#9EA3B3]">{DRIVER_POOL[0].vehicle}</div>
                    </div>
                    <span className="text-sm font-mono font-bold text-[#38BDF8] tabular-nums">
                      {DRIVER_POOL[0].fare}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAccept(DRIVER_POOL[0])}
                    className="w-full py-2.5 rounded-xl bg-[#C9F31D] text-[#090A0F] text-xs font-mono font-bold flex items-center justify-center gap-1.5"
                  >
                    <Zap className="w-3.5 h-3.5" /> Instant Quick Dispatch
                  </button>
                </motion.div>
              ) : matchMode === 'smart' ? (
                <motion.div
                  key="smart"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full space-y-2.5"
                >
                  {[...DRIVER_POOL]
                    .sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating))
                    .map((drv, idx) => (
                      <button
                        key={drv.id}
                        type="button"
                        onClick={() => handleAccept(drv)}
                        className="w-full text-left rounded-xl p-3.5 border border-white/[0.1] bg-[#0B0D13] hover:border-[#C9F31D] flex items-center justify-between gap-2 transition-colors"
                      >
                        <div>
                          <div className="text-xs font-display font-bold text-white">
                            #{idx + 1} · {drv.name}
                          </div>
                          <div className="text-[11px] font-mono text-[#9EA3B3]">
                            {drv.rating} · {drv.trips} · {drv.distance}
                          </div>
                        </div>
                        <span className="text-xs font-mono font-bold text-[#C9F31D] tabular-nums">
                          {drv.fare}
                        </span>
                      </button>
                    ))}
                </motion.div>
              ) : (
                <motion.div
                  key={`${currentDriver.id}-${deckIdx}`}
                  style={{ x: dragX, rotate: swipeRotate }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.55}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -70 || info.velocity.x < -280) {
                      handleReject();
                    } else if (info.offset.x > 70 || info.velocity.x > 280) {
                      handleAccept();
                    }
                  }}
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="relative w-full cursor-grab active:cursor-grabbing rounded-2xl p-6 border border-white/[0.16] bg-[#0B0D13] space-y-4 select-none shadow-2xl overflow-hidden"
                >
                  <motion.div
                    style={{ opacity: rejectStampOpacity }}
                    className="pointer-events-none absolute top-4 right-4 z-20 px-2.5 py-1 rounded-lg border-2 border-[#F43F5E] text-[#F43F5E] font-mono font-bold text-xs rotate-12"
                  >
                    SKIP → rejectionList
                  </motion.div>
                  <motion.div
                    style={{ opacity: acceptStampOpacity }}
                    className="pointer-events-none absolute top-4 left-4 z-20 px-2.5 py-1 rounded-lg border-2 border-[#C9F31D] text-[#C9F31D] font-mono font-bold text-xs -rotate-12"
                  >
                    MUTUAL LOCK
                  </motion.div>

                  <div className="flex justify-between items-start">
                    <div>
                      <div className="text-[11px] font-mono text-[#C9F31D]">
                        Drag Left Skip · Drag Right Accept
                      </div>
                      <h3 className="text-xl font-display font-extrabold text-white mt-0.5">
                        {currentDriver.name}
                      </h3>
                      <p className="text-xs text-[#9EA3B3]">{currentDriver.vehicle}</p>
                    </div>
                    <span className="text-sm font-mono font-bold text-[#C9F31D] tabular-nums">
                      {currentDriver.fare}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs font-mono border-y border-white/[0.08] py-3">
                    <div>
                      <div className="text-[10px] text-[#7D8396]">Rating</div>
                      <div className="text-white font-semibold tabular-nums">{currentDriver.rating}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-[#7D8396]">Distance</div>
                      <div className="text-white font-semibold tabular-nums">{currentDriver.distance}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-[#7D8396]">Plate</div>
                      <div className="text-white font-semibold truncate">{currentDriver.plate}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleReject}
                      className="py-2.5 rounded-xl border border-[#F43F5E]/40 bg-[#F43F5E]/10 text-[#FDA4AF] text-xs font-mono font-bold flex items-center justify-center gap-1.5"
                    >
                      <X className="w-3.5 h-3.5" /> Skip
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAccept()}
                      className="py-2.5 rounded-xl bg-[#C9F31D] text-[#090A0F] text-xs font-mono font-bold flex items-center justify-center gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5" /> Accept
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="space-y-2.5 pt-3 border-t border-white/[0.1]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-1.5">
                {['UPI', 'Cash'].map((pm) => (
                  <button
                    key={pm}
                    type="button"
                    onClick={() => setPaymentMethod(pm)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono border whitespace-nowrap shrink-0 ${
                      paymentMethod === pm
                        ? 'bg-[#C9F31D] text-[#090A0F] border-[#C9F31D] font-bold'
                        : 'border-white/[0.1] text-[#9EA3B3]'
                    }`}
                  >
                    {pm === 'UPI' ? (
                      <CreditCard className="w-3.5 h-3.5" />
                    ) : (
                      <Banknote className="w-3.5 h-3.5" />
                    )}
                    <span>{pm}</span>
                  </button>
                ))}
              </div>
              <span className="text-xs font-mono text-[#8E94A6]">
                rejectionList: <span className="text-[#C9F31D]">[{rejectionList.join(', ') || 'empty'}]</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
