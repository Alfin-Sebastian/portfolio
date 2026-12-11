import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Monitor,
  Server,
  Database,
  ShieldCheck,
  Workflow,
  Radio,
  HardDrive,
  ArrowRight,
  Layers,
  Code2,
} from 'lucide-react';
import { Reveal, SpotlightCard } from './MotionPrimitives';

const ARCHITECTURE_LAYERS = [
  {
    id: 'frontend',
    label: 'Frontend',
    shortLabel: 'React / Blade & CSS UI',
    icon: Monitor,
    stacks: ['all', 'swiperide', 'urbanserve'],
    tech: ['React.js', 'Tailwind CSS', 'Leaflet.js', 'Framer Motion', 'HTML5 / CSS3'],
    summary: 'Component-driven client views, state machines, and responsive interactive maps.',
    purpose: {
      all: 'Builds responsive multi-role interfaces across both MERN SPAs and server-rendered PHP views, handling interactive ride matching, live GPS plots, and accessible multi-filter directories.',
      swiperide: 'React SPA with role-guarded dashboards for Passenger, Driver, and Admin, swipe card gesture controls, Leaflet.js route rendering, and public /tracking/:rideId view.',
      urbanserve: 'Structured HTML5, CSS3, and modular JavaScript powering customer discovery filters (services.php), multi-image galleries (service_detail.php), and role portals.',
    },
    contract: 'Client State <-> REST JSON & Socket Events',
    snippet: `// React + Leaflet live coordinate sync\nsocket.on('driver:location', ({ lat, lng }) => setMarker([lat, lng]));`,
    coords: { x: 14, y: 24 },
  },
  {
    id: 'apis',
    label: 'APIs',
    shortLabel: 'REST Endpoints & Routes',
    icon: Workflow,
    stacks: ['all', 'swiperide', 'urbanserve'],
    tech: ['Express REST API', 'PHP Route Handlers', 'MySQLi Prepared Queries'],
    summary: 'Structured request validation, matching mode routing, and search pagination endpoints.',
    purpose: {
      all: 'Exposes clean resource contracts separating client requests from business rules, enforcing input validation and deterministic status transitions.',
      swiperide: 'Express.js controllers for ride creation, Quick/Swipe/Smart matching selection, rejectionList filtering, fare computation via SystemSettings, and SOS upload signing.',
      urbanserve: 'PHP endpoint controllers handling multi-parameter service discovery (keyword, category, city, min rating), pagination, booking creation, and threaded message replies.',
    },
    contract: 'HTTPS / JSON & Form Endpoints',
    snippet: `router.post('/api/rides/:id/respond', verifyJWT, handleDriverDecision);`,
    coords: { x: 40, y: 18 },
  },
  {
    id: 'auth',
    label: 'Authentication',
    shortLabel: 'JWT / Sessions & Bcrypt',
    icon: ShieldCheck,
    stacks: ['all', 'swiperide', 'urbanserve'],
    tech: ['JWT Bearer Tokens', 'Bcrypt.js', 'PHP Sessions', 'password_hash()'],
    summary: 'Role-based access boundaries for Customers, Passengers, Drivers, Providers, and Admins.',
    purpose: {
      all: 'Enforces strict role isolation and salted credential hashing across both stateless token APIs and stateful PHP portals.',
      swiperide: 'Stateless JWT signing paired with Bcrypt.js password verification and Express role-guard middleware for Passenger, Driver, and Admin routes.',
      urbanserve: 'Server-side PHP session guards combined with native password_hash() / password_verify() across Customer, Provider, and Admin portals.',
    },
    contract: 'Bearer Token / Session Guard Middleware',
    snippet: `const token = jwt.sign({ id: user._id, role: user.role }, SECRET);`,
    coords: { x: 40, y: 78 },
  },
  {
    id: 'backend',
    label: 'Backend',
    shortLabel: 'Node + Express / PHP 8',
    icon: Server,
    stacks: ['all', 'swiperide', 'urbanserve'],
    tech: ['Node.js', 'Express.js', 'PHP 8', 'MVC / Service Logic'],
    summary: 'Core orchestration layer coordinating matching logic, bookings, and verification rules.',
    purpose: {
      all: 'Coordinates domain workflows—computing fares, validating ride/booking state machines, enforcing permissions, and bridging databases with real-time or storage layers.',
      swiperide: 'Node.js + Express runtime orchestrating hybrid ride matching, driver license verification state, ChatRequests permissions, and Admin moderation.',
      urbanserve: 'PHP 8 application layer coordinating provider pricing overrides (provider_services), booking lifecycle transitions, favourites, and admin contact replies.',
    },
    contract: 'Controller -> Service -> Data Model',
    snippet: `if (mode === 'smart') return rankDrivers({ ratingWeight: 0.45, distanceWeight: 0.55 });`,
    coords: { x: 56, y: 48 },
  },
  {
    id: 'realtime',
    label: 'Real-Time',
    shortLabel: 'Socket.io WebSockets',
    icon: Radio,
    stacks: ['all', 'swiperide'],
    tech: ['Socket.io', 'Room Channels', 'Bidirectional Events'],
    summary: 'Room-scoped live ride pings, GPS coordinate streaming, P2P chat, and SOS alerts.',
    purpose: {
      all: 'Eliminates polling overhead during active sessions by broadcasting room-scoped updates over persistent WebSocket connections.',
      swiperide: 'Connects Passenger, Driver, and Admin SOS consoles via Socket.io rooms for instant ride pings, currentLocation updates, peer-to-peer Messages, and SOS dispatches.',
      urbanserve: 'UrbanServe operates over request-response PHP views; real-time WebSocket rooms are scoped to SwipeRide in this dual-stack ecosystem.',
    },
    contract: 'WebSocket Room: ride:{rideId}',
    snippet: `io.to(\`ride:\${rideId}\`).emit('ride:status', { status: 'IN_PROGRESS' });`,
    coords: { x: 84, y: 20 },
  },
  {
    id: 'database',
    label: 'Database',
    shortLabel: 'MongoDB & 3NF MySQL',
    icon: Database,
    stacks: ['all', 'swiperide', 'urbanserve'],
    tech: ['MongoDB + Mongoose', 'MySQL (11-Table 3NF)', 'MySQLi'],
    summary: 'Document schemas for real-time mobility paired with 3NF relational integrity for marketplaces.',
    purpose: {
      all: 'Selects the right data model per problem: flexible Mongoose documents for live mobility state, and 3NF relational tables for structured marketplace commerce.',
      swiperide: 'MongoDB collections (Users, Drivers, Rides, Conversations, ChatRequests, Messages, Reports, SystemSettings) storing nested timestamps and rejectionList ObjectIds.',
      urbanserve: '11-table 3NF MySQL schema enforcing foreign keys across users, providers, provider_services, service_categories, services, service_images, bookings, reviews, favourites, contact_messages, and message_replies.',
    },
    contract: 'Mongoose ODM / Prepared SQL Joins',
    snippet: `await Ride.updateOne({ _id }, { $addToSet: { rejectionList: driverId } });`,
    coords: { x: 84, y: 52 },
  },
  {
    id: 'storage',
    label: 'Storage',
    shortLabel: 'AWS S3 & Media Assets',
    icon: HardDrive,
    stacks: ['all', 'swiperide', 'urbanserve'],
    tech: ['AWS S3 Private Bucket', 'IAM Pre-Signed URLs', 'Multi-Image Galleries'],
    summary: 'Private encrypted object storage for SOS recordings/licenses and relational gallery paths.',
    purpose: {
      all: 'Keeps binary media decoupled from primary databases using scoped pre-signed upload URLs and normalized asset reference tables.',
      swiperide: 'Private AWS S3 bucket using IAM-scoped pre-signed URLs to store driver license verification documents and SOS emergency audio clips.',
      urbanserve: 'Stores service gallery image paths in the normalized service_images table linked by foreign key to services.',
    },
    contract: 'Pre-Signed PUT/GET URLs (TTL)',
    snippet: `const uploadUrl = await getSignedUrl(s3Client, putCmd, { expiresIn: 120 });`,
    coords: { x: 84, y: 82 },
  },
];

