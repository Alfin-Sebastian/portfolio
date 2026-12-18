import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Check,
  Database,
  ExternalLink,
  Heart,
  KeyRound,
  Search,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import urbanserveImg from '../../assets/images/urbanserve_showcase_v2_1796884789098.jpg';

const SCHEMA_NODES = [
  { id: 'users', x: 75, y: 45, pk: 'id', fk: '—', cols: 'name, email, password_hash, role, city', note: 'Auth + Bcrypt hashed credentials for all 3 roles.' },
  { id: 'providers', x: 215, y: 38, pk: 'id', fk: 'user_id -> users.id', cols: 'business_name, experience, verified', note: 'Verified technician profiles & approval flags.' },
  { id: 'service_categories', x: 355, y: 42, pk: 'id', fk: '—', cols: 'name, icon, slug', note: 'Normalized service domain categories.' },
  { id: 'services', x: 355, y: 122, pk: 'id', fk: 'category_id -> service_categories.id', cols: 'title, description, base_price', note: 'Catalog items discoverable via multi-filter query.' },
  { id: 'provider_services', x: 215, y: 118, pk: 'id', fk: 'provider_id, service_id', cols: 'custom_price, is_active', note: 'Junction table allowing custom provider rates.' },
  { id: 'service_images', x: 355, y: 202, pk: 'id', fk: 'service_id -> services.id', cols: 'image_url, sort_order', note: 'Multi-image galleries per listed service.' },
  { id: 'bookings', x: 75, y: 128, pk: 'id', fk: 'customer_id, provider_service_id', cols: 'status, scheduled_at, total_amount', note: 'Transactional booking lifecycle state machine.' },
  { id: 'reviews', x: 75, y: 208, pk: 'id', fk: 'booking_id, customer_id', cols: 'rating (1-5), comment', note: 'Post-completion star rating & review records.' },
  { id: 'favourites', x: 215, y: 208, pk: 'id', fk: 'customer_id, service_id', cols: 'created_at', note: 'Customer wishlisted local service bookmarks.' },
  { id: 'contact_messages', x: 145, y: 274, pk: 'id', fk: 'user_id', cols: 'subject, body, status', note: 'Customer support inquiries submitted via web.' },
  { id: 'message_replies', x: 295, y: 274, pk: 'id', fk: 'message_id -> contact_messages.id', cols: 'admin_id, reply_text, replied_at', note: 'Threaded Admin responses to support messages.' },
];

const SCHEMA_EDGES = [
  ['users', 'providers'],
  ['users', 'bookings'],
  ['providers', 'provider_services'],
  ['service_categories', 'services'],
  ['services', 'provider_services'],
  ['services', 'service_images'],
  ['provider_services', 'bookings'],
  ['bookings', 'reviews'],
  ['users', 'favourites'],
  ['services', 'favourites'],
  ['users', 'contact_messages'],
  ['contact_messages', 'message_replies'],
];

const FLOW_TRACES = [
  { id: 'booking-flow', label: 'Trace Booking Flow', nodes: ['users', 'services', 'provider_services', 'bookings', 'reviews'] },
  { id: 'reply-flow', label: 'Trace Support Reply', nodes: ['users', 'contact_messages', 'message_replies'] },
  { id: 'gallery-flow', label: 'Trace Service Gallery', nodes: ['service_categories', 'services', 'service_images', 'favourites'] },
];

const INITIAL_SERVICES = [
  { id: 'srv-1', title: 'AC Deep Jet Cleaning', category: 'HVAC', city: 'Kottayam', price: 599, rating: 4.9 },
  { id: 'srv-2', title: 'Emergency Pipe & Leak Fix', category: 'Plumbing', city: 'Changanacherry', price: 349, rating: 4.8 },
  { id: 'srv-3', title: '3-Phase Switchboard Audit', category: 'Electrical', city: 'Kottayam', price: 499, rating: 4.95 },
];

