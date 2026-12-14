import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  GraduationCap,
  Trophy,
  Compass,
  ExternalLink,
  Languages,
  Sparkles,
  CheckCircle2,
  Eye,
  Zap,
  BookOpen,
  Film,
  Activity,
  Cpu,
} from 'lucide-react';
import hackathonStudioImg from '../../assets/images/journey_hackathon_studio_1796724323732.jpg';
import certVisualImg from '../../assets/images/cert_ai_craft_visual_1796723906130.jpg';
import aoAshiImg from '../../assets/images/ao_ashi_manga_collection_1796725699743.jpg';

const PITCH_ZONES = [
  {
    id: 'eagle-eye',
    label: 'Eagle-Eye Vision',
    code: 'DM / Playmaker · (190, 92)',
    x: 190,
    y: 92,
    passPath: 'M 190 92 Q 250 38 320 48',
    analogy:
      'From Ao Ashi: seeing all 22 actors on the pitch translates directly into designing multi-role real-time system architecture before writing line one.',
  },
  {
    id: 'triangle',
    label: 'Triangle Passing',
    code: 'Midfield Link · (126, 54)',
    x: 126,
    y: 54,
    passPath: 'M 126 54 L 190 92 L 248 136',
    analogy:
      'Clean rapid passing triangles mirror predictable REST + Socket contracts linking Frontend React views, Express controllers, and Mongo/MySQL schemas.',
  },
  {
    id: 'overlap',
    label: 'Fullback Overlap',
    code: 'Flank Sprint · (248, 136)',
    x: 248,
    y: 136,
    passPath: 'M 86 144 Q 170 156 290 122',
    analogy:
      'Timed overlapping runs parallel asynchronous background tasks: S3 pre-signed uploads, optimistic state & zero-lag UI hydration.',
  },
  {
    id: 'probe',
    label: 'Half-Space Probe',
    code: 'Attacking Pocket · (320, 48)',
    x: 320,
    y: 48,
    passPath: 'M 320 48 Q 345 78 355 92',
    analogy:
      'Exploiting tight half-spaces mirrors profiling slow SQL joins, normalizing 3NF schemas & shipping crisp 60fps interactions.',
  },
];

