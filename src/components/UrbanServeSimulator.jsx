import React, { useState, useMemo } from 'react';
import {
  Users,
  ShieldCheck,
  Database,
  CheckCircle,
  ExternalLink,
  Github,
  Search,
  Star,
  Heart,
  Image as ImageIcon,
  MessageSquare,
  CalendarCheck,
  BadgeCheck,
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Reveal, KineticTextReveal } from './MotionPrimitives';

const SCHEMA_TABLES = [
  'users',
  'providers',
  'provider_services',
  'service_categories',
  'services',
  'service_images',
  'bookings',
  'reviews',
  'favourites',
  'contact_messages',
  'message_replies',
];

const TABLE_DESCRIPTIONS = {
  users: {
    summary: 'Registered customer, provider, and administrator accounts with encrypted passwords.',
    links: ['bookings', 'reviews', 'favourites', 'providers'],
  },
  providers: {
    summary: 'Service provider profiles linked to verification status and business location.',
    links: ['users', 'provider_services', 'bookings'],
  },
  provider_services: {
    summary: 'Maps each provider to the services they offer with custom per-provider pricing.',
    links: ['providers', 'services', 'bookings'],
  },
  service_categories: {
    summary: 'Organizes all local services into clear categories such as Electrical or Plumbing.',
    links: ['services'],
  },
  services: {
    summary: 'Core catalog of services linked to categories, photo galleries, and customer reviews.',
    links: ['service_categories', 'service_images', 'provider_services', 'reviews'],
  },
  service_images: {
    summary: 'Multi-image service gallery records so customers can preview provider work.',
    links: ['services'],
  },
  bookings: {
    summary: 'Tracks scheduled service slots connecting a customer to a provider’s offering.',
    links: ['users', 'provider_services', 'providers'],
  },
  reviews: {
    summary: 'Customer 1–5 star ratings and written feedback tied to each service.',
    links: ['services', 'users'],
  },
  favourites: {
    summary: 'Saved service bookmarks so customers can return to trusted listings quickly.',
    links: ['users', 'services'],
  },
  contact_messages: {
    summary: 'Customer support and inquiry submissions sent through the contact workflow.',
    links: ['message_replies'],
  },
  message_replies: {
    summary: 'Threaded administrator responses linked back to each customer contact message.',
    links: ['contact_messages', 'users'],
  },
};

const ROLE_TABLES = {
  Customer: ['users', 'services', 'service_images', 'bookings', 'reviews', 'favourites', 'contact_messages'],
  Provider: ['providers', 'provider_services', 'services', 'service_images', 'bookings', 'reviews'],
  Admin: ['users', 'providers', 'service_categories', 'services', 'bookings', 'contact_messages', 'message_replies'],
};

const DEMO_SERVICES = [
  { id: 1, title: 'Home Wiring & Panel Inspection', category: 'Electrical', city: 'Kottayam', provider: 'Anoop Electricals', price: '₹450', rating: 4.8, images: 3 },
  { id: 2, title: 'Leak Detection & Pipe Fitting', category: 'Plumbing', city: 'Changanacherry', provider: 'Kottayam Rapid Fix', price: '₹380', rating: 4.6, images: 2 },
  { id: 3, title: 'Split AC Deep Cleaning', category: 'Appliance Care', city: 'Kottayam', provider: 'CoolAir Services', price: '₹650', rating: 4.9, images: 4 },
  { id: 4, title: 'Custom Carpentry & Door Repair', category: 'Woodwork', city: 'Pala', provider: 'TimberCraft Local', price: '₹520', rating: 4.4, images: 2 },
];

