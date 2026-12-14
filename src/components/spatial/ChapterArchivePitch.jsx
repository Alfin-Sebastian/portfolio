import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, BookOpen, Film, Activity, Cpu } from 'lucide-react';
import journeyStudioImg from '../../assets/images/journey_hackathon_studio_1796724323732.jpg';
import certAiCraftImg from '../../assets/images/cert_ai_craft_visual_1796723906130.jpg';
import aoAshiImg from '../../assets/images/ao_ashi_manga_collection_1796725699743.jpg';

gsap.registerPlugin(ScrollTrigger);

const TACTICAL_ZONES = [
  {
    id: 'buildup',
    label: '01 · Build-Up Control',
    mapping: 'Deep Playmaker → Schema & Backend Clarity',
    x: 105,
    y: 120,
    note: 'Structured play from the back translates directly to clean relational tables, predictable REST endpoints, and readable component state.',
  },
  {
    id: 'halfspace',
    label: '02 · Half-Space Vision',
    mapping: 'Pocket Scan → Anticipating UI & Edge Cases',
    x: 245,
    y: 72,
    note: 'Inspired by Ao Ashi’s emphasis on scanning before receiving the ball: anticipating rejection lists, loading boundaries, and empty states upfront.',
  },
  {
    id: 'transition',
    label: '03 · Transition Rhythm',
    mapping: 'Quick Switch → AI-Assisted Delivery',
    x: 345,
    y: 138,
    note: 'Combining Claude Code fluency with foundational JS/PHP craft to move rapidly from rough architecture sketch to functional product.',
  },
];

const INTEREST_ICONS = {
  BookOpen,
  Film,
  Activity,
  Cpu,
};