export default function ChapterArchivePitch({
  education = [],
  experience = [],
  events = [],
  certifications = [],
  languages = [],
  interests = [],
  focusTarget,
}) {
  const [subTab, setSubTab] = useState('timeline');
  const [issuerFilter, setIssuerFilter] = useState('All');
  const [selectedCertIdx, setSelectedCertIdx] = useState(0);
  const [activePitchId, setActivePitchId] = useState('eagle-eye');

  useEffect(() => {
    if (!focusTarget) return;
    if (focusTarget.tab) setSubTab(focusTarget.tab);
    if (focusTarget.kind === 'cert' && focusTarget.id) {
      const idx = certifications.findIndex(
        (c) => String(c.id || c.title) === String(focusTarget.id)
      );
      if (idx >= 0) {
        setIssuerFilter('All');
        setSelectedCertIdx(idx);
      }
    }
    if (focusTarget.kind === 'pitch' && focusTarget.id) {
      setActivePitchId(focusTarget.id);
    }
  }, [focusTarget, certifications]);

  const issuers = useMemo(() => {
    const uniq = Array.from(new Set(certifications.map((c) => c.issuer).filter(Boolean)));
    return ['All', ...uniq];
  }, [certifications]);

  const filteredCerts = useMemo(() => {
    if (issuerFilter === 'All') return certifications;
    return certifications.filter((c) => c.issuer === issuerFilter);
  }, [certifications, issuerFilter]);

  const activeCert = filteredCerts[selectedCertIdx] || filteredCerts[0];
  const activeZone = PITCH_ZONES.find((z) => z.id === activePitchId) || PITCH_ZONES[0];

  return (
    <section
      aria-label="Wing V Archive Certifications and Tactile Pitch"
      className="space-y-5 text-[#111214]"
    >
      {/* Header & Sub-Tab Controls (High Contrast on Wing V Alabaster Wash) */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#111214]/15 pb-3.5">
        <div className="space-y-1">
          <div className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#4A600D] font-bold">
            Wing V // Academic Trajectory, Lightbox & Tactile Philosophy
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#111214]">
            Credentials & The Tactile Pitch
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-[#111214] border border-[#111214]">
          {[
            { id: 'timeline', label: '01 Education & Hackathons', icon: GraduationCap },
            { id: 'certs', label: `02 Lightbox (${certifications.length})`, icon: Award },
            { id: 'pitch', label: '03 Ao Ashi Tactile Pitch', icon: Compass },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono transition-all ${
                  active
                    ? 'bg-[#C9F31D] text-[#07080D] font-bold shadow-[0_0_20px_rgba(201,243,29,0.3)]'
                    : 'text-[#C5C8D4] hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {subTab === 'timeline' && (
          <motion.div
            key="timeline"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5"
          >
            {/* Education Column (Porcelain Specimen Cards on Alabaster) */}
            <div className="lg:col-span-7 space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#4A600D] font-bold flex items-center gap-2">
                <GraduationCap className="w-4 h-4" /> Education & Academic Foundations
              </div>
              <div className="space-y-3">
                {education.map((edu, idx) => (
                  <div
                    key={edu.id || idx}
                    className="rounded-2xl border border-[#111214]/15 bg-white/95 p-4 space-y-1.5 shadow-[0_12px_36px_rgba(17,18,20,0.06)]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-mono text-[#4A600D] font-bold">
                        {edu.period}
                      </span>
                      {edu.grade && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#111214] text-[#C9F31D] text-[10px] font-mono font-bold">
                          {edu.grade}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-display font-bold text-[#111214]">
                      {edu.degree}
                    </h3>
                    <div className="text-xs text-[#4A4D56]">
                      {edu.institution}
                      {edu.university ? ` · ${edu.university}` : ''}
                      {edu.location ? ` (${edu.location})` : ''}
                    </div>
                    {edu.coursework && (
                      <div className="text-[11px] font-mono text-[#5B5F69] pt-1">
                        Core Focus:{' '}
                        {Array.isArray(edu.coursework)
                          ? edu.coursework.join(' · ')
                          : edu.coursework}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {Array.isArray(experience) && experience.length > 0 && (
                <div className="space-y-2 pt-2">
                  <div className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#4A600D] font-bold">
                    Experience
                  </div>
                  {experience.map((exp, idx) => (
                    <div
                      key={exp.id || idx}
                      className="rounded-2xl border border-[#111214]/15 bg-white/95 p-4"
                    >
                      <div className="font-bold text-sm text-[#111214]">
                        {exp.role} · {exp.company}
                      </div>
                      <div className="text-xs text-[#4A4D56] mt-1">{exp.description}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Hackathons, Studio Card & Languages (Opaque Obsidian Specimen) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-3xl overflow-hidden border border-[#111214]/20 bg-[#0B0E17] text-[#F5F5EC] shadow-2xl">
                <div className="aspect-[16/8] relative overflow-hidden">
                  <img
                    src={hackathonStudioImg}
                    alt="Hackathon & Events"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E17] via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 text-[11px] font-mono uppercase tracking-[0.22em] text-[#C9F31D] flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5" /> Workshops & Sprint Milestones
                  </div>
                </div>
                <div className="p-4 space-y-3">
                  {events.map((ev, idx) => (
                    <div
                      key={ev.id || idx}
                      className="rounded-2xl bg-white/[0.04] border border-white/[0.08] p-3 space-y-1"
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="text-[#C9F31D]">{ev.date || ev.type}</span>
                        {ev.tag && (
                          <span className="px-2 py-0.5 rounded-full bg-white/[0.08] text-[#E4E7F2]">
                            {ev.tag}
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-display font-bold text-white">{ev.title}</div>
                      {ev.description && (
                        <p className="text-xs text-[#B6BAC8] leading-relaxed">{ev.description}</p>
                      )}
                    </div>
                  ))}

                  {/* Spoken Languages */}
                  <div className="pt-2 border-t border-white/[0.1] flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#B6BAC8]">
                      <Languages className="w-3.5 h-3.5 text-[#C9F31D]" /> Spoken Languages
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {languages.map((l) => (
                        <span
                          key={l.name}
                          className="px-2.5 py-1 rounded-full bg-white/[0.07] border border-white/[0.12] text-[11px] font-mono text-[#F5F5EC]"
                        >
                          {l.name} ({l.proficiency || l.level})
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {subTab === 'certs' && (
          <motion.div
            key="certs"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="space-y-4"
          >
            {/* Issuer Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {issuers.map((iss) => (
                <button
                  key={iss}
                  type="button"
                  onClick={() => {
                    setIssuerFilter(iss);
                    setSelectedCertIdx(0);
                  }}
                  className={`px-3 py-1 rounded-full text-[11px] font-mono border transition-colors ${
                    issuerFilter === iss
                      ? 'bg-[#111214] text-[#C9F31D] border-[#111214] font-bold'
                      : 'bg-white/95 border-[#111214]/15 text-[#2D3039] hover:bg-white'
                  }`}
                >
                  {iss}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Selectable Certificate Cards Grid */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[380px] overflow-y-auto pr-1">
                {filteredCerts.map((cert, idx) => {
                  const selected = idx === selectedCertIdx;
                  return (
                    <button
                      key={cert.id || cert.title}
                      type="button"
                      onClick={() => setSelectedCertIdx(idx)}
                      className={`text-left rounded-2xl p-3.5 border transition-all space-y-1.5 ${
                        selected
                          ? 'bg-[#111214] border-[#111214] text-[#F5F5EC] shadow-xl'
                          : 'bg-white/95 border-[#111214]/15 text-[#111214] hover:border-[#111214]/35'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span
                          className={`font-bold ${
                            selected ? 'text-[#C9F31D]' : 'text-[#4A600D]'
                          }`}
                        >
                          {cert.issuer}
                        </span>
                        <span className={selected ? 'text-[#A2A7B6]' : 'text-[#5C606A]'}>
                          {cert.date}
                        </span>
                      </div>
                      <div className="text-sm font-display font-bold leading-snug">
                        {cert.title}
                      </div>
                      <div
                        className={`inline-flex items-center gap-1 text-[10px] font-mono ${
                          selected ? 'text-[#D6DAE6]' : 'text-[#525660]'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-3 h-3 ${selected ? 'text-[#C9F31D]' : 'text-[#4A600D]'}`}
                        />{' '}
                        Verified Credential
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Opaque Obsidian Lightbox Specimen Inspector */}
              <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-[#111214] bg-[#0B0E17] text-[#F5F5EC] flex flex-col justify-between shadow-2xl">
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={certVisualImg}
                    alt="Certificate Specimen"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E17] via-black/35 to-transparent" />
                  <span className="absolute top-3 left-3.5 px-2.5 py-1 rounded-full bg-[#C9F31D] text-[#07080D] text-[10px] font-mono font-bold">
                    Lightbox Specimen
                  </span>
                </div>
                {activeCert && (
                  <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <div className="text-xs font-mono text-[#C9F31D]">
                        {activeCert.issuer} · Issued {activeCert.date}
                      </div>
                      <h3 className="text-xl font-display font-extrabold text-white">
                        {activeCert.title}
                      </h3>
                      {(activeCert.tags || activeCert.skills) && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {(Array.isArray(activeCert.tags || activeCert.skills)
                            ? activeCert.tags || activeCert.skills
                            : [activeCert.tags || activeCert.skills]
                          ).map((s) => (
                            <span
                              key={s}
                              className="px-2 py-0.5 rounded-full bg-white/[0.08] text-[10px] font-mono text-[#E2E5F0]"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    {activeCert.credentialUrl && (
                      <a
                        href={activeCert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#C9F31D] text-[#07080D] text-xs font-bold hover:bg-[#d8fb4e] transition-colors"
                      >
                        <span>Verify Official Certificate</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {subTab === 'pitch' && (
          <motion.div
            key="pitch"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
          >
            {/* Interactive Football Tactile Pitch (Opaque Emerald/Obsidian Specimen, 7 cols) */}
            <div className="lg:col-span-7 rounded-3xl border border-[#0B2D20] bg-[#06130E] text-[#F5F5EC] p-5 space-y-4 shadow-2xl">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="inline-flex items-center gap-1.5 text-[#C9F31D] font-bold">
                  <Eye className="w-4 h-4" /> Tactile Football Field // Spatial Vision Study
                </span>
                <span className="text-[#6EE7B7]">Click any tactical node</span>
              </div>

              <div className="rounded-2xl bg-[#04100B] border border-[#10B981]/35 p-3 overflow-hidden">
                <svg viewBox="0 0 380 184" className="w-full h-52 sm:h-60 select-none">
                  <rect
                    x="12"
                    y="12"
                    width="356"
                    height="160"
                    rx="6"
                    fill="rgba(16,185,129,0.08)"
                    stroke="#10B981"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="190"
                    y1="12"
                    x2="190"
                    y2="172"
                    stroke="#10B981"
                    strokeOpacity="0.35"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx="190"
                    cy="92"
                    r="28"
                    fill="none"
                    stroke="#10B981"
                    strokeOpacity="0.35"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="12"
                    y="48"
                    width="44"
                    height="88"
                    fill="none"
                    stroke="#10B981"
                    strokeOpacity="0.35"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="324"
                    y="48"
                    width="44"
                    height="88"
                    fill="none"
                    stroke="#10B981"
                    strokeOpacity="0.35"
                    strokeWidth="1.2"
                  />

                  {/* Animated Pass Trajectory for selected tactical zone */}
                  <motion.path
                    key={activeZone.id}
                    d={activeZone.passPath}
                    fill="none"
                    stroke="#C9F31D"
                    strokeWidth="2.5"
                    strokeDasharray="6 5"
                    initial={{ pathLength: 0, opacity: 0.4 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                  />
                  <circle r="4.5" fill="#F5F5EC">
                    <animateMotion dur="2.2s" repeatCount="indefinite" path={activeZone.passPath} />
                  </circle>

                  {/* Player Waypoints */}
                  {PITCH_ZONES.map((z) => {
                    const active = z.id === activeZone.id;
                    return (
                      <g
                        key={z.id}
                        onClick={() => setActivePitchId(z.id)}
                        className="cursor-pointer"
                      >
                        {active && (
                          <circle
                            cx={z.x}
                            cy={z.y}
                            r="16"
                            fill="rgba(201,243,29,0.2)"
                            stroke="#C9F31D"
                            strokeWidth="1"
                          />
                        )}
                        <circle
                          cx={z.x}
                          cy={z.y}
                          r={active ? 8 : 6}
                          fill={active ? '#C9F31D' : '#10B981'}
                          stroke="#04100B"
                          strokeWidth="2"
                        />
                        <text
                          x={z.x}
                          y={z.y + 20}
                          textAnchor="middle"
                          fontSize="8.5"
                          fontFamily="monospace"
                          fontWeight={active ? 'bold' : 'normal'}
                          fill={active ? '#C9F31D' : '#A7F3D0'}
                        >
                          {z.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Zone Selector Pills */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {PITCH_ZONES.map((z) => {
                  const active = z.id === activeZone.id;
                  return (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => setActivePitchId(z.id)}
                      className={`p-2 rounded-xl text-[11px] font-mono border text-left transition-all ${
                        active
                          ? 'bg-[#C9F31D] text-[#07080D] border-[#C9F31D] font-bold'
                          : 'bg-white/[0.04] border-[#10B981]/30 text-[#A7F3D0] hover:bg-white/[0.1]'
                      }`}
                    >
                      <div className="truncate">{z.label}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right (5 cols): Opaque Obsidian Card for Ao Ashi Art + Tactical Engineering Philosophy & Interests */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="rounded-3xl overflow-hidden border border-[#111214] bg-[#0B0E17] text-[#F5F5EC] flex-1 flex flex-col justify-between shadow-2xl">
                <div className="relative aspect-[16/8] overflow-hidden">
                  <img
                    src={aoAshiImg}
                    alt="Ao Ashi & Vision"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E17] via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 text-[10px] font-mono uppercase tracking-[0.22em] text-[#C9F31D]">
                    {activeZone.code}
                  </div>
                </div>

                <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-sm font-display font-bold text-white">
                      <Zap className="w-4 h-4 text-[#C9F31D]" /> {activeZone.label}
                    </div>
                    <p className="text-xs sm:text-sm text-[#D1D5E2] leading-relaxed">
                      {activeZone.analogy}
                    </p>
                  </div>

                  {/* Personal Interests Grid */}
                  <div className="space-y-2 pt-3 border-t border-white/[0.1]">
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#9EA3B3] flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-[#C9F31D]" /> Off-Screen Obsessions
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {interests.map((item, idx) => {
                        const INTEREST_ICONS = {
                          BookOpen,
                          Film,
                          Activity,
                          Cpu,
                          Sparkles,
                        };
                        const ItemIcon = INTEREST_ICONS[item.icon] || Sparkles;
                        return (
                          <div
                            key={item.category || item.title || idx}
                            className="rounded-xl bg-white/[0.06] border border-white/[0.1] px-3 py-2"
                          >
                            <div className="flex items-center gap-1.5 text-xs font-bold text-[#F5F5EC]">
                              <ItemIcon className="w-3.5 h-3.5 text-[#C9F31D] shrink-0" />
                              <span className="truncate">{item.category || item.title}</span>
                            </div>
                            {(item.vibe || item.subtitle || item.description) && (
                              <div className="text-[10px] text-[#A9AEBD] truncate mt-0.5">
                                {item.vibe || item.subtitle || item.description}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