export default function UrbanServeSimulator({ project, onInspectSpecs }) {
  const [activeRole, setActiveRole] = useState('Customer');
  const [selectedTable, setSelectedTable] = useState('bookings');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [minRating, setMinRating] = useState(0);
  const [favourites, setFavourites] = useState([1]);
  const [bookedIds, setBookedIds] = useState([]);
  const [signalLabel, setSignalLabel] = useState('Interactive portals synced with 11 relational record groups');
  const [providerBookings, setProviderBookings] = useState([
    { id: 'BK-104', customer: 'Nikhil S.', service: 'Home Wiring Inspection', slot: '10:30 AM', status: 'Pending' },
    { id: 'BK-105', customer: 'Meera R.', service: 'Switchboard Upgrade', slot: '02:00 PM', status: 'Confirmed' },
  ]);
  const [providersToVerify, setProvidersToVerify] = useState([
    { name: 'Kottayam Rapid Fix', skill: 'Plumbing', verified: true },
    { name: 'GreenWatt Solar Care', skill: 'Electrical', verified: false },
  ]);
  const [adminReplySent, setAdminReplySent] = useState(false);
  const prefersReduced = useReducedMotion();

  const roles = project?.roles || [];
  const currentRoleData = roles.find((r) => r.role === activeRole) || roles[0] || {};
  const schemaTables = project?.schemaTables || SCHEMA_TABLES;

  const filteredServices = useMemo(() => {
    return DEMO_SERVICES.filter((svc) => {
      const matchesQ =
        !searchQuery ||
        svc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        svc.city.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = categoryFilter === 'All' || svc.category === categoryFilter;
      const matchesRating = svc.rating >= minRating;
      return matchesQ && matchesCat && matchesRating;
    });
  }, [searchQuery, categoryFilter, minRating]);

  const toggleFavourite = (id) => {
    setFavourites((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
    setSelectedTable('favourites');
    setSignalLabel('Saved customer bookmark → favourites table highlighted');
  };

  const handleBookDemo = (id) => {
    setBookedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setSelectedTable('bookings');
    setSignalLabel('Booking slot requested → bookings & provider_services linked');
  };

  const cycleBookingStatus = (id) => {
    setProviderBookings((prev) =>
      prev.map((b) =>
        b.id === id
          ? { ...b, status: b.status === 'Pending' ? 'Confirmed' : b.status === 'Confirmed' ? 'Completed' : 'Pending' }
          : b
      )
    );
    setSelectedTable('bookings');
    setSignalLabel('Provider updated job status → Customer view & bookings synced');
  };

  const toggleProviderVerification = (name) => {
    setProvidersToVerify((prev) =>
      prev.map((p) => (p.name === name ? { ...p, verified: !p.verified } : p))
    );
    setSelectedTable('providers');
    setSignalLabel('Admin updated verification status → providers table updated');
  };

  const tableDetail = TABLE_DESCRIPTIONS[selectedTable] || TABLE_DESCRIPTIONS.bookings;

  return (
    <article
      id="urbanserve-deep-dive"
      className="rounded-3xl bg-surface text-ink border border-hairline p-6 sm:p-10 shadow-sm space-y-8"
    >
      {/* Header */}
      <Reveal>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-hairline">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-ink-muted">
              <span className="text-accent font-bold uppercase tracking-wider">Case Study 02</span>
              <span aria-hidden="true">·</span>
              <span>Collaborative Academic Mini-Project · November 2025</span>
              <span aria-hidden="true">·</span>
              <span className="text-ink font-medium">PHP &amp; 11-Table MySQL</span>
            </div>
            <h3 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
              <KineticTextReveal text="UrbanServe — Local Service Platform" accentWord="Platform" />
            </h3>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Built collaboratively as an academic marketplace connecting local residents with household technicians.
              Test the Customer, Provider, and Admin portals below and watch how the 11 relational database groups stay linked.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {onInspectSpecs && (
              <button
                type="button"
                onClick={onInspectSpecs}
                className="px-4 py-2.5 rounded-xl bg-canvas hover:bg-subtle border border-hairline text-xs font-semibold text-ink transition-colors"
              >
                Full Project Brief
              </button>
            )}
            <a
              href={project?.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-lime hover:bg-lime-400 text-[#090A0F] border border-[#090A0F]/15 text-xs font-bold transition-colors whitespace-nowrap"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </Reveal>

      {/* Lightweight Hairline Portal-to-Database Signal Strip */}
      <Reveal delay={40}>
        <div className="py-4 px-5 rounded-2xl bg-canvas border border-hairline space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="text-accent font-bold uppercase tracking-wider">Portal-to-Database Sync</span>
            <span className="text-ink-secondary">{signalLabel}</span>
          </div>
          <svg viewBox="0 0 720 56" className="w-full h-12 sm:h-14" aria-hidden="true">
            <line x1="90" y1="28" x2="630" y2="28" stroke="currentColor" className="text-hairline" strokeWidth="2" />
            {!prefersReduced && (
              <>
                <circle r="4" fill="#4A600D">
                  <animateMotion dur="2.6s" repeatCount="indefinite" path="M 90 28 L 630 28" />
                </circle>
                <circle r="3" fill="#C9F31D">
                  <animateMotion dur="2.6s" begin="1.3s" repeatCount="indefinite" path="M 630 28 L 90 28" />
                </circle>
              </>
            )}
            {[
              { x: 90, label: 'Customer', active: activeRole === 'Customer' },
              { x: 270, label: 'Provider', active: activeRole === 'Provider' },
              { x: 450, label: 'Admin', active: activeRole === 'Admin' },
              { x: 630, label: '11-Table MySQL', active: true },
            ].map((n) => (
              <g key={n.label}>
                <rect
                  x={n.x - 56}
                  y="10"
                  width="112"
                  height="36"
                  rx="9"
                  fill={n.active ? '#C9F31D' : 'var(--bg-surface)'}
                  stroke={n.active ? '#090A0F' : 'var(--border-hairline)'}
                  strokeWidth="1.25"
                />
                <text
                  x={n.x}
                  y="32"
                  textAnchor="middle"
                  className="text-[11px] font-mono font-bold"
                  fill={n.active ? '#090A0F' : 'var(--text-primary)'}
                >
                  {n.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </Reveal>

      {/* Inverted Column Split vs SwipeRide: Interactive Workspace Left (7) + Role & Schema Index Right (5) */}
      <Reveal delay={60}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Interactive Portal Workspace Simulation */}
          <div className="lg:col-span-7 rounded-2xl border border-hairline bg-canvas p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-hairline">
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="font-bold text-ink">UrbanServe</span>
                <span className="text-ink-muted">/</span>
                <span className="text-accent font-semibold">{activeRole} Workspace</span>
              </div>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-surface border border-hairline">
                {roles.map((r) => {
                  const isActive = r.role === activeRole;
                  return (
                    <button
                      key={r.role}
                      type="button"
                      onClick={() => {
                        setActiveRole(r.role);
                        setSignalLabel(`${r.role} workspace active`);
                      }}
                      className={`px-3 py-1 rounded-md text-xs font-mono transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-lime text-[#090A0F] font-bold'
                          : 'text-ink-secondary hover:text-ink'
                      }`}
                    >
                      {r.role}
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {activeRole === 'Customer' && (
                <motion.div
                  key="customer-view"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="space-y-2.5 pb-4 border-b border-hairline">
                    <div className="text-xs font-mono text-ink-muted flex items-center gap-1.5">
                      <Search className="w-3.5 h-3.5 text-accent" />
                      <span>Multi-Filter Service Discovery (Demo)</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search service or city..."
                        className="px-3 py-2 rounded-lg bg-surface border border-hairline text-xs text-ink placeholder-ink-muted focus:border-accent focus:outline-none"
                      />
                      <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        className="px-3 py-2 rounded-lg bg-surface border border-hairline text-xs text-ink focus:border-accent focus:outline-none"
                      >
                        {['All', 'Electrical', 'Plumbing', 'Appliance Care', 'Woodwork'].map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                      <select
                        value={minRating}
                        onChange={(e) => setMinRating(Number(e.target.value))}
                        className="px-3 py-2 rounded-lg bg-surface border border-hairline text-xs text-ink focus:border-accent focus:outline-none"
                      >
                        <option value={0}>Any Rating</option>
                        <option value={4.5}>4.5★ &amp; up</option>
                        <option value={4.8}>4.8★ &amp; up</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {filteredServices.map((svc) => {
                      const isFav = favourites.includes(svc.id);
                      const isBooked = bookedIds.includes(svc.id);
                      return (
                        <motion.div
                          layout
                          key={svc.id}
                          className="p-4 rounded-xl bg-surface border border-hairline flex flex-col justify-between space-y-3 hover:border-accent/45 transition-colors"
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-ink-muted">
                              <span className="text-accent font-semibold">{svc.category} · {svc.city}</span>
                              <span className="flex items-center gap-1 text-ink font-semibold">
                                <Star className="w-3 h-3 text-accent fill-current" />
                                {svc.rating}
                              </span>
                            </div>
                            <div className="text-sm font-bold text-ink">{svc.title}</div>
                            <div className="text-xs text-ink-secondary flex items-center justify-between">
                              <span>{svc.provider}</span>
                              <span className="font-mono font-bold text-ink">{svc.price}</span>
                            </div>
                          </div>

                          <div className="pt-2 border-t border-hairline flex items-center justify-between gap-2">
                            <span className="text-[10px] font-mono text-ink-muted flex items-center gap-1">
                              <ImageIcon className="w-3 h-3" /> {svc.images} photos
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => toggleFavourite(svc.id)}
                                className={`p-1.5 rounded-lg border transition-colors ${
                                  isFav ? 'border-rose-500/40 text-rose-500 bg-rose-500/10' : 'border-hairline text-ink-muted hover:text-ink'
                                }`}
                                aria-label="Save favourite"
                              >
                                <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-500' : ''}`} />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleBookDemo(svc.id)}
                                className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold transition-colors ${
                                  isBooked
                                    ? 'bg-subtle text-accent border border-accent/40'
                                    : 'bg-lime text-[#090A0F] border border-[#090A0F]/15'
                                }`}
                              >
                                {isBooked ? 'Booked (Demo)' : 'Book Slot'}
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {activeRole === 'Provider' && (
                <motion.div
                  key="provider-view"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-3 border-b border-hairline">
                    <div>
                      <div className="text-[11px] font-mono text-accent font-semibold">Custom Rates</div>
                      <div className="text-sm font-bold text-ink mt-0.5">Service Pricing</div>
                      <div className="text-xs text-ink-secondary">Configure custom pricing per service</div>
                    </div>
                    <div>
                      <div className="text-[11px] font-mono text-accent font-semibold">Work Photos</div>
                      <div className="text-sm font-bold text-ink mt-0.5">Multi-Image Gallery</div>
                      <div className="text-xs text-ink-secondary">Preview images attached per listing</div>
                    </div>
                    <div>
                      <div className="text-[11px] font-mono text-accent font-semibold">Customer Trust</div>
                      <div className="text-sm font-bold text-ink mt-0.5">Star Reviews</div>
                      <div className="text-xs text-ink-secondary">Ratings displayed on search results</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-ink font-bold flex items-center gap-1.5">
                        <CalendarCheck className="w-3.5 h-3.5 text-accent" />
                        <span>Incoming Booking Queue (Click status to advance)</span>
                      </span>
                    </div>
                    <div className="space-y-2">
                      {providerBookings.map((bk) => (
                        <div key={bk.id} className="p-3 rounded-lg bg-surface border border-hairline flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div>
                            <span className="font-mono text-ink-muted mr-2">{bk.id}</span>
                            <span className="font-semibold text-ink">{bk.service}</span>
                            <span className="text-ink-secondary ml-2">· {bk.customer} ({bk.slot})</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => cycleBookingStatus(bk.id)}
                            className="px-3 py-1 rounded-md bg-lime text-[#090A0F] border border-[#090A0F]/15 font-mono font-bold"
                          >
                            {bk.status}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeRole === 'Admin' && (
                <motion.div
                  key="admin-view"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="space-y-2.5 pb-4 border-b border-hairline">
                    <div className="text-xs font-mono font-bold text-ink flex items-center gap-1.5">
                      <BadgeCheck className="w-4 h-4 text-accent" />
                      <span>Provider Verification Queue (Demo — Click to toggle)</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {providersToVerify.map((p) => (
                        <button
                          key={p.name}
                          type="button"
                          onClick={() => toggleProviderVerification(p.name)}
                          className="p-3 rounded-lg bg-surface border border-hairline flex items-center justify-between gap-2 text-left hover:border-accent transition-colors"
                        >
                          <div>
                            <div className="text-xs font-bold text-ink">{p.name}</div>
                            <div className="text-[11px] text-ink-muted">{p.skill}</div>
                          </div>
                          <span
                            className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                              p.verified
                                ? 'bg-lime text-[#090A0F]'
                                : 'bg-subtle text-ink-secondary border border-hairline'
                            }`}
                          >
                            {p.verified ? 'Verified' : 'Pending'}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <span className="font-bold text-xs text-ink flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-accent" />
                      <span>Customer Inquiry Reply Thread (Demo)</span>
                    </span>
                    <div className="p-3.5 rounded-lg bg-surface border border-hairline text-xs text-ink-secondary space-y-2.5">
                      <div>
                        <span className="font-semibold text-ink">Customer Note:</span> &ldquo;Need help rescheduling my electrical inspection booking.&rdquo;
                      </div>
                      {adminReplySent ? (
                        <div className="p-2.5 rounded-lg bg-lime/30 border border-accent/40 text-ink font-medium">
                          Admin Reply Sent: &ldquo;Your slot has been updated — check your Bookings page.&rdquo;
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setAdminReplySent(true);
                            setSelectedTable('message_replies');
                            setSignalLabel('Admin reply saved → contact_messages & message_replies updated');
                          }}
                          className="px-3.5 py-1.5 rounded-lg bg-lime text-[#090A0F] border border-[#090A0F]/15 font-bold text-xs"
                        >
                          Send Admin Reply (Demo)
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ink-muted">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-accent" />
                Role-Guarded Portals &amp; Encrypted Passwords
              </span>
              <span>Collaborative Academic Project</span>
            </div>
          </div>

          {/* Right: Unboxed Hairline Role Summary & Interactive 11-Table Schema Explorer */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3 pb-6 border-b border-hairline">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-accent uppercase tracking-wider flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" />
                  {activeRole} Portal Capabilities
                </span>
                <span className="text-[11px] font-mono text-ink-muted">Protected Session</span>
              </div>
              <p className="text-sm text-ink-secondary leading-relaxed">
                {currentRoleData.description}
              </p>
              <div className="space-y-2 pt-2">
                {(currentRoleData.features || []).map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-ink-secondary">
                    <CheckCircle className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive 11-Table Relational Database Explorer */}
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-ink uppercase tracking-wider">
                  <Database className="w-4 h-4 text-accent" />
                  <span>11-Table Relational Model</span>
                </div>
                <span className="text-[10px] font-mono text-ink-muted">Click any group</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {schemaTables.map((tbl) => {
                  const inRoleScope = (ROLE_TABLES[activeRole] || []).includes(tbl);
                  const isSelected = selectedTable === tbl;
                  const isLinked = tableDetail.links.includes(tbl);
                  return (
                    <motion.button
                      whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                      key={tbl}
                      type="button"
                      onClick={() => {
                        setSelectedTable(tbl);
                        setSignalLabel(`Inspecting "${tbl.replace(/_/g, ' ')}" relationships`);
                      }}
                      className={`text-left text-[11px] font-mono px-2.5 py-1.5 rounded-lg border truncate transition-all ${
                        isSelected
                          ? 'bg-lime text-[#090A0F] border-[#090A0F]/20 font-bold shadow-sm'
                          : isLinked
                          ? 'bg-accent/10 border-accent/45 text-accent font-semibold'
                          : inRoleScope
                          ? 'bg-canvas border-hairline text-ink'
                          : 'bg-surface border-hairline text-ink-muted'
                      }`}
                    >
                      {tbl.replace(/_/g, ' ')}
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedTable}
                  initial={prefersReduced ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="p-4 rounded-xl bg-canvas border border-hairline text-xs space-y-1.5"
                >
                  <div className="font-mono font-bold text-accent capitalize">
                    {selectedTable.replace(/_/g, ' ')}
                  </div>
                  <p className="text-ink-secondary leading-relaxed">{tableDetail.summary}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Reveal>
    </article>
  );
}