export default function ChapterArchivePitch({
  education = [],
  experience = [],
  events = [],
  certifications = [],
  languages = [],
  interests = [],
}) {
  const [selectedCertId, setSelectedCertId] = useState(
    certifications[0]?.id || null
  );
  const [selectedZoneId, setSelectedZoneId] = useState(TACTICAL_ZONES[1].id);

  const sectionRef = useRef(null);
  const studioPlateRef = useRef(null);
  const aoAshiPlateRef = useRef(null);

  const activeZone =
    TACTICAL_ZONES.find((z) => z.id === selectedZoneId) || TACTICAL_ZONES[0];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      if (studioPlateRef.current) {
        gsap.fromTo(
          studioPlateRef.current,
          { y: 28, clipPath: 'inset(6% 3% 6% 3%)' },
          {
            y: 0,
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: studioPlateRef.current,
              start: 'top 86%',
              end: 'top 35%',
              scrub: 0.7,
            },
          }
        );
      }

      if (aoAshiPlateRef.current) {
        gsap.fromTo(
          aoAshiPlateRef.current,
          { rotateY: -10, scale: 0.94, clipPath: 'inset(6% 4% 6% 4%)' },
          {
            rotateY: 0,
            scale: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: aoAshiPlateRef.current,
              start: 'top 88%',
              end: 'top 35%',
              scrub: 0.7,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="act-archive"
      data-act="archive"
      ref={sectionRef}
      className="relative z-10 scroll-mt-12 overflow-x-clip"
    >
      {/* Part A & B: Warm Ivory Archival Ledger (2020–2026 + 7 Verified Credentials) */}
      <div className="bg-[#F6F4EC]/95 text-[#090A0F] border-t border-[#090A0F]/15 py-20 sm:py-24 px-5 sm:px-10 lg:pl-14 lg:pr-20">
        <div className="max-w-[1380px] mx-auto space-y-20 sm:space-y-24">
          {/* Masthead & Languages */}
          <div className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#090A0F]/15 pb-10">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-baseline gap-4">
                  <span className="font-serif italic text-3xl sm:text-4xl text-[#4A600D]">
                    05 · Archive &amp; Pitch
                  </span>
                  <span className="text-xs font-mono text-[#5C5E68]">
                    2020–2026 · Academic Chronology &amp; Credentials
                  </span>
                </div>

                <h2 className="font-display font-extrabold text-[clamp(2.35rem,4.8vw,4.35rem)] leading-[0.92] tracking-[-0.03em]">
                  Academic Grounding,{' '}
                  <span className="font-serif italic font-semibold text-[#4A600D]">
                    Verified Proof
                  </span>
                </h2>
              </div>

              <div className="lg:col-span-5 text-xs font-mono text-[#2F3138] lg:text-right">
                {languages.map((l) => `${l.name} (${l.badge})`).join(' · ')}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left: Chronology Ledger */}
              <div className="lg:col-span-7 divide-y divide-[#090A0F]/15 border-y border-[#090A0F]/15">
                {experience.map((exp, idx) => (
                  <div
                    key={`exp-${idx}`}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2"
                  >
                    <div className="sm:col-span-3 text-xs font-mono text-[#4A600D] font-bold">
                      {exp.period}
                    </div>
                    <div className="sm:col-span-9 space-y-1">
                      <div className="font-display font-bold text-base sm:text-lg">
                        {exp.role || exp.title}
                      </div>
                      <div className="text-xs font-mono text-[#5C5E68]">
                        {exp.company || exp.organization}
                      </div>
                    </div>
                  </div>
                ))}

                {education.map((edu, idx) => (
                  <div
                    key={`edu-${idx}`}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2"
                  >
                    <div className="sm:col-span-3 text-xs font-mono text-[#4A600D] font-bold tabular-nums">
                      {edu.period}
                    </div>
                    <div className="sm:col-span-9 space-y-1.5">
                      <div className="font-display font-bold text-base sm:text-lg">
                        {edu.degree}
                      </div>
                      <div className="text-xs text-[#2F3138]">
                        {edu.institution}
                        {edu.university ? ` · ${edu.university}` : ''} ·{' '}
                        {edu.status}
                      </div>
                      {edu.coursework?.length > 0 && (
                        <div className="text-[11px] font-mono text-[#5C5E68]">
                          {edu.coursework.join(' · ')}
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {events.map((ev, idx) => (
                  <div
                    key={`ev-${idx}`}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2"
                  >
                    <div className="sm:col-span-3 text-xs font-mono text-[#4A600D] font-bold">
                      {ev.tag || ev.type}
                    </div>
                    <div className="sm:col-span-9 space-y-1">
                      <div className="font-display font-bold text-base">
                        {ev.title}
                      </div>
                      <p className="text-xs sm:text-sm text-[#2F3138] leading-relaxed">
                        {ev.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right: Studio Plate */}
              <div className="lg:col-span-5 space-y-3">
                <div
                  ref={studioPlateRef}
                  className="aspect-[4/3] overflow-hidden border border-[#090A0F]/20 bg-[#EBE6DF] will-change-transform"
                >
                  <img
                    src={journeyStudioImg}
                    alt="Collaborative hackathon and engineering studio table"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs font-serif italic text-[#43454E]">
                  Fig. 5A — Rapid prototyping at Authentic TECH Masters and
                  institutional workshops in Changanacherry.
                </p>
              </div>
            </div>
          </div>

          {/* 7 Verified Credentials Accession List */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4">
            <div className="lg:col-span-4 space-y-4">
              <div className="text-xs font-mono text-[#4A600D] font-bold">
                Verified Credentials ({certifications.length})
              </div>
              <h3 className="font-serif italic text-3xl sm:text-4xl font-semibold text-[#090A0F] leading-tight">
                Specimen Index &amp; External Verification
              </h3>
              <div className="aspect-[4/3] overflow-hidden border border-[#090A0F]/20 bg-[#090A0F]">
                <img
                  src={certAiCraftImg}
                  alt="Optical glass studio study for Anthropic and enterprise simulations"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#090A0F]/15 border-y border-[#090A0F]/15">
              {certifications.map((cert) => {
                const isOpen = selectedCertId === cert.id;
                return (
                  <div key={cert.id} className="py-4">
                    <button
                      type="button"
                      onClick={() => setSelectedCertId(isOpen ? null : cert.id)}
                      className="w-full text-left grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline group"
                    >
                      <span className="sm:col-span-2 text-xs font-mono text-[#5C5E68] tabular-nums">
                        {cert.date}
                      </span>
                      <span className="sm:col-span-6 font-display font-bold text-sm sm:text-base text-[#090A0F] group-hover:text-[#4A600D] transition-colors">
                        {cert.title}
                      </span>
                      <span className="sm:col-span-4 text-xs font-mono text-[#4A600D] sm:text-right">
                        {cert.issuer}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pt-3 sm:pl-[16.666%] space-y-2.5">
                        <p className="text-xs sm:text-sm text-[#2F3138] leading-relaxed">
                          {cert.description}
                        </p>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="text-[11px] font-mono text-[#5C5E68]">
                            {(cert.tags || []).join(' · ')}
                          </span>
                          {cert.credentialUrl && (
                            <a
                              href={cert.credentialUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#090A0F] hover:text-[#4A600D] underline underline-offset-4"
                            >
                              <span>Verify Official Certificate</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Part C: Transparent Tactical Floodlight Pitch over Live 3D Stadium Turf (z = -500) */}
      <div className="relative text-[#F5F5EC] py-20 sm:py-28 px-5 sm:px-10 lg:pl-14 lg:pr-20">
        {/* Measured floodlight emerald gradient preserving the 3D turf & glowing pass arc behind */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 92% 76% at 50% 50%, rgba(6,19,14,0.38) 0%, rgba(6,19,14,0.78) 68%, rgba(6,19,14,0.92) 100%)',
          }}
        />

        <div
          className="relative z-10 max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          style={{ perspective: '1200px' }}
        >
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs font-mono text-[#C9F31D]">
              Beyond Code · Ao Ashi Bird’s-Eye Pitch Vision
            </div>

            <blockquote className="font-serif italic text-2xl sm:text-3xl leading-snug text-[#F5F5EC]">
              “Scanning the pitch two passes ahead in Ao Ashi taught me how to map
              user states before writing a line of code.”
            </blockquote>

            <div
              ref={aoAshiPlateRef}
              className="aspect-[16/10] overflow-hidden border border-white/20 will-change-transform"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <img
                src={aoAshiImg}
                alt="Ao Ashi and Giant Killing manga volumes beside a classic football"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-white/15">
              {interests.map((item) => {
                const Icon = INTEREST_ICONS[item.icon] || BookOpen;
                return (
                  <div key={item.category} className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#C9F31D]">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.category}</span>
                    </div>
                    <p className="text-xs text-white/75 leading-relaxed">
                      {item.vibe}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="text-[#C9F31D]">
                Interactive Tactical Pitch Over 3D Floodlight Turf
              </span>
              <span className="text-white/60">Select zone 01–03</span>
            </div>

            <svg
              viewBox="0 0 460 230"
              className="w-full h-auto border border-[#C9F31D]/30 bg-[#06130E]/75 select-none"
              role="img"
              aria-label="Interactive football tactical pitch"
            >
              <rect
                x="14"
                y="14"
                width="432"
                height="202"
                fill="none"
                stroke="#325745"
                strokeWidth="1.5"
              />
              <line
                x1="230"
                y1="14"
                x2="230"
                y2="216"
                stroke="#325745"
                strokeWidth="1.5"
              />
              <circle
                cx="230"
                cy="115"
                r="32"
                fill="none"
                stroke="#325745"
                strokeWidth="1.5"
              />
              <path
                d="M105 120 Q 175 68 245 72 T 345 138"
                fill="none"
                stroke="#C9F31D"
                strokeWidth="2.2"
                strokeDasharray="6 5"
              />
              {TACTICAL_ZONES.map((z, idx) => {
                const isSel = z.id === activeZone.id;
                return (
                  <g
                    key={z.id}
                    onClick={() => setSelectedZoneId(z.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <circle
                      cx={z.x}
                      cy={z.y}
                      r={isSel ? 20 : 14}
                      fill={isSel ? '#C9F31D' : '#091A13'}
                      fillOpacity={isSel ? 0.25 : 0.92}
                      stroke={isSel ? '#C9F31D' : '#4A600D'}
                      strokeWidth="1.8"
                    />
                    <circle
                      cx={z.x}
                      cy={z.y}
                      r="5.5"
                      fill={isSel ? '#C9F31D' : '#F5F5EC'}
                    />
                    <text
                      x={z.x}
                      y={z.y + 32}
                      textAnchor="middle"
                      fill={isSel ? '#C9F31D' : '#CBD5E1'}
                      fontSize="10"
                      fontFamily="JetBrains Mono"
                    >
                      0{idx + 1}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="flex flex-wrap gap-5 border-b border-white/15 pb-3">
              {TACTICAL_ZONES.map((z) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setSelectedZoneId(z.id)}
                  className={`text-xs font-mono pb-1.5 border-b-2 transition-colors ${
                    z.id === activeZone.id
                      ? 'border-[#C9F31D] text-[#C9F31D] font-bold'
                      : 'border-transparent text-white/60 hover:text-white'
                  }`}
                >
                  {z.label}
                </button>
              ))}
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-mono text-[#C9F31D] font-bold">
                {activeZone.mapping}
              </div>
              <p className="text-sm text-white/85 leading-relaxed">
                {activeZone.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