const FLOW_CONNECTIONS = [
  { id: 'fe-api', from: 'frontend', to: 'apis', label: 'HTTP Request', stacks: ['all', 'swiperide', 'urbanserve'] },
  { id: 'fe-rt', from: 'frontend', to: 'realtime', label: 'WS Stream', stacks: ['all', 'swiperide'] },
  { id: 'api-auth', from: 'apis', to: 'auth', label: 'Verify Role', stacks: ['all', 'swiperide', 'urbanserve'] },
  { id: 'api-be', from: 'apis', to: 'backend', label: 'Dispatch', stacks: ['all', 'swiperide', 'urbanserve'] },
  { id: 'auth-be', from: 'auth', to: 'backend', label: 'User Context', stacks: ['all', 'swiperide', 'urbanserve'] },
  { id: 'be-rt', from: 'backend', to: 'realtime', label: 'Emit Event', stacks: ['all', 'swiperide'] },
  { id: 'be-db', from: 'backend', to: 'database', label: 'Read / Write', stacks: ['all', 'swiperide', 'urbanserve'] },
  { id: 'be-st', from: 'backend', to: 'storage', label: 'Sign Asset', stacks: ['all', 'swiperide', 'urbanserve'] },
];

const STACK_LENSES = [
  { id: 'all', label: 'Full Ecosystem' },
  { id: 'swiperide', label: 'SwipeRide (MERN + Socket.io)' },
  { id: 'urbanserve', label: 'UrbanServe (PHP + 3NF MySQL)' },
];

