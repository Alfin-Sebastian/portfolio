import React, { useState } from 'react';
import {
  Briefcase,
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
  MessageSquare
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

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
  'message_replies'
];

export default function UrbanServeSimulator({ project }) {
  const { isLight } = useTheme();
  const [activeRole, setActiveRole] = useState('Customer');
  const [showSchema, setShowSchema] = useState(true);

  const roles = project?.roles || [];
  const currentRoleData = roles.find(r => r.role === activeRole) || roles[0] || {};
  const schemaTables = project?.schemaTables || SCHEMA_TABLES;

  const roleFile =
    activeRole === 'Customer'
      ? 'services.php · service_detail.php'
      : activeRole === 'Provider'
      ? 'provider/services.php · bookings.php'
      : 'admin/index.php · messages.php';

  const cardBg = isLight ? 'bg-stone-50 border-stone-200' : 'bg-dark-900/80 border-white/10';
  const tileBg = isLight ? 'bg-white border-stone-200' : 'bg-dark-850 border-white/5';
  const labelColor = isLight ? 'text-stone-500' : 'text-slate-400';
  const textColor = isLight ? 'text-stone-800' : 'text-white';
  const bodyColor = isLight ? 'text-stone-600' : 'text-slate-300';

  return (
    <section id="urbanserve-deep-dive" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Card Wrapper */}
        <div className="rounded-3xl glass-panel p-6 sm:p-10 border border-white/10 shadow-2xl relative overflow-hidden">

          {/* Ambient background glow (dark mode) */}
          {!isLight && (
            <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
          )}

          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-white/10">
            <div>
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono mb-2 border ${
                isLight ? 'bg-[#7b9e6b]/15 border-[#7b9e6b]/30 text-[#4a7a3a]' : 'bg-purple-950/80 border-purple-500/30 text-purple-300'
              }`}>
                <Briefcase className="w-3.5 h-3.5" />
                <span>Academic Mini-Project (Nov 2025) • PHP &amp; 11-Table 3NF MySQL</span>
              </div>
              <h3 className={`text-2xl sm:text-4xl font-display font-extrabold ${textColor}`}>
                UrbanServe —{' '}
                <span className={`text-transparent bg-clip-text bg-gradient-to-r ${
                  isLight ? 'from-[#c4573a] to-[#7b9e6b]' : 'from-purple-400 to-cyan-400'
                }`}>
                  Local Service Management System
                </span>
              </h3>
              <p className={`text-xs sm:text-sm mt-1.5 max-w-2xl leading-relaxed ${bodyColor}`}>
                {project?.tagline ||
                  'A PHP & 11-table 3NF-normalized MySQL local service marketplace featuring multi-filter search & pagination, multi-image galleries, custom provider pricing, customer favourites, star reviews, and admin reply threads.'}
              </p>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              {project?.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-mono transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              )}
              <a
                href={project?.github}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-mono transition-all ${
                  isLight
                    ? 'bg-stone-100 hover:bg-stone-200 text-stone-800 border-stone-300'
                    : 'bg-dark-850 hover:bg-dark-800 text-slate-200 hover:text-cyan-300 border-white/10 hover:border-cyan-500/30'
                }`}
              >
                <Github className="w-4 h-4" />
                <span>GitHub Source</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Interactive Role Switcher & Live Architecture Panel */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Left: Role Selection Tabs & 11-Table 3NF MySQL Schema */}
            <div className="lg:col-span-5 space-y-4">
              <div className={`text-xs font-mono uppercase tracking-wider flex items-center gap-2 ${labelColor}`}>
                <Users className={`w-3.5 h-3.5 ${isLight ? 'text-[#c4573a]' : 'text-cyan-400'}`} />
                <span>Select Role View to Inspect Portal Scope:</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {roles.map((r) => {
                  const isActive = r.role === activeRole;
                  return (
                    <button
                      key={r.role}
                      type="button"
                      onClick={() => setActiveRole(r.role)}
                      className={`py-3 px-2 rounded-xl text-center text-xs font-mono font-semibold transition-all border ${
                        isActive
                          ? isLight
                            ? 'bg-[#c4573a]/15 border-[#c4573a] text-[#c4573a] shadow-sm'
                            : 'bg-gradient-to-b from-purple-950 to-dark-900 border-purple-400 text-purple-200 shadow-lg shadow-purple-900/30'
                          : isLight
                            ? 'bg-stone-50 border-stone-200 text-stone-600 hover:text-stone-900'
                            : 'bg-dark-850/60 hover:bg-dark-800 border-white/5 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {r.role} View
                    </button>
                  );
                })}
              </div>

              {/* Role Scope Description */}
              <div className={`p-4 rounded-2xl border space-y-3 ${cardBg}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${currentRoleData.color}`}>
                    {activeRole} Permissions Scope
                  </span>
                  <span className="text-[11px] font-mono text-emerald-500 flex items-center gap-1">
                    <KeyRound className="w-3 h-3" /> PHP Session
                  </span>
                </div>
                <p className={`text-xs leading-relaxed ${bodyColor}`}>
                  {currentRoleData.description}
                </p>

                <div className="space-y-2 pt-1">
                  {(currentRoleData.features || []).map((feat, idx) => (
                    <div key={idx} className={`flex items-start gap-2 text-xs ${bodyColor}`}>
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 11-Table 3NF MySQL Schema Callout */}
              <div className={`p-4 rounded-2xl border space-y-2.5 ${cardBg}`}>
                <div className="flex items-center justify-between">
                  <div className={`flex items-center gap-2 text-xs font-mono font-bold ${isLight ? 'text-[#c4573a]' : 'text-cyan-300'}`}>
                    <Database className="w-4 h-4" />
                    <span>11-Table 3NF MySQL Schema (urbanserve)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowSchema(s => !s)}
                    className={`text-[10px] font-mono underline ${labelColor}`}
                  >
                    {showSchema ? 'Hide' : 'Show'}
                  </button>
                </div>
                {showSchema && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {schemaTables.map((tbl) => (
                      <span
                        key={tbl}
                        className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                          isLight
                            ? 'bg-white border-stone-300 text-stone-700'
                            : 'bg-dark-850 border-white/10 text-cyan-300'
                        }`}
                      >
                        {tbl}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right: Authentic PHP Page Preview Panel */}
            <div className="lg:col-span-7">
              <div className={`rounded-2xl border p-5 space-y-5 shadow-inner ${
                isLight ? 'bg-stone-50 border-stone-200' : 'bg-dark-900/95 border-white/10'
              }`}>

                {/* Simulated App Header using real PHP entrypoints */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className={`w-2.5 h-2.5 rounded-full ${isLight ? 'bg-[#c4573a]' : 'bg-cyan-400'}`} />
                    <span className={`font-mono text-xs font-bold ${textColor}`}>UrbanServe</span>
                    <span className="text-slate-500 text-xs">/</span>
                    <span className={`text-xs font-mono truncate ${isLight ? 'text-[#7b9e6b]' : 'text-purple-300'}`}>
                      {roleFile}
                    </span>
                  </div>
                  <div className={`text-[11px] font-mono ${labelColor}`}>
                    Role: <span className={isLight ? 'text-[#c4573a] font-semibold' : 'text-cyan-300'}>{activeRole}</span>
                  </div>
                </div>

                {/* Contextual View based on actual PHP functionality */}
                {activeRole === 'Customer' && (
                  <div className="space-y-4 animate-fadeIn">
                    {/* Multi-Filter Search Bar Preview */}
                    <div className={`p-3 rounded-xl border space-y-2 ${tileBg}`}>
                      <div className={`text-[10px] font-mono uppercase flex items-center gap-1.5 ${labelColor}`}>
                        <Search className="w-3 h-3 text-cyan-400" />
                        <span>services.php — Multi-Filter Search &amp; Pagination</span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[10px] font-mono">
                        {['Keyword: Electrician', 'Category: Home Repair', 'City: Kottayam', 'Min Rating: 4.0★'].map(f => (
                          <div key={f} className={`px-2 py-1.5 rounded border truncate ${
                            isLight ? 'bg-stone-50 border-stone-200 text-stone-700' : 'bg-dark-900 border-white/10 text-slate-300'
                          }`}>
                            {f}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Feature cards aligned to real DB tables */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className={`p-3 rounded-xl border ${tileBg}`}>
                        <div className={`text-[10px] font-mono uppercase flex items-center gap-1 ${labelColor}`}>
                          <ImageIcon className="w-3 h-3 text-cyan-400" />
                          <span>service_images</span>
                        </div>
                        <div className={`text-sm font-bold mt-1 ${textColor}`}>Multi-Image Gallery</div>
                        <div className={`text-[10px] ${labelColor}`}>Multiple photos per service in service_detail.php</div>
                      </div>
                      <div className={`p-3 rounded-xl border ${tileBg}`}>
                        <div className={`text-[10px] font-mono uppercase flex items-center gap-1 ${labelColor}`}>
                          <Heart className="w-3 h-3 text-rose-400" />
                          <span>favourites</span>
                        </div>
                        <div className={`text-sm font-bold mt-1 ${textColor}`}>Saved Favourites</div>
                        <div className={`text-[10px] ${labelColor}`}>Bookmark trusted providers for quick re-booking</div>
                      </div>
                      <div className={`p-3 rounded-xl border ${tileBg}`}>
                        <div className={`text-[10px] font-mono uppercase flex items-center gap-1 ${labelColor}`}>
                          <Star className="w-3 h-3 text-amber-400" />
                          <span>reviews</span>
                        </div>
                        <div className={`text-sm font-bold mt-1 ${textColor}`}>Verified Star Reviews</div>
                        <div className={`text-[10px] ${labelColor}`}>Customer ratings update average provider scores</div>
                      </div>
                    </div>
                  </div>
                )}

                {activeRole === 'Provider' && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className={`p-3 rounded-xl border ${tileBg}`}>
                        <div className={`text-[10px] font-mono uppercase ${labelColor}`}>provider_services</div>
                        <div className="text-base font-bold text-emerald-400 mt-1">Custom Pricing</div>
                        <div className={`text-[10px] ${labelColor}`}>Providers set independent rates per service</div>
                      </div>
                      <div className={`p-3 rounded-xl border ${tileBg}`}>
                        <div className={`text-[10px] font-mono uppercase ${labelColor}`}>service_images</div>
                        <div className="text-base font-bold text-cyan-400 mt-1">Work Showcase</div>
                        <div className={`text-[10px] ${labelColor}`}>Attach multiple portfolio photos per listing</div>
                      </div>
                      <div className={`p-3 rounded-xl border ${tileBg}`}>
                        <div className={`text-[10px] font-mono uppercase ${labelColor}`}>bookings &amp; reviews</div>
                        <div className="text-base font-bold text-amber-400 mt-1">Job Workflow</div>
                        <div className={`text-[10px] ${labelColor}`}>Manage pending, confirmed, and completed slots</div>
                      </div>
                    </div>

                    <div className={`p-3.5 rounded-xl border space-y-2 ${tileBg}`}>
                      <div className="flex items-center justify-between gap-2">
                        <span className={`text-xs font-bold ${textColor}`}>Provider Pricing &amp; Booking Flow</span>
                        <div className="flex gap-2">
                          <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-500 border border-emerald-500/30">Accept</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/15 text-rose-500 border border-rose-500/30">Decline</span>
                        </div>
                      </div>
                      <div className={`text-xs ${labelColor}`}>
                        Updates `bookings.status` and links `provider_services.custom_price` for itemized local jobs.
                      </div>
                    </div>
                  </div>
                )}

                {activeRole === 'Admin' && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className={`p-3 rounded-xl border ${tileBg}`}>
                        <div className={`text-[10px] font-mono uppercase ${labelColor}`}>providers &amp; users</div>
                        <div className="text-base font-bold text-purple-400 mt-1">Account Governance</div>
                        <div className={`text-[10px] ${labelColor}`}>Approve &amp; manage providers &amp; user roles</div>
                      </div>
                      <div className={`p-3 rounded-xl border ${tileBg}`}>
                        <div className={`text-[10px] font-mono uppercase ${labelColor}`}>service_categories</div>
                        <div className="text-base font-bold text-cyan-400 mt-1">Catalog Control</div>
                        <div className={`text-[10px] ${labelColor}`}>Normalized categories &amp; services CRUD</div>
                      </div>
                      <div className={`p-3 rounded-xl border ${tileBg}`}>
                        <div className={`text-[10px] font-mono uppercase flex items-center gap-1 ${labelColor}`}>
                          <MessageSquare className="w-3 h-3 text-emerald-400" />
                          <span>message_replies</span>
                        </div>
                        <div className="text-base font-bold text-emerald-400 mt-1">Reply Threads</div>
                        <div className={`text-[10px] ${labelColor}`}>Respond directly to contact_messages</div>
                      </div>
                    </div>

                    <div className={`p-3.5 rounded-xl border space-y-1.5 ${tileBg}`}>
                      <div className="flex items-center justify-between text-xs">
                        <span className={`font-bold ${textColor}`}>Contact &amp; Admin Reply Threading</span>
                        <span className="text-purple-400 font-mono text-[11px]">contact_messages → message_replies</span>
                      </div>
                      <div className={`text-xs ${labelColor}`}>
                        Stores customer contact inquiries in `contact_messages` and tracks threaded admin follow-ups in `message_replies`.
                      </div>
                    </div>
                  </div>
                )}

                {/* Bottom Tech Notes */}
                <div className={`pt-2 border-t border-white/5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono ${labelColor}`}>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    MySQLi Prepared Statements (register/login) &amp; 3NF FKs
                  </span>
                  <span>PHP password_hash() (Bcrypt)</span>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