export default function ExhibitUrbanServe({ project, focusTarget }) {
  const [selectedTableId, setSelectedTableId] = useState('bookings');
  const [activeTraceId, setActiveTraceId] = useState('booking-flow');
  const [portalRole, setPortalRole] = useState('Customer');
  const [searchTerm, setSearchTerm] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [favourites, setFavourites] = useState(['srv-1']);
  const [customPrices, setCustomPrices] = useState({ 'srv-1': 599, 'srv-2': 349, 'srv-3': 499 });
  const [bookedIds, setBookedIds] = useState([]);
  const [adminReply, setAdminReply] = useState('Provider assigned — arriving tomorrow 10:00 AM.');
  const [replyPosted, setReplyPosted] = useState(false);

  useEffect(() => {
    if (!focusTarget) return;
    if (focusTarget.kind === 'table' && focusTarget.id) {
      const found = SCHEMA_NODES.find((n) => n.id === focusTarget.id);
      if (found) setSelectedTableId(found.id);
    }
  }, [focusTarget]);

  const activeTrace = FLOW_TRACES.find((t) => t.id === activeTraceId) || FLOW_TRACES[0];
  const activeTable = SCHEMA_NODES.find((n) => n.id === selectedTableId) || SCHEMA_NODES[6];

  const isEdgeLit = (a, b) =>
    a === selectedTableId ||
    b === selectedTableId ||
    (activeTrace.nodes.includes(a) && activeTrace.nodes.includes(b));

  const filteredServices = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return INITIAL_SERVICES.filter((srv) => {
      if (srv.rating < minRating) return false;
      if (!q) return true;
      return `${srv.title} ${srv.category} ${srv.city}`.toLowerCase().includes(q);
    });
  }, [searchTerm, minRating]);

  return (
    <section aria-label="UrbanServe Interactive Sandbox" className="space-y-8 font-sans">
      <div className="relative rounded-3xl overflow-hidden border border-white/[0.12] bg-[#0B0D13] p-6 sm:p-8">
        <img
          src={urbanserveImg}
          alt="UrbanServe marketplace artwork"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-26"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#07080D] via-[#07080D]/85 to-[#34D399]/10"
        />

        <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="text-xs font-mono font-bold text-[#34D399]">
              Chapter 03 · {project?.type || 'Collaborative Mini-Project · Nov 2025'}
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#F5F5EC]">
              {project?.title || 'UrbanServe — Local Service Management System'}
            </h1>
            <p className="text-xs sm:text-sm text-[#C8CCD8] leading-relaxed">{project?.tagline}</p>
          </div>

          {project?.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono bg-[#34D399] text-[#090A0F] font-bold hover:bg-[#6ee7b7] whitespace-nowrap shrink-0"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Main Split: 11-Table 3NF Graph + Live Role Switchboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.1]">
            <span className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#F5F5EC]">
              <Database className="w-4 h-4 text-[#34D399]" />
              11-Table MySQL 3NF Blueprint
            </span>
            <div className="flex flex-wrap gap-1.5">
              {FLOW_TRACES.map((tr) => (
                <button
                  key={tr.id}
                  type="button"
                  onClick={() => setActiveTraceId(tr.id)}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-mono border transition-colors whitespace-nowrap shrink-0 ${
                    activeTraceId === tr.id
                      ? 'bg-[#34D399] text-[#090A0F] border-[#34D399] font-bold'
                      : 'border-white/[0.1] text-[#9EA3B3] hover:text-white'
                  }`}
                >
                  {tr.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-[#0B0E15] p-4 border border-white/[0.1]">
            <svg viewBox="0 0 430 302" className="w-full h-64 sm:h-72 select-none">
              {SCHEMA_EDGES.map(([fromId, toId], i) => {
                const a = SCHEMA_NODES.find((n) => n.id === fromId);
                const b = SCHEMA_NODES.find((n) => n.id === toId);
                if (!a || !b) return null;
                const lit = isEdgeLit(fromId, toId);
                const pathD = `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
                return (
                  <g key={`${fromId}-${toId}-${i}`}>
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={lit ? '#34D399' : 'rgba(255,255,255,0.12)'}
                      strokeWidth={lit ? 2.2 : 1}
                    />
                    {lit && (
                      <circle r="3" fill="#C9F31D">
                        <animateMotion dur="1.9s" repeatCount="indefinite" path={pathD} />
                      </circle>
                    )}
                  </g>
                );
              })}

              {SCHEMA_NODES.map((node) => {
                const selected = node.id === selectedTableId;
                const inTrace = activeTrace.nodes.includes(node.id);
                return (
                  <g key={node.id} onClick={() => setSelectedTableId(node.id)} className="cursor-pointer">
                    <rect
                      x={node.x - 58}
                      y={node.y - 15}
                      width="116"
                      height="30"
                      rx="8"
                      fill={selected ? '#C9F31D' : inTrace ? '#132A24' : '#121621'}
                      stroke={selected ? '#C9F31D' : inTrace ? '#34D399' : 'rgba(255,255,255,0.2)'}
                      strokeWidth={selected || inTrace ? 1.8 : 1}
                    />
                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontFamily="monospace"
                      fontWeight={selected ? 'bold' : 'normal'}
                      fill={selected ? '#090A0F' : '#E5E7F0'}
                    >
                      {node.id}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <motion.div
            key={activeTable.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="pt-4 border-t border-white/[0.1] grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
          >
            <div className="sm:col-span-5">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#34D399] font-bold">
                <KeyRound className="w-3.5 h-3.5" /> Selected Table
              </div>
              <div className="text-lg font-display font-extrabold text-[#F5F5EC]">
                {activeTable.id}
              </div>
              <div className="text-xs font-mono text-[#9EA3B3]">
                PK: {activeTable.pk} · FK: <span className="text-[#C9F31D]">{activeTable.fk}</span>
              </div>
            </div>
            <div className="sm:col-span-7 space-y-1.5">
              <div className="text-xs font-mono text-[#D1D5E2] bg-[#0B0E15] border border-white/[0.08] rounded-xl px-3.5 py-2">
                {activeTable.cols}
              </div>
              <div className="text-xs text-[#9EA3B3]">{activeTable.note}</div>
            </div>
          </motion.div>
        </div>

        {/* Right: Playable Live 3-Portal Switchboard */}
        <div className="lg:col-span-5 flex flex-col justify-between lg:border-l border-white/[0.1] lg:pl-8 space-y-5">
          <div className="space-y-2.5">
            <div className="text-xs font-mono text-[#8E94A6]">
              Live Role Sandbox — Switch Portal View
            </div>
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#0B0D13] border border-white/[0.08]">
              {[
                { id: 'Customer', icon: Users },
                { id: 'Provider', icon: Briefcase },
                { id: 'Admin', icon: ShieldCheck },
              ].map((role) => {
                const Icon = role.icon;
                const active = portalRole === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setPortalRole(role.id)}
                    className={`py-2 px-2 rounded-xl text-xs font-mono flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#34D399] text-[#090A0F] font-bold'
                        : 'text-[#A3A8B8] hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{role.id}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {portalRole === 'Customer' && (
            <div className="space-y-3 flex-1">
              <div className="flex gap-2">
                <div className="flex-1 flex items-center gap-2 rounded-xl bg-[#0B0D13] border border-white/[0.1] px-3 py-2">
                  <Search className="w-3.5 h-3.5 text-[#34D399]" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Filter city or service..."
                    className="w-full bg-transparent text-xs text-white placeholder-[#686D7E] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setMinRating((r) => (r === 0 ? 4.9 : 0))}
                  className={`px-3 rounded-xl text-xs font-mono border whitespace-nowrap shrink-0 ${
                    minRating > 0
                      ? 'bg-[#C9F31D] text-[#090A0F] border-[#C9F31D] font-bold'
                      : 'border-white/[0.1] text-[#9EA3B3]'
                  }`}
                >
                  4.9+ ★
                </button>
              </div>

              <div className="divide-y divide-white/[0.08]">
                {filteredServices.map((srv) => {
                  const isFav = favourites.includes(srv.id);
                  const isBooked = bookedIds.includes(srv.id);
                  return (
                    <div key={srv.id} className="py-3.5 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-[#F5F5EC] truncate">{srv.title}</div>
                        <div className="text-xs font-mono text-[#9EA3B3] flex items-center gap-2 mt-0.5 tabular-nums">
                          <span className="text-[#C9F31D] font-bold">₹{customPrices[srv.id]}</span>
                          <span>· {srv.city}</span>
                          <span className="inline-flex items-center gap-0.5">
                            <Star className="w-3 h-3 fill-[#34D399] text-[#34D399]" />
                            {srv.rating}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            setFavourites((prev) =>
                              prev.includes(srv.id) ? prev.filter((x) => x !== srv.id) : [...prev, srv.id]
                            )
                          }
                          aria-label="Toggle favourite"
                          className={`p-2 rounded-lg border ${
                            isFav
                              ? 'border-[#F43F5E]/50 text-[#F43F5E]'
                              : 'border-white/[0.1] text-[#7D8396]'
                          }`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setBookedIds((prev) =>
                              prev.includes(srv.id) ? prev : [...prev, srv.id]
                            )
                          }
                          className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold whitespace-nowrap shrink-0 ${
                            isBooked
                              ? 'bg-[#34D399]/20 text-[#34D399]'
                              : 'bg-[#C9F31D] text-[#090A0F]'
                          }`}
                        >
                          {isBooked ? 'Booked' : 'Book'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {portalRole === 'Provider' && (
            <div className="space-y-4 flex-1">
              <div className="text-xs text-[#B2B7C6]">
                Adjust custom per-provider pricing inside <code className="text-[#34D399]">provider_services</code> — switch back to Customer tab to see live updated quotes:
              </div>
              {INITIAL_SERVICES.map((srv) => (
                <div key={srv.id} className="py-3 border-b border-white/[0.08] space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-white">{srv.title}</span>
                    <span className="font-mono font-bold text-[#C9F31D] tabular-nums">
                      ₹{customPrices[srv.id]}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={250}
                    max={950}
                    step={50}
                    value={customPrices[srv.id]}
                    onChange={(e) =>
                      setCustomPrices((prev) => ({ ...prev, [srv.id]: Number(e.target.value) }))
                    }
                    className="w-full accent-[#34D399]"
                  />
                </div>
              ))}
            </div>
          )}

          {portalRole === 'Admin' && (
            <div className="space-y-3 flex-1">
              <div className="rounded-2xl bg-[#0B0E15] border border-white/[0.08] p-4 space-y-3">
                <div className="text-xs font-mono font-bold text-[#34D399]">
                  contact_messages → message_replies
                </div>
                <div className="text-xs text-[#D1D5E2]">
                  Customer Inquiry: “Need weekend slot for AC Deep Cleaning in Kottayam.”
                </div>
                <textarea
                  rows={3}
                  value={adminReply}
                  onChange={(e) => {
                    setAdminReply(e.target.value);
                    setReplyPosted(false);
                  }}
                  className="w-full rounded-xl bg-[#07080D] border border-white/[0.12] p-3 text-xs text-white focus:outline-none focus:border-[#34D399]"
                />
                <button
                  type="button"
                  onClick={() => setReplyPosted(true)}
                  className="w-full py-2.5 rounded-xl bg-[#34D399] text-[#090A0F] text-xs font-mono font-bold inline-flex items-center justify-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{replyPosted ? 'Inserted into message_replies' : 'Post Admin Reply'}</span>
                </button>
              </div>
            </div>
          )}

          <div className="pt-3 border-t border-white/[0.1] text-xs font-mono text-[#8E94A6]">
            PHP 8 Prepared SQL · Bcrypt Password Hash · XAMPP / MySQL
          </div>
        </div>
      </div>
    </section>
  );
}
