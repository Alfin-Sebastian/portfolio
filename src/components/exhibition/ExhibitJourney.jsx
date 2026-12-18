import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  BookOpen,
  Compass,
  Cpu,
  Film,
  Sparkles,
  Trophy,
} from 'lucide-react';
import FootballGameCanvas from './football3d/FootballGameCanvas';
import hackathonStudioImg from '../../assets/images/journey_hackathon_studio_1796724323732.jpg';
import aoAshiImg from '../../assets/images/ao_ashi_manga_collection_1796725699743.jpg';

const HOBBY_ICONS = { BookOpen, Film, Activity, Cpu, Sparkles };

export default function ExhibitJourney({ events = [], experience = [], interests = [] }) {
  const [activeHobbyIdx, setActiveHobbyIdx] = useState(0);
  const activeHobby = interests[activeHobbyIdx] || interests[0] || null;

  return (
    <section aria-label="3D Football Match Engine, Hackathons and Passions" className="space-y-10 font-sans">
      {/* Chapter Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.1] pb-5">
        <div className="space-y-2 max-w-3xl">
          <div className="text-xs font-mono text-[#A78BFA] font-medium">
            Chapter 06 · 3D Match Simulation, Hackathons &amp; Passions
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#F5F5EC]">
            Playbook &amp; Passions
          </h1>
          <p className="text-xs sm:text-sm text-[#B8BDCC] leading-relaxed">
            Inspired by <em>Ao Ashi</em> and <em>Score! Hero</em>—watch Esperion XI and Crimson XI battle live inside a floodlit 3D stadium, switch camera perspectives, replay goals, or swipe across the grass to bend passes and shots yourself.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-[#C8CCD8]">
          <Compass className="w-4 h-4 text-[#C9F31D]" />
          <span>9v9 Real-Time Three.js Pitch</span>
        </div>
      </div>

      {/* Full Real-Time 3D WebGL Football Video Game Viewport */}
      <FootballGameCanvas />

      {/* Bottom Split: Off-Screen Passions & Campus Hackathons (Zero Education duplication) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2">
        <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
          <div className="relative h-44 rounded-3xl overflow-hidden border border-white/[0.1] bg-[#0B101B]">
            <img
              src={aoAshiImg}
              alt="Ao Ashi manga tactical collection"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07080D] via-[#07080D]/40 to-transparent" />
            <div className="absolute bottom-3.5 left-5 text-xs font-mono text-[#C9F31D] font-bold">
              Off-Screen Passions &amp; Creative Fuel · {interests.length} Interests
            </div>
          </div>

          <div className="space-y-4 flex-1 flex flex-col justify-between">
            <div className="flex flex-wrap gap-2">
              {interests.map((item, idx) => {
                const Icon = HOBBY_ICONS[item.icon] || Sparkles;
                const active = idx === activeHobbyIdx;
                return (
                  <button
                    key={item.category}
                    type="button"
                    onClick={() => setActiveHobbyIdx(idx)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#C9F31D] text-[#090A0F] border-[#C9F31D] font-bold'
                        : 'border-white/[0.12] text-[#CBD0DE] hover:border-white/30'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.category}</span>
                  </button>
                );
              })}
            </div>

            {activeHobby && (
              <motion.div
                key={activeHobby.category}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="pt-4 border-t border-white/[0.08] space-y-1.5"
              >
                <div className="text-base font-display font-bold text-[#F5F5EC]">
                  {activeHobby.vibe}
                </div>
                <p className="text-xs sm:text-sm text-[#C4C8D6] leading-relaxed">
                  {activeHobby.description}
                </p>
              </motion.div>
            )}
          </div>
        </div>

        <div className="lg:col-span-6 lg:border-l border-white/[0.1] lg:pl-8 flex flex-col justify-between space-y-5">
          <div className="relative h-44 rounded-3xl overflow-hidden border border-white/[0.1] bg-[#0B101B]">
            <img
              src={hackathonStudioImg}
              alt="Hackathon and IIC workshop studio"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07080D] via-[#07080D]/40 to-transparent" />
            <div className="absolute bottom-3.5 left-5 text-xs font-mono text-[#A78BFA] font-bold inline-flex items-center gap-1.5">
              <Trophy className="w-3.5 h-3.5" /> Hackathons &amp; Campus Tech Events
            </div>
          </div>

          <div className="space-y-4 flex-1 flex flex-col justify-between">
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {events.map((ev, i) => (
                <div key={ev.id || i} className="py-3.5 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-[#A78BFA] font-bold">{ev.type}</span>
                    <span className="text-[#C9F31D]">{ev.tag}</span>
                  </div>
                  <h3 className="text-base font-display font-bold text-[#F5F5EC]">{ev.title}</h3>
                  <p className="text-xs text-[#C4C8D6] leading-relaxed">{ev.description}</p>
                </div>
              ))}

              {Array.isArray(experience) &&
                experience.map((exp, i) => (
                  <div key={exp.id || i} className="py-3.5 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                      <span className="text-[#38BDF8] font-bold">{exp.role}</span>
                      <span className="text-[#8E94A6] tabular-nums">{exp.period}</span>
                    </div>
                    <h3 className="text-base font-display font-bold text-[#F5F5EC]">{exp.company}</h3>
                    {exp.description && (
                      <p className="text-xs text-[#C4C8D6] leading-relaxed">{exp.description}</p>
                    )}
                  </div>
                ))}
            </div>

            <div className="text-xs font-mono text-[#8E94A6]">
              Formal BCA &amp; Higher Secondary records live in Chapter 07 · Education.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
