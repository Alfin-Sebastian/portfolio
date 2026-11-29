import React, { useState, useEffect, useRef } from 'react';
import {
  Car,
  ShieldAlert,
  Radio,
  MapPin,
  CheckCircle2,
  Navigation,
  Mic,
  ExternalLink,
  Github,
  Cpu,
  Layers,
  ArrowRight,
  Zap,
  Hand,
  Brain,
  Star,
  Upload,
  Cloud,
  Users,
  MessageSquare,
  X,
  Check,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTheme } from '../context/ThemeContext';

const MOCK_DRIVERS = [
  { name: 'Rahul V.', rating: 4.8, vehicle: 'White Swift', plate: 'KL 05 AJ 4412', eta: '3 min', price: '₹12/km', distance: '0.8 km' },
  { name: 'Priya M.', rating: 4.6, vehicle: 'Silver Wagon R', plate: 'KL 07 BH 2290', eta: '5 min', price: '₹11/km', distance: '1.2 km' },
  { name: 'Suresh K.', rating: 4.9, vehicle: 'Blue Dzire', plate: 'KL 09 CD 8821', eta: '7 min', price: '₹13/km', distance: '1.6 km' },
];

const MODES = [
  { key: 'quick', label: 'Quick', icon: Zap, color: 'text-amber-400', bg: 'bg-amber-500/20 border-amber-500/40', desc: 'Auto-assign nearest driver instantly' },
  { key: 'swipe', label: 'Swipe', icon: Hand, color: 'text-sky-400', bg: 'bg-sky-500/20 border-sky-500/40', desc: 'Browse & pick your driver' },
  { key: 'smart', label: 'Smart', icon: Brain, color: 'text-purple-400', bg: 'bg-purple-500/20 border-purple-500/40', desc: 'Filtered by rating, distance & type' },
];

