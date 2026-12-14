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
  Compass,
  GitMerge,
  ArrowRight,
} from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { useExperienceMode } from '../context/ExperienceModeContext';
import abstractLayersImg from '../assets/images/project_abstract_layers_1796724326180.jpg';

export const ARCHITECTURE_LAYERS = [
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
      { id: 'apis', label: 'APIs' },
      { id: 'realtime', label: 'Real-Time' },
    ],
  },
  {
    id: 'apis',
    label: 'APIs',
    shortLabel: 'Request Gateway',
    icon: Workflow,
    stacks: ['all', 'swiperide', 'urbanserve'],
    tech: ['Express Routes', 'PHP Controllers', 'Structured Validation'],
    projects: ['SwipeRide', 'UrbanServe'],
    responsibility:
      'Routes incoming requests from the UI to permission checks and core logic—validating fields before touching database records.',
    projectDetails: {
      all: 'Validates inputs cleanly and routes each user request to the right permission check and business rule.',
      swiperide:
        'Routes ride requests, Quick/Swipe/Smart match selections, skipped-driver lists, and SOS upload link requests.',
      urbanserve:
        'Handles keyword/city/rating search filters, pagination, slot booking requests, and admin reply submissions.',
    },
    connectsTo: [
      { id: 'auth', label: 'Authentication' },
      { id: 'backend', label: 'Backend' },
    ],
  },
  {
    id: 'auth',
    label: 'Authentication',
    shortLabel: 'Identity & Roles',
    icon: ShieldCheck,
    stacks: ['all', 'swiperide', 'urbanserve'],
    tech: ['Bcrypt Hashing', 'JWT Tokens', 'Protected Sessions'],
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
    connectsTo: [{ id: 'backend', label: 'Backend' }],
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
      { id: 'database', label: 'Database' },
      { id: 'realtime', label: 'Real-Time' },
      { id: 'storage', label: 'Storage' },
    ],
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
      'Keeps both rider and driver screens updated instantly without refreshing—used for ride pings, live coordinates, chat, and SOS alerts.',
    projectDetails: {
      all: 'Creates persistent two-way connections during active SwipeRide trips so updates appear within moments.',
      swiperide:
        'Broadcasts incoming ride alerts, live trip location updates, direct passenger-driver chat, and Admin SOS notifications.',
      urbanserve:
        'UrbanServe uses classic page and form workflows; live WebSocket rooms power SwipeRide.',
    },
    connectsTo: [{ id: 'frontend', label: 'Frontend' }],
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
      all: 'Uses document storage for fast-changing ride trips and a tightly linked 11-table relational database for marketplace bookings.',
      swiperide:
        'MongoDB collections store users, drivers, rides (including skipped-driver lists), conversations, reports, and fare settings.',
      urbanserve:
        '11 linked MySQL tables organize users, providers, custom pricing, categories, galleries, bookings, reviews, favourites, and message replies.',
    },
    connectsTo: [{ id: 'backend', label: 'Backend' }],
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
    connectsTo: [{ id: 'backend', label: 'Backend' }],
  },
];

const STACK_LENSES = [
  { id: 'all', label: 'Full Ecosystem' },
  { id: 'swiperide', label: 'SwipeRide' },
  { id: 'urbanserve', label: 'UrbanServe' },
];

