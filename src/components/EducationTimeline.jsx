import React, { useEffect, useRef, useState } from 'react';
import {
  GraduationCap,
  Briefcase,
  Calendar,
  MapPin,
  Trophy,
  Languages,
  CheckCircle2,
} from 'lucide-react';
import { Reveal, SpotlightCard, ImageCurtainReveal } from './MotionPrimitives';
import journeyStudioImg from '../assets/images/journey_hackathon_studio_1796724323732.jpg';

export default function EducationTimeline({
  experience = [],
  education = [],
  events = [],
  languages = [],
}) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [imgError, setImgError] = useState(false);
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
        const ratio = Math.min(Math.max(traveled / total, 0.08), 1);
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
    <section id="timeline" className="py-20 relative border-t border-hairline">
      <span id="education" className="absolute -top-24" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header + Filter Bar */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="text-xs font-mono text-cobalt-600 dark:text-cobalt-500 font-semibold">
              06. Background &amp; Milestones
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
              {expList.length > 0 ? 'Experience & ' : 'Academic & '}
              <span className="font-serif italic font-semibold text-cobalt-600 dark:text-cobalt-500">
                Milestone Journey
              </span>
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Computer applications foundation, practical capstones, competitive hackathons, and multilingual fluency.
            </p>
          </div>

          <div className="flex flex-wrap lg:flex-nowrap items-center gap-1 p-1 rounded-xl bg-subtle border border-hairline self-start shrink-0">
            {filterOptions.map((f) => {
              const Icon = f.icon;
              const isActive = effectiveFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveFilter(f.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-surface text-cobalt-600 dark:text-cobalt-500 font-semibold shadow-sm'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  <span>{f.label}</span>
                  {f.count > 0 && (
                    <span className="text-[11px] font-mono text-ink-muted tabular-nums">
                      ({f.count})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Wide Studio & Hackathon Visual Banner */}
        <Reveal delay={70}>
        <div className="relative h-56 sm:h-64 rounded-2xl overflow-hidden border border-hairline bg-surface shadow-sm">
          <ImageCurtainReveal className="w-full h-full">
            {!imgError ? (
              <img
                src={journeyStudioImg}
                alt="Collaborative university innovation lab and rapid prototyping session"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            ) : (
              <div className="w-full h-full studio-grid-bg flex items-center justify-center p-8">
                <GraduationCap className="w-10 h-10 text-cobalt-600" />
              </div>
            )}
          </ImageCurtainReveal>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />
          <div className="absolute bottom-5 left-6 right-6 text-white flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono text-amber-400">
                MG University · Hackathons · Innovation Labs
              </div>
              <div className="font-display font-bold text-lg sm:text-2xl">
                Turning classroom theory into collaborative, shipped applications
              </div>
            </div>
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
                    <span className="text-amber-600 dark:text-amber-400 font-semibold">{ev.type}</span>
                    <span>{ev.tag}</span>
                  </div>
                  <h3 className="text-lg font-display font-bold text-ink">{ev.title}</h3>
                  <p className="text-xs text-ink-secondary leading-relaxed">{ev.description}</p>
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
                    <span className="text-xs font-mono font-semibold text-cobalt-600 dark:text-cobalt-500">
                      {lang.badge || 'Fluent'}
                    </span>
                  </div>

                  {lang.proficiency && (
                    <div className="pt-3 border-t border-hairline flex items-center justify-between text-xs text-ink-secondary">
                      <span className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className={`${isAll ? 'lg:col-span-7' : 'lg:col-span-12'} space-y-8`}>
              {(isAll || isWork) && expList.length > 0 && (
                <div className="space-y-4">
                  <div className="text-xs font-mono text-ink-muted flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-cobalt-600 dark:text-cobalt-500" />
                    <span>Work &amp; Industry Experience</span>
                  </div>

                  <div className="space-y-4">
                    {expList.map((item, idx) => (
                      <Reveal key={idx} delay={idx * 70}>
                      <SpotlightCard className="p-6 rounded-2xl studio-card studio-card-hover space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                          <span className="text-cobalt-600 dark:text-cobalt-500 font-semibold flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            {item.period}
                          </span>
                          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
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
                    <GraduationCap className="w-4 h-4 text-cobalt-600 dark:text-cobalt-500" />
                    <span>Academic Trajectory</span>
                  </div>

                  <div ref={timelineRef} className="relative pl-6 space-y-4">
                    {/* Faint base rail */}
                    <div
                      className="absolute left-2 top-3 bottom-3 w-[2px] bg-hairline rounded-full"
                      aria-hidden="true"
                    />
                    {/* Scroll-drawing glowing spine */}
                    <div
                      className="absolute left-2 top-3 bottom-3 w-[2px] origin-top rounded-full transition-transform duration-150 ease-out"
                      style={{
                        transform: `scaleY(${spineProgress})`,
                        background: 'linear-gradient(180deg, #2563EB 0%, #3B82F6 60%, #F59E0B 100%)',
                        boxShadow: '0 0 12px rgba(37, 99, 235, 0.45)',
                      }}
                      aria-hidden="true"
                    />
                    {eduList.map((edu, idx) => {
                      const threshold = eduList.length > 1 ? (idx / (eduList.length - 1)) * 0.78 : 0.15;
                      const nodeActive = spineProgress >= threshold;
                      return (
                      <Reveal key={idx} delay={idx * 70}>
                      <div className="relative">
                        <span
                          className={`absolute -left-[22px] top-6 w-3 h-3 rounded-full ring-4 ring-canvas transition-all duration-300 ${
                            nodeActive
                              ? 'bg-cobalt-600 scale-110 shadow-[0_0_12px_rgba(37,99,235,0.6)]'
                              : 'bg-hairline scale-90'
                          }`}
                          aria-hidden="true"
                        />
                        <SpotlightCard className="p-5 sm:p-6 rounded-2xl studio-card studio-card-hover space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                          <span className="text-cobalt-600 dark:text-cobalt-500 font-semibold flex items-center gap-1.5 tabular-nums">
                            <Calendar className="w-3.5 h-3.5" />
                            {edu.period}
                          </span>
                          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                            {edu.status}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-lg font-display font-bold text-ink">{edu.degree}</h3>
                          <p className="text-sm text-ink-secondary font-medium mt-0.5">
                            {edu.institution}
                          </p>
                          {(edu.university || edu.location) && (
                            <p className="text-xs font-mono text-ink-muted mt-1 flex flex-wrap items-center gap-2">
                              {edu.university && <span className="text-cobalt-600 dark:text-cobalt-500">{edu.university}</span>}
                              {edu.university && edu.location && <span aria-hidden="true">·</span>}
                              {edu.location && <span>{edu.location}</span>}
                            </p>
                          )}
                        </div>
                        {edu.coursework && edu.coursework.length > 0 && (
                          <div className="pt-2 border-t border-hairline text-xs text-ink-muted truncate">
                            {edu.coursework.slice(0, 4).join(' · ')}
                          </div>
                        )}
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
              <div className="lg:col-span-5 space-y-6">
                {evtList.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono text-ink-muted">
                      <span className="flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-amber-500" />
                        <span>Hackathons &amp; Workshops</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveFilter('events')}
                        className="text-cobalt-600 dark:text-cobalt-500 hover:underline"
                      >
                        View all ({evtList.length}) →
                      </button>
                    </div>

                    <div className="space-y-3">
                      {evtList.map((ev, idx) => (
                        <Reveal key={idx} delay={idx * 70}>
                        <SpotlightCard className="p-5 rounded-2xl studio-card studio-card-hover space-y-2">
                          <div className="flex items-center justify-between text-xs font-mono text-ink-muted">
                            <span className="text-amber-600 dark:text-amber-400 font-semibold">{ev.type}</span>
                            <span>{ev.tag}</span>
                          </div>
                          <h4 className="text-sm font-display font-bold text-ink">{ev.title}</h4>
                          <p className="text-xs text-ink-secondary leading-relaxed">{ev.description}</p>
                        </SpotlightCard>
                        </Reveal>
                      ))}
                    </div>
                  </div>
                )}

                {langList.length > 0 && (
                  <Reveal delay={140}>
                  <SpotlightCard className="p-6 rounded-2xl studio-card studio-card-hover space-y-4">
                    <div className="flex items-center justify-between text-xs font-mono text-ink-muted">
                      <span className="flex items-center gap-2">
                        <Languages className="w-4 h-4 text-cobalt-600 dark:text-cobalt-500" />
                        <span>Languages</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveFilter('languages')}
                        className="text-cobalt-600 dark:text-cobalt-500 hover:underline"
                      >
                        Details ({langList.length}) →
                      </button>
                    </div>

                    <div className="divide-y divide-hairline">
                      {langList.map((lang, idx) => (
                        <div key={idx} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <span className="text-xl">{lang.flag || '🌐'}</span>
                            <div>
                              <div className="text-sm font-semibold text-ink">{lang.name}</div>
                              <div className="text-xs text-ink-muted">
                                {lang.level || lang.description || 'Fluent'}
                              </div>
                            </div>
                          </div>
                          <span className="text-xs font-mono text-cobalt-600 dark:text-cobalt-500 font-semibold whitespace-nowrap">
                            {lang.badge || 'Fluent'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </SpotlightCard>
                  </Reveal>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