export default function SwipeRideDeepDive({ project }) {
  const { isLight } = useTheme();
  const [activeStage, setActiveStage] = useState(1);
  const [sosActive, setSosActive] = useState(false);
  const [sosPhase, setSosPhase] = useState('idle'); // idle | recording | uploading | done
  const [sosSeconds, setSosSeconds] = useState(0);
  const [selectedMode, setSelectedMode] = useState('swipe');
  const [swipeCardIdx, setSwipeCardIdx] = useState(0);
  const [swipeDir, setSwipeDir] = useState(null); // 'left' | 'right'
  const [swipeAnimating, setSwipeAnimating] = useState(false);
  const [matched, setMatched] = useState(false);
  const [activeRole, setActiveRole] = useState('passenger'); // passenger | driver | admin
  const intervalRef = useRef(null);

  const stages = project?.rideStages || [];
  const currentStageData = stages.find(s => s.stage === activeStage) || stages[0] || {};

  // SOS multi-phase simulation
  const handleTriggerSOS = () => {
    if (sosPhase !== 'idle') {
      setSosPhase('idle');
      setSosSeconds(0);
      clearInterval(intervalRef.current);
      return;
    }
    setSosPhase('recording');
    setSosSeconds(0);
    confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 }, colors: ['#EF4444', '#F59E0B', '#DC2626'] });

    let s = 0;
    intervalRef.current = setInterval(() => {
      s++;
      setSosSeconds(s);
      if (s >= 5) {
        clearInterval(intervalRef.current);
        setSosPhase('uploading');
        setTimeout(() => {
          setSosPhase('done');
        }, 2000);
      }
    }, 1000);
  };

  useEffect(() => () => clearInterval(intervalRef.current), []);

  // Swipe card animation
  const handleSwipe = (dir) => {
    if (swipeAnimating || matched) return;
    setSwipeDir(dir);
    setSwipeAnimating(true);
    setTimeout(() => {
      if (dir === 'right') {
        setMatched(true);
        confetti({ particleCount: 60, spread: 80, origin: { y: 0.5 }, colors: ['#06b6d4', '#8b5cf6', '#10b981'] });
      } else {
        setSwipeCardIdx(prev => (prev + 1) % MOCK_DRIVERS.length);
      }
      setSwipeAnimating(false);
      setSwipeDir(null);
    }, 350);
  };

  const resetSwipe = () => { setMatched(false); setSwipeCardIdx(0); };

  const currentDriver = MOCK_DRIVERS[swipeCardIdx % MOCK_DRIVERS.length];

  const panelBg = isLight ? 'bg-white border-stone-200 shadow-sm' : 'glass-panel border-white/10';
  const innerBg = isLight ? 'bg-stone-50 border-stone-200' : 'bg-dark-900/90 border-white/10';
  const labelColor = isLight ? 'text-stone-500' : 'text-slate-400';
  const textColor = isLight ? 'text-stone-800' : 'text-slate-200';
  const subText = isLight ? 'text-stone-600' : 'text-slate-300';

  return (
    <section id="deep-dive" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono ${
            isLight ? 'bg-[#c4573a]/10 border border-[#c4573a]/30 text-[#c4573a]' : 'bg-cyan-950/80 border border-cyan-500/30 text-cyan-300'
          }`}>
            <Car className="w-3.5 h-3.5" />
            <span>BCA Major Project · Kristu Jyoti College · 2026</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-display font-extrabold tracking-tight ${isLight ? 'text-[#2c2a28]' : 'text-white'}`}>
            SwipeRide{' '}
            <span className={`bg-gradient-to-r bg-clip-text text-transparent ${
              isLight ? 'from-[#c4573a] via-[#c97e22] to-[#7b9e6b]' : 'from-cyan-400 via-sky-300 to-purple-400'
            }`}>
              Hybrid Ride-Matching
            </span>
          </h2>
          <p className={`text-sm sm:text-base leading-relaxed ${subText}`}>
            A MERN stack web platform with 3 ride-matching modes, real-time Socket.io tracking, AWS S3 cloud storage,
            and a live SOS emergency system. BCA final year capstone project submitted to Mahatma Gandhi University.
          </p>

          {/* Tech pill row */}
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {(project?.technologies || []).map(t => (
              <span key={t} className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${
                isLight ? 'bg-stone-100 border-stone-300 text-stone-600' : 'bg-dark-850/80 border-white/10 text-slate-400'
              }`}>{t}</span>
            ))}
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">

            {/* ── MATCHING MODE SELECTOR ── */}
            <div className={`p-5 rounded-2xl border space-y-4 ${panelBg}`}>
              <span className={`text-xs font-mono uppercase tracking-wider flex items-center gap-2 ${labelColor}`}>
                <Layers className="w-3.5 h-3.5 text-purple-400" />
                Hybrid Matching System — 3 Modes
              </span>
              <div className="grid grid-cols-3 gap-3">
                {MODES.map(m => {
                  const Icon = m.icon;
                  const active = selectedMode === m.key;
                  return (
                    <button
                      key={m.key}
                      onClick={() => setSelectedMode(m.key)}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        active
                          ? m.bg + ' shadow-md'
                          : isLight ? 'bg-stone-50 border-stone-200 hover:border-stone-300' : 'bg-dark-850/60 border-white/5 hover:border-white/20'
                      }`}
                    >
                      <Icon className={`w-5 h-5 mb-1.5 ${active ? m.color : labelColor}`} />
                      <div className={`text-xs font-bold ${active ? m.color : textColor}`}>{m.label} Match</div>
                      <div className={`text-[10px] mt-0.5 ${labelColor}`}>{m.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ── RIDE LIFECYCLE STATE MACHINE ── */}
            <div className={`p-5 rounded-2xl border space-y-4 ${panelBg}`}>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-mono uppercase tracking-wider flex items-center gap-2 ${labelColor}`}>
                  <Navigation className={`w-3.5 h-3.5 ${isLight ? 'text-[#c4573a]' : 'text-cyan-400'}`} />
                  Ride Lifecycle — State Machine
                </span>
                <span className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
                  isLight ? 'bg-[#c4573a]/10 text-[#c4573a] border-[#c4573a]/30' : 'text-cyan-400 bg-cyan-950 border-cyan-500/30'
                }`}>
                  Stage {activeStage} of 4
                </span>
              </div>

              {/* Stage buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {stages.map((stg) => {
                  const isActive = stg.stage === activeStage;
                  return (
                    <button
                      key={stg.stage}
                      onClick={() => setActiveStage(stg.stage)}
                      className={`p-3 rounded-xl text-left border transition-all ${
                        isActive
                          ? isLight
                            ? 'bg-[#c4573a]/10 border-[#c4573a]/60 shadow-md'
                            : 'bg-gradient-to-b from-cyan-950/90 to-dark-900 border-cyan-400 shadow-lg shadow-cyan-500/20'
                          : isLight
                            ? 'bg-stone-50 border-stone-200 hover:border-stone-300'
                            : 'bg-dark-850/60 hover:bg-dark-800 border-white/5 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono mb-1">
                        <span className={isActive ? (isLight ? 'text-[#c4573a] font-bold' : 'text-cyan-400 font-bold') : labelColor}>
                          0{stg.stage}
                        </span>
                        {isActive && <CheckCircle2 className={`w-3.5 h-3.5 ${isLight ? 'text-[#c4573a]' : 'text-cyan-400'}`} />}
                      </div>
                      <div className={`text-xs font-semibold ${isActive ? textColor : labelColor}`}>{stg.name}</div>
                    </button>
                  );
                })}
              </div>

              {/* Stage detail */}
              <div className={`p-4 rounded-xl border space-y-3 ${innerBg}`}>
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-0.5 rounded text-xs font-mono font-semibold border ${currentStageData.badgeColor}`}>
                    {currentStageData.status}
                  </span>
                  <span className={`text-xs font-mono ${labelColor}`}>Socket.io + REST</span>
                </div>

                {/* Role switcher */}
                <div className="flex gap-2">
                  {['passenger', 'driver', 'admin'].map(r => (
                    <button
                      key={r}
                      onClick={() => setActiveRole(r)}
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full border capitalize transition-colors ${
                        activeRole === r
                          ? isLight ? 'bg-[#7b9e6b]/20 border-[#7b9e6b] text-[#4a7a3a]' : 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                          : isLight ? 'border-stone-300 text-stone-500' : 'border-white/10 text-slate-500'
                      }`}
                    >
                      {r === 'passenger' ? '🧑 Passenger' : r === 'driver' ? '🚗 Driver' : '🛡 Admin'}
                    </button>
                  ))}
                </div>

                <div className={`p-3 rounded-lg border text-xs space-y-1 ${
                  isLight ? 'bg-white border-stone-200' : 'bg-dark-850/80 border-white/5'
                }`}>
                  <div className={`text-[10px] font-mono uppercase tracking-wider ${
                    activeRole === 'passenger' ? (isLight ? 'text-[#c4573a]' : 'text-cyan-400') :
                    activeRole === 'driver' ? 'text-purple-400' : 'text-amber-400'
                  }`}>
                    {activeRole === 'passenger' ? 'Passenger App State' : activeRole === 'driver' ? 'Driver App State' : 'Admin Dashboard View'}
                  </div>
                  <div className={textColor}>
                    {activeRole === 'passenger' ? currentStageData.riderPrompt :
                     activeRole === 'driver' ? currentStageData.driverPrompt :
                     activeStage === 1 ? 'All users, ride requests, and driver verifications visible in Admin dashboard.' :
                     activeStage === 2 ? 'Real-time driver acceptance logs streaming via Socket.io in Admin panel.' :
                     activeStage === 3 ? 'Live ride map visible. SOS alert monitoring active. Chat audit available.' :
                     'Ride marked COMPLETED. Fare, rating & review logged. Analytics updated.'}
                  </div>
                </div>

                <div className={`text-xs font-mono flex items-center gap-2 ${labelColor}`}>
                  <Cpu className={`w-3.5 h-3.5 flex-shrink-0 ${isLight ? 'text-[#c4573a]' : 'text-cyan-400'}`} />
                  <span><strong className={textColor}>Backend:</strong> {currentStageData.techDetail}</span>
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => setActiveStage(prev => prev < 4 ? prev + 1 : 1)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors border ${
                      isLight
                        ? 'bg-[#c4573a]/10 hover:bg-[#c4573a]/20 text-[#c4573a] border-[#c4573a]/30'
                        : 'bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border-cyan-500/40'
                    }`}
                  >
                    <span>{activeStage < 4 ? 'Next Stage' : 'Restart'}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* ── ARCHITECTURE STAT CARDS ── */}
            <div className={`p-5 rounded-2xl border space-y-4 ${panelBg}`}>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-mono uppercase tracking-wider flex items-center gap-2 ${labelColor}`}>
                  <Layers className="w-3.5 h-3.5 text-purple-400" />
                  MERN + Socket.io + AWS Architecture
                </span>
                <a
                  href={project?.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-1.5 text-xs font-mono transition-colors ${
                    isLight ? 'text-[#c4573a] hover:text-[#a33a26]' : 'text-cyan-400 hover:text-cyan-300'
                  }`}
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Repository</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                {[
                  { label: 'Database', value: 'MongoDB', sub: 'Mongoose schemas', color: 'text-emerald-400' },
                  { label: 'Real-time', value: 'Socket.io', sub: 'WebSocket events', color: 'text-cyan-400' },
                  { label: 'Auth', value: 'JWT + Bcrypt', sub: 'Role-based access', color: 'text-amber-400' },
                  { label: 'Cloud', value: 'AWS S3', sub: 'Docs & SOS audio', color: 'text-purple-400' },
                ].map(c => (
                  <div key={c.label} className={`p-3 rounded-xl border ${isLight ? 'bg-stone-50 border-stone-200' : 'bg-dark-850/70 border-white/5'}`}>
                    <div className={`text-xs font-mono ${labelColor}`}>{c.label}</div>
                    <div className={`text-sm font-bold mt-0.5 ${c.color}`}>{c.value}</div>
                    <div className={`text-[10px] ${labelColor}`}>{c.sub}</div>
                  </div>
                ))}
              </div>

              {/* Key highlights */}
              <div className="space-y-2">
                {(project?.highlights || []).map((h, i) => (
                  <div key={i} className={`flex items-start gap-2.5 text-xs ${subText}`}>
                    <CheckCircle2 className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${isLight ? 'text-[#7b9e6b]' : 'text-emerald-400'}`} />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column — Phone mockup */}
          <div className="lg:col-span-5">
            <div className={`relative mx-auto max-w-sm rounded-[2.5rem] p-4 border-[3px] shadow-2xl ${
              isLight ? 'bg-stone-100 border-stone-300 shadow-stone-300/40' : 'bg-dark-950 border-slate-700/80 shadow-cyan-950/40'
            }`}>

              {/* Notch */}
              <div className={`w-28 h-4 rounded-full mx-auto mb-3 flex items-center justify-center ${
                isLight ? 'bg-stone-200' : 'bg-slate-800'
              }`}>
                <div className={`w-3 h-3 rounded-full ${isLight ? 'bg-stone-300' : 'bg-slate-900'}`} />
              </div>

              {/* Screen */}
              <div className={`rounded-2xl border p-4 space-y-4 overflow-hidden relative min-h-[520px] flex flex-col ${
                isLight ? 'bg-white border-stone-200' : 'bg-[#090D16] border-white/10'
              }`}>

                {/* Status bar */}
                <div className={`flex items-center justify-between text-[11px] font-mono pb-2 border-b ${
                  isLight ? 'text-stone-500 border-stone-200' : 'text-slate-400 border-white/10'
                }`}>
                  <span className={`font-bold tracking-wider ${isLight ? 'text-stone-800' : 'text-white'}`}>SwipeRide</span>
                  <span className="text-emerald-500 flex items-center gap-1">
                    <Radio className="w-3 h-3 animate-pulse" /> LIVE
                  </span>
                </div>

                {/* Map area */}
                <div className={`relative h-28 rounded-xl border overflow-hidden flex items-center justify-center ${
                  isLight ? 'bg-[#f3efe5] border-stone-200' : 'bg-dark-900 border-cyan-500/20'
                }`}>
                  {!isLight && <div className="absolute inset-0 cyber-grid opacity-30" />}
                  {isLight && (
                    <div className="absolute inset-0" style={{
                      backgroundImage: 'linear-gradient(rgba(196,87,58,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(196,87,58,0.06) 1px, transparent 1px)',
                      backgroundSize: '20px 20px'
                    }} />
                  )}
                  <div className="relative w-full flex items-center justify-between px-4 z-10">
                    <div className="flex flex-col items-center">
                      <div className={`w-3.5 h-3.5 rounded-full ring-4 animate-pulse ${
                        isLight ? 'bg-[#c4573a] ring-[#c4573a]/20' : 'bg-cyan-400 ring-cyan-500/20'
                      }`} />
                      <span className={`text-[9px] font-mono mt-1 ${isLight ? 'text-[#c4573a]' : 'text-cyan-300'}`}>MG Univ</span>
                    </div>
                    <div className={`flex-1 mx-2 border-t-2 border-dashed relative ${isLight ? 'border-[#c4573a]/40' : 'border-cyan-500/60'}`}>
                      <div
                        className="absolute -top-3 transition-all duration-700"
                        style={{ left: `${((activeStage - 1) / 3) * 85}%` }}
                      >
                        <Car className={`w-5 h-5 transform -rotate-12 ${isLight ? 'text-[#7b9e6b]' : 'text-emerald-400'}`} />
                      </div>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="w-3.5 h-3.5 rounded-full bg-purple-400 ring-4 ring-purple-500/20" />
                      <span className="text-[9px] font-mono text-purple-300 mt-1">Kottayam Stn</span>
                    </div>
                  </div>
                </div>

                {/* ── SWIPE MATCH CARD (shown when selectedMode = swipe) ── */}
                {selectedMode === 'swipe' && (
                  <div className="relative flex-1">
                    {!matched ? (
                      <div className="space-y-2">
                        <div className={`text-[10px] font-mono text-center ${labelColor}`}>
                          👆 Swipe Mode — Browse Drivers
                        </div>
                        {/* Driver Card with animation */}
                        <div
                          className="relative"
                          style={{
                            transition: swipeAnimating ? 'transform 0.35s ease, opacity 0.35s ease' : 'none',
                            transform: swipeAnimating
                              ? swipeDir === 'right' ? 'translateX(120%) rotate(15deg)' : 'translateX(-120%) rotate(-15deg)'
                              : 'translateX(0) rotate(0)',
                            opacity: swipeAnimating ? 0 : 1,
                          }}
                        >
                          <div className={`p-3 rounded-xl border space-y-2 ${
                            isLight ? 'bg-stone-50 border-stone-200 shadow-sm' : 'bg-dark-850 border-white/10'
                          }`}>
                            <div className="flex items-center justify-between">
                              <div>
                                <div className={`text-sm font-bold ${textColor}`}>{currentDriver.name}</div>
                                <div className={`text-[10px] ${labelColor}`}>{currentDriver.vehicle} · {currentDriver.plate}</div>
                              </div>
                              <div className="flex items-center gap-1 text-amber-400">
                                <Star className="w-3.5 h-3.5 fill-amber-400" />
                                <span className="text-xs font-bold">{currentDriver.rating}</span>
                              </div>
                            </div>
                            <div className="grid grid-cols-3 gap-1 text-center">
                              {[
                                { label: 'ETA', val: currentDriver.eta },
                                { label: 'Rate', val: currentDriver.price },
                                { label: 'Dist', val: currentDriver.distance },
                              ].map(d => (
                                <div key={d.label} className={`p-1.5 rounded-lg ${isLight ? 'bg-white border border-stone-200' : 'bg-dark-900/80 border border-white/5'}`}>
                                  <div className={`text-[9px] font-mono ${labelColor}`}>{d.label}</div>
                                  <div className={`text-[11px] font-bold ${textColor}`}>{d.val}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Swipe controls */}
                        <div className="flex justify-center gap-6 pt-1">
                          <button
                            onClick={() => handleSwipe('left')}
                            className="w-11 h-11 rounded-full bg-rose-500/20 border border-rose-500/40 flex items-center justify-center hover:bg-rose-500/30 transition-colors"
                            title="Skip driver"
                          >
                            <X className="w-5 h-5 text-rose-400" />
                          </button>
                          <button
                            onClick={() => handleSwipe('right')}
                            className="w-11 h-11 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center hover:bg-emerald-500/30 transition-colors"
                            title="Request this driver"
                          >
                            <Check className="w-5 h-5 text-emerald-400" />
                          </button>
                        </div>
                        <div className={`text-[9px] font-mono text-center ${labelColor}`}>
                          <ChevronLeft className="inline w-3 h-3" /> Skip &nbsp;&nbsp; Request <ChevronRight className="inline w-3 h-3" />
                        </div>
                      </div>
                    ) : (
                      <div className={`p-3 rounded-xl border text-center space-y-2 ${
                        isLight ? 'bg-[#7b9e6b]/10 border-[#7b9e6b]/40' : 'bg-emerald-950/60 border-emerald-500/40'
                      }`}>
                        <CheckCircle2 className={`w-8 h-8 mx-auto ${isLight ? 'text-[#7b9e6b]' : 'text-emerald-400'}`} />
                        <div className={`text-sm font-bold ${textColor}`}>Matched with {currentDriver.name}!</div>
                        <div className={`text-[10px] ${labelColor}`}>{currentDriver.vehicle} · ETA {currentDriver.eta}</div>
                        <button onClick={resetSwipe} className={`text-[10px] font-mono underline ${labelColor}`}>Reset demo</button>
                      </div>
                    )}
                  </div>
                )}

                {/* Quick / Smart mode — just show status card */}
                {selectedMode !== 'swipe' && (
                  <div className={`p-3 rounded-xl border space-y-2 ${isLight ? 'bg-stone-50 border-stone-200' : 'bg-dark-850 border-white/10'}`}>
                    <div className="flex items-center justify-between">
                      <span className={`text-[11px] font-semibold ${textColor}`}>Ride Status:</span>
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${currentStageData.badgeColor}`}>
                        {currentStageData.status}
                      </span>
                    </div>
                    <div className={`text-xs ${subText}`}>{currentStageData.riderPrompt}</div>
                    {selectedMode === 'smart' && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {['⭐ Rating ≥ 4.5', '📍 < 2km', '🚗 Sedan/Hatch'].map(f => (
                          <span key={f} className={`text-[9px] px-1.5 py-0.5 rounded-full ${
                            isLight ? 'bg-purple-100 text-purple-700' : 'bg-purple-500/20 text-purple-300'
                          }`}>{f}</span>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* ── SOS Emergency Module ── */}
                <div className={`p-3 rounded-xl border transition-all duration-300 ${
                  sosPhase !== 'idle'
                    ? 'bg-rose-950/80 border-rose-500 shadow-xl shadow-rose-900/40'
                    : isLight ? 'bg-rose-50 border-rose-200' : 'bg-dark-850/80 border-white/10 hover:border-rose-500/40'
                }`}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-rose-400">
                      <ShieldAlert className="w-4 h-4 animate-bounce" />
                      <span>SOS Emergency System</span>
                    </div>
                    {sosPhase === 'recording' && (
                      <span className="text-[10px] font-mono bg-rose-500/30 text-rose-300 px-1.5 py-0.5 rounded animate-pulse">● REC</span>
                    )}
                    {sosPhase === 'uploading' && (
                      <span className="text-[10px] font-mono bg-amber-500/30 text-amber-300 px-1.5 py-0.5 rounded animate-pulse">↑ S3</span>
                    )}
                    {sosPhase === 'done' && (
                      <span className="text-[10px] font-mono bg-emerald-500/30 text-emerald-300 px-1.5 py-0.5 rounded">✓ SENT</span>
                    )}
                  </div>

                  {/* Phase messages */}
                  <p className="text-[11px] text-slate-300 mb-2">
                    {sosPhase === 'idle' && 'Simulate SOS: records audio → uploads to AWS S3 → alerts Admin.'}
                    {sosPhase === 'recording' && `🎙 Recording audio... ${sosSeconds}s / 5s — GPS coordinates captured.`}
                    {sosPhase === 'uploading' && '☁ Uploading audio to AWS S3 bucket (IAM-secured)...'}
                    {sosPhase === 'done' && '✅ Audio uploaded to S3. Admin dashboard alerted with location + playback URL.'}
                  </p>

                  {/* Waveform when recording */}
                  {sosPhase === 'recording' && (
                    <div className="flex items-center justify-center gap-1.5 h-8 my-1.5 bg-black/40 rounded-lg px-3">
                      <Mic className="w-4 h-4 text-rose-400 animate-pulse" />
                      <div className="flex items-center gap-0.5 h-6">
                        {[6, 18, 24, 12, 28, 16, 22, 10, 26, 14].map((h, i) => (
                          <span
                            key={i}
                            className="w-1 bg-rose-400 rounded-full soundwave-bar"
                            style={{ animationDelay: `${i * 0.12}s` }}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] font-mono text-rose-300 ml-1">00:0{sosSeconds}s</span>
                    </div>
                  )}

                  {/* Upload progress */}
                  {sosPhase === 'uploading' && (
                    <div className="flex items-center gap-2 my-1.5 text-[10px] font-mono text-amber-300">
                      <Upload className="w-3.5 h-3.5 animate-bounce" />
                      <div className={`flex-1 h-1.5 rounded-full overflow-hidden ${isLight ? 'bg-stone-200' : 'bg-dark-900'}`}>
                        <div className="h-full bg-amber-400 rounded-full animate-pulse" style={{ width: '70%' }} />
                      </div>
                      <Cloud className="w-3.5 h-3.5" />
                    </div>
                  )}

                  {/* Done state */}
                  {sosPhase === 'done' && (
                    <div className="flex items-center gap-2 my-1.5 text-[10px] font-mono text-emerald-300">
                      <Cloud className="w-3.5 h-3.5" />
                      <span>s3://swiperide-sos/audio_[rideId]_[timestamp].webm</span>
                    </div>
                  )}

                  <button
                    onClick={handleTriggerSOS}
                    className={`w-full py-2 px-3 rounded-lg font-mono text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                      sosPhase !== 'idle'
                        ? 'bg-rose-600 text-white hover:bg-rose-700 shadow-lg shadow-rose-600/30'
                        : isLight
                          ? 'bg-rose-100 hover:bg-rose-200 text-rose-600 border border-rose-300'
                          : 'bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 border border-rose-500/30'
                    }`}
                  >
                    <ShieldAlert className="w-4 h-4" />
                    <span>{sosPhase !== 'idle' ? 'Stop SOS Demo' : 'Trigger SOS Alert Demo'}</span>
                  </button>
                </div>

                {/* Bottom bar */}
                <div className={`flex items-center justify-between text-[11px] font-mono ${labelColor}`}>
                  <span>Fare: ₹185.00</span>
                  <span className={isLight ? 'text-[#c4573a]' : 'text-cyan-400'}>ETA: 3 min</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
