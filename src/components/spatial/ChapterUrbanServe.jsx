import React, { useMemo, useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Heart, CheckCircle2, ArrowUpRight, Database } from 'lucide-react';
import urbanShowcaseImg from '../../assets/images/urbanserve_showcase_v2_1796884789098.jpg';

gsap.registerPlugin(ScrollTrigger);

const TABLE_CONNECTIONS = {
  users: ['providers', 'bookings', 'reviews', 'favourites', 'message_replies'],
  providers: ['users', 'provider_services', 'bookings'],
  provider_services: ['providers', 'services', 'bookings'],
  service_categories: ['services'],
  services: ['service_categories', 'service_images', 'provider_services', 'reviews', 'favourites'],
  service_images: ['services'],
  bookings: ['users', 'providers', 'provider_services'],
  reviews: ['users', 'services'],
  favourites: ['users', 'services'],
  contact_messages: ['message_replies'],
  message_replies: ['contact_messages', 'users'],
};

// Fixed coordinates for the 11-table 3NF relational constellation SVG
const TABLE_NODES = [
  { id: 'users', x: 110, y: 120 },
  { id: 'providers', x: 245, y: 55 },
  { id: 'provider_services', x: 385, y: 95 },
  { id: 'bookings', x: 245, y: 165 },
  { id: 'services', x: 385, y: 215 },
  { id: 'service_categories', x: 510, y: 155 },
  { id: 'service_images', x: 510, y: 265 },
  { id: 'reviews', x: 245, y: 270 },
  { id: 'favourites', x: 110, y: 240 },
  { id: 'contact_messages', x: 110, y: 330 },
  { id: 'message_replies', x: 280, y: 335 },
];

const TABLE_EDGES = [
  ['users', 'providers'],
  ['users', 'bookings'],
  ['users', 'reviews'],
  ['users', 'favourites'],
  ['users', 'message_replies'],
  ['providers', 'provider_services'],
  ['providers', 'bookings'],
  ['provider_services', 'services'],
  ['provider_services', 'bookings'],
  ['service_categories', 'services'],
  ['services', 'service_images'],
  ['services', 'reviews'],
  ['services', 'favourites'],
  ['contact_messages', 'message_replies'],
];

const DEMO_SERVICES = [
  {
    id: 1,
    title: 'Home Wiring & Panel Inspection',
    category: 'Electrical',
    city: 'Kottayam',
    provider: 'Anoop Electricals',
    price: '₹450',
    rating: 4.8,
  },
  {
    id: 2,
    title: 'Leak Detection & Pipe Fitting',
    category: 'Plumbing',
    city: 'Changanacherry',
    provider: 'Kottayam Rapid Fix',
    price: '₹380',
    rating: 4.6,
  },
  {
    id: 3,
    title: 'Split AC Deep Cleaning',
    category: 'Appliance Care',
    city: 'Kottayam',
    provider: 'CoolAir Services',
    price: '₹650',
    rating: 4.9,
  },
];

const ROLE_NAMES = ['Customer', 'Provider', 'Admin'];

