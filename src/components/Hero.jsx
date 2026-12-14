import React, { useState, useEffect } from 'react';
import {
  Copy,
  Check,
  Terminal,
  Compass,
  FileText,
  Github,
  Linkedin,
  Mail,
  ArrowDown,
  ArrowUpRight,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { MagneticWrap } from './MotionPrimitives';
import { useExperienceMode } from '../context/ExperienceModeContext';
import heroWorkspaceImg from '../assets/images/hero_workspace_clean_1796724570235.jpg';

const EXHIBITION_SHORTCUTS = [
  { world: 'swiperide', label: 'SwipeRide · II', note: 'Ride telemetry' },
  { world: 'urbanserve', label: 'UrbanServe · III', note: '3 portals · 3NF' },
  { world: 'architecture', label: 'Stack · IV', note: '7 strata · trace' },
];

export default function Hero({ data, onOpenTerminal }) {
  const { switchMode, openWorld, setResumeOpen } = useExperienceMode();
  const [copiedField, setCopiedField] = useState(null);
  const [localTime, setLocalTime] = useState('');
  const prefersReduced = useReducedMotion();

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
      particleCount: 24,
      spread: 50,
      origin: { y: 0.75 },
      colors: ['#C9F31D', '#090A0F', '#4A600D'],
    });
    setTimeout(() => setCopiedField(null), 2200);
  };

  const fullName = data.personal?.name || 'Alfin Sebastian';
  const nameWords = fullName.split(' ');

  return (
    <section
      id="top"
      className="relative pt-24 sm:pt-28 pb-12 overflow-hidden bg-canvas"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Asymmetric Editorial Masthead */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Monumental Mixed-Case Typography & Recruiter Actions */}
          <div className="lg:col-span-7 min-w-0 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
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

              <div className="space-y-2.5">
                <h1 className="font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-ink text-[clamp(2.35rem,4.6vw,4.35rem)]">
                  {nameWords.map((word, idx) => (
                    <span
                      key={word + idx}
                      className={`block overflow-y-hidden pr-2 ${idx === 1 ? 'text-accent' : ''}`}
                    >
                      <motion.span
                        initial={prefersReduced ? false : { y: '105%' }}
                        animate={{ y: '0%' }}
                        transition={{
                          duration: 0.55,
                          delay: 0.05 + idx * 0.08,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="inline-block"
                      >
                        {word}
                      </motion.span>
                    </span>
                  ))}
                </h1>

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-1">
                  <span className="font-display font-bold text-lg sm:text-2xl text-ink">
                    {data.personal?.title || 'AI-Native Full-Stack Developer'}
                  </span>
                  <span className="text-ink-muted hidden sm:inline">·</span>
                  <span className="text-xs sm:text-sm font-mono text-ink-secondary">
                    MERN Stack · PHP &amp; MySQL · AI Workflows
                  </span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-2xl">
                {data.personal?.bio ||
                  'BCA graduate (2026) building practical, user-friendly web applications using React, Node.js, Express, MongoDB, PHP, and MySQL with AI-augmented development workflows.'}
              </p>

              {/* Focused CTA Hierarchy */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <MagneticWrap strength={0.18}>
                  <button
                    type="button"
                    onClick={() => switchMode('interactive', 'overture')}
                    className="btn-shimmer group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-lime hover:bg-lime-400 text-[#090A0F] border border-[#090A0F]/20 font-bold text-sm transition-all shadow-sm whitespace-nowrap shrink-0"
                  >
                    <Compass className="w-4 h-4" />
                    <span>Enter Director&apos;s Cut</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </MagneticWrap>

                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-surface hover:bg-subtle text-ink border border-hairline hover:border-accent text-sm font-semibold transition-all whitespace-nowrap shrink-0"
                >
                  <FileText className="w-4 h-4 text-accent" />
                  <span>View Resume</span>
                </button>

                <a
                  href="#projects"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-secondary hover:text-accent underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 px-1.5"
                >
                  <span>Selected Work</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Social & Utility Links */}
            <div className="pt-5 border-t border-hairline flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs sm:text-sm text-ink-secondary">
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
            </div>
          </div>

          {/* Right Column: Editorial Studio Frame + Exhibition Gateway */}
          <div className="lg:col-span-5 space-y-3">
            <div className="relative rounded-3xl overflow-hidden border border-hairline bg-[#090A0F] aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] shadow-sm group">
              <img
                src={heroWorkspaceImg}
                alt="Editorial workspace desk representing Alfin Sebastian's full-stack craft"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090A0F]/90 via-[#090A0F]/25 to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-[#F5F5EC]">
                <div>
                  <div className="text-[11px] font-mono text-[#C9F31D] font-semibold">
                    Simple Monograph · Recruiter Brief
                  </div>
                  <div className="font-display font-bold text-base sm:text-lg leading-snug">
                    Enter The Exhibition for 6 art-directed interactive acts
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => switchMode('interactive', 'overture')}
                  className="p-2.5 rounded-xl bg-[#C9F31D] text-[#090A0F] hover:scale-105 transition-transform shrink-0"
                  aria-label="Enter The Exhibition — Director's Cut"
                  title="Enter The Exhibition — Director's Cut"
                >
                  <Compass className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Direct Exhibition Act Quick-Jumps */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {EXHIBITION_SHORTCUTS.map((item) => (
                <button
                  key={item.world}
                  type="button"
                  onClick={() => openWorld(item.world)}
                  className="p-2.5 sm:p-3 rounded-xl bg-surface hover:bg-subtle border border-hairline hover:border-accent text-left transition-colors group"
                >
                  <div className="flex items-center justify-between gap-1 text-xs font-display font-bold text-ink">
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-accent shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <div className="text-[11px] font-mono text-ink-muted mt-0.5">
                    {item.note}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width Hairline Milestone Ledger */}
        <div className="mt-10 sm:mt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 border-y border-hairline">
            <div className="lg:col-span-4 py-5 lg:pr-8 lg:border-r border-hairline flex flex-col justify-center space-y-1">
              <div className="text-xs font-mono text-accent font-semibold">
                Profile Overview
              </div>
              <h2 className="text-xl sm:text-2xl font-display font-extrabold text-ink leading-tight">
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
                  className="p-5 flex flex-col justify-between hover:bg-surface/65 transition-colors"
                >
                  <div className="text-[11px] font-mono text-ink-muted mb-2.5">
                    0{idx + 1}
                  </div>
                  <div>
                    <div className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight tabular-nums text-ink leading-none">
                      {stat.value}
                    </div>
                    <div className="h-[2px] w-7 bg-lime mt-2.5 mb-2" />
                    <div className="text-xs sm:text-sm font-bold text-ink">{stat.label}</div>
                    <div className="text-[11px] text-ink-muted mt-0.5 leading-snug">{stat.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

