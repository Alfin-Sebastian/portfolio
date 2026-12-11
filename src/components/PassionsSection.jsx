import React, { useState } from 'react';
import { BookOpen, Film, Activity, Cpu, Sparkles, Heart, ArrowUpRight } from 'lucide-react';
import { Reveal, SpotlightCard, KineticTextReveal } from './MotionPrimitives';
import aoAshiImg from '../assets/images/ao_ashi_manga_collection_1796725699743.jpg';

function EditorialIllustration({ iconName, category }) {
  if (iconName === 'BookOpen') {
    return (
      <div className="relative h-48 sm:h-56 w-full rounded-2xl overflow-hidden border border-hairline bg-[#090A0F]">
        <img
          src={aoAshiImg}
          alt={category || 'Sports manga collection and vintage matchday football'}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090A0F]/85 via-[#090A0F]/20 to-transparent" />
        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-[#F5F5EC]/90">
          <span>Ao Ashi · Giant Killing</span>
          <span className="text-[#C9F31D] font-semibold">Print &amp; Pacing</span>
        </div>
      </div>
    );
  }

  if (iconName === 'Film') {
    return (
      <svg viewBox="0 0 280 140" className="w-full h-40 rounded-2xl border border-hairline bg-canvas text-ink" aria-hidden="true">
        <rect x="20" y="20" width="240" height="100" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" strokeWidth="1.2" />
        <line x1="22" y1="27" x2="258" y2="27" stroke="var(--text-primary)" strokeOpacity="0.18" strokeWidth="7" strokeDasharray="7 8" className="animate-dash-flow" />
        <line x1="22" y1="113" x2="258" y2="113" stroke="var(--text-primary)" strokeOpacity="0.18" strokeWidth="7" strokeDasharray="7 8" className="animate-dash-flow" />
        <path d="M40 90 Q105 38 165 72 T240 48" fill="none" stroke="var(--accent-primary)" strokeWidth="2.2" strokeDasharray="6 4" className="animate-dash-flow" />
        <circle r="4" fill="#C9F31D" stroke="#090A0F" strokeWidth="1">
          <animateMotion dur="3.4s" repeatCount="indefinite" path="M40 90 Q105 38 165 72 T240 48" />
        </circle>
        <circle cx="140" cy="70" r="20" fill="none" stroke="var(--accent-primary)" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="4 4">
          <animateTransform attributeName="transform" type="rotate" from="0 140 70" to="360 140 70" dur="26s" repeatCount="indefinite" />
        </circle>
        <polygon points="134,60 152,70 134,80" fill="var(--text-primary)" />
      </svg>
    );
  }

  if (iconName === 'Activity') {
    return (
      <svg viewBox="0 0 280 140" className="w-full h-40 rounded-2xl border border-hairline bg-canvas text-ink" aria-hidden="true">
        <rect x="20" y="18" width="240" height="104" rx="8" fill="var(--bg-surface)" stroke="var(--border-hairline)" strokeWidth="1.2" />
        <line x1="140" y1="18" x2="140" y2="122" stroke="var(--border-hairline)" strokeWidth="1.2" />
        <circle cx="140" cy="70" r="22" fill="none" stroke="var(--border-hairline)" strokeWidth="1.2" />
        <rect x="20" y="44" width="28" height="52" fill="none" stroke="var(--border-hairline)" strokeWidth="1.2" />
        <rect x="232" y="44" width="28" height="52" fill="none" stroke="var(--border-hairline)" strokeWidth="1.2" />
        <path d="M56 96 Q138 24 220 58" fill="none" stroke="var(--accent-primary)" strokeWidth="2.4" strokeDasharray="6 5" className="animate-dash-flow" />
        <circle r="4.5" fill="#C9F31D" stroke="#090A0F" strokeWidth="1.2">
          <animateMotion dur="2.4s" repeatCount="indefinite" path="M56 96 Q138 24 220 58" />
        </circle>
        <circle cx="56" cy="96" r="5" fill="var(--text-primary)" />
        <circle cx="128" cy="48" r="4" fill="var(--text-primary)" fillOpacity="0.45" />
        <circle cx="220" cy="58" r="11" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" className="animate-ring-ripple" />
        <circle cx="220" cy="58" r="5.5" fill="#C9F31D" stroke="#090A0F" strokeWidth="1.2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 280 140" className="w-full h-40 rounded-2xl border border-hairline bg-canvas text-ink" aria-hidden="true">
      <line x1="54" y1="70" x2="136" y2="40" stroke="var(--accent-primary)" strokeOpacity="0.5" strokeWidth="1.8" strokeDasharray="5 4" className="animate-dash-flow" />
      <line x1="54" y1="70" x2="136" y2="100" stroke="var(--accent-primary)" strokeOpacity="0.5" strokeWidth="1.8" strokeDasharray="5 4" className="animate-dash-flow" />
      <line x1="136" y1="40" x2="224" y2="70" stroke="var(--accent-primary)" strokeWidth="2.2" strokeDasharray="5 4" className="animate-dash-flow" />
      <line x1="136" y1="100" x2="224" y2="70" stroke="var(--accent-primary)" strokeWidth="2.2" strokeDasharray="5 4" className="animate-dash-flow" />
      <circle r="3.4" fill="#C9F31D" stroke="#090A0F" strokeWidth="1">
        <animateMotion dur="2.2s" repeatCount="indefinite" path="M 54 70 L 136 40 L 224 70" />
      </circle>
      <circle r="3.2" fill="var(--text-primary)">
        <animateMotion dur="2.5s" begin="0.8s" repeatCount="indefinite" path="M 54 70 L 136 100 L 224 70" />
      </circle>
      <circle cx="54" cy="70" r="8" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="2" />
      <circle cx="136" cy="40" r="8" fill="var(--bg-surface)" stroke="var(--accent-primary)" strokeWidth="2" />
      <circle cx="136" cy="100" r="8" fill="var(--bg-surface)" stroke="var(--accent-primary)" strokeWidth="2" />
      <circle cx="224" cy="70" r="15" fill="none" stroke="var(--accent-primary)" strokeWidth="1.5" className="animate-ring-ripple" />
      <circle cx="224" cy="70" r="9" fill="#C9F31D" stroke="#090A0F" strokeWidth="1.5" />
    </svg>
  );
}

const CREATIVE_TAKEAWAYS = {
  BookOpen: 'Manga & Manhwa panels teach visual hierarchy—where the eye lands first, how momentum builds across a page, and when to leave breathing room.',
  Film: 'Good visual storytelling guides attention calmly from scene to scene, inspiring smooth page transitions without jarring motion.',
  Activity: 'Football sharpens teamwork, spacing, and anticipation—the same mindset behind clear, responsive multiplayer and marketplace flows.',
  Cpu: 'Testing emerging AI workflows fuels curiosity and speeds up turning rough product sketches into clean, usable interactive prototypes.',
};

export default function PassionsSection({ interests }) {
  const list = interests || [];
  const [selectedIdx, setSelectedIdx] = useState(0);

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

  return (
    <section id="passions" className="py-24 scroll-mt-24 relative border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Magazine Cover Spread Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-hairline">
          <Reveal className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-accent tracking-wider uppercase font-semibold">
              <span>Beyond Code · Editorial Journal</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-ink leading-[1.02]">
              <KineticTextReveal text="Football, Manga & Visual Storytelling" accentWord="Storytelling" />
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-2xl">
              Outside of building web applications, football tactics, anime cinematography, manga
              and manhwa pacing, and new AI tools shape how I think about rhythm, clarity, and user
              experience.
            </p>
          </Reveal>

          {/* Editorial Pull-Quote Poster Card */}
          <Reveal delay={80} className="lg:col-span-5">
            <SpotlightCard
              tilt
              className="p-6 sm:p-7 rounded-3xl bg-lime text-[#090A0F] border border-[#090A0F]/15 shadow-sm space-y-3.5 relative overflow-hidden"
            >
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider font-bold opacity-80">
                <span>Creative Philosophy · Issue 01</span>
                <ArrowUpRight className="w-4 h-4" />
              </div>
              <blockquote className="font-display font-extrabold text-lg sm:text-xl leading-snug">
                &ldquo;Great digital products read like a sharp manga sequence—clear framing, natural
                rhythm, and zero wasted motion.&rdquo;
              </blockquote>
              <div className="pt-2 border-t border-[#090A0F]/15 flex items-center justify-between text-xs font-mono font-semibold">
                <span>Ao Ashi · Giant Killing · Matchday</span>
                <span>Kottayam</span>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>

        {/* Asymmetric Magazine Spread Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {list.map((item, idx) => {
            const isFeature = idx === 0 || idx === 3;
            const colSpanClass = isFeature ? 'lg:col-span-7' : 'lg:col-span-5';
            const isSelected = selectedIdx === idx;
            const takeaway = CREATIVE_TAKEAWAYS[item.icon] || item.description;

            return (
              <Reveal key={idx} delay={idx * 65} className={`${colSpanClass} flex`}>
                <SpotlightCard
                  tilt
                  onClick={() => setSelectedIdx(idx)}
                  className={`group w-full p-5 sm:p-7 rounded-3xl studio-card studio-card-hover flex flex-col justify-between gap-5 cursor-pointer transition-all ${
                    isSelected ? 'border-accent shadow-md' : ''
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted">
                      <span className="uppercase tracking-wider font-semibold text-accent">
                        Chapter 0{idx + 1}
                      </span>
                      <span>{item.vibe}</span>
                    </div>

                    <EditorialIllustration iconName={item.icon} category={item.category} />

                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="p-2 rounded-xl bg-canvas border border-hairline group-hover:border-accent/50 transition-colors">
                          {getIcon(item.icon)}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-display font-extrabold text-ink">
                          {item.category}
                        </h3>
                      </div>

                      <p className="text-sm text-ink-secondary leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-hairline space-y-1.5">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-accent font-semibold">
                      How it shapes my craft
                    </div>
                    <p className="text-xs text-ink-muted leading-relaxed">{takeaway}</p>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
