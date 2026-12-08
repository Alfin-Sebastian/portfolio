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
  MessageSquare,
} from 'lucide-react';
import { Reveal, SpotlightCard, ImageCurtainReveal } from './MotionPrimitives';
import urbanServeImg from '../assets/images/project_urbanserve_showcase_1796723905012.jpg';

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

const ROLE_TABLES = {
  Customer: ['users', 'services', 'service_images', 'bookings', 'reviews', 'favourites', 'contact_messages'],
  Provider: ['providers', 'provider_services', 'services', 'service_images', 'bookings', 'reviews'],
  Admin: ['users', 'providers', 'service_categories', 'services', 'bookings', 'contact_messages', 'message_replies'],
};

export default function UrbanServeSimulator({ project, embedded = false }) {
  const [activeRole, setActiveRole] = useState('Customer');
  const [showSchema, setShowSchema] = useState(true);
  const [imgError, setImgError] = useState(false);

  const roles = project?.roles || [];
  const currentRoleData = roles.find((r) => r.role === activeRole) || roles[0] || {};
  const schemaTables = project?.schemaTables || SCHEMA_TABLES;

  const roleFile =
    activeRole === 'Customer'
      ? 'services.php · service_detail.php'
      : activeRole === 'Provider'
      ? 'provider/services.php · bookings.php'
      : 'admin/index.php · messages.php';

  const Wrapper = embedded ? 'div' : 'section';

  return (
    <Wrapper id={embedded ? undefined : 'urbanserve-deep-dive'} className={embedded ? 'relative' : 'py-20 relative border-t border-hairline'}>
      <div className={embedded ? 'space-y-8' : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10'}>
        {/* Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-ink-muted">
              <span className="text-cobalt-600 dark:text-cobalt-500 font-semibold">02. Relational Marketplace</span>
              <span aria-hidden="true">·</span>
              <span>November 2025</span>
              <span aria-hidden="true">·</span>
              <span>PHP &amp; 11-Table 3NF MySQL</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-ink">
              UrbanServe{' '}
              <span className="font-serif italic font-semibold text-cobalt-600 dark:text-cobalt-500">
                Service Management
              </span>
            </h3>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {project?.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-shimmer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cobalt-600 hover:bg-cobalt-700 text-white text-xs font-semibold transition-all hover:-translate-y-0.5 whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demo</span>
              </a>
            )}
            <a
              href={project?.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface hover:bg-subtle border border-hairline text-ink text-xs font-semibold transition-all hover:-translate-y-0.5 whitespace-nowrap"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Source</span>
              <ExternalLink className="w-3 h-3 text-ink-muted" />
            </a>
          </div>
        </Reveal>

        {/* Visual Showcase Image */}
        <Reveal delay={80}>
        <SpotlightCard tilt className="aurora-card rounded-2xl overflow-hidden border border-hairline bg-surface shadow-sm">
          <ImageCurtainReveal className="relative h-60 sm:h-72 w-full bg-subtle">
            {!imgError ? (
              <img
                src={urbanServeImg}
                alt="UrbanServe local service marketplace desktop interface"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            ) : (
              <div className="w-full h-full studio-grid-bg flex flex-col items-center justify-center p-6 text-center">
                <Briefcase className="w-10 h-10 text-cobalt-600 mb-2" />
                <span className="font-display font-bold text-lg text-ink">UrbanServe 3NF Marketplace</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />
            <div className="absolute bottom-5 left-6 right-6 text-white">
              <div className="text-xs font-mono text-amber-400">Role-Based Portal Inspector</div>
              <div className="font-display font-bold text-lg sm:text-2xl">
                Switch between Customer, Provider, and Admin PHP scopes
              </div>
            </div>
          </ImageCurtainReveal>

          {/* Interactive Role Switcher & Live Architecture Panel */}
          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Role Tabs + 3NF Schema */}
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-3">
                <div className="text-xs font-mono text-ink-muted flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-500" />
                  <span>Select Role View to Inspect Portal Scope</span>
                </div>

                <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-subtle border border-hairline">
                  {roles.map((r) => {
                    const isActive = r.role === activeRole;
                    return (
                      <button
                        key={r.role}
                        type="button"
                        onClick={() => setActiveRole(r.role)}
                        className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                          isActive
                            ? 'bg-surface text-cobalt-600 dark:text-cobalt-500 shadow-sm'
                            : 'text-ink-secondary hover:text-ink'
                        }`}
                      >
                        {r.role}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Role Scope */}
              <div className="p-5 rounded-xl bg-subtle/50 border border-hairline space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-cobalt-600 dark:text-cobalt-500">
                    {activeRole} Permissions
                  </span>
                  <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <KeyRound className="w-3 h-3" /> PHP Session
                  </span>
                </div>
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {currentRoleData.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-hairline">
                  {(currentRoleData.features || []).map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-ink-secondary">
                      <CheckCircle className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-500 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 11-Table 3NF MySQL Schema */}
              <div className="p-5 rounded-xl bg-subtle/50 border border-hairline space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-ink">
                    <Database className="w-4 h-4 text-cobalt-600 dark:text-cobalt-500" />
                    <span>11-Table 3NF MySQL Schema</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowSchema((s) => !s)}
                    className="text-xs font-mono text-cobalt-600 dark:text-cobalt-500 hover:underline"
                  >
                    {showSchema ? 'Hide' : 'Show'}
                  </button>
                </div>
                {showSchema && (
                  <div className="space-y-3 pt-1 animate-fadeIn">
                    {/* Interactive Animated 3NF Relationship Graphic */}
                    <div className="p-3 rounded-lg bg-surface border border-hairline">
                      <svg viewBox="0 0 320 62" className="w-full h-14 overflow-visible" aria-hidden="true">
                        <line x1="56" y1="31" x2="112" y2="31" stroke="#2563EB" strokeWidth="1.75" strokeDasharray="4 4" className="animate-dash-flow" />
                        <line x1="168" y1="31" x2="220" y2="31" stroke="#F59E0B" strokeWidth="1.75" strokeDasharray="4 4" className="animate-dash-flow" />
                        <line x1="258" y1="31" x2="294" y2="31" stroke="#10B981" strokeWidth="1.75" strokeDasharray="4 4" className="animate-dash-flow" />

                        <rect x="4" y="16" width="54" height="30" rx="6" fill={activeRole === 'Customer' || activeRole === 'Admin' ? '#2563EB' : '#64748B'} fillOpacity="0.14" stroke="#2563EB" strokeOpacity="0.55" />
                        <text x="31" y="34" textAnchor="middle" className="text-[9px] font-mono fill-current text-ink font-semibold">users</text>

                        <rect x="112" y="16" width="58" height="30" rx="6" fill="#F59E0B" fillOpacity="0.16" stroke="#F59E0B" strokeOpacity="0.65" />
                        <text x="141" y="34" textAnchor="middle" className="text-[9px] font-mono fill-current text-ink font-semibold">bookings</text>

                        <rect x="218" y="16" width="52" height="30" rx="6" fill={activeRole === 'Provider' ? '#2563EB' : '#10B981'} fillOpacity="0.16" stroke="#10B981" strokeOpacity="0.6" />
                        <text x="244" y="34" textAnchor="middle" className="text-[9px] font-mono fill-current text-ink font-semibold">services</text>

                        <circle cx="298" cy="31" r="11" fill="none" stroke="#10B981" strokeWidth="1.25" className="animate-ring-ripple" />
                        <circle cx="298" cy="31" r="6" fill="#10B981" fillOpacity="0.85" />
                      </svg>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                      {schemaTables.map((tbl) => {
                        const isHighlighted = (ROLE_TABLES[activeRole] || []).includes(tbl);
                        return (
                          <div
                            key={tbl}
                            className={`text-[11px] font-mono px-2.5 py-1.5 rounded-md border truncate transition-all duration-200 hover:-translate-y-0.5 ${
                              isHighlighted
                                ? 'bg-cobalt-600/10 border-cobalt-600/45 text-cobalt-600 dark:text-cobalt-500 font-semibold'
                                : 'bg-surface border-hairline text-ink-secondary'
                            }`}
                          >
                            {tbl}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Authentic PHP Page Preview Panel */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-hairline bg-subtle/40 p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-hairline">
                  <div className="flex items-center gap-2 min-w-0 font-mono text-xs">
                    <span className="font-bold text-ink">UrbanServe</span>
                    <span className="text-ink-muted">/</span>
                    <span className="text-cobalt-600 dark:text-cobalt-500 truncate">{roleFile}</span>
                  </div>
                  <div className="text-xs font-mono text-ink-muted">
                    Scope: <span className="text-ink font-semibold">{activeRole}</span>
                  </div>
                </div>

                {activeRole === 'Customer' && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="p-4 rounded-xl bg-surface border border-hairline space-y-2.5">
                      <div className="text-xs font-mono text-ink-muted flex items-center gap-1.5">
                        <Search className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-500" />
                        <span>services.php — Multi-Filter Search &amp; Pagination</span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                        {['Electrician', 'Home Repair', 'Kottayam', '4.0★ & up'].map((f) => (
                          <div key={f} className="px-2.5 py-1.5 rounded-lg bg-subtle border border-hairline text-ink truncate">
                            {f}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="p-4 rounded-xl bg-surface border border-hairline space-y-1.5">
                        <div className="text-[11px] font-mono text-ink-muted flex items-center gap-1.5">
                          <ImageIcon className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-500" />
                          <span>service_images</span>
                        </div>
                        <div className="text-sm font-bold text-ink">Multi-Image Gallery</div>
                        <div className="text-xs text-ink-secondary">Multiple photos per service in service_detail.php</div>
                      </div>
                      <div className="p-4 rounded-xl bg-surface border border-hairline space-y-1.5">
                        <div className="text-[11px] font-mono text-ink-muted flex items-center gap-1.5">
                          <Heart className="w-3.5 h-3.5 text-rose-500" />
                          <span>favourites</span>
                        </div>
                        <div className="text-sm font-bold text-ink">Saved Favourites</div>
                        <div className="text-xs text-ink-secondary">Bookmark trusted providers for quick re-booking</div>
                      </div>
                      <div className="p-4 rounded-xl bg-surface border border-hairline space-y-1.5">
                        <div className="text-[11px] font-mono text-ink-muted flex items-center gap-1.5">
                          <Star className="w-3.5 h-3.5 text-amber-500" />
                          <span>reviews</span>
                        </div>
                        <div className="text-sm font-bold text-ink">Verified Star Reviews</div>
                        <div className="text-xs text-ink-secondary">Customer ratings update average provider scores</div>
                      </div>
                    </div>
                  </div>
                )}

                {activeRole === 'Provider' && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="p-4 rounded-xl bg-surface border border-hairline space-y-1">
                        <div className="text-[11px] font-mono text-ink-muted">provider_services</div>
                        <div className="text-base font-bold text-cobalt-600 dark:text-cobalt-500">Custom Pricing</div>
                        <div className="text-xs text-ink-secondary">Providers set independent rates per service</div>
                      </div>
                      <div className="p-4 rounded-xl bg-surface border border-hairline space-y-1">
                        <div className="text-[11px] font-mono text-ink-muted">service_images</div>
                        <div className="text-base font-bold text-ink">Work Showcase</div>
                        <div className="text-xs text-ink-secondary">Attach multiple portfolio photos per listing</div>
                      </div>
                      <div className="p-4 rounded-xl bg-surface border border-hairline space-y-1">
                        <div className="text-[11px] font-mono text-ink-muted">bookings &amp; reviews</div>
                        <div className="text-base font-bold text-amber-600 dark:text-amber-400">Job Workflow</div>
                        <div className="text-xs text-ink-secondary">Manage pending, confirmed, and completed slots</div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-surface border border-hairline space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-ink">Provider Pricing &amp; Booking Flow</span>
                        <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">Accept / Decline</span>
                      </div>
                      <p className="text-xs text-ink-secondary">
                        Updates <code className="font-mono">bookings.status</code> and links <code className="font-mono">provider_services.custom_price</code> for itemized local jobs.
                      </p>
                    </div>
                  </div>
                )}

                {activeRole === 'Admin' && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="p-4 rounded-xl bg-surface border border-hairline space-y-1">
                        <div className="text-[11px] font-mono text-ink-muted">providers &amp; users</div>
                        <div className="text-base font-bold text-cobalt-600 dark:text-cobalt-500">Account Governance</div>
                        <div className="text-xs text-ink-secondary">Approve &amp; manage providers &amp; user roles</div>
                      </div>
                      <div className="p-4 rounded-xl bg-surface border border-hairline space-y-1">
                        <div className="text-[11px] font-mono text-ink-muted">service_categories</div>
                        <div className="text-base font-bold text-ink">Catalog Control</div>
                        <div className="text-xs text-ink-secondary">Normalized categories &amp; services CRUD</div>
                      </div>
                      <div className="p-4 rounded-xl bg-surface border border-hairline space-y-1">
                        <div className="text-[11px] font-mono text-ink-muted flex items-center gap-1">
                          <MessageSquare className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                          <span>message_replies</span>
                        </div>
                        <div className="text-base font-bold text-emerald-600 dark:text-emerald-400">Reply Threads</div>
                        <div className="text-xs text-ink-secondary">Respond directly to contact_messages</div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-surface border border-hairline space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-ink">Contact &amp; Admin Reply Threading</span>
                        <span className="font-mono text-cobalt-600 dark:text-cobalt-500">contact_messages → message_replies</span>
                      </div>
                      <p className="text-xs text-ink-secondary">
                        Stores customer contact inquiries in <code className="font-mono">contact_messages</code> and tracks threaded admin follow-ups in <code className="font-mono">message_replies</code>.
                      </p>
                    </div>
                  </div>
                )}

                <div className="pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ink-muted">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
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
