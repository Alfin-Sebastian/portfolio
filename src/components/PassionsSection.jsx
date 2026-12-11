import React from 'react';
import { BookOpen, Film, Activity, Cpu, Sparkles, Heart, ArrowUpRight } from 'lucide-react';
import { Reveal, SpotlightCard } from './MotionPrimitives';

function PassionSvgIllustration({ iconName }) {
  if (iconName === 'BookOpen') {
    // Sports Manga (Ao Ashi / Giant Killing) — dynamic manga panel frames + speed trajectories
    return (
      <svg viewBox="0 0 260 130" className="w-full h-36" aria-hidden="true">
        <rect x="10" y="10" width="240" height="110" rx="12" fill="#090A0F" stroke="#222531" strokeWidth="1.5" />
        {/* Diagonal Manga Gutter Split */}
        <polygon points="18,18 148,18 112,112 18,112" fill="#161923" stroke="#C9F31D" strokeOpacity="0.35" strokeWidth="1" />
        <polygon points="156,18 242,18 242,112 120,112" fill="#11131A" stroke="#222531" strokeWidth="1" />
        {/* Tactical Speed Lines */}
        <line x1="24" y1="36" x2="128" y2="28" stroke="#C9F31D" strokeOpacity="0.65" strokeWidth="1.5" strokeDasharray="8 6" className="animate-dash-flow" />
        <line x1="24" y1="62" x2="118" y2="54" stroke="#C9F31D" strokeOpacity="0.9" strokeWidth="2" strokeDasharray="10 5" className="animate-dash-flow" />
        <line x1="24" y1="88" x2="108" y2="82" stroke="#F5F5F0" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="6 6" className="animate-dash-flow" />
        {/* Vision Eye / Half-space Node */}
        <circle cx="190" cy="65" r="24" fill="none" stroke="#C9F31D" strokeOpacity="0.35" strokeDasharray="4 4" className="animate-spin-very-slow" />
        <circle cx="190" cy="65" r="10" fill="none" stroke="#C9F31D" strokeWidth="1.5" className="animate-ring-ripple" />
        <circle cx="190" cy="65" r="6" fill="#C9F31D" />
        <text x="28" y="103" className="text-[9px] font-mono fill-[#C9F31D]">AO ASHI // VISION</text>
      </svg>
    );
  }

  if (iconName === 'Film') {
    // Anime & Storytelling — 2.39:1 Anamorphic Cinema Frame & Storyboard Reel
    return (
      <svg viewBox="0 0 260 130" className="w-full h-36" aria-hidden="true">
        <rect x="10" y="10" width="240" height="110" rx="12" fill="#090A0F" stroke="#222531" strokeWidth="1.5" />
        {/* Cinema Letterbox */}
        <rect x="24" y="26" width="212" height="78" rx="6" fill="#161923" stroke="#2E3242" />
        <rect x="24" y="26" width="212" height="11" fill="#090A0F" />
        <rect x="24" y="93" width="212" height="11" fill="#090A0F" />
        {/* Sprocket Indicators */}
        {[40, 76, 112, 148, 184, 214].map((x) => (
          <rect key={x} x={x} y="29" width="8" height="4" rx="1" fill="#222531" />
        ))}
        {/* Rule of Thirds Crosshair + Play Vector */}
        <circle cx="130" cy="65" r="20" fill="none" stroke="#C9F31D" strokeOpacity="0.4" strokeWidth="1.2" strokeDasharray="4 4" className="animate-spin-very-slow" />
        <polygon points="124,55 142,65 124,75" fill="#C9F31D" className="animate-float-slow" />
        <text x="34" y="88" className="text-[9px] font-mono fill-[#A1A1AA]">24 FPS · STORYBOARD ARC</text>
      </svg>
    );
  }

  if (iconName === 'Activity') {
    // Football — Tactical Pitch Half-Spaces & Curved Through-Ball
    return (
      <svg viewBox="0 0 260 130" className="w-full h-36" aria-hidden="true">
        <rect x="10" y="10" width="240" height="110" rx="12" fill="#090A0F" stroke="#222531" strokeWidth="1.5" />
        {/* Pitch Markings */}
        <rect x="24" y="20" width="212" height="90" rx="6" fill="#11131A" stroke="#222531" strokeWidth="1.2" />
        <line x1="130" y1="20" x2="130" y2="110" stroke="#222531" strokeWidth="1.2" />
        <circle cx="130" cy="65" r="20" fill="none" stroke="#222531" strokeWidth="1.2" />
        <rect x="24" y="42" width="26" height="46" fill="none" stroke="#222531" strokeWidth="1.2" />
        <rect x="210" y="42" width="26" height="46" fill="none" stroke="#222531" strokeWidth="1.2" />
        {/* Curved Pass Trajectory */}
        <path
          d="M52 88 Q128 24 202 54"
          fill="none"
          stroke="#C9F31D"
          strokeWidth="2.2"
          strokeDasharray="6 5"
          className="animate-dash-flow"
        />
        <circle cx="52" cy="88" r="5" fill="#F5F5F0" />
        <circle cx="118" cy="46" r="4" fill="#A1A1AA" />
        <circle cx="202" cy="54" r="10" fill="none" stroke="#C9F31D" strokeWidth="1.5" className="animate-ring-ripple" />
        <circle cx="202" cy="54" r="5.5" fill="#C9F31D" />
      </svg>
    );
  }

  // AI & Emerging Tools — Prompt-to-Product Node Graph
  return (
    <svg viewBox="0 0 260 130" className="w-full h-36" aria-hidden="true">
      <rect x="10" y="10" width="240" height="110" rx="12" fill="#090A0F" stroke="#222531" strokeWidth="1.5" />
      <line x1="48" y1="65" x2="124" y2="38" stroke="#C9F31D" strokeOpacity="0.5" strokeWidth="1.6" strokeDasharray="5 4" className="animate-dash-flow" />
      <line x1="48" y1="65" x2="124" y2="92" stroke="#C9F31D" strokeOpacity="0.5" strokeWidth="1.6" strokeDasharray="5 4" className="animate-dash-flow" />
      <line x1="124" y1="38" x2="210" y2="65" stroke="#C9F31D" strokeOpacity="0.9" strokeWidth="2" strokeDasharray="5 4" className="animate-dash-flow" />
      <line x1="124" y1="92" x2="210" y2="65" stroke="#C9F31D" strokeOpacity="0.9" strokeWidth="2" strokeDasharray="5 4" className="animate-dash-flow" />
      <circle cx="48" cy="65" r="8" fill="#161923" stroke="#F5F5F0" strokeWidth="1.8" />
      <circle cx="124" cy="38" r="8" fill="#161923" stroke="#C9F31D" strokeWidth="1.8" />
      <circle cx="124" cy="92" r="8" fill="#161923" stroke="#C9F31D" strokeWidth="1.8" />
      <circle cx="210" cy="65" r="14" fill="none" stroke="#C9F31D" strokeWidth="1.5" className="animate-ring-ripple" />
      <circle cx="210" cy="65" r="9" fill="#C9F31D" />
      <text x="130" y="110" textAnchor="middle" className="text-[9px] font-mono fill-[#A1A1AA]">SPEC → CONTEXT → UI PROTOTYPE</text>
    </svg>
  );
}