export default function ChapterUrbanServe({
  project,
  extraProjects = [],
  onSyncUrbanState,
}) {
  const roles = project?.roles || [];
  const schemaTables = project?.schemaTables || Object.keys(TABLE_CONNECTIONS);

  const [activeRole, setActiveRole] = useState('Customer');
  const [selectedTable, setSelectedTable] = useState('bookings');
  const [cityFilter, setCityFilter] = useState('All');
  const [favourites, setFavourites] = useState([1]);
  const [bookedId, setBookedId] = useState(null);
  const [providerVerified, setProviderVerified] = useState(false);

  const sectionRef = useRef(null);
  const showcaseRef = useRef(null);
  const headlineRef = useRef(null);

  useEffect(() => {
    const idx = Math.max(0, ROLE_NAMES.indexOf(activeRole));
    onSyncUrbanState?.({ activeRoleIdx: idx });
  }, [activeRole, onSyncUrbanState]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      if (showcaseRef.current) {
        gsap.fromTo(
          showcaseRef.current,
          {
            rotateY: 12,
            rotateX: 4,
            scale: 0.93,
            clipPath: 'inset(7% 4% 7% 4%)',
          },
          {
            rotateY: 0,
            rotateX: 0,
            scale: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: showcaseRef.current,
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
          { y: 34, opacity: 0.4 },
          {
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
              end: 'top 38%',
              scrub: 0.6,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  const currentRole = roles.find((r) => r.role === activeRole) || roles[0] || {};
  const linkedTables = TABLE_CONNECTIONS[selectedTable] || [];

  const filteredServices = useMemo(() => {
    if (cityFilter === 'All') return DEMO_SERVICES;
    return DEMO_SERVICES.filter((s) => s.city === cityFilter);
  }, [cityFilter]);

  const toggleFav = (id) => {
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="act-urbanserve"
      data-act="urbanserve"
      ref={sectionRef}
      className="relative z-10 scroll-mt-12 text-[#090A0F] py-20 sm:py-28 px-5 sm:px-10 lg:pl-14 lg:pr-20 overflow-x-clip"
    >
      {/* Translucent sunlit alabaster veil keeping 3D portal monoliths visible behind */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 92% 74% at 52% 40%, rgba(244,243,234,0.58) 0%, rgba(244,243,234,0.84) 68%, rgba(244,243,234,0.95) 100%)',
        }}
      />

      <div className="relative z-10 max-w-[1380px] mx-auto space-y-20 sm:space-y-24">
        {/* Opening Architectural Atrium Spread */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center border-t-2 border-[#090A0F]/85 pt-8"
          style={{ perspective: '1300px' }}
        >
          <div ref={headlineRef} className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-serif italic text-3xl sm:text-4xl text-[#4A600D]">
                03 · UrbanServe
              </span>
              <span className="text-xs font-mono text-[#43454E]">
                {project?.type || 'Collaborative Mini-Project · Nov 2025'}
              </span>
            </div>

            <h2 className="font-display font-extrabold text-[clamp(2.45rem,5vw,4.5rem)] leading-[0.9] tracking-[-0.03em] text-[#090A0F]">
              Relational{' '}
              <span className="block font-serif italic font-semibold text-[#4A600D] text-[clamp(2.2rem,4.4vw,4rem)] mt-1">
                Local Marketplace
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#2F3138] leading-relaxed max-w-xl">
              {project?.tagline}
            </p>

            {/* Open Typographic Feature Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-[#090A0F]/20 py-4 text-xs font-mono">
              <div>
                <div className="text-[#5C5E68]">Engine</div>
                <div className="text-[#090A0F] font-bold mt-0.5">PHP 8 + XAMPP</div>
              </div>
              <div>
                <div className="text-[#5C5E68]">Database</div>
                <div className="text-[#4A600D] font-bold mt-0.5">11-Table 3NF</div>
              </div>
              <div>
                <div className="text-[#5C5E68]">Security</div>
                <div className="text-[#090A0F] font-bold mt-0.5">Prepared SQL + Bcrypt</div>
              </div>
              <div>
                <div className="text-[#5C5E68]">Portals</div>
                <div className="text-[#090A0F] font-bold mt-0.5">Customer · Provider · Admin</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-mono">
              {project?.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#090A0F] hover:bg-[#4A600D] text-[#F5F5EC] font-bold transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Inspect Repository</span>
                </a>
              )}
              <span className="text-[#43454E]">
                Selecting a portal below elevates its 3D stone monolith behind
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div
              ref={showcaseRef}
              className="relative aspect-[16/10] overflow-hidden border border-[#090A0F]/25 shadow-xl will-change-transform bg-[#EAEAE0]"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <img
                src={urbanShowcaseImg}
                alt="UrbanServe concept marketplace visual for Kottayam local services"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090A0F]/80 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] font-mono text-[#F5F5EC]">
                <span>Concept Showcase Visual · Kottayam &amp; Changanacherry</span>
                <span className="text-[#C9F31D] font-bold">11-Table 3NF MySQL</span>
              </div>
            </div>
          </div>
        </div>

        {/* Unboxed 3-Portal Switcher & 3NF Relational Constellation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start pt-8 border-t border-[#090A0F]/20">
          {/* Left: 3 Role Workspaces Syncing 3D Portal Monoliths */}
          <div className="lg:col-span-6 space-y-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#090A0F]/20 pb-3">
              <div className="flex flex-wrap gap-6">
                {ROLE_NAMES.map((role) => {
                  const isActive = activeRole === role;
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setActiveRole(role)}
                      className={`pb-2 text-base sm:text-lg font-display font-bold border-b-2 transition-colors -mb-[13px] ${
                        isActive
                          ? 'border-[#4A600D] text-[#4A600D]'
                          : 'border-transparent text-[#5C5E68] hover:text-[#090A0F]'
                      }`}
                    >
                      {role} Portal
                    </button>
                  );
                })}
              </div>
              <span className="text-[11px] font-mono text-[#43454E]">
                {currentRole.file}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#2F3138] leading-relaxed">
              {currentRole.description}
            </p>

            {activeRole === 'Customer' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-[#4A600D] font-bold">
                    Filter by City (Simulated Directory)
                  </span>
                  <div className="flex items-center gap-3">
                    {['All', 'Kottayam', 'Changanacherry'].map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCityFilter(c)}
                        className={
                          cityFilter === c
                            ? 'text-[#090A0F] font-bold underline underline-offset-4'
                            : 'text-[#5C5E68] hover:text-[#090A0F]'
                        }
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="divide-y divide-[#090A0F]/15 border-y border-[#090A0F]/15">
                  {filteredServices.map((svc) => {
                    const isFav = favourites.includes(svc.id);
                    const isBooked = bookedId === svc.id;
                    return (
                      <div
                        key={svc.id}
                        className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div>
                          <div className="font-display font-bold text-sm sm:text-base text-[#090A0F]">
                            {svc.title}
                          </div>
                          <div className="text-xs font-mono text-[#43454E]">
                            {svc.provider} · {svc.city} · {svc.rating}★ · {svc.price}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleFav(svc.id)}
                            aria-label={`Save ${svc.title} to favourites`}
                            className={`p-2 border transition-colors ${
                              isFav
                                ? 'border-[#4A600D] bg-[#4A600D] text-[#F5F5EC]'
                                : 'border-[#090A0F]/25 text-[#2F3138] hover:border-[#090A0F]'
                            }`}
                          >
                            <Heart className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setBookedId(isBooked ? null : svc.id)}
                            className={`px-3.5 py-2 text-xs font-bold border transition-colors ${
                              isBooked
                                ? 'border-[#4A600D] bg-[#4A600D] text-[#F5F5EC]'
                                : 'border-[#090A0F] text-[#090A0F] hover:bg-[#090A0F] hover:text-[#F5F5EC]'
                            }`}
                          >
                            {isBooked ? 'Demo Slot Booked' : 'Book Demo Slot'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {activeRole === 'Provider' && (
              <div className="divide-y divide-[#090A0F]/15 border-y border-[#090A0F]/15">
                {(currentRole.features || []).map((feat, idx) => (
                  <div
                    key={idx}
                    className="py-3.5 flex items-baseline gap-3 text-xs sm:text-sm text-[#090A0F]"
                  >
                    <span className="font-mono text-xs text-[#4A600D] font-bold shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            )}

            {activeRole === 'Admin' && (
              <div className="space-y-4">
                <div className="p-4 border border-[#090A0F]/25 bg-[#F4F3EA]/80 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-mono text-[#4A600D] font-bold">
                      Provider Verification Demo
                    </div>
                    <div className="text-sm font-display font-bold text-[#090A0F]">
                      GreenWatt Solar Care · Electrical
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setProviderVerified((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold border transition-colors ${
                      providerVerified
                        ? 'bg-[#4A600D] border-[#4A600D] text-[#F5F5EC]'
                        : 'border-[#090A0F] text-[#090A0F]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{providerVerified ? 'Verified Provider' : 'Verify Provider (Demo)'}</span>
                  </button>
                </div>

                <div className="divide-y divide-[#090A0F]/18 border-y border-[#090A0F]/18">
                  {(currentRole.features || []).map((feat, idx) => (
                    <div key={idx} className="py-2.5 text-xs sm:text-sm text-[#2F3138]">
                      {feat}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: 11-Table 3NF Relational Constellation Diagram */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="inline-flex items-center gap-1.5 text-[#4A600D] font-bold">
                <Database className="w-3.5 h-3.5" />
                <span>11-Table 3NF Relational Constellation</span>
              </span>
              <span className="text-[#43454E]">Click any table node</span>
            </div>

            {/* Interactive SVG Schema Map */}
            <div className="border border-[#090A0F]/20 bg-[#FBFBF5]/85 p-3">
              <svg
                viewBox="0 0 600 375"
                className="w-full h-auto select-none"
                role="img"
                aria-label="UrbanServe 11-table MySQL relational constellation"
              >
                {TABLE_EDGES.map(([a, b]) => {
                  const nodeA = TABLE_NODES.find((n) => n.id === a);
                  const nodeB = TABLE_NODES.find((n) => n.id === b);
                  if (!nodeA || !nodeB) return null;
                  const activeEdge =
                    a === selectedTable || b === selectedTable;
                  return (
                    <line
                      key={`${a}-${b}`}
                      x1={nodeA.x}
                      y1={nodeA.y}
                      x2={nodeB.x}
                      y2={nodeB.y}
                      stroke={activeEdge ? '#4A600D' : 'rgba(9, 10, 15, 0.14)'}
                      strokeWidth={activeEdge ? 2.2 : 1.1}
                      strokeDasharray={activeEdge ? undefined : '4 4'}
                    />
                  );
                })}

                {TABLE_NODES.map((node) => {
                  const isSel = node.id === selectedTable;
                  const isLinked = linkedTables.includes(node.id);
                  return (
                    <g
                      key={node.id}
                      onClick={() => setSelectedTable(node.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      <rect
                        x={node.x - 62}
                        y={node.y - 16}
                        width={124}
                        height={32}
                        fill={
                          isSel
                            ? '#090A0F'
                            : isLinked
                            ? '#E3E9C9'
                            : '#F4F3EA'
                        }
                        stroke={
                          isSel
                            ? '#090A0F'
                            : isLinked
                            ? '#4A600D'
                            : 'rgba(9, 10, 15, 0.28)'
                        }
                        strokeWidth={isSel || isLinked ? 1.8 : 1}
                      />
                      <text
                        x={node.x}
                        y={node.y + 4}
                        textAnchor="middle"
                        fontSize="10.5"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight={isSel || isLinked ? '700' : '500'}
                        fill={
                          isSel
                            ? '#C9F31D'
                            : isLinked
                            ? '#2D3C06'
                            : '#1F2128'
                        }
                      >
                        {node.id}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Mobile-Friendly Table Selector Strip + Relations */}
            <div className="flex flex-wrap gap-1.5">
              {schemaTables.map((table) => {
                const isSel = table === selectedTable;
                const isLinked = linkedTables.includes(table);
                return (
                  <button
                    key={table}
                    type="button"
                    onClick={() => setSelectedTable(table)}
                    className={`px-2.5 py-1 text-[11px] font-mono border transition-colors ${
                      isSel
                        ? 'bg-[#090A0F] text-[#C9F31D] border-[#090A0F] font-bold'
                        : isLinked
                        ? 'bg-[#4A600D]/15 text-[#2D3C06] border-[#4A600D] font-semibold'
                        : 'border-[#090A0F]/20 text-[#43454E] hover:border-[#090A0F]'
                    }`}
                  >
                    {table}
                  </button>
                );
              })}
            </div>

            <div className="border-t border-[#090A0F]/20 pt-3 flex flex-wrap items-baseline justify-between gap-2 text-xs font-mono">
              <span className="text-[#090A0F] font-bold">
                Foreign Keys from `{selectedTable}`:
              </span>
              <span className="text-[#4A600D]">{linkedTables.join(' · ')}</span>
            </div>
          </div>
        </div>

        {/* Extra Published Works (Preserved CMS Compatibility) */}
        {extraProjects.length > 0 && (
          <div className="border-t border-[#090A0F]/20 pt-8 space-y-5">
            <div className="text-xs font-mono text-[#4A600D] font-bold">
              Additional Published Works
            </div>
            <div className="divide-y divide-[#090A0F]/18 border-y border-[#090A0F]/18">
              {extraProjects.map((ep, idx) => (
                <div
                  key={ep.id || idx}
                  className="py-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline"
                >
                  <div className="lg:col-span-4 space-y-1">
                    <div className="text-[11px] font-mono text-[#5C5E68]">
                      {ep.type || ep.category}
                    </div>
                    <h3 className="font-display font-bold text-xl text-[#090A0F]">
                      {ep.title}
                    </h3>
                  </div>
                  <p className="lg:col-span-5 text-sm text-[#2F3138] leading-relaxed">
                    {ep.tagline}
                  </p>
                  <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-4 text-xs font-mono">
                    {ep.github && (
                      <a
                        href={ep.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 underline underline-offset-4 text-[#090A0F] hover:text-[#4A600D]"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {ep.liveUrl && (
                      <a
                        href={ep.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 underline underline-offset-4 text-[#4A600D]"
                      >
                        <span>Live Site</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
