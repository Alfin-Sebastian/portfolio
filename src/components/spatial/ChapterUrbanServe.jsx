import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Database,
  Users,
  Briefcase,
  ShieldCheck,
  Heart,
  ExternalLink,
  Search,
  Star,
  KeyRound,
  Layers,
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

const PORTAL_ROLES = [
  { id: 'customer', label: 'Customer Portal', icon: Users, summary: 'Multi-filter search, multi-image galleries, favourites & review ratings.' },
  { id: 'provider', label: 'Provider Workbench', icon: Briefcase, summary: 'Custom pricing overrides inside provider_services & booking dispatch.' },
  { id: 'admin', label: 'Admin Control', icon: ShieldCheck, summary: 'Verify providers, curate service_categories & reply via message_replies.' },
];

const SAMPLE_SERVICES = [
  { id: 'srv-1', title: 'AC Deep Jet Cleaning', category: 'HVAC', price: '₹599', rating: '4.9', imgs: 4 },
  { id: 'srv-2', title: 'Emergency Pipe & Leak Fix', category: 'Plumbing', price: '₹349', rating: '4.8', imgs: 3 },
  { id: 'srv-3', title: '3-Phase Switchboard Audit', category: 'Electrical', price: '₹499', rating: '4.95', imgs: 5 },
];

