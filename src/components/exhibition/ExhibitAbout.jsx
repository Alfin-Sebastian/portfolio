import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  Cpu,
  FileText,
  Film,
  Languages,
  MapPin,
  RotateCw,
  Sparkles,
} from 'lucide-react';
import heroWorkspaceImg from '../../assets/images/hero_workspace_clean_1796724570235.jpg';
import aoAshiImg from '../../assets/images/ao_ashi_manga_collection_1796725699743.jpg';
import journeyImg from '../../assets/images/journey_hackathon_studio_1796724323732.jpg';
import { MagneticWrap } from '../MotionPrimitives';

const BUILD_LOOP_NODES = [
  {
    id: 'frame',
    step: '01',
    title: 'Frame Roles & Constraints',
    x: 190,
    y: 38,
    color: '#C9F31D',
    output: 'Map Passenger/Driver/Admin & 3NF foreign keys before writing UI.',
  },
  {
    id: 'ai',
    step: '02',
    title: 'AI-Native Scaffolding',
    x: 332,
    y: 122,
    color: '#A78BFA',
    output: 'Use Anthropic Claude Code workflows to accelerate API & schema drafts cleanly.',
  },
  {
    id: 'build',
    step: '03',
    title: 'Full-Stack Implementation',
    x: 190,
    y: 206,
    color: '#38BDF8',
    output: 'Assemble React, Node/Express, Socket.io, PHP 8, MySQL, and S3 integrations.',
  },
  {
    id: 'ship',
    step: '04',
    title: 'Branch, Verify & Ship',
    x: 48,
    y: 122,
    color: '#34D399',
    output: 'Verify JWT guards, prepared queries, responsive screens & push to GitHub.',
  },
];

const LENSES = [
  {
    id: 'builder',
    label: 'Full-Stack Builder',
    accent: '#C9F31D',
    statement: 'Turning ideas into interactive full-stack apps where real users, roles, and live state stay cleanly synchronized.',
    proof: 'SwipeRide (MERN + Socket.io + S3) · UrbanServe (PHP 8 + 11-Table 3NF MySQL)',
    wordFocus: 'interactive full-stack apps',
  },
  {
    id: 'playmaker',
    label: 'Playmaker Vision',
    accent: '#38BDF8',
    statement: 'Inspired by tactical sports manga like Ao Ashi, reading every role on the pitch before structuring data flows.',
    proof: 'Multi-role architecture across Passenger/Driver/Admin & Customer/Provider/Admin',
    wordFocus: 'every role on the pitch',
  },
  {
    id: 'ai',
    label: 'AI-Native Speed',
    accent: '#A78BFA',
    statement: 'Anthropic Claude 101 & Claude Code certified—combining AI speed with disciplined human engineering judgment.',
    proof: '3 Anthropic Credentials (2026) · EF SET C2 Proficient English',
    wordFocus: 'human engineering judgment',
  },
];

const INTEREST_ICONS = { BookOpen, Film, Activity, Cpu, Sparkles };

