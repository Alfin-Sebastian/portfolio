import React, { useState } from 'react';
import { BookOpen, Film, Activity, Cpu, Sparkles, Heart } from 'lucide-react';
import { Reveal, SpotlightCard, ImageCurtainReveal } from './MotionPrimitives';
import aoAshiMangaImg from '../assets/images/ao_ashi_manga_collection_1796725699743.jpg';

function PassionSvgMotif({ iconName }) {
  if (iconName === 'BookOpen') {
    return (
      <svg viewBox="0 0 120 70" className="w-full h-16 opacity-80" aria-hidden="true">
        <line x1="6" y1="12" x2="114" y2="6" stroke="#2563EB" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="6 6" className="animate-dash-flow" />
        <line x1="6" y1="30" x2="114" y2="22" stroke="#2563EB" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="8 6" className="animate-dash-flow" />
        <line x1="6" y1="48" x2="114" y2="42" stroke="#F59E0B" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="6 6" className="animate-dash-flow" />
        <polygon points="88,16 108,28 84,54" fill="#2563EB" fillOpacity="0.16" stroke="#2563EB" strokeWidth="1.5" className="animate-float-slow" />
      </svg>
    );
  }
  if (iconName === 'Film') {
    return (
      <svg viewBox="0 0 120 70" className="w-full h-16 opacity-80" aria-hidden="true">
        <rect x="18" y="14" width="84" height="42" rx="6" fill="none" stroke="#F59E0B" strokeOpacity="0.55" strokeWidth="1.75" />
        <circle cx="60" cy="35" r="14" fill="none" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4 4" className="animate-spin-very-slow" />
        <polygon points="56,28 68,35 56,42" fill="#F59E0B" />
      </svg>
    );
  }
  if (iconName === 'Activity') {
    return (
      <svg viewBox="0 0 120 70" className="w-full h-16 opacity-80" aria-hidden="true">
        <path d="M12 52 Q58 8 106 24" fill="none" stroke="#10B981" strokeWidth="2" strokeDasharray="5 5" className="animate-dash-flow" />
        <circle cx="12" cy="52" r="5" fill="#10B981" />
        <circle cx="106" cy="24" r="9" fill="none" stroke="#10B981" strokeWidth="1.5" className="animate-ring-ripple" />
        <circle cx="106" cy="24" r="5" fill="#F59E0B" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 70" className="w-full h-16 opacity-80" aria-hidden="true">
      <line x1="26" y1="35" x2="60" y2="18" stroke="#2563EB" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" className="animate-dash-flow" />
      <line x1="26" y1="35" x2="60" y2="52" stroke="#2563EB" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" className="animate-dash-flow" />
      <line x1="60" y1="18" x2="96" y2="35" stroke="#F59E0B" strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="4 4" className="animate-dash-flow" />
      <line x1="60" y1="52" x2="96" y2="35" stroke="#F59E0B" strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="4 4" className="animate-dash-flow" />
      <circle cx="26" cy="35" r="5" fill="#2563EB" />
      <circle cx="60" cy="18" r="5" fill="#2563EB" />
      <circle cx="60" cy="52" r="5" fill="#2563EB" />
      <circle cx="96" cy="35" r="9" fill="none" stroke="#F59E0B" strokeWidth="1.5" className="animate-ring-ripple" />
      <circle cx="96" cy="35" r="5" fill="#F59E0B" />
    </svg>
  );
}

export default function PassionsSection({ interests }) {
  const [imgError, setImgError] = useState(false);

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'BookOpen':
        return <BookOpen className="w-4 h-4 text-cobalt-600 dark:text-cobalt-500" />;
      case 'Film':
        return <Film className="w-4 h-4 text-amber-500" />;
      case 'Activity':
        return <Activity className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'Cpu':
        return <Cpu className="w-4 h-4 text-cobalt-600 dark:text-cobalt-500" />;
      case 'Heart':
        return <Heart className="w-4 h-4 text-rose-500" />;
      default:
        return <Sparkles className="w-4 h-4 text-cobalt-600 dark:text-cobalt-500" />;
    }
  };

  const list = interests || [];

  return (
    <section id="passions" className="py-20 relative border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <Reveal className="space-y-2 max-w-2xl">
          <div className="text-xs font-mono text-cobalt-600 dark:text-cobalt-500 font-semibold">
            07. Beyond the Terminal
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
            Sports Manga,{' '}
            <span className="font-serif italic font-semibold text-cobalt-600 dark:text-cobalt-500">
              Football &amp; Craft
            </span>
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
            The pacing, tactical instincts, and visual storytelling that shape how I design interactive products.
          </p>
        </Reveal>

        {/* Real Existing Sports Manga Showcase Banner */}
        <Reveal delay={80}>
          <SpotlightCard tilt className="aurora-card relative h-64 sm:h-80 rounded-2xl overflow-hidden border border-hairline bg-surface shadow-lg group">
            <ImageCurtainReveal className="w-full h-full">
              {!imgError ? (
                <img
                  src={aoAshiMangaImg}
                  alt="Printed Ao Ashi and Giant Killing football manga volumes alongside an open soccer match spread and football on an oak desk"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              ) : (
                <div className="w-full h-full studio-grid-bg flex items-center justify-center p-8">
                  <Heart className="w-10 h-10 text-cobalt-600" />
                </div>
              )}
            </ImageCurtainReveal>
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 right-6 text-white max-w-2xl z-10">
              <div className="text-xs font-mono text-amber-400 mb-1">
                Ao Ashi · Giant Killing · Tactical Football
              </div>
              <p className="font-serif italic text-lg sm:text-2xl leading-snug">
                &ldquo;Great software feels like a clutch sports manga rally—clear rhythm, bold framing, and effortless momentum.&rdquo;
              </p>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* 4-Column Kinetic Visual Passion Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {list.map((item, idx) => (
            <Reveal key={idx} delay={100 + idx * 70} className="h-full">
              <SpotlightCard
                tilt
                className="aurora-card group h-full p-5 sm:p-6 rounded-2xl studio-card studio-card-hover flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="rounded-xl bg-subtle/70 border border-hairline p-2 overflow-hidden">
                    <PassionSvgMotif iconName={item.icon} />
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <span className="transition-transform duration-300 group-hover:scale-110">
                      {getIcon(item.icon)}
                    </span>
                    <h3 className="text-base font-display font-bold text-ink">{item.category}</h3>
                  </div>

                  <p className="text-xs text-ink-secondary leading-relaxed">{item.description}</p>
                </div>

                <div className="pt-3 border-t border-hairline text-xs font-medium text-cobalt-600 dark:text-cobalt-500">
                  {item.vibe}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
