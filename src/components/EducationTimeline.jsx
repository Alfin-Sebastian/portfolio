import React, { useEffect, useRef, useState } from 'react';
import {
  GraduationCap,
  Briefcase,
  Calendar,
  MapPin,
  Trophy,
  Languages,
  CheckCircle2,
  Compass,
  Award,
  ChevronDown,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal, SpotlightCard } from './MotionPrimitives';
import { useExperienceMode } from '../context/ExperienceModeContext';
import journeyStudioImg from '../assets/images/journey_hackathon_studio_1796724323732.jpg';

export default function EducationTimeline({
  experience = [],
  education = [],
  events = [],
  languages = [],
}) {
  const { openWorld } = useExperienceMode();
  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedEduIdx, setExpandedEduIdx] = useState(0);
  const [spineProgress, setSpineProgress] = useState(0);
  const timelineRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setSpineProgress(1);
      return;
    }

    let rafId = null;
    const updateSpine = () => {
      const el = timelineRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const triggerY = window.innerHeight * 0.72;
        const traveled = triggerY - rect.top;
        const total = Math.max(rect.height, 1);
        const ratio = Math.min(Math.max(traveled / total, 0.12), 1);
        setSpineProgress(ratio);
      }
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateSpine);
      }
    };

    updateSpine();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [activeFilter]);

  const expList = Array.isArray(experience) ? experience : [];
  const eduList = Array.isArray(education) ? education : [];
  const evtList = Array.isArray(events) ? events : [];
  const langList = Array.isArray(languages) ? languages : [];

  const filterOptions = [
    {
      id: 'all',
      label: 'All Milestones',
      count: expList.length + eduList.length + evtList.length + langList.length,
    },
    ...(expList.length > 0
      ? [{ id: 'work', label: 'Work', count: expList.length, icon: Briefcase }]
      : []),
    { id: 'education', label: 'Education', count: eduList.length, icon: GraduationCap },
    { id: 'events', label: 'Hackathons', count: evtList.length, icon: Trophy },
    { id: 'languages', label: 'Languages', count: langList.length, icon: Languages },
  ];

  const effectiveFilter = filterOptions.some((f) => f.id === activeFilter) ? activeFilter : 'all';

  const isAll = effectiveFilter === 'all';
  const isWork = effectiveFilter === 'work';
  const isEdu = effectiveFilter === 'education';
  const isEvents = effectiveFilter === 'events';
  const isLanguages = effectiveFilter === 'languages';

  return (
    <section id="timeline" className="py-16 sm:py-20 scroll-mt-24 relative border-t border-hairline">
      <span id="education" className="absolute -top-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header + Animated Filter Bar */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-mono text-accent font-semibold">
              Academic &amp; Milestone Journey
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
              {expList.length > 0 ? 'Experience & ' : 'Education & '}
              <span className="text-accent">Growth Timeline</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Academic foundations at MG University and SB HSS paired with hackathons, IIC workshops,
              and multilingual fluency. Click any milestone to expand subjects.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-subtle border border-hairline self-start shrink-0">
            {filterOptions.map((f) => {
              const Icon = f.icon;
              const isActive = effectiveFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFilter(f.id)}
                  className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#090A0F] font-bold'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="timeline-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-lime border border-[#090A0F]/15"
                    />
                  )}
                  {Icon && <Icon className="w-3.5 h-3.5 relative z-10" />}
                  <span className="relative z-10">{f.label}</span>
                  {f.count > 0 && (
                    <span
                      className={`text-[11px] font-mono tabular-nums relative z-10 ${
                        isActive ? 'text-[#090A0F]/75' : 'text-ink-muted'
                      }`}
                    >
                      ({f.count})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Editorial Trajectory Anchor with Collaborative Studio Photo */}
        <Reveal delay={60}>
          <div className="rounded-3xl bg-surface border border-hairline overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-accent font-semibold">
                <Compass className="w-4 h-4" />
                <span>Changanacherry &amp; Kottayam · 2020 — 2026</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-ink leading-snug">
                From foundational computer science to full-stack product engineering
              </h3>
              <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                Progressing from SB HSS Computer Science fundamentals into full-stack systems
                design at Kristu Jyothi College (MG University), building UrbanServe and SwipeRide
                alongside hackathons and verified industry learning.
              </p>
            </div>
            <div className="lg:col-span-5 relative min-h-[200px] border-t lg:border-t-0 lg:border-l border-hairline">
              <img
                src={journeyStudioImg}
                alt="Collaborative software engineering studio session"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </Reveal>

        {/* Dedicated: Events */}
        {isEvents && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {evtList.length === 0 ? (
              <div className="col-span-full p-8 text-center studio-card rounded-2xl">
                <p className="text-sm font-mono text-ink-muted">No hackathons or workshops listed.</p>
              </div>
            ) : (
              evtList.map((ev, idx) => (
                <Reveal key={idx} delay={idx * 65}>
                  <SpotlightCard className="h-full p-6 rounded-2xl studio-card studio-card-hover space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-ink-muted">
                      <span className="text-accent font-semibold">{ev.type}</span>
                      <span>{ev.tag}</span>
                    </div>
                    <h3 className="text-lg font-display font-bold text-ink">{ev.title}</h3>
                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {ev.description}
                    </p>
                  </SpotlightCard>
                </Reveal>
              ))
            )}
          </div>
        )}

        {/* Dedicated: Languages */}
        {isLanguages && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {langList.length === 0 ? (
              <div className="col-span-full p-8 text-center studio-card rounded-2xl">
                <p className="text-sm font-mono text-ink-muted">No language entries listed.</p>
              </div>
            ) : (
              langList.map((lang, idx) => (
                <Reveal key={idx} delay={idx * 70}>
                  <SpotlightCard className="h-full p-6 rounded-2xl studio-card studio-card-hover space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <span className="text-3xl p-2.5 rounded-xl bg-subtle border border-hairline">
                          {lang.flag || '🌐'}
                        </span>
                        <div>
                          <h3 className="text-xl font-display font-bold text-ink">{lang.name}</h3>
                          <p className="text-xs text-ink-secondary mt-0.5">
                            {lang.level || lang.description || 'Fluent'}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-semibold text-accent">
                        {lang.badge || 'Fluent'}
                      </span>
                    </div>

                    {lang.proficiency && (
                      <div className="pt-3 border-t border-hairline flex items-center justify-between text-xs text-ink-secondary">
                        <span className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                          <span>Benchmark</span>
                        </span>
                        <span className="font-semibold text-ink">{lang.proficiency}</span>
                      </div>
                    )}
                  </SpotlightCard>
                </Reveal>
              ))
            )}
          </div>
        )}

        {/* All / Work / Education Split */}
        {(isAll || isWork || isEdu) && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className={`${isAll ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-8`}>
              {(isAll || isWork) && expList.length > 0 && (
                <div className="space-y-4">
                  <div className="text-xs font-mono text-ink-muted flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-accent" />
                    <span>Work &amp; Industry Experience</span>
                  </div>

                  <div className="space-y-4">
                    {expList.map((item, idx) => (
                      <Reveal key={idx} delay={idx * 65}>
                        <SpotlightCard className="p-6 rounded-2xl studio-card studio-card-hover space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                            <span className="text-accent font-semibold flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5" />
                              {item.period}
                            </span>
                            <span className="text-ink font-semibold text-xs">
                              {item.status || 'Active'}
                            </span>
                          </div>
                          <div>
                            <h3 className="text-lg font-display font-bold text-ink">{item.role}</h3>
                            <p className="text-sm text-ink-secondary font-medium">{item.company}</p>
                            {item.location && (
                              <p className="text-xs text-ink-muted flex items-center gap-1 mt-1">
                                <MapPin className="w-3 h-3" />
                                {item.location}
                              </p>
                            )}
                          </div>
                          {item.description && (
                            <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                              {item.description}
                            </p>
                          )}
                          {item.technologies && item.technologies.length > 0 && (
                            <div className="pt-2 border-t border-hairline text-xs font-mono text-ink-muted">
                              {item.technologies.join(' · ')}
                            </div>
                          )}
                        </SpotlightCard>
                      </Reveal>
                    ))}
                  </div>
                </div>
              )}

              {(isAll || isEdu) && eduList.length > 0 && (
                <div className="space-y-4">
                  <div className="text-xs font-mono text-ink-muted flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-accent" />
                    <span>Academic Trajectory · Scroll-Connected</span>
                  </div>

                  <div ref={timelineRef} className="relative pl-7 space-y-5">
                    <div
                      className="absolute left-2.5 top-4 bottom-4 w-[2px] bg-hairline rounded-full"
                      aria-hidden="true"
                    />
                    <div
                      className="absolute left-2.5 top-4 bottom-4 w-[2px] origin-top rounded-full transition-transform duration-150 ease-out"
                      style={{
                        transform: `scaleY(${spineProgress})`,
                        background: 'linear-gradient(180deg, #C9F31D 0%, #4A600D 100%)',
                        boxShadow: '0 0 10px rgba(201, 243, 29, 0.35)',
                      }}
                      aria-hidden="true"
                    />
                    {eduList.map((edu, idx) => {
                      const threshold =
                        eduList.length > 1 ? (idx / (eduList.length - 1)) * 0.78 : 0.15;
                      const nodeActive = spineProgress >= threshold;
                      const isExpanded = expandedEduIdx === idx;

                      return (
                        <Reveal key={idx} delay={idx * 65}>
                          <div className="relative">
                            <span
                              className={`absolute -left-[23px] top-6 w-3 h-3 rounded-full ring-4 ring-canvas transition-all duration-300 ${
                                nodeActive
                                  ? 'bg-lime border border-[#090A0F] scale-110 shadow-[0_0_12px_rgba(201,243,29,0.65)]'
                                  : 'bg-hairline scale-90'
                              }`}
                              aria-hidden="true"
                            />
                            <SpotlightCard className="p-5 sm:p-6 rounded-2xl studio-card studio-card-hover space-y-2.5">
                              <button
                                type="button"
                                onClick={() => setExpandedEduIdx(isExpanded ? -1 : idx)}
                                className="w-full text-left space-y-2.5 focus:outline-none"
                                aria-expanded={isExpanded}
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                                  <span className="text-accent font-semibold flex items-center gap-1.5 tabular-nums">
                                    <Calendar className="w-3.5 h-3.5" />
                                    {edu.period}
                                  </span>
                                  <div className="flex items-center gap-2">
                                    <span className="text-[11px] font-mono font-semibold text-ink">
                                      {edu.status}
                                    </span>
                                    <ChevronDown
                                      className={`w-4 h-4 text-ink-muted transition-transform ${
                                        isExpanded ? 'rotate-180 text-accent' : ''
                                      }`}
                                    />
                                  </div>
                                </div>
                                <div>
                                  <h3 className="text-lg font-display font-bold text-ink">
                                    {edu.degree}
                                  </h3>
                                  <p className="text-sm text-ink-secondary font-medium mt-0.5">
                                    {edu.institution}
                                  </p>
                                  {(edu.university || edu.location) && (
                                    <p className="text-xs font-mono text-ink-muted mt-1 flex flex-wrap items-center gap-2">
                                      {edu.university && (
                                        <span className="text-accent font-semibold">{edu.university}</span>
                                      )}
                                      {edu.university && edu.location && (
                                        <span aria-hidden="true">·</span>
                                      )}
                                      {edu.location && <span>{edu.location}</span>}
                                    </p>
                                  )}
                                </div>
                              </button>

                              <AnimatePresence initial={false}>
                                {isExpanded && edu.coursework && edu.coursework.length > 0 && (
                                  <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden pt-3 border-t border-hairline"
                                  >
                                    <div className="text-[11px] font-mono uppercase tracking-wider text-ink-muted mb-1.5">
                                      Core Subjects &amp; Focus
                                    </div>
                                    <div className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                                      {edu.coursework.join(' · ')}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </SpotlightCard>
                          </div>
                        </Reveal>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {isAll && (
              <div className="lg:col-span-5 space-y-8">
                {/* Clean Hairline-Ruled Hackathons & Workshops Ledger */}
                {evtList.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono text-ink-muted">
                      <span className="flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-accent" />
                        <span>Hackathons &amp; Workshops</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveFilter('events')}
                        className="text-accent hover:underline font-semibold"
                      >
                        View all ({evtList.length}) →
                      </button>
                    </div>

                    <div className="border-y border-hairline divide-y divide-hairline">
                      {evtList.map((ev, idx) => (
                        <div key={idx} className="py-4 space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-mono text-ink-muted">
                            <span className="text-accent font-semibold">{ev.type}</span>
                            <span>{ev.tag}</span>
                          </div>
                          <h4 className="text-sm font-display font-bold text-ink">{ev.title}</h4>
                          <p className="text-xs text-ink-secondary leading-relaxed">
                            {ev.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Exhibition Archive Bridge */}
                <button
                  type="button"
                  onClick={() => openWorld('archive')}
                  className="w-full text-left p-5 rounded-2xl bg-surface border border-hairline hover:border-accent transition-colors space-y-2 group"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-accent font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5" />
                      <span>The Exhibition · Act V Dossier</span>
                    </span>
                    <Compass className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                  </div>
                  <div className="font-display font-bold text-base text-ink">
                    Explore 2020–2026 Chronological Archive
                  </div>
                  <p className="text-xs text-ink-secondary">
                    Step through academic milestones, hackathons, and verified credentials interactively.
                  </p>
                </button>

                {langList.length > 0 && (
                  <div className="p-6 rounded-2xl bg-surface border border-hairline space-y-4">
                    <div className="flex items-center justify-between text-xs font-mono text-ink-muted">
                      <span className="flex items-center gap-2">
                        <Languages className="w-4 h-4 text-accent" />
                        <span>Languages &amp; Communication</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveFilter('languages')}
                        className="text-accent hover:underline font-semibold"
                      >
                        Details ({langList.length}) →
                      </button>
                    </div>

                    <div className="divide-y divide-hairline">
                      {langList.map((lang, idx) => (
                        <div
                          key={idx}
                          className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-2"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xl">{lang.flag || '🌐'}</span>
                            <div>
                              <div className="text-sm font-semibold text-ink">{lang.name}</div>
                              <div className="text-xs text-ink-muted">
                                {lang.level || lang.description || 'Fluent'}
                              </div>
                            </div>
                          </div>
                          <span className="text-xs font-mono text-accent font-semibold whitespace-nowrap">
                            {lang.badge || 'Fluent'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
