import React, { useState } from 'react';
import { BookOpen, Film, Activity, Cpu, Sparkles, Heart, Compass, ArrowUpRight } from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { useExperienceMode } from '../context/ExperienceModeContext';
import aoAshiImg from '../assets/images/ao_ashi_manga_collection_1796725699743.jpg';

const CREATIVE_TAKEAWAYS = {
  BookOpen:
    'Manga & manhwa panels teach visual hierarchy—where the eye lands first, how momentum builds, and when to leave breathing room.',
  Film:
    'Visual storytelling guides attention calmly from scene to scene, inspiring smooth transitions without jarring motion.',
  Activity:
    'Football sharpens teamwork, spacing, and anticipation—the same mindset behind clear multi-role and real-time flows.',
  Cpu:
    'Testing emerging AI workflows fuels curiosity and speeds up turning rough product sketches into usable interactive prototypes.',
};

export default function PassionsSection({ interests }) {
  const { openWorld } = useExperienceMode();
  const list = interests || [];
  const [selectedIdx, setSelectedIdx] = useState(0);

  const getIcon = (iconName, active) => {
    const cls = `w-4 h-4 ${active ? 'text-[#090A0F]' : 'text-accent'}`;
    switch (iconName) {
      case 'BookOpen':
        return <BookOpen className={cls} />;
      case 'Film':
        return <Film className={cls} />;
      case 'Activity':
        return <Activity className={cls} />;
      case 'Cpu':
        return <Cpu className={cls} />;
      case 'Heart':
        return <Heart className={cls} />;
      default:
        return <Sparkles className={cls} />;
    }
  };

  return (
    <section id="passions" className="py-16 sm:py-20 scroll-mt-24 relative border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Editorial Magazine Masthead + Pull-Quote */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-hairline">
          <Reveal className="lg:col-span-7 space-y-3">
            <div className="text-xs font-mono text-accent tracking-wider uppercase font-semibold">
              Beyond Code · Editorial Folio
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink leading-[1.02]">
              Football, Manga &amp;{' '}
              <span className="text-accent">Visual Storytelling</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-2xl">
              Football tactics, anime cinematography, sports manga pacing, and emerging AI tools shape
              how I think about rhythm, clarity, and user experience.
            </p>
          </Reveal>

          <Reveal delay={60} className="lg:col-span-5">
            <div className="p-6 rounded-3xl bg-lime text-[#090A0F] border border-[#090A0F]/15 shadow-sm space-y-3">
              <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider font-bold opacity-80">
                <span>Creative Note</span>
                <ArrowUpRight className="w-4 h-4" />
              </div>
              <blockquote className="font-display font-extrabold text-base sm:text-lg leading-snug">
                &ldquo;Great digital products read like a sharp manga sequence—clear framing, natural
                rhythm, and zero wasted motion.&rdquo;
              </blockquote>
              <div className="pt-2 border-t border-[#090A0F]/15 flex items-center justify-between text-xs font-mono font-semibold">
                <span>Ao Ashi · Giant Killing · Matchday</span>
                <span>Kottayam</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Distinct Folio Split: Left Manga Studio Plate (5 cols) + Right 4-Chapter Hairline Ledger (7 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <Reveal delay={40} className="lg:col-span-5 flex flex-col justify-between space-y-4">
            <div className="relative flex-1 min-h-[260px] rounded-3xl overflow-hidden border border-hairline bg-[#090A0F] group">
              <img
                src={aoAshiImg}
                alt="Sports manga volumes and vintage matchday football visual"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090A0F]/90 via-[#090A0F]/25 to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 space-y-2 text-[#F5F5EC]">
                <div className="text-[11px] font-mono text-[#C9F31D] font-semibold">
                  Act V · Sports &amp; Manga Zine
                </div>
                <div className="font-display font-bold text-lg leading-snug">
                  Tactical Football Pitch &amp; Manga Storyboard
                </div>
                <button
                  type="button"
                  onClick={() => openWorld('archive')}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C9F31D] hover:bg-[#d8fa4d] text-[#090A0F] text-xs font-bold transition-colors mt-1"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Open Zine &amp; Pitch in Act V</span>
                </button>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7 border-y border-hairline divide-y divide-hairline">
            {list.map((item, idx) => {
              const isSelected = selectedIdx === idx;
              const takeaway = CREATIVE_TAKEAWAYS[item.icon] || item.description;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full text-left py-5 px-4 transition-colors space-y-2 ${
                    isSelected ? 'bg-surface' : 'hover:bg-surface/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`p-2 rounded-xl border ${
                          isSelected
                            ? 'bg-lime border-[#090A0F]/15'
                            : 'bg-canvas border-hairline'
                        }`}
                      >
                        {getIcon(item.icon, isSelected)}
                      </span>
                      <div>
                        <h3 className="text-base sm:text-lg font-display font-bold text-ink">
                          {item.category}
                        </h3>
                        <span className="text-[11px] font-mono text-accent font-semibold">
                          {item.vibe}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-ink-muted tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed pl-11">
                    {item.description}
                  </p>
                  {isSelected && (
                    <p className="text-xs text-ink-muted leading-relaxed pl-11 pt-1 border-t border-hairline/60">
                      <span className="font-mono text-accent font-semibold mr-1.5">Craft lens:</span>
                      {takeaway}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

