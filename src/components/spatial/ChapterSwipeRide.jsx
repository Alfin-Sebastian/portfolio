import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Github,
  Mic,
  Check,
  X,
  RotateCcw,
  ArrowRight,
  ShieldAlert,
  Navigation,
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import swipeShowcaseImg from '../../assets/images/project_swiperide_showcase_1796723907065.jpg';

gsap.registerPlugin(ScrollTrigger);

const MATCH_MODES = [
  {
    id: 'quick',
    label: 'Quick Match',
    rule: 'Instant nearest verified driver assignment along the shortest urban corridor.',
  },
  {
    id: 'swipe',
    label: 'Swipe Match',
    rule: 'Tactile driver stack; skipped drivers append immediately to ride.rejectionList.',
  },
  {
    id: 'smart',
    label: 'Smart Match',
    rule: 'Weighted scoring across driver star rating, distance, and vehicle class.',
  },
];

const DEMO_DRIVERS = [
  {
    id: 'drv-1',
    name: 'Rahul V.',
    rating: '4.8',
    vehicle: 'White Swift · KL 05 AJ 4412',
    eta: '3 min',
    fare: '₹12/km',
    score: '96/100',
  },
  {
    id: 'drv-2',
    name: 'Priya M.',
    rating: '4.6',
    vehicle: 'Silver Wagon R · KL 07 BH 2290',
    eta: '5 min',
    fare: '₹11/km',
    score: '91/100',
  },
  {
    id: 'drv-3',
    name: 'Suresh K.',
    rating: '4.9',
    vehicle: 'Blue Dzire · KL 09 CD 8821',
    eta: '7 min',
    fare: '₹13/km',
    score: '89/100',
  },
];

