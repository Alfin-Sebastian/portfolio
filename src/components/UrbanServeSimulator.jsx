import React, { useState, useMemo } from 'react';
import {
  Users,
  ShieldCheck,
  Database,
  CheckCircle,
  ExternalLink,
  Github,
  KeyRound,
  Search,
  Star,
  Heart,
  Image as ImageIcon,
  MessageSquare,
  CalendarCheck,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Reveal, SpotlightCard } from './MotionPrimitives';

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

const TABLE_RELATIONS = {
  users: { fk: 'PK user_id -> bookings.customer_id, reviews.user_id, favourites.user_id', links: ['bookings', 'reviews', 'favourites', 'providers'] },
  providers: { fk: 'FK user_id -> users.id | PK provider_id -> provider_services', links: ['users', 'provider_services', 'bookings'] },
  provider_services: { fk: 'FK provider_id -> providers.id | FK service_id -> services.id (custom_price)', links: ['providers', 'services', 'bookings'] },
  service_categories: { fk: 'PK category_id -> services.category_id', links: ['services'] },
  services: { fk: 'FK category_id -> service_categories.id | linked to service_images & reviews', links: ['service_categories', 'service_images', 'provider_services', 'reviews'] },
  service_images: { fk: 'FK service_id -> services.id (multi-image gallery)', links: ['services'] },
  bookings: { fk: 'FK customer_id -> users.id | FK provider_service_id -> provider_services.id', links: ['users', 'provider_services', 'providers'] },
  reviews: { fk: 'FK service_id -> services.id | FK user_id -> users.id (1-5 star rating)', links: ['services', 'users'] },
  favourites: { fk: 'FK user_id -> users.id | FK service_id -> services.id', links: ['users', 'services'] },
  contact_messages: { fk: 'PK message_id -> message_replies.message_id', links: ['message_replies'] },
  message_replies: { fk: 'FK message_id -> contact_messages.id | FK admin_id -> users.id', links: ['contact_messages', 'users'] },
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

export default function UrbanServeSimulator({ project, embedded = false }) {
  const [activeRole, setActiveRole] = useState('Customer');
  const [selectedTable, setSelectedTable] = useState('bookings');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [minRating, setMinRating] = useState(0);
  const [favourites, setFavourites] = useState([1]);
  const [bookedIds, setBookedIds] = useState([]);
  const [providerBookings, setProviderBookings] = useState([
    { id: 'BK-104', customer: 'Nikhil S.', service: 'Home Wiring Inspection', slot: '10:30 AM', status: 'Pending' },
    { id: 'BK-105', customer: 'Meera R.', service: 'Switchboard Upgrade', slot: '02:00 PM', status: 'Confirmed' },
  ]);
  const [adminReplySent, setAdminReplySent] = useState(false);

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
  };

  const handleBookDemo = (id) => {
    setBookedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const cycleBookingStatus = (id) => {
    setProviderBookings((prev) =>
      prev.map((b) =>
        b.id === id
          ? { ...b, status: b.status === 'Pending' ? 'Confirmed' : b.status === 'Confirmed' ? 'Completed' : 'Pending' }
          : b
      )
    );
  };

  const roleFile =
    activeRole === 'Customer'
      ? 'services.php · service_detail.php'
      : activeRole === 'Provider'
      ? 'provider/services.php · bookings.php'
      : 'admin/index.php · messages.php';

  const Wrapper = embedded ? 'div' : 'section';
  const tableDetail = TABLE_RELATIONS[selectedTable] || TABLE_RELATIONS.bookings;

  return (
    <Wrapper id={embedded ? undefined : 'urbanserve-deep-dive'} className={embedded ? 'relative' : 'py-20 relative border-t border-hairline'}>
      <div className={embedded ? 'space-y-8' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10'}>
        {/* Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-ink-muted">
              <span className="text-accent font-semibold">02. Relational Marketplace</span>
              <span aria-hidden="true">·</span>
              <span>November 2025</span>
              <span aria-hidden="true">·</span>
              <span>PHP &amp; 11-Table 3NF MySQL</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-ink">
              UrbanServe <span className="text-accent">Service Management</span>
            </h3>
            <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
              Interactive portal demonstration using fictional service listings. Switch between Customer, Provider, and Administrator dashboards and inspect the 11-table 3NF MySQL foreign-key graph.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {project?.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-shimmer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent text-accent-ink text-xs font-bold transition-all whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
            )}
            <a
              href={project?.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface hover:bg-subtle border border-hairline text-ink text-xs font-semibold transition-all whitespace-nowrap"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Source</span>
              <ExternalLink className="w-3 h-3 text-ink-muted" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <SpotlightCard className="rounded-2xl overflow-hidden border border-hairline bg-surface shadow-xl">
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Role Switcher + 11-Table 3NF Relationship Explorer */}
              <div className="lg:col-span-5 space-y-5">
                <div className="space-y-3">
                  <div className="text-xs font-mono text-ink-muted flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-accent" />
                    <span>Switch Role Dashboard</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-canvas border border-hairline">
                    {roles.map((r) => {
                      const isActive = r.role === activeRole;
                      return (
                        <button
                          key={r.role}
                          type="button"
                          onClick={() => setActiveRole(r.role)}
                          className={`py-2 px-2 rounded-lg text-xs font-mono transition-all whitespace-nowrap ${
                            isActive
                              ? 'bg-accent text-accent-ink font-bold shadow-sm'
                              : 'text-ink-secondary hover:text-ink'
                          }`}
                        >
                          {r.role}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Role Permissions Summary */}
                <div className="p-5 rounded-xl bg-canvas border border-hairline space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-accent">
                      {activeRole} Scope
                    </span>
                    <span className="text-xs font-mono text-ink-muted flex items-center gap-1">
                      <KeyRound className="w-3 h-3 text-accent" /> PHP Session
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {currentRoleData.description}
                  </p>
                  <div className="space-y-2 pt-2 border-t border-hairline">
                    {(currentRoleData.features || []).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-ink-secondary">
                        <CheckCircle className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive 11-Table 3NF Relational Graph */}
                <div className="p-5 rounded-xl bg-canvas border border-hairline space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold text-ink">
                      <Database className="w-4 h-4 text-accent" />
                      <span>11-Table 3NF Relationships</span>
                    </div>
                    <span className="text-[10px] font-mono text-ink-muted">Click a table</span>
                  </div>

                  {/* Animated Foreign-Key SVG Visual */}
                  <div className="p-3 rounded-lg bg-surface border border-hairline">
                    <svg viewBox="0 0 320 62" className="w-full h-14 overflow-visible" aria-hidden="true">
                      <line x1="56" y1="31" x2="112" y2="31" stroke="#C9F31D" strokeWidth="1.5" strokeDasharray="4 4" className="animate-dash-flow" />
                      <line x1="168" y1="31" x2="220" y2="31" stroke="#A1A1AA" strokeWidth="1.5" strokeDasharray="4 4" className="animate-dash-flow" />
                      <line x1="268" y1="31" x2="296" y2="31" stroke="#C9F31D" strokeWidth="1.5" strokeDasharray="4 4" className="animate-dash-flow" />

                      <rect x="4" y="16" width="54" height="30" rx="6" fill="#C9F31D" fillOpacity={activeRole === 'Customer' ? '0.18' : '0.08'} stroke="#C9F31D" strokeOpacity="0.55" />
                      <text x="31" y="34" textAnchor="middle" className="text-[9px] font-mono fill-current text-ink font-semibold">users</text>

                      <rect x="112" y="16" width="58" height="30" rx="6" fill="#161923" stroke="#C9F31D" strokeOpacity="0.65" />
                      <text x="141" y="34" textAnchor="middle" className="text-[9px] font-mono fill-current text-accent font-semibold">bookings</text>

                      <rect x="218" y="16" width="52" height="30" rx="6" fill="#161923" stroke="#A1A1AA" strokeOpacity="0.5" />
                      <text x="244" y="34" textAnchor="middle" className="text-[9px] font-mono fill-current text-ink font-semibold">services</text>

                      <circle cx="300" cy="31" r="10" fill="none" stroke="#C9F31D" strokeWidth="1.25" className="animate-ring-ripple" />
                      <circle cx="300" cy="31" r="5" fill="#C9F31D" />
                    </svg>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                    {schemaTables.map((tbl) => {
                      const inRoleScope = (ROLE_TABLES[activeRole] || []).includes(tbl);
                      const isSelected = selectedTable === tbl;
                      const isLinked = tableDetail.links.includes(tbl);
                      return (
                        <button
                          key={tbl}
                          type="button"
                          onClick={() => setSelectedTable(tbl)}
                          className={`text-left text-[11px] font-mono px-2.5 py-1.5 rounded-md border truncate transition-all ${
                            isSelected
                              ? 'bg-accent text-accent-ink border-accent font-bold'
                              : isLinked
                              ? 'bg-accent/15 border-accent/45 text-accent font-semibold'
                              : inRoleScope
                              ? 'bg-surface border-hairline text-ink'
                              : 'bg-surface/60 border-hairline text-ink-muted'
                          }`}
                        >
                          {tbl}
                        </button>
                      );
                    })}
                  </div>

                  <div className="p-2.5 rounded-lg bg-surface border border-hairline text-[11px] font-mono text-ink-secondary">
                    <span className="text-accent font-semibold">{selectedTable}:</span> {tableDetail.fk}
                  </div>
                </div>
              </div>

              {/* Right: Interactive Role Dashboard Mockup */}
              <div className="lg:col-span-7">
                <div className="rounded-xl border border-hairline bg-canvas p-5 sm:p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-hairline">
                    <div className="flex items-center gap-2 min-w-0 font-mono text-xs">
                      <span className="font-bold text-ink">UrbanServe</span>
                      <span className="text-ink-muted">/</span>
                      <span className="text-accent truncate">{roleFile}</span>
                    </div>
                    <div className="text-xs font-mono text-ink-muted">
                      Demo View: <span className="text-ink font-semibold">{activeRole}</span>
                    </div>
                  </div>

                  {/* Customer Dashboard Demo */}
                  {activeRole === 'Customer' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      {/* Multi-filter discovery bar */}
                      <div className="p-4 rounded-xl bg-surface border border-hairline space-y-3">
                        <div className="text-xs font-mono text-ink-muted flex items-center gap-1.5">
                          <Search className="w-3.5 h-3.5 text-accent" />
                          <span>services.php — Live Multi-Filter Service Discovery (Demo Data)</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search keyword or city..."
                            className="px-3 py-2 rounded-lg bg-canvas border border-hairline text-xs text-ink placeholder-ink-muted focus:border-accent focus:outline-none"
                          />
                          <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value)}
                            className="px-3 py-2 rounded-lg bg-canvas border border-hairline text-xs text-ink focus:border-accent focus:outline-none"
                          >
                            {['All', 'Electrical', 'Plumbing', 'Appliance Care', 'Woodwork'].map((c) => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                          <select
                            value={minRating}
                            onChange={(e) => setMinRating(Number(e.target.value))}
                            className="px-3 py-2 rounded-lg bg-canvas border border-hairline text-xs text-ink focus:border-accent focus:outline-none"
                          >
                            <option value={0}>Any Rating</option>
                            <option value={4.5}>4.5★ &amp; up</option>
                            <option value={4.8}>4.8★ &amp; up</option>
                          </select>
                        </div>
                      </div>

                      {/* Filtered Fictional Services */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {filteredServices.map((svc) => {
                          const isFav = favourites.includes(svc.id);
                          const isBooked = bookedIds.includes(svc.id);
                          return (
                            <div key={svc.id} className="p-4 rounded-xl bg-surface border border-hairline flex flex-col justify-between space-y-3">
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-ink-muted">
                                  <span className="text-accent">{svc.category} · {svc.city}</span>
                                  <span className="flex items-center gap-1 text-ink">
                                    <Star className="w-3 h-3 text-accent fill-accent" />
                                    {svc.rating}
                                  </span>
                                </div>
                                <div className="text-sm font-bold text-ink">{svc.title}</div>
                                <div className="text-xs text-ink-secondary flex items-center justify-between">
                                  <span>{svc.provider}</span>
                                  <span className="font-mono font-semibold text-ink">{svc.price}</span>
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
                                      isFav ? 'border-rose-500/40 text-rose-400 bg-rose-500/10' : 'border-hairline text-ink-muted hover:text-ink'
                                    }`}
                                    aria-label="Toggle favourite"
                                  >
                                    <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-400' : ''}`} />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleBookDemo(svc.id)}
                                    className={`px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold transition-colors ${
                                      isBooked
                                        ? 'bg-accent/15 text-accent border border-accent/40'
                                        : 'bg-accent text-accent-ink'
                                    }`}
                                  >
                                    {isBooked ? 'Booked (Demo)' : 'Book Slot'}
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {/* Provider Dashboard Demo */}
                  {activeRole === 'Provider' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="p-4 rounded-xl bg-surface border border-hairline space-y-1">
                          <div className="text-[11px] font-mono text-ink-muted">provider_services</div>
                          <div className="text-base font-bold text-accent">Custom Pricing</div>
                          <div className="text-xs text-ink-secondary">Providers set custom rates per service listing</div>
                        </div>
                        <div className="p-4 rounded-xl bg-surface border border-hairline space-y-1">
                          <div className="text-[11px] font-mono text-ink-muted">service_images</div>
                          <div className="text-base font-bold text-ink">Gallery Manager</div>
                          <div className="text-xs text-ink-secondary">Attach multiple work photos per listing</div>
                        </div>
                        <div className="p-4 rounded-xl bg-surface border border-hairline space-y-1">
                          <div className="text-[11px] font-mono text-ink-muted">reviews</div>
                          <div className="text-base font-bold text-ink">Verified Ratings</div>
                          <div className="text-xs text-ink-secondary">Customer star reviews reflect job quality</div>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-surface border border-hairline space-y-3">
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className="text-ink font-bold flex items-center gap-1.5">
                            <CalendarCheck className="w-3.5 h-3.5 text-accent" />
                            <span>Booking Request Queue (Demo — Click to cycle status)</span>
                          </span>
                        </div>
                        <div className="space-y-2">
                          {providerBookings.map((bk) => (
                            <div key={bk.id} className="p-3 rounded-lg bg-canvas border border-hairline flex flex-wrap items-center justify-between gap-2 text-xs">
                              <div>
                                <span className="font-mono text-ink-muted mr-2">{bk.id}</span>
                                <span className="font-semibold text-ink">{bk.service}</span>
                                <span className="text-ink-secondary ml-2">· {bk.customer} ({bk.slot})</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => cycleBookingStatus(bk.id)}
                                className="px-2.5 py-1 rounded-md bg-accent/15 border border-accent/40 text-accent font-mono font-semibold"
                              >
                                {bk.status}
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Admin Dashboard Demo */}
                  {activeRole === 'Admin' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="p-4 rounded-xl bg-surface border border-hairline space-y-1">
                          <div className="text-[11px] font-mono text-ink-muted">providers &amp; users</div>
                          <div className="text-base font-bold text-accent">Account Governance</div>
                          <div className="text-xs text-ink-secondary">Approve providers &amp; enforce user roles</div>
                        </div>
                        <div className="p-4 rounded-xl bg-surface border border-hairline space-y-1">
                          <div className="text-[11px] font-mono text-ink-muted">service_categories</div>
                          <div className="text-base font-bold text-ink">Catalog Control</div>
                          <div className="text-xs text-ink-secondary">Normalized categories &amp; services CRUD</div>
                        </div>
                        <div className="p-4 rounded-xl bg-surface border border-hairline space-y-1">
                          <div className="text-[11px] font-mono text-ink-muted flex items-center gap-1">
                            <MessageSquare className="w-3 h-3 text-accent" />
                            <span>message_replies</span>
                          </div>
                          <div className="text-base font-bold text-ink">Reply Threads</div>
                          <div className="text-xs text-ink-secondary">Respond to contact_messages inquiries</div>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-surface border border-hairline space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-ink">contact_messages → message_replies Thread (Demo)</span>
                          <span className="font-mono text-accent">Admin Reply Action</span>
                        </div>
                        <div className="p-3 rounded-lg bg-canvas border border-hairline text-xs text-ink-secondary space-y-2">
                          <div>
                            <span className="font-mono text-ink font-semibold">User Inquiry:</span> &ldquo;Need help rescheduling my electrical inspection booking.&rdquo;
                          </div>
                          {adminReplySent ? (
                            <div className="p-2 rounded bg-accent/10 border border-accent/30 text-accent font-mono">
                              Admin Reply Saved in message_replies: &ldquo;Slot rescheduled — check bookings.php.&rdquo;
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setAdminReplySent(true)}
                              className="px-3 py-1.5 rounded-lg bg-accent text-accent-ink font-bold text-xs"
                            >
                              Send Threaded Admin Reply (Demo)
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  <div className="pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ink-muted">
                    <span className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-accent" />
                      MySQLi Prepared Statements &amp; 3NF Foreign Keys
                    </span>
                    <span>PHP password_hash()</span>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </Wrapper>
  );
}