export default function ArchitectureSection() {
  const { openWorld } = useExperienceMode();
  const [stackLens, setStackLens] = useState('all');
  const [selectedId, setSelectedId] = useState('backend');
  const prefersReduced = useReducedMotion();

  const activeLayer =
    ARCHITECTURE_LAYERS.find((layer) => layer.id === selectedId) || ARCHITECTURE_LAYERS[0];

  return (
    <section
      id="architecture"
      className="py-16 sm:py-20 scroll-mt-24 relative bg-[#090A0F] text-[#F5F5EC] border-y border-[#222531] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
        {/* Header & Project Lens */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#222531]">
          <div className="space-y-2.5 max-w-2xl">
            <div className="text-xs font-mono text-[#C9F31D] font-semibold">
              System Architecture · 7-Layer Ledger
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-[#F5F5EC]">
              How Every Layer <span className="text-[#C9F31D]">Works Together</span>
            </h2>
            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              Select a layer to inspect its responsibility across SwipeRide and UrbanServe, or open
              the exploded stack &amp; live packet tracer in Act IV of The Exhibition.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start shrink-0">
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#11131A] border border-[#222531]">
              {STACK_LENSES.map((lens) => {
                const isActive = stackLens === lens.id;
                return (
                  <button
                    key={lens.id}
                    type="button"
                    onClick={() => setStackLens(lens.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-[#C9F31D] text-[#090A0F] font-bold'
                        : 'text-[#A1A1AA] hover:text-[#F5F5EC]'
                    }`}
                  >
                    {lens.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => openWorld('architecture')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#11131A] hover:bg-[#191D29] border border-[#C9F31D]/45 text-[#C9F31D] text-xs font-bold transition-colors whitespace-nowrap"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Packet Tracer in Act IV</span>
            </button>
          </div>
        </Reveal>

        {/* Split: 7-Layer Interactive Ledger (7 cols) + Visual & Inspector (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Clean Hairline-Ruled 7-Layer Ledger */}
          <div className="lg:col-span-7 border-y border-[#222531] divide-y divide-[#222531]">
            {ARCHITECTURE_LAYERS.map((layer, index) => {
              const Icon = layer.icon;
              const isSelected = activeLayer.id === layer.id;
              const inLens = layer.stacks.includes(stackLens);
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedId(layer.id)}
                  className={`w-full text-left py-4 px-4 transition-colors flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-[#11131A] text-[#F5F5EC]'
                      : inLens
                      ? 'hover:bg-[#11131A]/50 text-[#F5F5EC]'
                      : 'opacity-45 hover:opacity-75 text-[#71717A]'
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`text-xs font-mono tabular-nums shrink-0 ${
                        isSelected ? 'text-[#C9F31D] font-bold' : 'text-[#71717A]'
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span
                      className={`p-2 rounded-xl shrink-0 border ${
                        isSelected
                          ? 'bg-[#C9F31D] text-[#090A0F] border-[#C9F31D]'
                          : 'bg-[#11131A] text-[#C9F31D] border-[#222531]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm sm:text-base font-display font-bold truncate">
                        {layer.label}
                      </div>
                      <div className="text-xs font-mono text-[#A1A1AA] truncate">
                        {layer.shortLabel}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="hidden sm:inline text-[11px] font-mono text-[#71717A]">
                      {layer.projects.join(' · ')}
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform ${
                        isSelected ? 'text-[#C9F31D] translate-x-0.5' : 'text-[#71717A]'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Isometric Plate & Active Layer Specification */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl overflow-hidden border border-[#222531] bg-[#11131A] h-44 sm:h-48 relative">
              <img
                src={abstractLayersImg}
                alt="Isometric abstract layered architecture illustration"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090A0F]/90 via-transparent to-transparent"
              />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-[#F5F5EC]">
                <span>7-Layer Full-Stack Blueprint</span>
                <span className="text-[#C9F31D]">{activeLayer.label} Selected</span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeLayer.id}-${stackLens}`}
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="p-6 rounded-2xl bg-[#11131A] border border-[#222531] space-y-4"
              >
                <div className="space-y-1.5">
                  <div className="text-[11px] font-mono text-[#C9F31D] font-semibold">
                    {activeLayer.projects.join(' · ')} · {STACK_LENSES.find((l) => l.id === stackLens)?.label}
                  </div>
                  <h3 className="text-xl font-display font-extrabold text-[#F5F5EC]">
                    {activeLayer.label} — {activeLayer.shortLabel}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                  {activeLayer.projectDetails[stackLens]}
                </p>

                <div className="text-xs font-mono text-[#F5F5EC] pt-2 border-t border-[#222531]">
                  {activeLayer.tech.join(' · ')}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <GitMerge className="w-3.5 h-3.5 text-[#C9F31D]" />
                    {activeLayer.connectsTo.map((conn) => (
                      <button
                        key={conn.id}
                        type="button"
                        onClick={() => setSelectedId(conn.id)}
                        className="px-2.5 py-1 rounded-lg bg-[#090A0F] border border-[#222531] hover:border-[#C9F31D]/60 text-[11px] font-mono text-[#F5F5EC] transition-colors"
                      >
                        {conn.label}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

