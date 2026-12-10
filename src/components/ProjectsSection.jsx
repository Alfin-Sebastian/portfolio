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
} from 'lucide-react';
import { Reveal, SpotlightCard, ImageCurtainReveal } from './MotionPrimitives';
import swipeRideCover from '../assets/images/project_swiperide_showcase_1796723907065.jpg';
import urbanServeCover from '../assets/images/urbanserve_showcase_v2_1796884789098.jpg';
import abstractLayersCover from '../assets/images/project_abstract_layers_1796724326180.jpg';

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

  const getProjectCover = (project) => {
    if (project.id === 'swiperide') return swipeRideCover;
    if (project.id === 'urbanserve') return urbanServeCover;
    if (Array.isArray(project.screenshots) && project.screenshots[0]) return project.screenshots[0];
    return abstractLayersCover;
  };

  return (
    <section id="projects" className="py-20 relative border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-mono text-cobalt-600 dark:text-cobalt-500 font-semibold">
                03. Selected Visual Works
              </div>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
                Projects &amp;{' '}
                <span className="font-serif italic font-semibold text-cobalt-600 dark:text-cobalt-500">
                  Visual Systems
                </span>
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Full-stack applications built with MERN and PHP/MySQL. Explore visual showcases, inspect deliverables, or launch interactive labs.
              </p>
            </div>

            {categories.length > 2 && (
              <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-subtle border border-hairline self-start">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                      activeFilter === cat
                        ? 'bg-surface text-cobalt-600 dark:text-cobalt-500 font-semibold shadow-sm'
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

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="p-10 text-center rounded-2xl studio-card max-w-xl mx-auto space-y-2">
            <p className="text-sm font-mono text-ink-secondary">No projects match this category right now.</p>
            {activeFilter !== 'All' && (
              <button
                type="button"
                onClick={() => setFilter('All')}
                className="text-xs font-mono text-cobalt-600 dark:text-cobalt-500 hover:underline"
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
              const coverSrc = getProjectCover(project);

              return (
                <Reveal key={project.id} delay={idx * 100} className="flex">
                  <SpotlightCard
                    tilt
                    as="article"
                    className="aurora-card group rounded-2xl studio-card studio-card-hover overflow-hidden flex flex-col justify-between w-full"
                  >
                    <div>
                      <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-subtle border-b border-hairline">
                        <ImageCurtainReveal delay={idx * 90} className="w-full h-full">
                          <img
                            src={coverSrc}
                            alt={project.title}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          />
                        </ImageCurtainReveal>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />
                        <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3 text-white">
                          <div>
                            <div className="text-[11px] font-mono text-amber-400">
                              {project.category} · {project.type}
                            </div>
                            <h3 className="text-xl sm:text-2xl font-display font-bold leading-snug">
                              {project.title}
                            </h3>
                          </div>
                        </div>
                      </div>

                      <div className="p-6 sm:p-7 space-y-5 relative z-10">
                        <p className="text-sm text-ink-secondary leading-relaxed line-clamp-2">
                          {project.tagline}
                        </p>

                        {/* Animated Visual Flow Diagram SVG */}
                        <div className="p-3.5 rounded-xl bg-subtle/60 border border-hairline flex items-center justify-between gap-2 overflow-x-auto">
                          <div className="flex items-center gap-2 text-[11px] font-mono text-ink shrink-0">
                            <span className="w-6 h-6 rounded-md bg-cobalt-600 text-white flex items-center justify-center font-bold">
                              UI
                            </span>
                            <span>Client</span>
                          </div>
                          <svg width="38" height="12" viewBox="0 0 38 12" className="text-cobalt-600 shrink-0" aria-hidden="true">
                            <line x1="0" y1="6" x2="32" y2="6" stroke="currentColor" strokeWidth="1.75" strokeDasharray="4 4" className="animate-dash-flow" />
                            <polygon points="32,3 38,6 32,9" fill="currentColor" />
                          </svg>
                          <div className="flex items-center gap-2 text-[11px] font-mono text-ink shrink-0">
                            <span className="w-6 h-6 rounded-md bg-amber-500 text-white flex items-center justify-center font-bold">
                              API
                            </span>
                            <span>{project.id === 'urbanserve' ? 'PHP' : 'Node/Socket'}</span>
                          </div>
                          <svg width="38" height="12" viewBox="0 0 38 12" className="text-cobalt-600 shrink-0" aria-hidden="true">
                            <line x1="0" y1="6" x2="32" y2="6" stroke="currentColor" strokeWidth="1.75" strokeDasharray="4 4" className="animate-dash-flow" />
                            <polygon points="32,3 38,6 32,9" fill="currentColor" />
                          </svg>
                          <div className="flex items-center gap-2 text-[11px] font-mono text-ink shrink-0">
                            <span className="w-6 h-6 rounded-md bg-emerald-600 text-white flex items-center justify-center font-bold">
                              DB
                            </span>
                            <span>{project.id === 'urbanserve' ? 'MySQL 3NF' : 'Mongo + S3'}</span>
                          </div>
                        </div>

                        <div className="text-xs font-mono text-ink-muted pt-1">
                          {(project.technologies || []).slice(0, 6).join(' · ')}
                        </div>
                      </div>
                    </div>

                    <div className="px-6 sm:px-7 py-5 border-t border-hairline flex flex-wrap items-center justify-between gap-3 bg-subtle/30 relative z-10">
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="text-xs font-semibold text-cobalt-600 dark:text-cobalt-500 hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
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
                            <span>Interactive Lab</span>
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
                            className="btn-shimmer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cobalt-600 hover:bg-cobalt-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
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
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-2xl w-full rounded-2xl bg-surface border border-hairline overflow-hidden max-h-[90vh] overflow-y-auto relative shadow-2xl text-ink"
          >
            <div className="relative h-48 w-full bg-subtle">
              <img
                src={getProjectCover(selectedProject)}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-black/60 hover:bg-black/80 text-white transition-colors"
                aria-label="Close project details"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <div className="text-xs font-mono text-amber-400">
                  {selectedProject.category} · {selectedProject.type}
                </div>
                <h3 className="text-2xl font-display font-bold mt-0.5">
                  {selectedProject.title}
                </h3>
              </div>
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
                  <Layers className="w-3.5 h-3.5" />
                  <span>Engineering Deliverables</span>
                </h4>
                <div className="space-y-2">
                  {(selectedProject.highlights || []).map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-ink-secondary leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-cobalt-600 dark:text-cobalt-500 shrink-0 mt-0.5" />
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
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cobalt-600 hover:bg-cobalt-700 text-white text-xs font-semibold"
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
          </div>
        </div>
      )}
    </section>
  );
}
