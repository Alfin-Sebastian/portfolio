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
  Database,
  Radio,
  Cpu,
  Code2,
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CountUpValue, SpotlightCard, MagneticWrap } from './MotionPrimitives';

const STUDIO_PANELS = [
  {
    id: 'swiperide',
    tab: 'SwipeRide · MERN',
    badge: 'Real-Time Socket.io',
    title: 'Hybrid Ride-Matching Pipeline',
    code: `io.to(\`ride:\${rideId}\`).emit('match:update', {\n  mode: 'SMART_MATCH',\n  rejectionList: declinedDrivers,\n  sosVault: 'aws-s3://signed-url'\n});`,
    nodes: [
      { label: 'React Client', sub: 'Leaflet GPS UI' },
      { label: 'Express + Socket.io', sub: 'JWT & Rooms' },
      { label: 'MongoDB + AWS S3', sub: '8 Models + Audio' },
    ],
  },
  {
    id: 'urbanserve',
    tab: 'UrbanServe · PHP',
    badge: '11-Table 3NF MySQL',
    title: 'Relational Service Marketplace',
    code: `$stmt = $conn->prepare(\n  "SELECT s.*, ps.custom_price FROM services s\n   JOIN provider_services ps ON ps.service_id = s.id\n   WHERE s.city = ? AND s.avg_rating >= ?"\n);`,
    nodes: [
      { label: 'Multi-Role PHP UI', sub: 'Customer / Provider' },
      { label: 'MySQLi Prepared', sub: 'password_hash()' },
      { label: '11-Table 3NF DB', sub: 'Foreign Key Graph' },
    ],
  },
  {
    id: 'ai',
    tab: 'AI Workflow',
    badge: 'Claude Code Certified',
    title: 'AI-Assisted Product Velocity',
    code: `// Architecture-first iteration loop\nconst spec = defineSchema(entities, constraints);\nconst api = scaffoldEndpoints(spec, verifyJWT);\nconst ui = buildInteractivePrototype(api);`,
    nodes: [
      { label: 'System Spec', sub: '3NF / NoSQL Model' },
      { label: 'Claude Code', sub: 'Context & Refactor' },
      { label: 'Production App', sub: 'Verified Full-Stack' },
    ],
  },
];