export default function PassionsSection({ interests }) {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'BookOpen':
        return <BookOpen className="w-4 h-4 text-accent" />;
      case 'Film':
        return <Film className="w-4 h-4 text-accent" />;
      case 'Activity':
        return <Activity className="w-4 h-4 text-accent" />;
      case 'Cpu':
        return <Cpu className="w-4 h-4 text-accent" />;
      case 'Heart':
        return <Heart className="w-4 h-4 text-accent" />;
      default:
        return <Sparkles className="w-4 h-4 text-accent" />;
    }
  };

  const list = interests || [];

  return (
    <section id="passions" className="py-24 relative border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Distinct Asymmetric Editorial Header + Manifesto Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <Reveal className="lg:col-span-7 space-y-3">
            <div className="text-xs font-mono text-accent tracking-wide uppercase">
              07 · Beyond Code
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
              Sports Manga,{' '}
              <span className="text-accent">Football &amp; Storytelling</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-2xl">
              Outside of compilers and schemas, tactical football reading, visual cinema, and rapid AI experiments shape how I think about pacing, clarity, and momentum in digital products.
            </p>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-5">
            <div className="p-6 rounded-3xl bg-accent text-accent-ink shadow-xl space-y-3 relative overflow-hidden">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider opacity-80">
                <span>Creative Philosophy</span>
                <ArrowUpRight className="w-4 h-4" />
              </div>
              <p className="font-display font-bold text-lg sm:text-xl leading-snug">
                &ldquo;Great interfaces feel like a clutch sports manga sequence—sharp framing, readable rhythm, and zero wasted motion.&rdquo;
              </p>
              <div className="text-xs font-mono opacity-80">
                Ao Ashi · Giant Killing · Matchday Rhythm
              </div>
            </div>
          </Reveal>
        </div>

        {/* 2x2 Editorial Grid with Custom SVG Illustrations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {list.map((item, idx) => (
            <Reveal key={idx} delay={idx * 65}>
              <SpotlightCard
                tilt
                className="group h-full p-5 sm:p-6 rounded-3xl studio-card studio-card-hover flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <PassionSvgIllustration iconName={item.icon} />

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="p-2 rounded-xl bg-subtle border border-hairline group-hover:border-accent/50 transition-colors">
                        {getIcon(item.icon)}
                      </span>
                      <h3 className="text-lg sm:text-xl font-display font-bold text-ink">
                        {item.category}
                      </h3>
                    </div>
                    <span className="text-[11px] font-mono text-ink-muted">
                      0{idx + 1}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-hairline flex items-center justify-between text-xs font-mono text-accent">
                  <span>{item.vibe}</span>
                  <span className="text-ink-muted">Off-Screen Fuel</span>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
