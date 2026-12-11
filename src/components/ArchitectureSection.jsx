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
  GitMerge,
  Box,
  Image as ImageIcon,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { Reveal, KineticTextReveal } from './MotionPrimitives';
import abstractLayersImg from '../assets/images/project_abstract_layers_1796724326180.jpg';

const ARCHITECTURE_LAYERS = [
  {
    id: 'frontend',
    label: 'Frontend',
    shortLabel: 'Screens & Maps UI',
    icon: Monitor,
    stacks: ['all', 'swiperide', 'urbanserve'],
    tech: ['React.js', 'Tailwind CSS', 'Leaflet Maps', 'HTML5 & CSS3'],
    projects: ['SwipeRide', 'UrbanServe'],
    responsibility:
      'Everything a visitor sees and clicks—interactive dashboards, ride request cards, live route maps, and multi-filter service search pages.',
    projectDetails: {
      all: 'Builds fast, responsive screens across both projects so passengers, drivers, customers, providers, and admins each get tailored tools.',
      swiperide:
        'Powers Passenger, Driver, Admin, and shareable Guest Tracking views in React with interactive swipe cards and live Leaflet route maps.',
      urbanserve:
        'Delivers structured service listings, multi-filter search controls, photo galleries, and separate Customer/Provider/Admin portals.',
    },
    connectsTo: [
      { id: 'apis', label: 'APIs', note: 'Sends user actions such as ride requests or service bookings' },
      { id: 'realtime', label: 'Real-Time', note: 'Receives live location updates & chat messages in SwipeRide' },
    ],
    coords: { x: 13, y: 28 },
  },
  {
    id: 'apis',
    label: 'APIs',
    shortLabel: 'Request Gateway',
    icon: Workflow,
    stacks: ['all', 'swiperide', 'urbanserve'],
    tech: ['Express Routes', 'PHP Controllers', 'Structured Form Validation'],
    projects: ['SwipeRide', 'UrbanServe'],
    responsibility:
      'Acts like the organized reception desk between the screen and the server, checking incoming requests before processing them.',
    projectDetails: {
      all: 'Validates inputs cleanly and routes each user request to the right permission check and business rule.',
      swiperide:
        'Routes ride requests, Quick/Swipe/Smart match selections, skipped-driver lists, and SOS upload link requests.',
      urbanserve:
        'Handles keyword/city/rating search filters, pagination, slot booking requests, and admin reply submissions.',
    },
    connectsTo: [
      { id: 'auth', label: 'Authentication', note: 'Verifies user identity and role before allowing changes' },
      { id: 'backend', label: 'Backend', note: 'Passes validated actions to core application logic' },
    ],
    coords: { x: 38, y: 22 },
  },
  {
    id: 'auth',
    label: 'Authentication',
    shortLabel: 'Identity & Roles',
    icon: ShieldCheck,
    stacks: ['all', 'swiperide', 'urbanserve'],
    tech: ['Encrypted Passwords (Bcrypt)', 'Access Tokens (JWT)', 'Protected Sessions'],
    projects: ['SwipeRide', 'UrbanServe'],
    responsibility:
      'Protects accounts and keeps user roles strictly separated so passengers, drivers, providers, and admins only access their own controls.',
    projectDetails: {
      all: 'Uses salted password hashing and role checks so sensitive portals and actions stay protected.',
      swiperide:
        'Issues signed login tokens for Passenger, Driver, and Admin portals while keeping guest ride tracking read-only.',
      urbanserve:
        'Maintains secure server sessions and encrypted password verification across Customer, Provider, and Admin views.',
    },
    connectsTo: [
      { id: 'backend', label: 'Backend', note: 'Confirms who the user is and which role rules apply' },
    ],
    coords: { x: 38, y: 76 },
  },
  {
    id: 'backend',
    label: 'Backend',
    shortLabel: 'Core Logic Engine',
    icon: Server,
    stacks: ['all', 'swiperide', 'urbanserve'],
    tech: ['Node.js & Express', 'PHP 8', 'Role & Pricing Rules'],
    projects: ['SwipeRide', 'UrbanServe'],
    responsibility:
      'Runs the core rules behind the scenes: calculating fares, enforcing booking steps, verifying providers, and coordinating data saves.',
    projectDetails: {
      all: 'Keeps business rules consistent whether managing a real-time ride trip or a multi-step local service booking.',
      swiperide:
        'Runs Quick, Swipe, and Smart driver ranking rules, tracks driver license approvals, and coordinates chat permissions.',
      urbanserve:
        'Applies custom per-provider pricing, manages booking status transitions, and links customer inquiries with admin replies.',
    },
    connectsTo: [
      { id: 'database', label: 'Database', note: 'Reads and saves structured records' },
      { id: 'realtime', label: 'Real-Time', note: 'Pushes instant live updates to active users' },
      { id: 'storage', label: 'Storage', note: 'Generates safe cloud links for uploaded files' },
    ],
    coords: { x: 61, y: 50 },
  },
  {
    id: 'realtime',
    label: 'Real-Time',
    shortLabel: 'Live Socket Sync',
    icon: Radio,
    stacks: ['all', 'swiperide'],
    tech: ['Socket.io WebSockets', 'Live Trip Rooms', 'Instant Messaging'],
    projects: ['SwipeRide'],
    responsibility:
      'Keeps both rider and driver screens updated instantly without refreshing the page—used for ride pings, live coordinates, chat, and SOS alerts.',
    projectDetails: {
      all: 'Creates persistent two-way connections during active SwipeRide trips so updates appear within moments.',
      swiperide:
        'Broadcasts incoming ride alerts, live trip location updates, direct passenger-driver chat, and Admin SOS notifications.',
      urbanserve:
        'UrbanServe uses classic page and form workflows; live WebSocket rooms power SwipeRide.',
    },
    connectsTo: [
      { id: 'frontend', label: 'Frontend', note: 'Streams live route & status updates straight to the UI' },
    ],
    coords: { x: 86, y: 20 },
  },
  {
    id: 'database',
    label: 'Database',
    shortLabel: 'Structured Records',
    icon: Database,
    stacks: ['all', 'swiperide', 'urbanserve'],
    tech: ['MongoDB', 'MySQL (11-Table 3NF)'],
    projects: ['SwipeRide', 'UrbanServe'],
    responsibility:
      'Stores every profile, trip, booking, review, and message cleanly so records remain reliable and quick to search.',
    projectDetails: {
      all: 'Uses document storage for fast-changing ride trips and a tightly linked 11-table relational database for structured marketplace bookings.',
      swiperide:
        'MongoDB collections store users, drivers, rides (including skipped-driver lists), conversations, reports, and fare settings.',
      urbanserve:
        '11 linked MySQL tables organize users, providers, custom pricing, categories, galleries, bookings, reviews, favourites, and message replies.',
    },
    connectsTo: [
      { id: 'backend', label: 'Backend', note: 'Returns saved histories, ratings, and availability records' },
    ],
    coords: { x: 86, y: 50 },
  },
  {
    id: 'storage',
    label: 'Storage',
    shortLabel: 'Cloud & Media Vault',
    icon: HardDrive,
    stacks: ['all', 'swiperide', 'urbanserve'],
    tech: ['AWS S3 Private Bucket', 'Expiring Access Links', 'Service Galleries'],
    projects: ['SwipeRide', 'UrbanServe'],
    responsibility:
      'Safely holds larger media files like driver license proofs, SOS audio clips, and multi-photo service galleries separate from the main database.',
    projectDetails: {
      all: 'Keeps sensitive audio and photo files organized securely using scoped cloud storage and verified database references.',
      swiperide:
        'Stores driver license uploads and SOS emergency audio clips inside a private AWS S3 bucket accessed via time-limited links.',
      urbanserve:
        'Links multiple uploaded work photos to each local service listing so customers can inspect quality before booking.',
    },
    connectsTo: [
      { id: 'backend', label: 'Backend', note: 'Issues temporary upload & playback permissions safely' },
    ],
    coords: { x: 86, y: 80 },
  },
];