export default function Hero({ data, onOpenTerminal }) {
  const [copiedField, setCopiedField] = useState(null);
  const [localTime, setLocalTime] = useState('');
  const [activePanelIdx, setActivePanelIdx] = useState(0);
  const [mouseParallax, setMouseParallax] = useState({ x: 0, y: 0 });
  const stageRef = useRef(null);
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

  const handleStageMouseMove = (e) => {
    if (prefersReduced) return;
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouseParallax({
      x: Math.max(-1, Math.min(1, nx)),
      y: Math.max(-1, Math.min(1, ny)),
    });
  };

  const handleStageMouseLeave = () => {
    setMouseParallax({ x: 0, y: 0 });
  };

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
      colors: ['#C9F31D', '#F5F5F0', '#2563EB'],
    });
    setTimeout(() => setCopiedField(null), 2200);
  };

  const fullName = (data.personal?.name || 'Alfin Sebastian').toUpperCase();
  const activePanel = STUDIO_PANELS[activePanelIdx];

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
    'Framer Motion',
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="top"
      ref={stageRef}
      onMouseMove={handleStageMouseMove}
      onMouseLeave={handleStageMouseLeave}
      className="relative pt-28 sm:pt-36 pb-10 overflow-hidden"
    >
      {/* Subtle Radial Studio Lighting */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full blur-[130px] opacity-25"
          style={{ background: 'radial-gradient(circle, rgba(201, 243, 29, 0.22) 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-1/3 -right-24 w-[420px] h-[420px] rounded-full blur-[140px] opacity-20"
          style={{ background: 'radial-gradient(circle, rgba(245, 245, 240, 0.14) 0%, transparent 70%)' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Expressive Typographic Hierarchy */}
          <motion.div
            variants={prefersReduced ? undefined : containerVariants}
            initial={prefersReduced ? false : 'hidden'}
            animate="visible"
            className="lg:col-span-6 flex flex-col justify-between py-2 space-y-8"
          >
            <div className="space-y-6">
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-ink-secondary"
              >
                <span className="text-accent font-semibold">
                  {data.personal?.availability || 'Available for Full-Stack Roles'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{data.personal?.location || 'Kottayam, Kerala, India'}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-ink-muted">IST {localTime || '10:30 AM'}</span>
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-3">
                <h1 className="font-display font-extrabold tracking-tight leading-[0.96] text-ink text-4xl sm:text-6xl xl:text-[4.25rem]">
                  {fullName}
                </h1>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-display font-bold text-xl sm:text-2xl text-accent">
                    AI-Native Web Developer
                  </span>
                  <span className="text-ink-muted hidden sm:inline">/</span>
                  <span className="text-xs sm:text-sm font-mono text-ink-secondary">
                    MERN · PHP &amp; MySQL · AI Workflows
                  </span>
                </div>
              </motion.div>

              <motion.p
                variants={itemVariants}
                className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-xl"
              >
                &ldquo;Building interactive digital experiences through full-stack engineering and AI-assisted development.&rdquo;
              </motion.p>

              {/* Primary & Secondary Actions */}
              <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3 pt-1">
                <MagneticWrap strength={0.22}>
                  <a
                    href="#projects"
                    className="btn-shimmer group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-accent hover:bg-lime-400 text-accent-ink font-bold text-sm transition-all shadow-lg whitespace-nowrap shrink-0"
                  >
                    <span>Explore Projects</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </MagneticWrap>

                <MagneticWrap strength={0.18}>
                  <a
                    href="#architecture"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-surface hover:bg-subtle text-ink border border-hairline hover:border-accent/50 text-sm font-medium transition-all whitespace-nowrap shrink-0"
                  >
                    <Layers className="w-4 h-4 text-accent" />
                    <span>View Architecture</span>
                  </a>
                </MagneticWrap>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-transparent hover:bg-surface text-ink-secondary hover:text-ink border border-hairline text-sm font-medium transition-all whitespace-nowrap shrink-0"
                >
                  <span>Contact Me</span>
                </a>
              </motion.div>
            </div>

            {/* Social & Utility Links */}
            <motion.div
              variants={itemVariants}
              className="pt-6 border-t border-hairline flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm text-ink-secondary"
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
                <span>$ openCLI()</span>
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

          {/* Right Column: Original 3D-Perspective Engineering Studio Composition */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div
              className="relative w-full min-h-[420px] sm:min-h-[470px] rounded-2xl border border-hairline bg-surface overflow-hidden p-5 sm:p-6 flex flex-col justify-between shadow-2xl"
              style={{
                transform: prefersReduced
                  ? undefined
                  : `perspective(1200px) rotateY(${(mouseParallax.x * 2.5).toFixed(2)}deg) rotateX(${(-mouseParallax.y * 2.2).toFixed(2)}deg)`,
                transition: 'transform 0.2s ease-out',
              }}
            >
              {/* Subtle Isometric SVG Geometry & Connected Nodes Backdrop */}
              <svg
                viewBox="0 0 560 400"
                className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="limeEdge" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C9F31D" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#C9F31D" stopOpacity="0.05" />
                  </linearGradient>
                </defs>

                {/* Abstract 3D-inspired Isometric Wireframe Prism */}
                <g
                  style={{
                    transform: `translate3d(${(mouseParallax.x * -10).toFixed(1)}px, ${(mouseParallax.y * -10).toFixed(1)}px, 0)`,
                    transition: 'transform 0.25s ease-out',
                  }}
                >
                  <polygon
                    points="430,36 515,82 515,176 430,222 345,176 345,82"
                    fill="rgba(201, 243, 29, 0.03)"
                    stroke="url(#limeEdge)"
                    strokeWidth="1.25"
                  />
                  <polyline
                    points="345,82 430,128 515,82"
                    fill="none"
                    stroke="rgba(201, 243, 29, 0.32)"
                    strokeWidth="1"
                  />
                  <line
                    x1="430"
                    y1="128"
                    x2="430"
                    y2="222"
                    stroke="rgba(201, 243, 29, 0.32)"
                    strokeWidth="1"
                  />
                  <circle cx="430" cy="128" r="4" fill="#C9F31D" />
                  <circle cx="430" cy="128" r="14" fill="none" stroke="#C9F31D" strokeOpacity="0.4" className="animate-ring-ripple" />
                </g>

                {/* Animated Data Flow Arcs connecting Studio Nodes */}
                <path
                  d="M 85 280 C 175 215, 290 220, 445 140"
                  fill="none"
                  stroke="#C9F31D"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                  className="animate-dash-flow"
                />
                <path
                  d="M 110 340 C 230 315, 340 310, 465 265"
                  fill="none"
                  stroke="#A1A1AA"
                  strokeOpacity="0.28"
                  strokeWidth="1.25"
                  strokeDasharray="5 5"
                  className="animate-dash-flow"
                />
              </svg>

              {/* Top Interactive Panel Switcher */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1 p-1 rounded-xl bg-canvas/90 border border-hairline">
                  {STUDIO_PANELS.map((panel, idx) => {
                    const isActive = idx === activePanelIdx;
                    return (
                      <button
                        key={panel.id}
                        type="button"
                        onClick={() => setActivePanelIdx(idx)}
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition-colors whitespace-nowrap ${
                          isActive
                            ? 'bg-accent text-accent-ink font-bold'
                            : 'text-ink-secondary hover:text-ink'
                        }`}
                      >
                        {panel.tab}
                      </button>
                    );
                  })}
                </div>
                <span className="text-[11px] font-mono text-ink-muted">
                  {activePanel.badge}
                </span>
              </div>

              {/* Middle Floating Application Interface + Animated Code Fragment */}
              <div
                className="relative z-10 my-5 space-y-4"
                style={{
                  transform: prefersReduced
                    ? undefined
                    : `translate3d(${(mouseParallax.x * 8).toFixed(1)}px, ${(mouseParallax.y * 8).toFixed(1)}px, 0)`,
                  transition: 'transform 0.25s ease-out',
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePanel.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-4"
                  >
                    {/* Animated Code Fragment Card */}
                    <div className="rounded-xl bg-canvas/95 border border-hairline p-4 shadow-xl">
                      <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-hairline text-[11px] font-mono text-ink-muted">
                        <span className="flex items-center gap-2 text-ink">
                          <Code2 className="w-3.5 h-3.5 text-accent" />
                          <span>{activePanel.title}</span>
                        </span>
                        <span className="text-accent">0{activePanelIdx + 1} / 03</span>
                      </div>
                      <pre className="text-[11px] sm:text-xs font-mono text-ink-secondary leading-relaxed overflow-x-auto">
                        <code>{activePanel.code}</code>
                      </pre>
                    </div>

                    {/* Connected System Nodes */}
                    <div className="grid grid-cols-3 gap-2.5">
                      {activePanel.nodes.map((node, nIdx) => {
                        const Icon = nIdx === 0 ? Cpu : nIdx === 1 ? Radio : Database;
                        return (
                          <div
                            key={node.label}
                            className="p-3 rounded-xl bg-canvas/85 border border-hairline hover:border-accent/45 transition-colors"
                          >
                            <div className="flex items-center justify-between mb-1.5">
                              <Icon className="w-3.5 h-3.5 text-accent" />
                              <span className="text-[10px] font-mono text-ink-muted">0{nIdx + 1}</span>
                            </div>
                            <div className="text-xs font-semibold text-ink truncate">{node.label}</div>
                            <div className="text-[10px] font-mono text-ink-muted truncate mt-0.5">{node.sub}</div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Studio Footer Strip */}
              <div className="relative z-10 pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-ink-muted">
                <span>BCA 2026 · MG University</span>
                <button
                  type="button"
                  onClick={onOpenTerminal}
                  className="text-accent hover:underline font-semibold"
                >
                  $ inspectProfile()
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Factual KPI Strip */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-hairline rounded-2xl bg-surface divide-y lg:divide-y-0 lg:divide-x divide-hairline overflow-hidden"
        >
          {data.personal.stats.map((stat, idx) => (
            <SpotlightCard key={idx} className="p-6 flex items-center justify-between gap-4 hover:bg-subtle/40 transition-colors">
              <div className="relative z-10">
                <div className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight tabular-nums text-accent">
                  <CountUpValue value={stat.value} />
                </div>
                <div className="text-sm font-semibold text-ink mt-2">{stat.label}</div>
                <div className="text-xs text-ink-muted mt-0.5">{stat.detail}</div>
              </div>
            </SpotlightCard>
          ))}
        </motion.div>
      </div>

      {/* Dual Counter-Scrolling Kinetic Marquee Ribbon */}
      <div className="mt-14 border-y border-hairline bg-surface/75 overflow-hidden marquee-track">
        <div className="py-3 flex w-max animate-marquee border-b border-hairline/60">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-6 px-4 text-xs font-mono text-ink whitespace-nowrap font-medium">
              <span>{item}</span>
              <span aria-hidden="true" className="text-accent">◆</span>
            </div>
          ))}
        </div>
        <div className="py-2.5 flex w-max animate-marquee-reverse bg-subtle/40">
          {[...stackMarqueeItems, ...stackMarqueeItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-6 px-4 text-[11px] font-mono text-ink-muted whitespace-nowrap">
              <span>{item}</span>
              <span aria-hidden="true" className="text-accent/60">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