export default function ExhibitAbout({
  personal,
  languages = [],
  interests = [],
  onNavigateExhibit,
  onOpenResume,
}) {
  const [activeLensIdx, setActiveLensIdx] = useState(0);
  const [activeLoopIdx, setActiveLoopIdx] = useState(0);
  const [deckOrder, setDeckOrder] = useState(() => interests.map((_, i) => i));
  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 50 });
  const boardRef = useRef(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveLoopIdx((prev) => (prev + 1) % BUILD_LOOP_NODES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  const activeLens = LENSES[activeLensIdx] || LENSES[0];
  const activeLoopNode = BUILD_LOOP_NODES[activeLoopIdx] || BUILD_LOOP_NODES[0];
  const stats = Array.isArray(personal?.stats) ? personal.stats : [];

  const cycleInterestDeck = () => {
    setDeckOrder((prev) => {
      if (prev.length <= 1) return prev;
      return [...prev.slice(1), prev[0]];
    });
  };

  const handleStageMouse = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    setSpotlightPos({
      x: Math.round(((e.clientX - rect.left) / rect.width) * 100),
      y: Math.round(((e.clientY - rect.top) / rect.height) * 100),
    });
  };

  return (
    <section
      aria-label="About Me Interactive Studio"
      onMouseMove={handleStageMouse}
      className="relative space-y-10 font-sans"
    >
      {/* 1. Open Editorial Headline & Lens Switcher */}
      <div className="space-y-5 border-b border-white/[0.1] pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#9EA3B5]">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-bold" style={{ color: activeLens.accent }}>
              Chapter 01 · Identity Studio
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 text-[#F5F5EC]">
              <MapPin className="w-3.5 h-3.5" style={{ color: activeLens.accent }} />
              {personal?.location || 'Kottayam, Kerala, India'}
            </span>
          </div>
          <span style={{ color: activeLens.accent }}>
            {personal?.availability || 'Available for Junior Full-Stack Roles'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {LENSES.map((lens, idx) => {
            const active = idx === activeLensIdx;
            return (
              <button
                key={lens.id}
                type="button"
                onClick={() => setActiveLensIdx(idx)}
                className={`relative px-4 py-2 rounded-xl text-xs font-mono transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-[#090A0F] font-bold'
                    : 'text-[#A5AAB9] hover:text-white border border-white/[0.1]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="about-lens-tab"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl"
                    style={{ backgroundColor: lens.accent }}
                  />
                )}
                <span className="relative z-10">{lens.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeLens.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
            className="space-y-3"
          >
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl leading-[1.04] tracking-tight text-[#F5F5EC] max-w-5xl">
              {activeLens.statement.split(activeLens.wordFocus).map((part, i, arr) => (
                <React.Fragment key={i}>
                  {part}
                  {i < arr.length - 1 && (
                    <span
                      className="font-serif italic font-semibold underline decoration-2 underline-offset-8"
                      style={{ color: activeLens.accent }}
                    >
                      {activeLens.wordFocus}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </h1>
            <div className="text-xs sm:text-sm font-mono" style={{ color: activeLens.accent }}>
              Evidence · {activeLens.proof}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 2. Architectural Split: Spotlight Portrait Backdrop & Orbital Workflow */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-white/[0.12] bg-[#0B0D13] p-6 sm:p-8 flex flex-col justify-between min-h-[340px]">
          <img
            src={heroWorkspaceImg}
            alt="Alfin Sebastian studio desk"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background: `radial-gradient(420px circle at ${spotlightPos.x}% ${spotlightPos.y}%, ${activeLens.accent}2D, rgba(7,8,13,0.9) 70%)`,
            }}
          />

          <div className="relative z-10 flex items-center justify-between text-xs font-mono">
            <span className="text-[#F5F5EC] font-bold">{personal?.name || 'Alfin Sebastian'}</span>
            <span style={{ color: activeLens.accent }}>BCA Graduate · 2026</span>
          </div>

          <div className="relative z-10 space-y-6 pt-8">
            <p className="text-sm sm:text-base text-[#E2E6F0] leading-relaxed max-w-2xl">
              {personal?.bio}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-white/[0.14]">
              {stats.slice(0, 4).map((st, idx) => (
                <div key={st.label || idx}>
                  <div
                    className="text-2xl sm:text-3xl font-display font-extrabold tabular-nums"
                    style={{ color: idx === 0 ? activeLens.accent : '#F5F5EC' }}
                  >
                    {st.value}
                  </div>
                  <div className="text-xs text-[#D1D5E2] mt-0.5">{st.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticWrap strength={0.18}>
                <button
                  type="button"
                  onClick={() => onNavigateExhibit?.('journey')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-bold text-[#090A0F] transition-transform hover:scale-[1.02] whitespace-nowrap shrink-0"
                  style={{ backgroundColor: activeLens.accent }}
                >
                  <span>Enter Playbook &amp; Pitch</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </MagneticWrap>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-black/55 border border-white/[0.2] hover:border-white text-xs font-mono text-white transition-colors whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4" style={{ color: activeLens.accent }} />
                <span>1-Page ATS Resume</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Hairline Architectural Orbital Build Loop */}
        <div className="lg:col-span-5 flex flex-col justify-between lg:border-l border-white/[0.1] lg:pl-8 space-y-5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="font-bold" style={{ color: activeLoopNode.color }}>
              Interactive Build Loop
            </span>
            <span className="text-[#8E94A6]">Click any node</span>
          </div>

          <svg viewBox="0 0 380 245" className="w-full h-56 select-none">
            <ellipse
              cx="190"
              cy="122"
              rx="142"
              ry="84"
              fill="none"
              stroke="rgba(255,255,255,0.14)"
              strokeDasharray="6 5"
              strokeWidth="1.5"
            />
            <motion.ellipse
              cx="190"
              cy="122"
              rx="142"
              ry="84"
              fill="none"
              stroke={activeLoopNode.color}
              strokeWidth="2.4"
              strokeDasharray="16 280"
              animate={{ strokeDashoffset: [0, -296] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
            />

            {BUILD_LOOP_NODES.map((node, i) => {
              const selected = i === activeLoopIdx;
              return (
                <g key={node.id} onClick={() => setActiveLoopIdx(i)} className="cursor-pointer">
                  {selected && <circle cx={node.x} cy={node.y} r="28" fill={`${node.color}22`} />}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={selected ? 21 : 17}
                    fill={selected ? node.color : '#07080D'}
                    stroke={node.color}
                    strokeWidth="2"
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="bold"
                    fill={selected ? '#090A0F' : '#F5F5EC'}
                  >
                    {node.step}
                  </text>
                </g>
              );
            })}

            <text x="190" y="118" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#9EA3B3">
              WORKFLOW STEP
            </text>
            <text
              x="190"
              y="136"
              textAnchor="middle"
              fontSize="13"
              fontFamily="sans-serif"
              fontWeight="bold"
              fill={activeLoopNode.color}
            >
              {activeLoopNode.title}
            </text>
          </svg>

          <motion.div
            key={activeLoopNode.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="pt-4 border-t border-white/[0.1] space-y-1.5"
          >
            <div className="text-xs font-mono font-bold" style={{ color: activeLoopNode.color }}>
              {activeLoopNode.step} · {activeLoopNode.title}
            </div>
            <p className="text-sm text-[#D1D5E2] leading-relaxed">{activeLoopNode.output}</p>
          </motion.div>
        </div>
      </div>

      {/* 3. Interactive Flickable Persona & Languages Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8 border-t border-white/[0.1]">
        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs font-mono text-[#C9F31D] font-bold">
            Off-Screen Persona & Languages
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#F5F5EC]">
            Flick Through Sports Manga, Pitch & Craft
          </h2>
          <p className="text-sm text-[#B2B7C6] leading-relaxed">
            Drag left or right on the stack to flip through Ao Ashi tactical manga, football positioning, anime storytelling, and AI prototyping experiments.
          </p>

          {languages.length > 0 && (
            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 text-[#8E94A6]">
                <Languages className="w-3.5 h-3.5 text-[#C9F31D]" /> Spoken:
              </span>
              {languages.map((lang) => (
                <span key={lang.name} className="text-[#F5F5EC]">
                  {lang.name}{' '}
                  <span className="text-[#C9F31D]">({lang.badge || lang.proficiency})</span>
                </span>
              ))}
            </div>
          )}
        </div>

        <div ref={boardRef} className="lg:col-span-7 space-y-3">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={cycleInterestDeck}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/[0.14] hover:border-[#C9F31D] text-xs font-mono text-[#D1D5E2] transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCw className="w-3.5 h-3.5 text-[#C9F31D]" />
              <span>Flip Card</span>
            </button>
          </div>

          <div className="relative h-[215px] select-none">
            {deckOrder
              .slice(0, 3)
              .reverse()
              .map((origIdx, stackPos, arr) => {
                const item = interests[origIdx];
                if (!item) return null;
                const depth = arr.length - 1 - stackPos;
                const isFront = depth === 0;
                const Icon = INTEREST_ICONS[item.icon] || Sparkles;
                const bgImg = origIdx % 2 === 0 ? aoAshiImg : journeyImg;

                return (
                  <motion.div
                    key={item.category || origIdx}
                    style={{ zIndex: 30 - depth * 5 }}
                    animate={{
                      y: depth * 10,
                      scale: 1 - depth * 0.04,
                      rotate: depth === 0 ? 0 : depth === 1 ? -2.2 : 2.2,
                      opacity: 1 - depth * 0.24,
                    }}
                    drag={isFront ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.48}
                    onDragEnd={(_, info) => {
                      if (Math.abs(info.offset.x) > 48) cycleInterestDeck();
                    }}
                    onClick={isFront ? cycleInterestDeck : undefined}
                    transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                    className={`absolute inset-0 rounded-3xl overflow-hidden border bg-[#0D1017] p-6 flex flex-col justify-between ${
                      isFront
                        ? 'cursor-grab active:cursor-grabbing border-[#C9F31D]/60 shadow-2xl'
                        : 'border-white/[0.1] pointer-events-none'
                    }`}
                  >
                    <img
                      src={bgImg}
                      alt={item.category}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover opacity-26"
                      draggable={false}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07080D] via-[#07080D]/68 to-transparent" />

                    <div className="relative z-10 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#C9F31D]">
                        <Icon className="w-4 h-4" />
                        <span>{item.category}</span>
                      </span>
                      <span className="text-xs font-mono text-[#9EA3B3]">Drag or Tap →</span>
                    </div>

                    <div className="relative z-10 space-y-1">
                      <div className="text-lg font-display font-bold text-[#F5F5EC]">
                        {item.vibe}
                      </div>
                      <p className="text-xs sm:text-sm text-[#C8CCD8] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
          </div>
        </div>
      </div>
    </section>
  );
}