const FLOW_CONNECTIONS = [
  { id: 'fe-api', from: 'frontend', to: 'apis', stacks: ['all', 'swiperide', 'urbanserve'] },
  { id: 'fe-rt', from: 'frontend', to: 'realtime', stacks: ['all', 'swiperide'] },
  { id: 'api-auth', from: 'apis', to: 'auth', stacks: ['all', 'swiperide', 'urbanserve'] },
  { id: 'api-be', from: 'apis', to: 'backend', stacks: ['all', 'swiperide', 'urbanserve'] },
  { id: 'auth-be', from: 'auth', to: 'backend', stacks: ['all', 'swiperide', 'urbanserve'] },
  { id: 'be-rt', from: 'backend', to: 'realtime', stacks: ['all', 'swiperide'] },
  { id: 'be-db', from: 'backend', to: 'database', stacks: ['all', 'swiperide', 'urbanserve'] },
  { id: 'be-st', from: 'backend', to: 'storage', stacks: ['all', 'swiperide', 'urbanserve'] },
];

const STACK_LENSES = [
  { id: 'all', label: 'Full Ecosystem' },
  { id: 'swiperide', label: 'SwipeRide' },
  { id: 'urbanserve', label: 'UrbanServe' },
];

function buildSmoothCurve(x1, y1, x2, y2) {
  const dx = (x2 - x1) * 0.45;
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

export default function ArchitectureSection() {
  const [stackLens, setStackLens] = useState('all');
  const [selectedId, setSelectedId] = useState('backend');
  const [viewMode, setViewMode] = useState('flow');
  const [isExploded, setIsExploded] = useState(true);
  const prefersReduced = useReducedMotion();

  const activeLayer =
    ARCHITECTURE_LAYERS.find((layer) => layer.id === selectedId) || ARCHITECTURE_LAYERS[0];

  const isNodeInLens = (layer) => layer.stacks.includes(stackLens);
  const isEdgeInLens = (edge) => edge.stacks.includes(stackLens);
  const getLayerById = (id) => ARCHITECTURE_LAYERS.find((l) => l.id === id);

  return (
    <section
      id="architecture"
      className="py-24 scroll-mt-24 relative bg-[#090A0F] text-[#F5F5EC] border-y border-[#222531] overflow-hidden"
    >
      {/* Subtle architectural dark grid & ambient lime radial bloom */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          backgroundSize: '44px 44px',
          backgroundImage:
            'linear-gradient(to right, rgba(245, 245, 236, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(245, 245, 236, 0.045) 1px, transparent 1px)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -top-40 right-1/4 w-[520px] h-[520px] rounded-full blur-[160px] opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(201, 243, 29, 0.45) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
        {/* Editorial Header & Project Lens Selector */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-mono text-[#C9F31D] font-semibold">
              System Architecture
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-[#F5F5EC]">
              <KineticTextReveal text="How Every Layer Works Together" accentWord="Together" />
            </h2>
            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              Trace how requests travel through the seven layers powering SwipeRide and UrbanServe,
              switch into the 3D elevation stack, or inspect the isometric layer plate.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#11131A] border border-[#222531] self-start shrink-0">
            {STACK_LENSES.map((lens) => {
              const isActive = stackLens === lens.id;
              return (
                <button
                  key={lens.id}
                  type="button"
                  onClick={() => setStackLens(lens.id)}
                  className={`relative px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive ? 'text-[#090A0F] font-bold' : 'text-[#A1A1AA] hover:text-[#F5F5EC]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="arch-lens-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#C9F31D]"
                    />
                  )}
                  <span className="relative z-10">{lens.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Full-Width Obsidian Blueprint Studio */}
        <Reveal delay={60}>
          <div className="rounded-3xl bg-[#11131A]/90 border border-[#222531] p-5 sm:p-8 shadow-2xl space-y-6">
            {/* Blueprint Top Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#222531]">
              <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#090A0F] border border-[#222531]">
                <button
                  type="button"
                  onClick={() => setViewMode('flow')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                    viewMode === 'flow'
                      ? 'bg-[#C9F31D] text-[#090A0F] font-bold'
                      : 'text-[#A1A1AA] hover:text-[#F5F5EC]'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Connected Flow</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('stack')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                    viewMode === 'stack'
                      ? 'bg-[#C9F31D] text-[#090A0F] font-bold'
                      : 'text-[#A1A1AA] hover:text-[#F5F5EC]'
                  }`}
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>Elevation Stack</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('visual')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                    viewMode === 'visual'
                      ? 'bg-[#C9F31D] text-[#090A0F] font-bold'
                      : 'text-[#A1A1AA] hover:text-[#F5F5EC]'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Isometric Plate</span>
                </button>
              </div>

              {viewMode === 'stack' ? (
                <button
                  type="button"
                  onClick={() => setIsExploded((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#090A0F] hover:bg-[#161923] border border-[#222531] text-xs font-mono text-[#F5F5EC] transition-colors"
                >
                  {isExploded ? (
                    <>
                      <Minimize2 className="w-3.5 h-3.5 text-[#C9F31D]" />
                      <span>Compact Stack</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="w-3.5 h-3.5 text-[#C9F31D]" />
                      <span>Expand Stack</span>
                    </>
                  )}
                </button>
              ) : (
                <span className="text-xs font-mono text-[#71717A]">
                  Select any layer node to inspect its role &amp; connections
                </span>
              )}
            </div>

            {/* Canvas Stage */}
            {viewMode === 'flow' ? (
              <>
                <div className="hidden md:block relative w-full aspect-[1000/370] min-h-[350px] rounded-2xl bg-[#090A0F] border border-[#222531] overflow-hidden">
                  <svg
                    viewBox="0 0 1000 370"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    aria-hidden="true"
                  >
                    {FLOW_CONNECTIONS.map((edge, idx) => {
                      const fromNode = getLayerById(edge.from);
                      const toNode = getLayerById(edge.to);
                      if (!fromNode || !toNode) return null;
                      const active = isEdgeInLens(edge);
                      const touchesSelected =
                        edge.from === activeLayer.id || edge.to === activeLayer.id;
                      const x1 = fromNode.coords.x * 10;
                      const y1 = fromNode.coords.y * 3.7;
                      const x2 = toNode.coords.x * 10;
                      const y2 = toNode.coords.y * 3.7;
                      const pathD = buildSmoothCurve(x1, y1, x2, y2);

                      return (
                        <g key={edge.id} style={{ opacity: active ? 1 : 0.18 }}>
                          <path
                            d={pathD}
                            fill="none"
                            stroke={touchesSelected ? '#C9F31D' : '#262B3A'}
                            strokeWidth={touchesSelected ? '2.5' : '1.4'}
                          />
                          {active && !prefersReduced && (
                            <>
                              <path
                                d={pathD}
                                fill="none"
                                stroke="#C9F31D"
                                strokeWidth={touchesSelected ? '2.2' : '1.2'}
                                strokeDasharray="7 9"
                                className="animate-dash-flow"
                                strokeOpacity={touchesSelected ? '0.9' : '0.35'}
                              />
                              <circle
                                r={touchesSelected ? '5' : '3.4'}
                                fill="#C9F31D"
                                stroke="#090A0F"
                                strokeWidth="1.2"
                              >
                                <animateMotion
                                  dur={`${2.1 + (idx % 3) * 0.4}s`}
                                  repeatCount="indefinite"
                                  path={pathD}
                                />
                              </circle>
                            </>
                          )}
                        </g>
                      );
                    })}
                  </svg>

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
                        className={`absolute z-10 w-[166px] p-3 rounded-xl border text-left transition-all duration-200 shadow-lg ${
                          isSelected
                            ? 'bg-[#C9F31D] text-[#090A0F] border-[#C9F31D] shadow-[0_0_24px_rgba(201,243,29,0.28)] scale-[1.04]'
                            : inLens
                            ? 'bg-[#11131A] border-[#262B3A] hover:border-[#C9F31D]/60 text-[#F5F5EC]'
                            : 'bg-[#11131A]/50 border-[#222531]/60 opacity-40 hover:opacity-75 text-[#71717A]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1.5 mb-1">
                          <Icon
                            className={`w-4 h-4 ${
                              isSelected ? 'text-[#090A0F]' : 'text-[#C9F31D]'
                            }`}
                          />
                          <span
                            className={`text-[10px] font-mono ${
                              isSelected ? 'text-[#090A0F]/80 font-bold' : 'text-[#71717A]'
                            }`}
                          >
                            {inLens ? 'Active' : 'Scoped'}
                          </span>
                        </div>
                        <div className="text-xs font-display font-bold truncate">{layer.label}</div>
                        <div
                          className={`text-[10px] font-mono truncate ${
                            isSelected ? 'text-[#090A0F]/80' : 'text-[#A1A1AA]'
                          }`}
                        >
                          {layer.shortLabel}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Mobile Grid */}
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
                            ? 'bg-[#C9F31D] text-[#090A0F] border-[#C9F31D] font-semibold'
                            : inLens
                            ? 'bg-[#090A0F] border-[#222531] text-[#F5F5EC]'
                            : 'bg-[#090A0F]/50 border-[#222531] opacity-40 text-[#71717A]'
                        }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#090A0F]' : 'text-[#C9F31D]'}`} />
                        <div className="min-w-0">
                          <div className="text-xs font-display font-bold truncate">{layer.label}</div>
                          <div className={`text-[11px] font-mono truncate ${isSelected ? 'text-[#090A0F]/75' : 'text-[#A1A1AA]'}`}>
                            {layer.shortLabel}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </>
            ) : viewMode === 'stack' ? (
              <div className="relative w-full min-h-[370px] rounded-2xl bg-[#090A0F] border border-[#222531] flex items-center justify-center p-5 sm:p-8 overflow-hidden">
                <div
                  className="hidden sm:flex flex-col items-center justify-center w-full max-w-[540px]"
                  style={{ perspective: '1200px' }}
                >
                  {ARCHITECTURE_LAYERS.map((layer, index) => {
                    const Icon = layer.icon;
                    const isSelected = activeLayer.id === layer.id;
                    const inLens = isNodeInLens(layer);
                    const baseGap = isExploded ? 6 : -14;

                    return (
                      <motion.button
                        key={layer.id}
                        type="button"
                        onClick={() => setSelectedId(layer.id)}
                        animate={{
                          marginTop: index === 0 ? 0 : baseGap,
                          x: isSelected ? 22 : 0,
                          scale: isSelected ? 1.03 : 1,
                          opacity: inLens ? 1 : 0.4,
                        }}
                        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                        style={{
                          transformStyle: 'preserve-3d',
                          transform: 'rotateX(12deg) rotateY(-8deg)',
                          zIndex: isSelected ? 30 : 20 - index,
                        }}
                        className={`w-full px-5 py-3 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors shadow-sm border-b-[3px] ${
                          isSelected
                            ? 'bg-[#C9F31D] text-[#090A0F] border-[#C9F31D] border-b-[#98BA10] shadow-[0_0_24px_rgba(201,243,29,0.28)]'
                            : 'bg-[#11131A] border-[#262B3A] hover:border-[#C9F31D]/60 text-[#F5F5EC]'
                        }`}
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span className={`text-[10px] font-mono w-5 shrink-0 ${isSelected ? 'text-[#090A0F]/75 font-bold' : 'text-[#71717A]'}`}>
                            0{index + 1}
                          </span>
                          <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#090A0F]' : 'text-[#C9F31D]'}`} />
                          <div className="min-w-0 flex items-baseline gap-2.5">
                            <span className="text-sm font-display font-bold truncate">{layer.label}</span>
                            <span className={`text-[11px] font-mono truncate ${isSelected ? 'text-[#090A0F]/75' : 'text-[#A1A1AA]'}`}>
                              {layer.shortLabel}
                            </span>
                          </div>
                        </div>

                        <span className={`text-[10px] font-mono shrink-0 ${isSelected ? 'text-[#090A0F] font-bold' : 'text-[#71717A]'}`}>
                          {isSelected ? 'Selected' : layer.projects.join(' · ')}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 gap-2 w-full sm:hidden">
                  {ARCHITECTURE_LAYERS.map((layer, index) => {
                    const Icon = layer.icon;
                    const isSelected = activeLayer.id === layer.id;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        onClick={() => setSelectedId(layer.id)}
                        className={`p-3 rounded-xl border text-left flex items-center justify-between gap-2 ${
                          isSelected
                            ? 'bg-[#C9F31D] text-[#090A0F] border-[#C9F31D]'
                            : 'bg-[#11131A] border-[#222531] text-[#F5F5EC]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="text-[10px] font-mono opacity-70">0{index + 1}</span>
                          <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-[#090A0F]' : 'text-[#C9F31D]'}`} />
                          <span className="text-xs font-display font-bold truncate">{layer.label}</span>
                        </div>
                        <span className="text-[10px] font-mono truncate opacity-75">{layer.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* VIEW 3: Isometric Visual Architecture Render */
              <div className="relative w-full min-h-[370px] rounded-2xl overflow-hidden border border-[#222531] bg-[#090A0F] grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-7 relative min-h-[260px]">
                  <img
                    src={abstractLayersImg}
                    alt="Isometric layered full-stack architecture illustration"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#090A0F]/90 hidden lg:block"
                  />
                </div>
                <div className="lg:col-span-5 p-6 flex flex-col justify-center space-y-4 bg-[#090A0F]">
                  <div className="text-xs font-mono text-[#C9F31D] font-semibold">
                    7-Layer Full-Stack Structure
                  </div>
                  <h3 className="text-2xl font-display font-bold text-[#F5F5EC]">
                    Select a layer to inspect
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {ARCHITECTURE_LAYERS.map((layer) => {
                      const active = layer.id === activeLayer.id;
                      return (
                        <button
                          key={layer.id}
                          type="button"
                          onClick={() => setSelectedId(layer.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                            active
                              ? 'bg-[#C9F31D] text-[#090A0F] border-[#C9F31D] font-bold'
                              : 'bg-[#11131A] border-[#222531] text-[#A1A1AA] hover:text-[#F5F5EC]'
                          }`}
                        >
                          {layer.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Unified 3-Column Hairline Inspector */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeLayer.id}-${stackLens}`}
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
                className="pt-6 border-t border-[#222531] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:divide-x divide-[#222531]"
              >
                <div className="lg:col-span-5 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="p-2 rounded-xl bg-[#C9F31D] text-[#090A0F]">
                      <activeLayer.icon className="w-4 h-4" />
                    </span>
                    <div>
                      <div className="text-[11px] font-mono text-[#C9F31D] font-semibold">
                        Selected Layer · {activeLayer.projects.join(' · ')}
                      </div>
                      <h3 className="text-xl font-display font-extrabold text-[#F5F5EC]">
                        {activeLayer.label}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    {activeLayer.responsibility}
                  </p>
                  <div className="text-xs font-mono text-[#F5F5EC] pt-1">
                    {activeLayer.tech.join(' · ')}
                  </div>
                </div>

                <div className="lg:col-span-4 lg:pl-6 space-y-2.5">
                  <div className="text-[11px] font-mono text-[#C9F31D] font-semibold">
                    How It Works ({STACK_LENSES.find((l) => l.id === stackLens)?.label})
                  </div>
                  <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    {activeLayer.projectDetails[stackLens]}
                  </p>
                </div>

                <div className="lg:col-span-3 lg:pl-6 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#71717A]">
                      <GitMerge className="w-3.5 h-3.5 text-[#C9F31D]" />
                      <span>Connects With</span>
                    </div>
                    <div className="space-y-1.5">
                      {activeLayer.connectsTo.map((conn) => (
                        <button
                          key={conn.id}
                          type="button"
                          onClick={() => setSelectedId(conn.id)}
                          className="w-full text-left py-1.5 px-2.5 rounded-lg bg-[#090A0F] hover:border-[#C9F31D]/60 border border-[#222531] transition-colors flex items-center justify-between gap-2 text-xs"
                        >
                          <span className="font-semibold text-[#F5F5EC]">{conn.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#C9F31D] shrink-0" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const idx = ARCHITECTURE_LAYERS.findIndex((l) => l.id === activeLayer.id);
                      const next = ARCHITECTURE_LAYERS[(idx + 1) % ARCHITECTURE_LAYERS.length];
                      setSelectedId(next.id);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#C9F31D] hover:bg-[#D4F647] text-[#090A0F] text-xs font-bold transition-colors w-full"
                  >
                    <span>Next Layer</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