export default function ArchitectureSection() {
  const [stackLens, setStackLens] = useState('all');
  const [selectedId, setSelectedId] = useState('backend');
  const prefersReduced = useReducedMotion();

  const activeLayer =
    ARCHITECTURE_LAYERS.find((layer) => layer.id === selectedId) || ARCHITECTURE_LAYERS[0];

  const isNodeInLens = (layer) => layer.stacks.includes(stackLens);
  const isEdgeInLens = (edge) => edge.stacks.includes(stackLens);

  const getLayerById = (id) => ARCHITECTURE_LAYERS.find((l) => l.id === id);

  return (
    <section id="architecture" className="py-24 relative border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Editorial Header & Stack Filter */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-mono text-accent tracking-wide uppercase">
              03 · System Architecture
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
              Interactive Data Flow &amp;{' '}
              <span className="text-accent">System Layers</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Explore how client interfaces, REST routes, authentication guards, WebSocket rooms,
              databases, and object storage connect across my projects. Click any node to inspect its role.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-subtle border border-hairline self-start shrink-0">
            {STACK_LENSES.map((lens) => {
              const isActive = stackLens === lens.id;
              return (
                <button
                  key={lens.id}
                  type="button"
                  onClick={() => setStackLens(lens.id)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive ? 'text-accent-ink font-semibold' : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="arch-lens-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-accent"
                    />
                  )}
                  <span className="relative z-10">{lens.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Main Topology Stage + Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Interactive SVG & Node Map */}
          <Reveal delay={60} className="lg:col-span-7">
            <SpotlightCard className="rounded-3xl studio-card p-5 sm:p-6 h-full flex flex-col justify-between gap-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ink-muted">
                <span className="flex items-center gap-2 text-ink font-semibold">
                  <Layers className="w-4 h-4 text-accent" />
                  <span>Live Topology Canvas</span>
                </span>
                <span>Click a component node to trace flow</span>
              </div>

              {/* Desktop / Tablet Interactive Node Canvas */}
              <div className="hidden md:block relative w-full h-[380px] rounded-2xl bg-canvas border border-hairline studio-grid-bg overflow-hidden">
                {/* Animated SVG Signal Edges */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  {FLOW_CONNECTIONS.map((edge) => {
                    const fromNode = getLayerById(edge.from);
                    const toNode = getLayerById(edge.to);
                    if (!fromNode || !toNode) return null;
                    const active = isEdgeInLens(edge);
                    const touchesSelected =
                      edge.from === activeLayer.id || edge.to === activeLayer.id;

                    return (
                      <g key={edge.id} style={{ opacity: active ? 1 : 0.18 }}>
                        <line
                          x1={fromNode.coords.x}
                          y1={fromNode.coords.y}
                          x2={toNode.coords.x}
                          y2={toNode.coords.y}
                          stroke={touchesSelected ? '#C9F31D' : '#3F3F46'}
                          strokeWidth={touchesSelected ? '0.65' : '0.4'}
                          strokeOpacity={touchesSelected ? '0.9' : '0.6'}
                        />
                        {active && !prefersReduced && (
                          <line
                            x1={fromNode.coords.x}
                            y1={fromNode.coords.y}
                            x2={toNode.coords.x}
                            y2={toNode.coords.y}
                            stroke="#C9F31D"
                            strokeWidth={touchesSelected ? '0.75' : '0.45'}
                            strokeDasharray="2.5 3.5"
                            className="animate-dash-flow"
                            strokeOpacity={touchesSelected ? '1' : '0.45'}
                          />
                        )}
                      </g>
                    );
                  })}
                </svg>

                {/* Positioned Interactive Nodes */}
                {ARCHITECTURE_LAYERS.map((layer) => {
                  const Icon = layer.icon;
                  const isSelected = activeLayer.id === layer.id;
                  const inLens = isNodeInLens(layer);

                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedId(layer.id)}
                      style={{
                        left: `${layer.coords.x}%`,
                        top: `${layer.coords.y}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                      className={`absolute z-10 w-[132px] p-2.5 rounded-xl border text-left transition-all duration-200 ${
                        isSelected
                          ? 'bg-surface border-accent shadow-[0_0_24px_rgba(201,243,29,0.22)] scale-105'
                          : inLens
                          ? 'bg-surface/95 border-hairline hover:border-accent/50'
                          : 'bg-surface/40 border-hairline/50 opacity-40 hover:opacity-80'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1.5 mb-1">
                        <span
                          className={`p-1.5 rounded-lg border ${
                            isSelected
                              ? 'bg-accent text-accent-ink border-accent'
                              : 'bg-subtle text-accent border-hairline'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                        <span
                          className={`text-[9px] font-mono uppercase ${
                            isSelected ? 'text-accent font-semibold' : 'text-ink-muted'
                          }`}
                        >
                          {inLens ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      <div className="text-xs font-display font-bold text-ink truncate">
                        {layer.label}
                      </div>
                      <div className="text-[10px] font-mono text-ink-muted truncate">
                        {layer.shortLabel}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Mobile / Small Screen Connected Node List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 md:hidden">
                {ARCHITECTURE_LAYERS.map((layer) => {
                  const Icon = layer.icon;
                  const isSelected = activeLayer.id === layer.id;
                  const inLens = isNodeInLens(layer);
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedId(layer.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all flex items-center gap-3 ${
                        isSelected
                          ? 'bg-subtle border-accent'
                          : inLens
                          ? 'bg-canvas border-hairline'
                          : 'bg-canvas/50 border-hairline/50 opacity-45'
                      }`}
                    >
                      <span
                        className={`p-2 rounded-lg border shrink-0 ${
                          isSelected
                            ? 'bg-accent text-accent-ink border-accent'
                            : 'bg-subtle text-accent border-hairline'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-display font-bold text-ink truncate">
                          {layer.label}
                        </div>
                        <div className="text-[11px] font-mono text-ink-muted truncate">
                          {layer.shortLabel}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Bottom Layer Quick Selector Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-hairline text-[11px] font-mono text-ink-muted">
                <span>7 Core Architecture Layers</span>
                <span className="text-accent">
                  Selected: {activeLayer.label}
                </span>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Right: Concise Purpose & Contract Inspector */}
          <Reveal delay={110} className="lg:col-span-5">
            <SpotlightCard className="rounded-3xl studio-card p-6 sm:p-7 h-full flex flex-col justify-between gap-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeLayer.id}-${stackLens}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-5 flex-1 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="p-2.5 rounded-xl bg-accent text-accent-ink">
                          <activeLayer.icon className="w-5 h-5" />
                        </span>
                        <div>
                          <div className="text-[11px] font-mono text-accent uppercase tracking-wider">
                            Layer Inspector
                          </div>
                          <h3 className="text-2xl font-display font-extrabold text-ink">
                            {activeLayer.label}
                          </h3>
                        </div>
                      </div>
                      <span className="text-[11px] font-mono text-ink-muted">
                        {isNodeInLens(activeLayer) ? 'In Active Stack' : 'MERN Scoped'}
                      </span>
                    </div>

                    <p className="text-sm text-ink font-medium leading-relaxed">
                      {activeLayer.summary}
                    </p>

                    <div className="p-4 rounded-2xl bg-canvas border border-hairline space-y-2">
                      <div className="text-[11px] font-mono text-accent">
                        Purpose in My Projects ({STACK_LENSES.find((l) => l.id === stackLens)?.label})
                      </div>
                      <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                        {activeLayer.purpose[stackLens]}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="text-[11px] font-mono text-ink-muted uppercase tracking-wider">
                        Technologies Used
                      </div>
                      <div className="text-xs font-mono text-ink leading-relaxed">
                        {activeLayer.tech.join(' · ')}
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-canvas border border-hairline space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted">
                        <span className="flex items-center gap-1.5">
                          <Code2 className="w-3.5 h-3.5 text-accent" />
                          <span>Representative Pattern</span>
                        </span>
                        <span className="text-accent">{activeLayer.contract}</span>
                      </div>
                      <pre className="text-[11px] font-mono text-ink overflow-x-auto whitespace-pre-wrap leading-relaxed pt-1">
                        {activeLayer.snippet}
                      </pre>
                    </div>
                  </div>

                  {/* Next / Cycle Layer Footer */}
                  <div className="pt-4 border-t border-hairline flex items-center justify-between gap-3">
                    <span className="text-xs font-mono text-ink-muted">
                      Connected edges highlighted on canvas
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const idx = ARCHITECTURE_LAYERS.findIndex((l) => l.id === activeLayer.id);
                        const next = ARCHITECTURE_LAYERS[(idx + 1) % ARCHITECTURE_LAYERS.length];
                        setSelectedId(next.id);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-subtle hover:bg-hairline border border-hairline text-xs font-medium text-ink transition-colors shrink-0"
                    >
                      <span>Next Layer</span>
                      <ArrowRight className="w-3.5 h-3.5 text-accent" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