export default function ChapterUrbanServe({ project, extraProjects = [], focusTarget, onSyncUrbanState }) {
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);
  const [selectedTableId, setSelectedTableId] = useState('bookings');
  const [catFilter, setCatFilter] = useState('All');
  const [favourites, setFavourites] = useState(['srv-1']);

  useEffect(() => {
    if (!focusTarget) return;
    if (focusTarget.kind === 'table' && focusTarget.id) {
      const found = SCHEMA_NODES.find((n) => n.id === focusTarget.id);
      if (found) setSelectedTableId(found.id);
    } else if (focusTarget.kind === 'role' && typeof focusTarget.id === 'number') {
      setActiveRoleIdx(focusTarget.id);
    }
  }, [focusTarget]);

  useEffect(() => {
    onSyncUrbanState?.({ activeRoleIdx });
  }, [activeRoleIdx, onSyncUrbanState]);

  const activeTable = SCHEMA_NODES.find((n) => n.id === selectedTableId) || SCHEMA_NODES[6];

  const isEdgeConnected = (a, b) => a === selectedTableId || b === selectedTableId;
  const visibleServices = SAMPLE_SERVICES.filter(
    (s) => catFilter === 'All' || s.category === catFilter
  );

  const toggleFav = (id) => {
    setFavourites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <section aria-label="Wing III UrbanServe 3NF Architecture" className="space-y-6 text-[#111214]">
      {/* Alabaster Wing Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#111214]/15 pb-4">
        <div className="space-y-1.5">
          <div className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#4A600D] font-bold">
            Wing III // {project?.type || project?.timeline || 'Mini-Project · Nov 2025'} · Alabaster Gallery
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#111214]">
            {project?.title || 'UrbanServe — Local Service Management System'}
          </h2>
          <p className="text-sm text-[#4A4D56] max-w-2xl">
            {project?.tagline ||
              '11-table 3NF normalized MySQL schema powering role-separated Customer, Provider & Admin workflows with PHP mysqli security.'}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="px-3 py-1.5 rounded-xl bg-[#4A600D]/10 border border-[#4A600D]/25 text-[#364708] text-xs font-mono font-bold">
            11 Tables · 3NF Normalized
          </span>
          {(project?.github || project?.githubUrl) && (
            <a
              href={project.github || project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono bg-[#111214] text-[#F4F3EA] hover:bg-[#2A2D36] transition-colors"
            >
              <span>GitHub</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left (7 cols): Interactive 11-Table 3NF SVG Constellation + Schema Specimen */}
        <div className="lg:col-span-7 rounded-3xl bg-white/95 border border-[#111214]/15 shadow-[0_20px_60px_rgba(17,18,20,0.08)] p-5 space-y-4">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="inline-flex items-center gap-1.5 font-bold text-[#111214]">
              <Database className="w-4 h-4 text-[#4A600D]" />
              Interactive 11-Table MySQL 3NF Schema (`urbanserve`)
            </span>
            <span className="text-[#595D66]">Click any node to inspect PK / FK</span>
          </div>

          <div className="rounded-2xl bg-[#111214] p-3 border border-[#111214]/15 overflow-hidden">
            <svg viewBox="0 0 430 302" className="w-full h-64 sm:h-72 select-none">
              {/* Edges */}
              {SCHEMA_EDGES.map(([fromId, toId], i) => {
                const a = SCHEMA_NODES.find((n) => n.id === fromId);
                const b = SCHEMA_NODES.find((n) => n.id === toId);
                if (!a || !b) return null;
                const lit = isEdgeConnected(fromId, toId);
                const pathD = `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
                return (
                  <g key={`${fromId}-${toId}-${i}`}>
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={lit ? '#C9F31D' : 'rgba(255,255,255,0.14)'}
                      strokeWidth={lit ? 2.2 : 1}
                      strokeDasharray={lit ? 'none' : '3 3'}
                    />
                    {lit && (
                      <circle r="3" fill="#C9F31D">
                        <animateMotion dur="2s" repeatCount="indefinite" path={pathD} />
                      </circle>
                    )}
                  </g>
                );
              })}

              {/* Nodes */}
              {SCHEMA_NODES.map((node) => {
                const selected = node.id === selectedTableId;
                return (
                  <g
                    key={node.id}
                    onClick={() => setSelectedTableId(node.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={node.x - 58}
                      y={node.y - 15}
                      width="116"
                      height="30"
                      rx="8"
                      fill={selected ? '#C9F31D' : '#181C26'}
                      stroke={selected ? '#C9F31D' : 'rgba(255,255,255,0.22)'}
                      strokeWidth={selected ? 2 : 1}
                    />
                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontFamily="monospace"
                      fontWeight={selected ? 'bold' : 'normal'}
                      fill={selected ? '#07080D' : '#E5E7F0'}
                    >
                      {node.id}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Selected Table Inspector Card */}
          <motion.div
            key={activeTable.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-[#F4F3EA] border border-[#111214]/15 p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
          >
            <div className="sm:col-span-5 space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-[#4A600D] font-bold">
                <KeyRound className="w-3 h-3" /> Table Inspector
              </div>
              <div className="text-lg font-display font-extrabold text-[#111214]">
                urbanserve.{activeTable.id}
              </div>
              <div className="text-[11px] font-mono text-[#525660]">
                PK: <strong>{activeTable.pk}</strong> · FK: <strong>{activeTable.fk}</strong>
              </div>
            </div>
            <div className="sm:col-span-7 space-y-1">
              <div className="text-[11px] font-mono text-[#111214] bg-white/80 rounded-lg px-2.5 py-1.5 border border-[#111214]/10">
                Columns: {activeTable.cols}
              </div>
              <div className="text-xs text-[#4A4D56]">{activeTable.note}</div>
            </div>
          </motion.div>
        </div>

        {/* Right (5 cols): 3-Role Portal Workbench + Live Filter Simulator */}
        <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
          <div className="rounded-3xl bg-white/95 border border-[#111214]/15 shadow-[0_20px_60px_rgba(17,18,20,0.08)] p-5 space-y-4">
            <div className="relative rounded-2xl overflow-hidden aspect-[16/8] border border-[#111214]/10">
              <img
                src={urbanserveImg}
                alt="UrbanServe Gallery Showcase"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111214]/80 via-transparent to-transparent" />
              <div className="absolute bottom-2.5 left-3.5 text-xs font-mono text-[#F4F3EA]">
                Syncs live with 3D Alabaster Plinth
              </div>
            </div>

            {/* 3-Portal Switcher */}
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#5C606A] mb-2">
                Role-Based Architecture View
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {PORTAL_ROLES.map((r, idx) => {
                  const Icon = r.icon;
                  const active = activeRoleIdx === idx;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setActiveRoleIdx(idx)}
                      className={`p-2 rounded-xl text-[11px] font-mono border flex flex-col items-center gap-1 transition-all ${
                        active
                          ? 'bg-[#111214] text-[#C9F31D] border-[#111214] font-bold'
                          : 'bg-[#F4F3EA] border-[#111214]/12 text-[#3B3E47] hover:bg-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{r.label.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-[#4A4D56] mt-2">{PORTAL_ROLES[activeRoleIdx]?.summary}</p>
            </div>

            {/* Interactive Filterable Service Specimen Cards */}
            <div className="space-y-2.5 pt-2 border-t border-[#111214]/10">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-[#111214]">
                  <Search className="w-3.5 h-3.5 text-[#4A600D]" /> Multi-Filter Query
                </span>
                <div className="flex gap-1">
                  {['All', 'HVAC', 'Plumbing', 'Electrical'].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCatFilter(cat)}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono transition-colors ${
                        catFilter === cat
                          ? 'bg-[#4A600D] text-white'
                          : 'bg-[#F4F3EA] text-[#525660] hover:bg-[#E7E5D9]'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                {visibleServices.map((srv) => {
                  const isFav = favourites.includes(srv.id);
                  return (
                    <div
                      key={srv.id}
                      className="rounded-2xl bg-[#F4F3EA] border border-[#111214]/10 px-3 py-2.5 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#111214] truncate">{srv.title}</div>
                        <div className="text-[10px] font-mono text-[#575B65] flex items-center gap-2 mt-0.5">
                          <span>{srv.price}</span>
                          <span className="inline-flex items-center gap-0.5">
                            <Star className="w-2.5 h-2.5 fill-[#4A600D] text-[#4A600D]" />
                            {srv.rating}
                          </span>
                          <span className="inline-flex items-center gap-0.5">
                            <Layers className="w-2.5 h-2.5" /> {srv.imgs} imgs
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleFav(srv.id)}
                        aria-label="Toggle favourite"
                        className={`p-1.5 rounded-xl border transition-colors ${
                          isFav
                            ? 'bg-[#F43F5E]/15 border-[#F43F5E]/40 text-[#E11D48]'
                            : 'bg-white border-[#111214]/12 text-[#737782]'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {extraProjects.length > 0 && (
              <div className="pt-2 border-t border-[#111214]/10 text-[11px] font-mono text-[#4A4D56]">
                +{extraProjects.length} additional archive project(s):{' '}
                {extraProjects.map((p) => p.title).join(', ')}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
