import React, { useState, useMemo, useEffect } from 'react';
import {
  ExternalLink,
  Github,
  CheckCircle2,
  X,
  ArrowRight,
  ArrowDown,
  Image as ImageIcon,
  Layers,
  Car,
  Briefcase,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal, SpotlightCard } from './MotionPrimitives';

function ProjectVisualPreview({ project }) {
  if (project.id === 'swiperide') {
    return (
      <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-canvas border-b border-hairline p-5 flex flex-col justify-between">
        <svg viewBox="0 0 420 190" className="w-full h-full" aria-hidden="true">
          {/* Stylized Grid */}
          <g stroke="currentColor" className="text-hairline" strokeWidth="1" opacity="0.65">
            <line x1="0" y1="40" x2="420" y2="40" />
            <line x1="0" y1="95" x2="420" y2="95" />
            <line x1="0" y1="150" x2="420" y2="150" />
            <line x1="80" y1="0" x2="80" y2="190" />
            <line x1="210" y1="0" x2="210" y2="190" />
            <line x1="340" y1="0" x2="340" y2="190" />
          </g>
          {/* Route Curve */}
          <path
            d="M 48 142 C 130 48, 260 156, 368 54"
            fill="none"
            stroke="#C9F31D"
            strokeOpacity="0.22"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M 48 142 C 130 48, 260 156, 368 54"
            fill="none"
            stroke="#C9F31D"
            strokeWidth="2.5"
            strokeDasharray="7 6"
            className="animate-dash-flow"
          />
          {/* Origin & Destination Pins */}
          <circle cx="48" cy="142" r="12" fill="none" stroke="#C9F31D" strokeWidth="1.5" className="animate-ring-ripple" />
          <circle cx="48" cy="142" r="5" fill="#C9F31D" />
          <circle cx="368" cy="54" r="12" fill="none" stroke="#F5F5F0" strokeWidth="1.5" className="animate-ring-ripple" />
          <circle cx="368" cy="54" r="5" fill="#F5F5F0" />
          {/* Floating UI Card Chip */}
          <rect x="138" y="34" width="144" height="44" rx="10" fill="#11131A" stroke="#222531" />
          <text x="152" y="53" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#C9F31D">
            SMART MATCH · SOCKET.IO
          </text>
          <text x="152" y="68" fontSize="10" fontFamily="Inter, sans-serif" fill="#A1A1AA">
            Quick / Swipe / Smart Modes
          </text>
        </svg>
        <div className="absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10 flex items-end justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono text-accent">
              {project.category} · {project.type}
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-extrabold text-ink leading-snug mt-0.5">
              {project.title}
            </h3>
          </div>
          <span className="p-2.5 rounded-xl bg-surface border border-hairline text-accent shrink-0">
            <Car className="w-5 h-5" />
          </span>
        </div>
      </div>
    );
  }

  if (project.id === 'urbanserve') {
    return (
      <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-canvas border-b border-hairline p-5 flex flex-col justify-between">
        <svg viewBox="0 0 420 190" className="w-full h-full" aria-hidden="true">
          {/* 3NF Schema Relation Visual */}
          <line x1="95" y1="62" x2="180" y2="62" stroke="#C9F31D" strokeWidth="1.5" strokeDasharray="5 5" className="animate-dash-flow" />
          <line x1="255" y1="62" x2="335" y2="62" stroke="#A1A1AA" strokeWidth="1.5" strokeDasharray="5 5" className="animate-dash-flow" />
          <line x1="215" y1="84" x2="215" y2="120" stroke="#C9F31D" strokeWidth="1.5" strokeDasharray="5 5" className="animate-dash-flow" />

          <rect x="24" y="42" width="76" height="38" rx="8" fill="#11131A" stroke="#222531" />
          <text x="62" y="65" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#F5F5F0">users</text>

          <rect x="174" y="42" width="84" height="38" rx="8" fill="#11131A" stroke="#C9F31D" strokeOpacity="0.65" />
          <text x="216" y="65" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#C9F31D">bookings</text>

          <rect x="328" y="42" width="76" height="38" rx="8" fill="#11131A" stroke="#222531" />
          <text x="366" y="65" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#F5F5F0">services</text>

          <rect x="148" y="114" width="136" height="32" rx="8" fill="#161923" stroke="#222531" />
          <text x="216" y="134" textAnchor="middle" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fill="#A1A1AA">11-Table 3NF MySQL</text>
        </svg>
        <div className="absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10 flex items-end justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono text-accent">
              {project.category} · {project.type}
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-extrabold text-ink leading-snug mt-0.5">
              {project.title}
            </h3>
          </div>
          <span className="p-2.5 rounded-xl bg-surface border border-hairline text-accent shrink-0">
            <Briefcase className="w-5 h-5" />
          </span>
        </div>
      </div>
    );
  }

  const customCover = Array.isArray(project.screenshots) && project.screenshots[0];
  return (
    <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-canvas border-b border-hairline p-5 flex flex-col justify-end">
      {customCover ? (
        <img
          src={customCover}
          alt={project.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
      ) : (
        <div className="absolute inset-0 studio-grid-bg opacity-80" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/40 to-transparent pointer-events-none" />
      <div className="relative z-10">
        <div className="text-[11px] font-mono text-accent">
          {project.category} · {project.type}
        </div>
        <h3 className="text-xl sm:text-2xl font-display font-extrabold text-ink leading-snug mt-0.5">
          {project.title}
        </h3>
      </div>
    </div>
  );
}

export default function ProjectsSection({ projects = [], onLaunchLab }) {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set((projects || []).map((p) => p.category).filter(Boolean)));
    return ['All', ...unique];
  }, [projects]);

  const activeFilter = categories.includes(filter) ? filter : 'All';

  const filteredProjects =
    activeFilter === 'All'
      ? projects || []
      : (projects || []).filter((p) => p.category === activeFilter);

  const getDeepDiveAnchor = (projectId) => {
    if (projectId === 'swiperide') return '#deep-dive';
    if (projectId === 'urbanserve') return '#urbanserve-deep-dive';
    return null;
  };

  return (
    <section id="projects" className="py-20 relative border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-mono text-accent font-semibold">
                01. Selected Product Engineering
              </div>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
                Featured{' '}
                <span className="text-accent">Projects</span>
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Full-stack web applications designed and shipped across MERN + Socket.io and PHP + 3NF MySQL. Inspect system specs or launch interactive product showcases below.
              </p>
            </div>

            {categories.length > 2 && (
              <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-surface border border-hairline self-start">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-mono transition-all whitespace-nowrap shrink-0 ${
                      activeFilter === cat
                        ? 'bg-accent text-accent-ink font-bold'
                        : 'text-ink-secondary hover:text-ink'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        </Reveal>

        {filteredProjects.length === 0 ? (
          <div className="p-10 text-center rounded-2xl studio-card max-w-xl mx-auto space-y-2">
            <p className="text-sm font-mono text-ink-secondary">No projects match this category right now.</p>
            {activeFilter !== 'All' && (
              <button
                type="button"
                onClick={() => setFilter('All')}
                className="text-xs font-mono text-accent hover:underline"
              >
                Show all projects
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project, idx) => {
              const deepDiveHref = getDeepDiveAnchor(project.id);
              const screenshots = Array.isArray(project.screenshots)
                ? project.screenshots.filter(Boolean)
                : [];

              return (
                <Reveal key={project.id} delay={idx * 90} className="flex">
                  <SpotlightCard
                    tilt
                    as="article"
                    className="group rounded-2xl studio-card studio-card-hover overflow-hidden flex flex-col justify-between w-full"
                  >
                    <div>
                      <ProjectVisualPreview project={project} />

                      <div className="p-6 sm:p-7 space-y-5 relative z-10">
                        <p className="text-sm text-ink-secondary leading-relaxed">
                          {project.tagline}
                        </p>

                        {/* Compact Pipeline Strip */}
                        <div className="p-3.5 rounded-xl bg-canvas border border-hairline flex items-center justify-between gap-2 overflow-x-auto">
                          <div className="flex items-center gap-2 text-[11px] font-mono text-ink shrink-0">
                            <span className="px-2 py-0.5 rounded bg-surface border border-hairline text-accent font-bold">
                              UI
                            </span>
                            <span>Client</span>
                          </div>
                          <svg width="36" height="12" viewBox="0 0 36 12" className="text-accent shrink-0" aria-hidden="true">
                            <line x1="0" y1="6" x2="30" y2="6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" className="animate-dash-flow" />
                            <polygon points="30,3 36,6 30,9" fill="currentColor" />
                          </svg>
                          <div className="flex items-center gap-2 text-[11px] font-mono text-ink shrink-0">
                            <span className="px-2 py-0.5 rounded bg-surface border border-hairline text-ink font-bold">
                              API
                            </span>
                            <span>{project.id === 'urbanserve' ? 'PHP 8' : 'Express + Socket.io'}</span>
                          </div>
                          <svg width="36" height="12" viewBox="0 0 36 12" className="text-accent shrink-0" aria-hidden="true">
                            <line x1="0" y1="6" x2="30" y2="6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" className="animate-dash-flow" />
                            <polygon points="30,3 36,6 30,9" fill="currentColor" />
                          </svg>
                          <div className="flex items-center gap-2 text-[11px] font-mono text-ink shrink-0">
                            <span className="px-2 py-0.5 rounded bg-surface border border-hairline text-ink font-bold">
                              DB
                            </span>
                            <span>{project.id === 'urbanserve' ? 'MySQL 3NF' : 'MongoDB + S3'}</span>
                          </div>
                        </div>

                        <div className="text-xs font-mono text-ink-muted">
                          {(project.technologies || []).slice(0, 7).join(' · ')}
                        </div>
                      </div>
                    </div>

                    <div className="px-6 sm:px-7 py-5 border-t border-hairline flex flex-wrap items-center justify-between gap-3 bg-canvas/40 relative z-10">
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="text-xs font-semibold text-accent hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
                        >
                          <span>Full Specs{screenshots.length > 0 ? ` (${screenshots.length})` : ''}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>

                        {deepDiveHref && (
                          <button
                            type="button"
                            onClick={() => {
                              if (onLaunchLab) {
                                onLaunchLab(project.id);
                              } else {
                                window.location.hash = deepDiveHref;
                              }
                            }}
                            className="text-xs font-medium text-ink-secondary hover:text-ink inline-flex items-center gap-1 whitespace-nowrap"
                          >
                            <span>Interactive Showcase</span>
                            <ArrowDown className="w-3 h-3" />
                          </button>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-shimmer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-accent-ink text-xs font-bold transition-colors whitespace-nowrap"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Live Demo</span>
                          </a>
                        )}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface hover:bg-subtle border border-hairline text-ink text-xs font-semibold transition-colors whitespace-nowrap"
                            title="GitHub Repository"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>GitHub</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>

      {/* Project Specs Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full rounded-2xl bg-surface border border-hairline overflow-hidden max-h-[90vh] overflow-y-auto relative shadow-2xl text-ink"
            >
              <div className="relative">
                <ProjectVisualPreview project={selectedProject} />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 rounded-lg bg-canvas/85 hover:bg-canvas border border-hairline text-ink transition-colors z-20"
                  aria-label="Close project details"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <p className="text-sm text-ink-secondary leading-relaxed">{selectedProject.tagline}</p>

                {Array.isArray(selectedProject.screenshots) &&
                  selectedProject.screenshots.filter(Boolean).length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-mono text-ink-muted flex items-center gap-1.5">
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>Application Screenshots</span>
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {selectedProject.screenshots.filter(Boolean).map((src, i) => (
                          <a
                            key={i}
                            href={src}
                            target="_blank"
                            rel="noreferrer"
                            className="block rounded-xl overflow-hidden border border-hairline"
                          >
                            <img
                              src={src}
                              alt={`${selectedProject.title} screenshot ${i + 1}`}
                              referrerPolicy="no-referrer"
                              className="w-full h-36 object-cover hover:scale-105 transition-transform"
                            />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                <div className="space-y-3">
                  <h4 className="text-xs font-mono text-ink-muted flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-accent" />
                    <span>Engineering Deliverables</span>
                  </h4>
                  <div className="space-y-2.5">
                    {(selectedProject.highlights || []).map((h, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-ink-secondary leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono text-ink-muted mb-2">Technology Stack</h4>
                  <div className="text-xs font-mono text-ink-secondary">
                    {(selectedProject.technologies || []).join(' · ')}
                  </div>
                </div>

                <div className="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {selectedProject.github && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-accent-ink text-xs font-bold"
                      >
                        <Github className="w-4 h-4" />
                        <span>Open on GitHub</span>
                      </a>
                    )}
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-subtle border border-hairline text-ink text-xs font-semibold"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Open Live Demo</span>
                      </a>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2 rounded-xl bg-subtle hover:bg-hairline text-ink text-xs font-medium"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
