import React, { useState, useEffect, useRef } from 'react';
import {
  Copy,
  Check,
  Terminal,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Layers,
  Move,
} from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { MagneticWrap } from './MotionPrimitives';
import Hero3DCanvas from './Hero3DCanvas';
import HeroBackgroundCanvas from './HeroBackgroundCanvas';

const STUDIO_MODES = [
  {
    id: 'swiperide',
    tab: 'SwipeRide',
    caption: 'Real-time hybrid ride matching across Quick, Swipe, and Smart modes.',
  },
  {
    id: 'urbanserve',
    tab: 'UrbanServe',
    caption: 'Three-portal local service marketplace over an 11-table MySQL design.',
  },
  {
    id: 'ai-workflow',
    tab: 'AI Workflow',
    caption: 'Anthropic Claude-assisted full-stack prototyping verified across devices.',
  },
];

export default function Hero({ data, onOpenTerminal }) {
  const [copiedField, setCopiedField] = useState(null);
  const [localTime, setLocalTime] = useState('');
  const [activeModeIdx, setActiveModeIdx] = useState(0);
  const prefersReduced = useReducedMotion();
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 38]);
  const canvasScale = useTransform(scrollYProgress, [0, 1], [1, prefersReduced ? 1 : 0.95]);
  const tickerShiftA = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -110]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      };
      setLocalTime(new Intl.DateTimeFormat('en-IN', options).format(now));
    };
    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
  }, []);

  const copyToClipboard = async (text, field) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        return;
      }
    }
    setCopiedField(field);
    confetti({
      particleCount: 28,
      spread: 55,
      origin: { y: 0.75 },
      colors: ['#C9F31D', '#090A0F', '#4A600D'],
    });
    setTimeout(() => setCopiedField(null), 2200);
  };

  const fullName = data.personal?.name || 'Alfin Sebastian';
  const nameWords = fullName.split(' ');
  const activeMode = STUDIO_MODES[activeModeIdx];

  const capabilitiesTicker = [
    'Interactive Web Applications',
    'MERN Stack Engineering',
    'PHP & Normalized MySQL',
    'AI-Assisted Prototyping',
    'Real-Time User Journeys',
    'Anthropic Claude Certified',
    'EF SET C2 Proficient',
  ];

  const toolsTicker = [
    'React.js',
    'Node.js & Express',
    'Socket.io Live Sync',
    'MongoDB',
    'PHP 8 & MySQL',
    'AWS S3 Cloud Storage',
    'Interactive Maps (Leaflet)',
    'Three.js & Framer Motion',
  ];

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative pt-24 sm:pt-28 pb-0 overflow-hidden"
    >
      {/* Interactive Three.js Spatial Depth Background */}
      <HeroBackgroundCanvas />

      {/* Ambient Radial Aura */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-24 right-[12%] w-[620px] h-[620px] rounded-full blur-[150px] opacity-30"
          style={{ background: 'radial-gradient(circle, rgba(201, 243, 29, 0.34) 0%, transparent 70%)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Unbounded Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center min-h-[540px] lg:min-h-[600px]">
          {/* Left Column: Monumental Mixed-Case Typography & Focused Actions */}
          <motion.div
            style={{ y: textY }}
            className="lg:col-span-6 min-w-0 flex flex-col justify-between py-2 space-y-7 relative z-20"
          >
            <div className="space-y-5">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-ink-secondary"
              >
                <span className="text-accent font-semibold">
                  {data.personal?.availability || 'Available for Full-Stack Roles'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{data.personal?.location || 'Kottayam, Kerala'}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-ink-muted">IST {localTime || '10:30 AM'}</span>
              </motion.div>

              <div className="space-y-3">
                <h1 className="font-display font-extrabold tracking-[-0.025em] leading-[0.96] text-ink text-[clamp(2.15rem,4.0vw,3.95rem)]">
                  {nameWords.map((word, idx) => (
                    <span
                      key={word + idx}
                      className={`block overflow-y-hidden pr-2 ${idx === 1 ? 'text-accent' : ''}`}
                    >
                      <motion.span
                        initial={prefersReduced ? false : { y: '108%' }}
                        animate={{ y: '0%' }}
                        transition={{
                          duration: 0.65,
                          delay: 0.06 + idx * 0.1,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="inline-block"
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                </h1>

                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-2"
                >
                  <span className="font-display font-bold text-lg sm:text-2xl text-ink">
                    AI-Native Web Developer
                  </span>
                  <span className="text-ink-muted hidden sm:inline">·</span>
                  <span className="text-xs sm:text-sm font-mono text-ink-secondary">
                    MERN · PHP &amp; MySQL · AI Workflows
                  </span>
                </motion.div>
              </div>

              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-xl"
              >
                Building interactive digital experiences through full-stack engineering and
                AI-assisted development.
              </motion.p>

              {/* Focused CTA Hierarchy: 1 Primary CTA + Clean Text Links */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-4 pt-1"
              >
                <MagneticWrap strength={0.2}>
                  <a
                    href="#projects"
                    className="btn-shimmer group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-lime hover:bg-lime-400 text-[#090A0F] border border-[#090A0F]/20 font-bold text-sm transition-all shadow-sm whitespace-nowrap shrink-0"
                  >
                    <span>Explore Case Studies</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </MagneticWrap>

                <a
                  href="#architecture"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-surface hover:bg-subtle text-ink border border-hairline hover:border-accent text-sm font-semibold transition-all whitespace-nowrap shrink-0"
                >
                  <Layers className="w-4 h-4 text-accent" />
                  <span>View Architecture</span>
                </a>

                <a
                  href="#contact"
                  className="text-sm font-semibold text-ink-secondary hover:text-accent underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 px-1"
                >
                  Contact Me
                </a>
              </motion.div>
            </div>

            {/* Social & Utility Links */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.48 }}
              className="pt-5 border-t border-hairline flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-ink-secondary"
            >
              <a
                href={data.personal.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-accent transition-colors font-medium"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={data.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-accent transition-colors font-medium"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <button
                type="button"
                onClick={onOpenTerminal}
                className="inline-flex items-center gap-1.5 hover:text-accent transition-colors font-mono"
              >
                <Terminal className="w-4 h-4 text-accent" />
                <span>CLI Console</span>
              </button>
              <button
                type="button"
                onClick={() => copyToClipboard(data.personal.email, 'email')}
                className="inline-flex items-center gap-1.5 hover:text-accent transition-colors font-mono"
                title="Copy email address"
              >
                <Mail className="w-4 h-4" />
                <span>{data.personal.email}</span>
                {copiedField === 'email' ? (
                  <Check className="w-3.5 h-3.5 text-accent" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-ink-muted" />
                )}
              </button>
            </motion.div>
          </motion.div>

          {/* Right Column: Unbounded Free-Floating 3D Spatial Sculpture */}
          <motion.div
            style={{ scale: canvasScale }}
            initial={false}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-6 relative flex flex-col justify-between h-[390px] sm:h-[460px] lg:h-[580px]"
          >
            {/* Unbounded WebGL Stage — floats directly on page canvas */}
            <div className="relative flex-1 min-h-0 w-full overflow-hidden">
              <Hero3DCanvas activeMode={activeMode.id} />

              <div className="absolute top-2 right-2 z-10 pointer-events-none inline-flex items-center gap-1.5 text-[11px] font-mono text-ink-muted">
                <Move className="w-3.5 h-3.5 text-accent" />
                <span>Drag sculpture to rotate</span>
              </div>
            </div>

            {/* Minimal Floating Bottom Mode Strip (Zero Heavy Box Cage) */}
            <div className="relative z-10 pt-3 border-t border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-center gap-1 p-1 rounded-xl bg-surface/90 border border-hairline w-fit">
                {STUDIO_MODES.map((m, idx) => {
                  const active = idx === activeModeIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveModeIdx(idx)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-lime text-[#090A0F] font-bold border border-[#090A0F]/15'
                          : 'text-ink-secondary hover:text-ink'
                      }`}
                    >
                      {m.tab}
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.p
                  key={activeMode.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -3 }}
                  transition={{ duration: 0.16 }}
                  className="text-xs text-ink-secondary leading-snug sm:text-right max-w-xs"
                >
                  {activeMode.caption}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Hairline Milestone Ledger */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0.99, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 border-y border-hairline">
            <div className="lg:col-span-4 py-6 lg:pr-8 lg:border-r border-hairline flex flex-col justify-center space-y-1.5">
              <div className="text-xs font-mono text-accent font-semibold">
                Profile Overview
              </div>
              <h2 className="text-2xl font-display font-extrabold text-ink leading-tight">
                Verified milestones at a glance
              </h2>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Academic web applications, industry job simulations, and Anthropic certifications.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-hairline border-t lg:border-t-0 border-hairline">
              {data.personal.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-5 sm:p-6 flex flex-col justify-between hover:bg-surface/65 transition-colors"
                >
                  <div className="text-[11px] font-mono text-ink-muted mb-3">
                    0{idx + 1}
                  </div>
                  <div>
                    <div className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight tabular-nums text-ink leading-none">
                      {stat.value}
                    </div>
                    <div className="h-[2px] w-7 bg-lime mt-3 mb-2" />
                    <div className="text-xs sm:text-sm font-bold text-ink">{stat.label}</div>
                    <div className="text-[11px] text-ink-muted mt-0.5 leading-snug">{stat.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Kinetic Marquee Section Divider */}
      <div className="mt-12 border-b border-hairline bg-surface/65 overflow-hidden marquee-track">
        <motion.div style={{ x: tickerShiftA }}>
          <div className="py-3 flex w-max animate-marquee">
            {[...capabilitiesTicker, ...toolsTicker, ...capabilitiesTicker].map((item, idx) => (
              <div
                key={`cap-${idx}`}
                className="flex items-center gap-6 px-5 text-xs font-mono text-ink-secondary whitespace-nowrap"
              >
                <span className={idx % 2 === 0 ? 'font-display font-bold text-ink' : ''}>{item}</span>
                <span aria-hidden="true" className="text-accent">·</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
