import React, { useState, useEffect, useRef } from 'react';
import {
  Copy,
  Check,
  Terminal,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Code2,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CountUpValue, SpotlightCard, MagneticWrap } from './MotionPrimitives';
import heroStudioImg from '../assets/images/hero_workspace_clean_1796724570235.jpg';
import abstractLayersImg from '../assets/images/project_abstract_layers_1796724326180.jpg';

const KINETIC_ROLES = [
  'Real-Time Socket.io Systems',
  '3NF MySQL Marketplaces',
  'AI-Native Rapid Prototypes',
  'Interactive MERN Web Apps',
];

export default function Hero({ data, onOpenTerminal }) {
  const [copiedField, setCopiedField] = useState(null);
  const [localTime, setLocalTime] = useState('');
  const [imgError, setImgError] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);

  const heroSectionRef = useRef(null);
  const bgOrbsRef = useRef(null);
  const copyColRef = useRef(null);
  const imgLayerRef = useRef(null);
  const orbitLayerRef = useRef(null);
  const floatingCardRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const finePointer =
      window.matchMedia && window.matchMedia('(pointer: fine)').matches;

    let targetMouseX = 0;
    let targetMouseY = 0;
    let currMouseX = 0;
    let currMouseY = 0;
    let rafId = null;

    const applyParallax = () => {
      const scrollY = window.scrollY || 0;
      const heroHeight = heroSectionRef.current?.offsetHeight || 760;
      const scrollProgress = Math.min(Math.max(scrollY / heroHeight, 0), 1.35);
      const sy = scrollProgress * heroHeight;

      currMouseX += (targetMouseX - currMouseX) * 0.08;
      currMouseY += (targetMouseY - currMouseY) * 0.08;

      if (bgOrbsRef.current) {
        bgOrbsRef.current.style.transform = `translate3d(${(currMouseX * -18).toFixed(1)}px, ${(sy * 0.22 + currMouseY * -14).toFixed(1)}px, 0)`;
      }

      if (copyColRef.current) {
        const copyOffset = Math.min(sy * 0.05, 36);
        const copyOpacity = Math.max(1 - scrollProgress * 0.24, 0.72);
        copyColRef.current.style.transform = `translate3d(0, ${copyOffset.toFixed(1)}px, 0)`;
        copyColRef.current.style.opacity = copyOpacity.toFixed(3);
      }

      if (imgLayerRef.current) {
        const imgY = Math.min(sy * 0.11, 56) + currMouseY * -10;
        const imgX = currMouseX * -10;
        imgLayerRef.current.style.transform = `translate3d(${imgX.toFixed(1)}px, ${imgY.toFixed(1)}px, 0)`;
      }

      if (orbitLayerRef.current) {
        const orbitY = -Math.min(sy * 0.08, 44) + currMouseY * 14;
        const orbitX = currMouseX * 14;
        orbitLayerRef.current.style.transform = `translate3d(${orbitX.toFixed(1)}px, ${orbitY.toFixed(1)}px, 0)`;
      }

      if (floatingCardRef.current) {
        const cardY = -Math.min(sy * 0.14, 72) + currMouseY * 22;
        const cardX = currMouseX * 22;
        floatingCardRef.current.style.transform = `translate3d(${cardX.toFixed(1)}px, ${cardY.toFixed(1)}px, 0)`;
      }

      const settled =
        Math.abs(targetMouseX - currMouseX) < 0.002 &&
        Math.abs(targetMouseY - currMouseY) < 0.002;

      if (!settled) {
        rafId = requestAnimationFrame(applyParallax);
      } else {
        rafId = null;
      }
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(applyParallax);
      }
    };

    const onMouseMove = (e) => {
      if (!finePointer) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetMouseX = Math.max(-1, Math.min(1, nx));
      targetMouseY = Math.max(-1, Math.min(1, ny));
      schedule();
    };

    const onMouseLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
      schedule();
    };

    applyParallax();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onMouseLeave);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('mousemove', onMouseMove);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % KINETIC_ROLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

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
      colors: ['#2563EB', '#F59E0B', '#10B981'],
    });
    setTimeout(() => setCopiedField(null), 2200);
  };

  const fullName = data.personal?.name || 'Alfin Sebastian';
  const nameParts = fullName.split(' ');
  const firstName = nameParts[0] || 'Alfin';
  const lastName = nameParts.slice(1).join(' ') || 'Sebastian';

  const marqueeItems = [
    'Full-Stack Web Engineering',
    'MERN & Socket.io Systems',
    '3NF MySQL & PHP Architecture',
    'AI-Assisted Rapid Prototyping',
    'Anthropic Claude Certified',
    'EF SET C2 Proficient',
  ];

  const stackMarqueeItems = [
    'React.js',
    'Node.js + Express',
    'Socket.io WebSockets',
    'MongoDB Atlas',
    'PHP 8 + MySQL 3NF',
    'AWS S3 Private Buckets',
    'Leaflet.js GPS',
    'Tailwind CSS',
  ];

  const kpiRings = [90, 86, 95, 100];

  return (
    <section ref={heroSectionRef} id="top" className="relative pt-28 sm:pt-32 pb-10 overflow-hidden">
      {/* Parallax Ambient Depth Backdrop */}
      <div
        ref={bgOrbsRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden will-change-transform"
      >
        <div
          className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-3xl opacity-45 dark:opacity-35"
          style={{
            background: 'radial-gradient(circle, rgba(37, 99, 235, 0.22) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute top-24 -right-24 w-[380px] h-[380px] rounded-full blur-3xl opacity-45 dark:opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(245, 158, 11, 0.2) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Kinetic Typographic Hierarchy */}
          <div ref={copyColRef} className="lg:col-span-6 flex flex-col justify-between py-2 space-y-8 will-change-transform">
            <div className="space-y-6">
              <div
                className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-ink-muted animate-hero-enter"
                style={{ animationDelay: '40ms' }}
              >
                <span className="text-cobalt-600 dark:text-cobalt-500 font-semibold">
                  {data.personal?.availability || 'Available for Full-Stack Roles'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{data.personal?.location || 'Kottayam, Kerala'}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">IST {localTime || '10:30 AM'}</span>
              </div>

              <div
                className="space-y-4 animate-hero-enter"
                style={{ animationDelay: '120ms' }}
              >
                <h1 className="font-display font-extrabold tracking-tight leading-[1.02] text-ink text-4xl sm:text-6xl lg:text-[4.15rem]">
                  {firstName}{' '}
                  <span className="font-serif italic font-semibold text-cobalt-600 dark:text-cobalt-500">
                    {lastName}
                  </span>
                </h1>

                <div className="space-y-1.5">
                  <div className="text-sm font-mono text-ink-muted">
                    {data.personal?.title || 'AI-Native Full-Stack Developer'} crafting
                  </div>
                  <div className="h-9 sm:h-11 overflow-hidden relative">
                    <div
                      key={roleIndex}
                      className="font-display font-bold text-2xl sm:text-3xl text-cobalt-600 dark:text-cobalt-500 animate-kinetic-word whitespace-nowrap"
                    >
                      {KINETIC_ROLES[roleIndex]}
                    </div>
                  </div>
                </div>
              </div>

              <p
                className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-lg animate-hero-enter"
                style={{ animationDelay: '200ms' }}
              >
                {data.personal?.tagline ||
                  'Rapidly turning bold concepts into interactive web applications across MERN, PHP/MySQL, and modern AI workflows.'}
              </p>

              <div
                className="flex flex-wrap items-center gap-3 pt-1 animate-hero-enter"
                style={{ animationDelay: '280ms' }}
              >
                <MagneticWrap strength={0.26}>
                  <a
                    href="#deep-dive"
                    className="btn-shimmer group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-cobalt-600 hover:bg-cobalt-700 text-white font-semibold text-sm transition-all shadow-md hover:shadow-xl whitespace-nowrap shrink-0"
                  >
                    <span>Launch Interactive Labs</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </MagneticWrap>

                <MagneticWrap strength={0.2}>
                  <button
                    type="button"
                    onClick={onOpenTerminal}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-surface hover:bg-subtle text-ink border border-hairline text-sm font-medium transition-all whitespace-nowrap shrink-0 group"
                  >
                    <Terminal className="w-4 h-4 text-cobalt-600 dark:text-cobalt-500 transition-transform group-hover:rotate-12" />
                    <span>Console</span>
                  </button>
                </MagneticWrap>
              </div>
            </div>

            <div
              className="pt-6 border-t border-hairline flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-secondary animate-hero-enter"
              style={{ animationDelay: '340ms' }}
            >
              <a
                href={data.personal.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-cobalt-600 dark:hover:text-cobalt-500 transition-colors font-medium"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={data.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-cobalt-600 dark:hover:text-cobalt-500 transition-colors font-medium"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <button
                type="button"
                onClick={() => copyToClipboard(data.personal.email, 'email')}
                className="inline-flex items-center gap-1.5 hover:text-cobalt-600 dark:hover:text-cobalt-500 transition-colors font-medium"
                title="Click to copy email address"
              >
                <Mail className="w-4 h-4" />
                <span>{data.personal.email}</span>
                {copiedField === 'email' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-ink-muted" />
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Multi-Layer Parallax 3D Tilt Showcase + Orbital Ring Graphic */}
          <div
            className="lg:col-span-6 flex animate-hero-enter"
            style={{ animationDelay: '180ms' }}
          >
            <SpotlightCard
              tilt
              className="aurora-card relative w-full min-h-[380px] sm:min-h-[450px] lg:h-full rounded-2xl overflow-hidden border border-hairline bg-surface shadow-xl group"
            >
              {/* Deep Parallax Image Window */}
              <div ref={imgLayerRef} className="absolute inset-0 w-full h-full will-change-transform">
                {!imgError ? (
                  <img
                    src={heroStudioImg}
                    alt="Sunlit full-stack software developer desk with monitor and mechanical keyboard"
                    referrerPolicy="no-referrer"
                    loading="eager"
                    decoding="async"
                    fetchpriority="high"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover scale-[1.14] transition-transform duration-700 ease-out group-hover:scale-[1.18]"
                  />
                ) : (
                  <div className="w-full h-full min-h-[380px] studio-grid-bg flex flex-col items-center justify-center p-8 text-center bg-subtle">
                    <Code2 className="w-12 h-12 text-cobalt-600 mb-3" />
                    <p className="font-display font-bold text-xl text-ink">Alfin Sebastian Studio</p>
                    <p className="text-sm text-ink-secondary mt-1">MERN Stack · PHP/MySQL · AI Workflows</p>
                  </div>
                )}
              </div>

              {/* Parallax Layer: Interactive Floating Tech Orbit (Pauses on Hover) */}
              <div
                ref={orbitLayerRef}
                className="orbit-stage hidden sm:flex items-center justify-center absolute top-5 left-5 w-28 h-28 rounded-full bg-black/45 backdrop-blur-md border border-white/20 z-10 cursor-default shadow-xl will-change-transform"
                title="Hover to pause stack orbit"
              >
                <div className="absolute inset-2 rounded-full border border-dashed border-sky-400/45" />
                <div className="w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.9)]" />
                <div className="orbit-spin absolute inset-0">
                  {[
                    { label: 'React', pos: 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2' },
                    { label: 'Node', pos: 'right-0 top-1/2 translate-x-1/2 -translate-y-1/2' },
                    { label: 'PHP', pos: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2' },
                    { label: 'S3', pos: 'left-0 top-1/2 -translate-x-1/2 -translate-y-1/2' },
                  ].map((node) => (
                    <div key={node.label} className={`absolute ${node.pos}`}>
                      <span className="orbit-counter-spin flex items-center justify-center w-8 h-8 rounded-full bg-slate-950/90 border border-white/30 text-[9px] font-mono font-bold text-white shadow-md">
                        {node.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Foreground Parallax Layer: Floating Isometric Architecture Card (Top Right) */}
              <div
                ref={floatingCardRef}
                className="hidden sm:block absolute top-5 right-5 w-44 z-10 will-change-transform"
              >
                <div className="rounded-xl overflow-hidden border border-white/50 shadow-2xl bg-surface/95 backdrop-blur-sm animate-float-slow transition-transform duration-300 group-hover:scale-[1.05]">
                  <img
                    src={abstractLayersImg}
                    alt="Modular full-stack glass architecture"
                    referrerPolicy="no-referrer"
                    decoding="async"
                    className="w-full h-24 object-cover"
                  />
                  <div className="px-2.5 py-1.5 text-[10px] font-mono text-ink bg-surface flex items-center justify-between">
                    <span>MERN · PHP · S3</span>
                    <span className="text-cobalt-600 dark:text-cobalt-500 font-bold">2026</span>
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white z-10">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-amber-400">
                    BCA 2026 · {data.personal?.location || 'Kerala, India'}
                  </div>
                  <div className="font-display font-bold text-lg sm:text-xl leading-snug">
                    {data.personal?.subtitle || 'MERN Stack · PHP/MySQL · Claude AI'}
                  </div>
                </div>
                <MagneticWrap strength={0.22}>
                  <button
                    type="button"
                    onClick={onOpenTerminal}
                    className="btn-shimmer inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-xs font-mono text-white transition-all whitespace-nowrap shrink-0 self-start sm:self-auto"
                  >
                    <span>$ inspectProfile()</span>
                  </button>
                </MagneticWrap>
              </div>
            </SpotlightCard>
          </div>
        </div>

        {/* Full-Width 4-Column Animated Visual KPI Strip */}
        <div
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-hairline rounded-2xl bg-surface divide-y lg:divide-y-0 lg:divide-x divide-hairline overflow-hidden animate-hero-enter"
          style={{ animationDelay: '360ms' }}
        >
          {data.personal.stats.map((stat, idx) => {
            const pct = kpiRings[idx % kpiRings.length];
            const radius = 18;
            const circumference = 2 * Math.PI * radius;
            const offset = mounted
              ? circumference - (pct / 100) * circumference
              : circumference;

            return (
              <SpotlightCard key={idx} className="p-6 flex items-center justify-between gap-4 hover:bg-subtle/40 transition-colors">
                <div className="relative z-10">
                  <div className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight tabular-nums text-cobalt-600 dark:text-cobalt-500">
                    <CountUpValue value={stat.value} />
                  </div>
                  <div className="text-sm font-semibold text-ink mt-2">{stat.label}</div>
                  <div className="text-xs text-ink-muted mt-0.5">{stat.detail}</div>
                </div>

                <svg width="46" height="46" viewBox="0 0 46 46" className="shrink-0 hidden sm:block relative z-10" aria-hidden="true">
                  <circle
                    cx="23"
                    cy="23"
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    className="text-subtle"
                    strokeWidth="4"
                  />
                  <circle
                    cx="23"
                    cy="23"
                    r={radius}
                    fill="none"
                    stroke={idx % 2 === 0 ? '#2563EB' : '#F59E0B'}
                    strokeWidth="4"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    transform="rotate(-90 23 23)"
                    style={{
                      transition: `stroke-dashoffset 1s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 120}ms`,
                    }}
                  />
                </svg>
              </SpotlightCard>
            );
          })}
        </div>
      </div>

      {/* Dual Counter-Scrolling Kinetic Marquee Ribbon */}
      <div className="mt-14 border-y border-hairline bg-surface/75 overflow-hidden marquee-track">
        <div className="py-3 flex w-max animate-marquee border-b border-hairline/60">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-6 px-4 text-xs font-mono text-ink whitespace-nowrap font-medium">
              <span>{item}</span>
              <span aria-hidden="true" className="text-cobalt-600 dark:text-cobalt-500">◆</span>
            </div>
          ))}
        </div>
        <div className="py-2.5 flex w-max animate-marquee-reverse bg-subtle/40">
          {[...stackMarqueeItems, ...stackMarqueeItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-6 px-4 text-[11px] font-mono text-ink-muted whitespace-nowrap">
              <span>{item}</span>
              <span aria-hidden="true" className="text-amber-500">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
