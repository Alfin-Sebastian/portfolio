import React, { useState, useEffect } from 'react';
import {
  ExternalLink,
  Github,
  CheckCircle2,
  X,
  ArrowRight,
  Image as ImageIcon,
  Layers,
  Car,
  Briefcase,
  ArrowDownRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal, SpotlightCard } from './MotionPrimitives';
import SwipeRideDeepDive from './SwipeRideDeepDive';
import UrbanServeSimulator from './UrbanServeSimulator';
import swipeRideImg from '../assets/images/project_swiperide_showcase_1796723907065.jpg';
import urbanServeImg from '../assets/images/urbanserve_showcase_v2_1796884789098.jpg';

export default function ProjectsSection({ projects = [] }) {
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

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="projects" className="py-24 scroll-mt-24 relative border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Case Studies Editorial Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-hairline">
            <div className="space-y-3 max-w-2xl">
              <div className="text-xs font-mono text-accent font-semibold">
                Selected Work
              </div>
              <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
                Two Interactive{' '}
                <span className="text-accent">Web Applications</span>
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Explore how each application works from a user&apos;s perspective. Step through
                ride stages in SwipeRide or test Customer, Provider, and Admin portals in
                UrbanServe.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 self-start shrink-0">
              {swipeRideProject && (
                <button
                  type="button"
                  onClick={() => jumpTo('deep-dive')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-lime text-[#090A0F] border border-[#090A0F]/15 text-xs font-bold hover:opacity-90 transition-opacity whitespace-nowrap"
                >
                  <Car className="w-3.5 h-3.5" />
                  <span>SwipeRide Demo</span>
                </button>
              )}
              {urbanServeProject && (
                <button
                  type="button"
                  onClick={() => jumpTo('urbanserve-deep-dive')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface text-ink border border-hairline hover:border-accent text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Briefcase className="w-3.5 h-3.5 text-accent" />
                  <span>UrbanServe Demo</span>
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Editorial Visual Plates for SwipeRide & UrbanServe */}
        <Reveal delay={40}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {swipeRideProject && (
              <button
                type="button"
                onClick={() => jumpTo('deep-dive')}
                className="group relative rounded-3xl overflow-hidden border border-hairline bg-surface text-left flex flex-col justify-end min-h-[290px] sm:min-h-[330px] shadow-sm transition-transform duration-300 hover:-translate-y-1"
              >
                <img
                  src={swipeRideImg}
                  alt="SwipeRide real-time mobility showcase"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#090A0F]/95 via-[#090A0F]/75 to-transparent"
                />
                <div className="relative z-10 p-6 sm:p-7 flex items-end justify-between gap-4 text-[#F5F5EC]">
                  <div className="space-y-1.5">
                    <div className="text-xs font-mono text-[#C9F31D]">
                      Case Study 01 · MERN Stack &amp; Socket.io
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-display font-extrabold leading-tight">
                      SwipeRide
                    </h3>
                    <p className="text-xs sm:text-sm text-[#D4D4D8] max-w-md">
                      Hybrid Quick, Swipe &amp; Smart ride matching with live route maps and AWS S3 SOS safety audio.
                    </p>
                  </div>
                  <span className="p-3 rounded-xl bg-[#C9F31D] text-[#090A0F] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5">
                    <ArrowDownRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            )}

            {urbanServeProject && (
              <button
                type="button"
                onClick={() => jumpTo('urbanserve-deep-dive')}
                className="group relative rounded-3xl overflow-hidden border border-hairline bg-surface text-left flex flex-col justify-end min-h-[290px] sm:min-h-[330px] shadow-sm transition-transform duration-300 hover:-translate-y-1"
              >
                <img
                  src={urbanServeImg}
                  alt="UrbanServe local service marketplace interface"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#090A0F]/95 via-[#090A0F]/75 to-transparent"
                />
                <div className="relative z-10 p-6 sm:p-7 flex items-end justify-between gap-4 text-[#F5F5EC]">
                  <div className="space-y-1.5">
                    <div className="text-xs font-mono text-[#C9F31D]">
                      Case Study 02 · PHP 8 &amp; 11-Table MySQL
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-display font-extrabold leading-tight">
                      UrbanServe
                    </h3>
                    <p className="text-xs sm:text-sm text-[#D4D4D8] max-w-md">
                      Role-separated local services platform with multi-filter search, custom provider rates, and admin reply threads.
                    </p>
                  </div>
                  <span className="p-3 rounded-xl bg-[#C9F31D] text-[#090A0F] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5">
                    <ArrowDownRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            )}
          </div>
        </Reveal>

        {/* Independent Case Study 01: SwipeRide (Dark Mobility Theater) */}
        {swipeRideProject && (
          <SwipeRideDeepDive
            project={swipeRideProject}
            onInspectSpecs={() => setSelectedProject(swipeRideProject)}
          />
        )}

        {/* Independent Case Study 02: UrbanServe (Warm Editorial Marketplace Blueprint) */}
        {urbanServeProject && (
          <UrbanServeSimulator
            project={urbanServeProject}
            onInspectSpecs={() => setSelectedProject(urbanServeProject)}
          />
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