export default function ChapterSwipeRide({ project, onSyncSwipeState }) {
  const prefersReduced = useReducedMotion();
  const stages = project?.rideStages || [];
  const [matchMode, setMatchMode] = useState('swipe');
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [perspective, setPerspective] = useState('rider');
  const [driverIdx, setDriverIdx] = useState(0);
  const [rejectedDrivers, setRejectedDrivers] = useState([]);
  const [matchedDriver, setMatchedDriver] = useState(null);
  const [sosActive, setSosActive] = useState(false);

  const sectionRef = useRef(null);
  const showcaseFrameRef = useRef(null);
  const headlineRef = useRef(null);

  useEffect(() => {
    onSyncSwipeState?.({
      matchMode,
      rideStage: activeStageIdx + 1,
      sosActive,
    });
  }, [matchMode, activeStageIdx, sosActive, onSyncSwipeState]);

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      if (showcaseFrameRef.current) {
        gsap.fromTo(
          showcaseFrameRef.current,
          {
            rotateY: -14,
            rotateX: 5,
            scale: 0.92,
            clipPath: 'inset(8% 4% 8% 4%)',
          },
          {
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: showcaseFrameRef.current,
              start: 'top 86%',
              end: 'top 25%',
              scrub: 0.7,
            },
          }
        );
      }

      if (headlineRef.current) {
        gsap.fromTo(
          headlineRef.current,
          { y: 36, opacity: 0.45 },
          {
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'top 35%',
              scrub: 0.6,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, [prefersReduced]);

  const activeStage = stages[activeStageIdx] || stages[0];
  const currentDriver = DEMO_DRIVERS[driverIdx % DEMO_DRIVERS.length];
  const nextDriver = DEMO_DRIVERS[(driverIdx + 1) % DEMO_DRIVERS.length];
  const currentModeObj = MATCH_MODES.find((m) => m.id === matchMode) || MATCH_MODES[1];

  const handleSkipDriver = () => {
    setMatchedDriver(null);
    if (!rejectedDrivers.includes(currentDriver.name)) {
      setRejectedDrivers((prev) => [...prev, currentDriver.name]);
    }
    setDriverIdx((prev) => (prev + 1) % DEMO_DRIVERS.length);
  };

  const handleAcceptDriver = () => {
    setMatchedDriver(currentDriver);
    setActiveStageIdx(1);
  };

  const handleResetDemo = () => {
    setRejectedDrivers([]);
    setMatchedDriver(null);
    setDriverIdx(0);
    setActiveStageIdx(0);
    setSosActive(false);
  };

  return (
    <section
      id="act-swiperide"
      data-act="swiperide"
      ref={sectionRef}
      className="relative z-10 scroll-mt-12 text-[#F5F5EC] py-20 sm:py-28 px-5 sm:px-10 lg:pl-14 lg:pr-20 overflow-x-clip"
    >
      {/* Measured directional edge scrim keeping central 3D highway & towers vivid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 90% 70% at 50% 45%, rgba(5,7,14,0.22) 0%, rgba(5,7,14,0.68) 70%, rgba(5,7,14,0.86) 100%)',
        }}
      />

      <div className="relative z-10 max-w-[1380px] mx-auto space-y-20 sm:space-y-28">
        {/* Opening Split over Live 3D City Highway */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
          style={{ perspective: '1300px' }}
        >
          <div ref={headlineRef} className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-serif italic text-3xl sm:text-4xl text-[#C9F31D]">
                02 · SwipeRide
              </span>
              <span className="text-xs font-mono text-white/70">
                {project?.type || 'Major Project · Apr 2026 (16 Weeks)'}
              </span>
            </div>

            <h2 className="font-display font-extrabold text-[clamp(2.5rem,5.2vw,4.7rem)] leading-[0.9] tracking-[-0.03em] text-[#F5F5EC]">
              Hybrid Night{' '}
              <span className="block font-serif italic font-semibold text-[#C9F31D] text-[clamp(2.3rem,4.6vw,4.2rem)] mt-1">
                Mobility Telemetry
              </span>
            </h2>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
              {project?.tagline}
            </p>

            {/* Open Typographic Feature Metrics (Zero Pill Capsules) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-white/15 py-4 text-xs font-mono">
              <div>
                <div className="text-white/50">Architecture</div>
                <div className="text-[#F5F5EC] font-bold mt-0.5">MERN + Socket.io</div>
              </div>
              <div>
                <div className="text-white/50">Matching</div>
                <div className="text-[#C9F31D] font-bold mt-0.5">Quick · Swipe · Smart</div>
              </div>
              <div>
                <div className="text-white/50">Safety</div>
                <div className="text-[#F5F5EC] font-bold mt-0.5">SOS Audio → S3</div>
              </div>
              <div>
                <div className="text-white/50">Tracking</div>
                <div className="text-[#F5F5EC] font-bold mt-0.5">/tracking/:rideId</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-mono">
              {project?.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C9F31D] hover:bg-[#d8fa4d] text-[#090A0F] font-bold transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Inspect Repository</span>
                </a>
              )}
              <span className="inline-flex items-center gap-1.5 text-white/65">
                <Navigation className="w-3.5 h-3.5 text-[#C9F31D]" />
                <span>3D highway splines react live below</span>
              </span>
            </div>
          </div>

          {/* Perspective Scrubbed Showcase Plate */}
          <div className="lg:col-span-6">
            <div
              ref={showcaseFrameRef}
              className="relative aspect-[16/10] overflow-hidden border border-white/20 shadow-2xl will-change-transform"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <img
                src={swipeShowcaseImg}
                alt="SwipeRide live Leaflet map tracking and swipeable driver interface concept"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#06080F]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] font-mono">
                <span className="text-white/85">MG University → Kottayam Railway Station</span>
                <span className="text-[#C9F31D] font-bold">Leaflet + Socket.io</span>
              </div>
            </div>
          </div>
        </div>

        {/* Unboxed Urban Mobility Telemetry Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start pt-6 border-t border-white/15">
          {/* Left: Matching Algorithm Controls & Scrubbed 4-Stage Lifecycle */}
          <div className="lg:col-span-7 space-y-10">
            {/* Algorithm Selector (Actively switches highlighted 3D highway spline) */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="text-[#C9F31D]">01 · Route Matching Engine (Live 3D Spline)</span>
                <span className="text-white/50">Simulated State</span>
              </div>

              <div className="flex flex-wrap gap-7 border-b border-white/15 pb-3">
                {MATCH_MODES.map((m) => {
                  const isActive = matchMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMatchMode(m.id)}
                      className={`pb-2 text-base sm:text-lg font-display font-bold border-b-2 transition-colors -mb-[13px] ${
                        isActive
                          ? 'border-[#C9F31D] text-[#C9F31D]'
                          : 'border-transparent text-white/50 hover:text-white'
                      }`}
                    >
                      {m.label}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs sm:text-sm text-white/80 pt-1">{currentModeObj.rule}</p>
            </div>

            {/* 4-Stage Ride Lifecycle */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-[#C9F31D]">
                  02 · Four-Stage Ride Lifecycle (Shifts 3D Camera Angle)
                </span>
                <div className="flex items-center gap-4 text-xs font-mono">
                  <button
                    type="button"
                    onClick={() => setPerspective('rider')}
                    className={
                      perspective === 'rider'
                        ? 'text-[#C9F31D] underline underline-offset-4 font-bold'
                        : 'text-white/55 hover:text-white'
                    }
                  >
                    Passenger View
                  </button>
                  <button
                    type="button"
                    onClick={() => setPerspective('driver')}
                    className={
                      perspective === 'driver'
                        ? 'text-[#C9F31D] underline underline-offset-4 font-bold'
                        : 'text-white/55 hover:text-white'
                    }
                  >
                    Driver View
                  </button>
                </div>
              </div>

              <div className="divide-y divide-white/15 border-y border-white/15">
                {stages.map((st, idx) => {
                  const isSelected = idx === activeStageIdx;
                  return (
                    <button
                      key={st.stage}
                      type="button"
                      onClick={() => setActiveStageIdx(idx)}
                      className={`w-full text-left py-4 px-1 transition-colors flex items-start justify-between gap-4 ${
                        isSelected ? 'text-[#F5F5EC]' : 'text-white/50 hover:text-white/85'
                      }`}
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span
                          className={`text-xs font-mono tabular-nums shrink-0 ${
                            isSelected ? 'text-[#C9F31D] font-bold' : 'text-white/40'
                          }`}
                        >
                          0{st.stage}
                        </span>
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span className="font-display font-bold text-base sm:text-lg">
                              {st.name}
                            </span>
                            <span className="text-xs font-mono text-white/50">
                              · {st.status}
                            </span>
                          </div>
                          {isSelected && (
                            <p className="text-xs sm:text-sm text-white/85 leading-relaxed pt-1">
                              {perspective === 'rider' ? st.riderPrompt : st.driverPrompt}
                            </p>
                          )}
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 mt-1 transition-transform ${
                          isSelected ? 'text-[#C9F31D] translate-x-0.5' : 'text-white/25'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {activeStage && (
                <div className="text-xs font-mono text-white/60">
                  Architecture note: {activeStage.techDetail}
                </div>
              )}
            </div>
          </div>

          {/* Right: CSS 3D Depth Driver Deck + Interactive SOS Telemetry */}
          <div className="lg:col-span-5 space-y-8" style={{ perspective: '1100px' }}>
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#C9F31D]">03 · Spatial Swipe Stack</span>
                <button
                  type="button"
                  onClick={handleResetDemo}
                  className="inline-flex items-center gap-1 text-white/60 hover:text-[#C9F31D] transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Stacked 3D Perspective Driver Cards */}
              <div className="relative pt-2 pb-4">
                {/* Underlying depth card silhouette */}
                {!matchedDriver && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-4 top-5 bottom-0 bg-[#121622]/75 border border-white/10 pointer-events-none"
                    style={{ transform: 'translateZ(-40px) rotate(-2deg)' }}
                  />
                )}

                <AnimatePresence mode="wait">
                  {matchedDriver ? (
                    <motion.div
                      key="matched"
                      initial={prefersReduced ? false : { opacity: 0, rotateX: 12 }}
                      animate={{ opacity: 1, rotateX: 0 }}
                      className="relative z-10 p-6 bg-[#0B1209]/92 border border-[#C9F31D]/70 space-y-3"
                    >
                      <div className="text-xs font-mono text-[#C9F31D] font-bold">
                        Match Locked · Stage 02 Active
                      </div>
                      <div className="font-display font-extrabold text-2xl text-[#F5F5EC]">
                        {matchedDriver.name} — {matchedDriver.rating}★
                      </div>
                      <div className="text-xs font-mono text-white/80">
                        {matchedDriver.vehicle} · {matchedDriver.eta} away · {matchedDriver.fare}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={currentDriver.id}
                      initial={prefersReduced ? false : { opacity: 0, x: 24, rotateY: 8 }}
                      animate={{ opacity: 1, x: 0, rotateY: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, x: -32, rotateZ: -5 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="relative z-10 p-6 bg-[#0B0E17]/92 border border-white/20 space-y-4"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="font-display font-extrabold text-2xl text-[#F5F5EC]">
                          {currentDriver.name}
                        </div>
                        <span className="text-xs font-mono text-[#C9F31D] font-bold tabular-nums">
                          {currentDriver.rating}★ · {currentDriver.score}
                        </span>
                      </div>

                      <div className="text-xs font-mono text-white/75">
                        {currentDriver.vehicle} · ETA {currentDriver.eta} · {currentDriver.fare}
                      </div>

                      <div className="text-[11px] font-mono text-white/45">
                        Next in queue: {nextDriver.name} ({nextDriver.eta})
                      </div>

                      <div className="flex items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={handleSkipDriver}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 border border-white/25 hover:border-white/60 text-xs font-mono text-white/85 transition-colors"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Skip</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleAcceptDriver}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 bg-[#C9F31D] hover:bg-[#d8fa4d] text-[#090A0F] text-xs font-bold transition-colors"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Request Ride</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="text-xs font-mono text-white/65">
                ride.rejectionList:{' '}
                <span className="text-[#C9F31D]">
                  [{rejectedDrivers.length ? rejectedDrivers.join(', ') : 'empty'}]
                </span>
              </div>
            </div>

            {/* SOS Audio → Private AWS S3 Inline Telemetry */}
            <div className="border-t border-white/15 pt-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-mono font-semibold ${
                    sosActive ? 'text-rose-400' : 'text-white/80'
                  }`}
                >
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                  <span>SOS Audio → Private AWS S3</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const next = !sosActive;
                    setSosActive(next);
                    if (next) setActiveStageIdx(2);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 border text-xs font-mono transition-colors ${
                    sosActive
                      ? 'border-rose-400 bg-rose-500/20 text-rose-100'
                      : 'border-white/25 text-white/85 hover:border-rose-400'
                  }`}
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>{sosActive ? 'Stop SOS Alert' : 'Trigger Demo SOS'}</span>
                </button>
              </div>

              <p className="text-xs text-white/70 leading-relaxed">
                {sosActive
                  ? '3D highway telemetry shifted to crimson alert: simulates recording emergency device microphone audio → private S3 bucket via pre-signed URL → Admin SOS console alert.'
                  : 'In production SwipeRide, passengers capture emergency microphone audio straight into private AWS S3 storage alongside live GPS coordinates.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
