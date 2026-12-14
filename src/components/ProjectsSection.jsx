import React, { useState, useEffect } from 'react';
import {
  ExternalLink,
  Github,
  CheckCircle2,
  X,
  ArrowRight,
  Image as ImageIcon,
  Layers,
  Compass,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal, SpotlightCard } from './MotionPrimitives';
import { useExperienceMode } from '../context/ExperienceModeContext';
import swipeRideImg from '../assets/images/project_swiperide_showcase_1796723907065.jpg';
import urbanServeImg from '../assets/images/urbanserve_showcase_v2_1796884789098.jpg';

export default function ProjectsSection({ projects = [] }) {
  const { openWorld } = useExperienceMode();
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

  const swipeRideProject = (projects || []).find((p) => p.id === 'swiperide');
  const urbanServeProject = (projects || []).find((p) => p.id === 'urbanserve');
  const extraProjects = (projects || []).filter(
    (p) => p.id !== 'swiperide' && p.id !== 'urbanserve'
  );

  return (
    <section id="projects" className="py-16 sm:py-20 scroll-mt-24 relative border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Monograph Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-hairline">
            <div className="space-y-2.5 max-w-2xl">
              <div className="text-xs font-mono text-accent font-semibold">
                Selected Works · Monograph Plates
              </div>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
                Two Full-Stack{' '}
                <span className="text-accent">Web Applications</span>
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Concise architectural summaries for quick review. Open either project inside
                The Exhibition to step through interactive product flows and schema views.
              </p>
            </div>

            <button
              type="button"
              onClick={() => openWorld('swiperide')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-lime text-[#090A0F] border border-[#090A0F]/15 text-xs font-bold hover:opacity-90 transition-opacity whitespace-nowrap self-start shrink-0"
            >
              <Compass className="w-4 h-4" />
              <span>Open Case Studies in Exhibition</span>
            </button>
          </div>
        </Reveal>

        {/* Spread 01: SwipeRide (High-Contrast Obsidian Feature Spread) */}
        {swipeRideProject && (
          <Reveal delay={40}>
            <article className="rounded-3xl bg-[#090A0F] text-[#F5F5EC] border border-[#222531] overflow-hidden shadow-lg grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[380px] bg-[#11131A]">
                <img
                  src={swipeRideImg}
                  alt="Concept visual for SwipeRide hybrid ride-matching platform"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#090A0F] via-[#090A0F]/30 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-[#D4D4D8]">
                  <span>Concept Showcase Visual</span>
                  <span className="text-[#C9F31D] font-semibold">MERN + Socket.io</span>
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#A1A1AA]">
                    <span className="text-[#C9F31D] font-bold">
                      01 · {swipeRideProject.type || 'Major Project'}
                    </span>
                    <span>{swipeRideProject.category}</span>
                  </div>

                  <h3 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-[#F5F5EC]">
                    {swipeRideProject.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                    {swipeRideProject.tagline}
                  </p>

                  {/* Factual Highlights */}
                  <ul className="space-y-2 pt-2 border-t border-[#222531]">
                    {(swipeRideProject.highlights || []).slice(0, 3).map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-[#A1A1AA] leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#C9F31D] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#222531]">
                  <div className="text-[11px] font-mono text-[#A1A1AA]">
                    {(swipeRideProject.technologies || []).slice(0, 8).join(' · ')}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => openWorld('swiperide')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C9F31D] hover:bg-[#d8fa4d] text-[#090A0F] text-xs font-bold transition-colors whitespace-nowrap"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>Simulate Ride in Act II</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(swipeRideProject)}
                      className="px-4 py-2.5 rounded-xl bg-[#11131A] hover:bg-[#191C26] border border-[#2A2E3D] text-xs font-semibold text-[#F5F5EC] transition-colors"
                    >
                      Full Project Brief
                    </button>
                    {swipeRideProject.github && (
                      <a
                        href={swipeRideProject.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#11131A] hover:bg-[#191C26] border border-[#2A2E3D] text-xs font-semibold text-[#A1A1AA] hover:text-[#F5F5EC] transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* Spread 02: UrbanServe (Inverted Asymmetric Surface Plate) */}
        {urbanServeProject && (
          <Reveal delay={60}>
            <article className="rounded-3xl bg-surface text-ink border border-hairline overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6 order-2 lg:order-1">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ink-muted">
                    <span className="text-accent font-bold">
                      02 · {urbanServeProject.type || 'Collaborative Mini-Project'}
                    </span>
                    <span>{urbanServeProject.category}</span>
                  </div>

                  <h3 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-ink">
                    {urbanServeProject.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {urbanServeProject.tagline}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-hairline">
                    {(urbanServeProject.highlights || []).slice(0, 3).map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-ink-secondary leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 pt-4 border-t border-hairline">
                  <div className="text-[11px] font-mono text-ink-muted">
                    {(urbanServeProject.technologies || []).join(' · ')}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => openWorld('urbanserve')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-lime hover:bg-lime-400 text-[#090A0F] border border-[#090A0F]/15 text-xs font-bold transition-colors whitespace-nowrap"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>Explore 3 Portals in Act III</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(urbanServeProject)}
                      className="px-4 py-2.5 rounded-xl bg-canvas hover:bg-subtle border border-hairline text-xs font-semibold text-ink transition-colors"
                    >
                      Full Project Brief
                    </button>
                    {urbanServeProject.github && (
                      <a
                        href={urbanServeProject.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-canvas hover:bg-subtle border border-hairline text-xs font-semibold text-ink-secondary hover:text-ink transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[380px] bg-[#090A0F] order-1 lg:order-2">
                <img
                  src={urbanServeImg}
                  alt="Concept visual for UrbanServe local service management platform"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#090A0F] via-[#090A0F]/30 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-[#D4D4D8]">
                  <span>Concept Showcase Visual</span>
                  <span className="text-[#C9F31D] font-semibold">PHP 8 + 11-Table MySQL</span>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* Additional Admin-Published Projects (Preserved CMS Support) */}
        {extraProjects.length > 0 && (
          <div className="space-y-6 pt-8 border-t border-hairline">
            <div className="flex items-center justify-between">
              <div className="text-xs font-mono text-accent uppercase tracking-wider font-semibold">
                Additional Published Builds ({extraProjects.length})
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {extraProjects.map((project, idx) => {
                const screenshots = Array.isArray(project.screenshots)
                  ? project.screenshots.filter(Boolean)
                  : [];
                return (
                  <Reveal key={project.id} delay={idx * 70}>
                    <SpotlightCard
                      tilt
                      className="rounded-2xl studio-card studio-card-hover p-6 space-y-4 flex flex-col justify-between h-full"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between text-xs font-mono text-ink-muted">
                          <span className="text-accent font-semibold">{project.category}</span>
                          <span>{project.type}</span>
                        </div>
                        <h3 className="text-xl font-display font-bold text-ink">{project.title}</h3>
                        <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                          {project.tagline}
                        </p>
                        {screenshots[0] && (
                          <div className="rounded-xl overflow-hidden border border-hairline h-44">
                            <img
                              src={screenshots[0]}
                              alt={project.title}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                      </div>
                      <div className="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="text-xs font-semibold text-accent hover:underline inline-flex items-center gap-1"
                        >
                          <span>Full Overview</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                        <div className="flex items-center gap-2">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-lime text-[#090A0F] text-xs font-bold"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              <span>Live</span>
                            </a>
                          )}
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-subtle border border-hairline text-ink text-xs font-semibold"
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
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full rounded-3xl bg-surface border border-hairline overflow-hidden max-h-[90vh] overflow-y-auto relative shadow-2xl text-ink"
            >
              <div className="p-6 sm:p-8 border-b border-hairline flex items-start justify-between gap-4 bg-subtle/40">
                <div>
                  <div className="text-xs font-mono text-accent font-semibold">
                    {selectedProject.category} · {selectedProject.type}
                  </div>
                  <h3 className="text-2xl font-display font-extrabold text-ink mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-xl bg-surface hover:bg-subtle border border-hairline text-ink transition-colors shrink-0"
                  aria-label="Close project details"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <p className="text-sm text-ink-secondary leading-relaxed">
                  {selectedProject.tagline}
                </p>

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
                              loading="lazy"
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
                    <span>Key Capabilities</span>
                  </h4>
                  <div className="space-y-2.5">
                    {(selectedProject.highlights || []).map((h, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono text-ink-muted mb-2">Technologies Used</h4>
                  <div className="text-xs font-mono text-ink">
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
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-lime text-[#090A0F] text-xs font-bold border border-[#090A0F]/15"
                      >
                        <Github className="w-4 h-4" />
                        <span>View Repository</span>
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
                        <span>Live Link</span>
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
