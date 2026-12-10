import React, { useState } from 'react';
import { Layers, CheckCircle2, Sparkles } from 'lucide-react';
import { Reveal, SpotlightCard, ScrollFillBar } from './MotionPrimitives';
import skillsCraftImg from '../assets/images/skills_visual_craft_1796724322526.jpg';

const RADAR_SHORT_LABELS = {
  'AI-Assisted Prototyping': 'Vibe Coding',
  'AI Problem Solving': 'AI Debug',
  'Claude (Anthropic)': 'Claude',
  'Claude 101 Certified': 'Claude 101',
  'Node.js & Express': 'Node.js',
  'HTML5 & CSS3': 'HTML/CSS',
  'SQL Basics': 'SQL',
  'XAMPP & phpMyAdmin': 'XAMPP',
  'GitHub Basics': 'GitHub',
  'Fast Learner & Adaptability': 'Adaptability',
  'English Communication': 'English',
  'C & C++': 'C / C++',
};

function getRadarLabel(name = '') {
  if (RADAR_SHORT_LABELS[name]) return RADAR_SHORT_LABELS[name];
  return name.split(' ')[0].replace('&', '');
}

export default function SkillsMatrix({ skillsData }) {
  const categories = skillsData?.categories || [];
  const [activeCategory, setActiveCategory] = useState(categories[0]?.id || 'web');
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [imgError, setImgError] = useState(false);

  const activeCategoryData =
    categories.find((c) => c.id === activeCategory) || categories[0] || { skills: [] };
  const skills = activeCategoryData.skills || [];
  const activeSkill = selectedSkill || skills[0] || null;

  // Dynamic SVG Radar Chart math
  const size = 280;
  const center = size / 2;
  const maxRadius = 84;
  const count = Math.max(skills.length, 3);

  const getPoint = (index, ratio) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    return {
      x: center + Math.cos(angle) * maxRadius * ratio,
      y: center + Math.sin(angle) * maxRadius * ratio,
    };
  };

  const polygonPoints =
    skills.length >= 3
      ? skills
          .map((s, i) => {
            const pt = getPoint(i, (Number(s.level) || 75) / 100);
            return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
          })
          .join(' ')
      : '';

  return (
    <section id="skills" className="py-20 relative border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-mono text-cobalt-600 dark:text-cobalt-500 font-semibold">
              04. Visual Capabilities &amp; Stack
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
              Engineering{' '}
              <span className="font-serif italic font-semibold text-cobalt-600 dark:text-cobalt-500">
                Stack &amp; Mastery
              </span>
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Interactive proficiency radar across full-stack web engineering, relational and NoSQL databases, and AI-assisted workflows.
            </p>
          </div>
        </Reveal>

        {/* Category Segmented Bar */}
        <Reveal delay={60}>
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-subtle border border-hairline w-fit mb-10">
          {categories.map((cat) => {
            const isActive = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.id);
                  setSelectedSkill(null);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-surface text-cobalt-600 dark:text-cobalt-500 font-semibold shadow-sm'
                    : 'text-ink-secondary hover:text-ink'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
        </Reveal>

        {/* Main Grid: Skill Rows + Visual Graphic & SVG Radar Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Skill Cards */}
          <div className="lg:col-span-6 space-y-3">
            {skills.map((skill, idx) => {
              const isSelected = activeSkill?.name === skill.name;
              return (
                <Reveal key={skill.name} delay={idx * 65} y={24}>
                  <button
                    type="button"
                    onClick={() => setSelectedSkill(skill)}
                    className={`w-full text-left p-5 rounded-2xl studio-card transition-all duration-200 hover:-translate-y-0.5 ${
                      isSelected
                        ? 'border-cobalt-600 ring-1 ring-cobalt-600/20'
                        : 'hover:border-ink-muted/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 mb-2.5">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="font-display font-bold text-ink text-base">
                          {skill.name}
                        </span>
                        <span className="text-xs font-mono text-ink-muted">· {skill.tag}</span>
                      </div>
                      <span className="text-xs font-mono font-semibold text-cobalt-600 dark:text-cobalt-500 tabular-nums shrink-0">
                        {skill.level}%
                      </span>
                    </div>

                    <div className="mb-2.5">
                      <ScrollFillBar level={skill.level} delay={idx * 60} />
                    </div>

                    <div className="text-xs text-ink-secondary flex items-center justify-between gap-3">
                      <span>{skill.detail}</span>
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 transition-opacity ${
                          isSelected ? 'text-cobalt-600 opacity-100' : 'opacity-20 text-ink-muted'
                        }`}
                      />
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>

          {/* Right: Visual Craft Artwork + Interactive SVG Radar Graphic */}
          <Reveal delay={140} className="lg:col-span-6 space-y-6">
            {/* Visual Sculpture Card */}
            <SpotlightCard className="rounded-2xl studio-card overflow-hidden">
              <div className="relative h-52 sm:h-60 w-full bg-subtle overflow-hidden">
                {!imgError ? (
                  <img
                    src={skillsCraftImg}
                    alt="Translucent cobalt glass lenses and brushed aluminum geometry"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full studio-grid-bg flex items-center justify-center">
                    <Sparkles className="w-10 h-10 text-cobalt-600" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-5 right-5 text-white flex items-end justify-between gap-4">
                  <div>
                    <div className="text-xs font-mono text-amber-400">
                      {activeCategoryData.name}
                    </div>
                    <div className="font-display font-bold text-lg sm:text-xl">
                      {activeSkill ? activeSkill.name : 'Visual Capability Map'}
                    </div>
                  </div>
                  {activeSkill && (
                    <div className="text-right shrink-0">
                      <div className="font-display font-extrabold text-2xl tabular-nums text-white">
                        {activeSkill.level}%
                      </div>
                      <div className="text-[11px] font-mono text-white/75">{activeSkill.tag}</div>
                    </div>
                  )}
                </div>
              </div>

              {/* Interactive SVG Proficiency Constellation */}
              <div className="p-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-6 flex justify-center">
                  <svg
                    width={size}
                    height={size}
                    viewBox={`-16 -8 ${size + 32} ${size + 16}`}
                    className="overflow-visible max-w-full"
                    role="img"
                    aria-label={`${activeCategoryData.name} proficiency radar chart`}
                  >
                    <defs>
                      <linearGradient id="radarFill" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#2563EB" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.22" />
                      </linearGradient>
                    </defs>

                    {/* Concentric Rings */}
                    {[0.33, 0.66, 1].map((ring) => (
                      <circle
                        key={ring}
                        cx={center}
                        cy={center}
                        r={maxRadius * ring}
                        fill="none"
                        stroke="currentColor"
                        className="text-hairline"
                        strokeDasharray={ring < 1 ? '3 3' : undefined}
                        strokeWidth="1"
                      />
                    ))}

                    {/* Radial Axes */}
                    {skills.map((_, idx) => {
                      const end = getPoint(idx, 1);
                      return (
                        <line
                          key={idx}
                          x1={center}
                          y1={center}
                          x2={end.x}
                          y2={end.y}
                          stroke="currentColor"
                          className="text-hairline"
                          strokeWidth="1"
                        />
                      );
                    })}

                    {/* Data Polygon */}
                    {polygonPoints && (
                      <polygon
                        points={polygonPoints}
                        fill="url(#radarFill)"
                        stroke="#2563EB"
                        strokeWidth="2"
                        strokeLinejoin="round"
                        style={{ transition: 'all 0.45s cubic-bezier(0.16, 1, 0.3, 1)' }}
                      />
                    )}

                    {/* Interactive Skill Nodes */}
                    {skills.map((skill, idx) => {
                      const pt = getPoint(idx, (Number(skill.level) || 75) / 100);
                      const labelPt = getPoint(idx, 1.24);
                      const isSel = activeSkill?.name === skill.name;
                      const shortName = getRadarLabel(skill.name);
                      return (
                        <g
                          key={skill.name}
                          className="cursor-pointer"
                          onClick={() => setSelectedSkill(skill)}
                        >
                          {isSel && (
                            <circle
                              cx={pt.x}
                              cy={pt.y}
                              r={11}
                              fill="none"
                              stroke="#F59E0B"
                              strokeWidth="1.5"
                              className="animate-ring-ripple"
                            />
                          )}
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r={isSel ? 7 : 4.5}
                            fill={isSel ? '#F59E0B' : '#2563EB'}
                            stroke="#FFFFFF"
                            strokeWidth="2"
                            style={{ transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)' }}
                          />
                          <text
                            x={labelPt.x}
                            y={labelPt.y}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className="text-[10px] font-mono fill-current text-ink-secondary"
                          >
                            {shortName}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Selected Skill Visual Summary + Dual Stack Architecture */}
                <div className="sm:col-span-6 space-y-4">
                  {activeSkill && (
                    <div className="p-4 rounded-xl bg-subtle/60 border border-hairline space-y-2">
                      <div className="text-xs font-mono text-cobalt-600 dark:text-cobalt-500 font-semibold">
                        Selected Capability
                      </div>
                      <div className="text-base font-display font-bold text-ink">
                        {activeSkill.name}
                      </div>
                      <p className="text-xs text-ink-secondary leading-relaxed">
                        {activeSkill.detail}
                      </p>
                    </div>
                  )}

                  <div className="p-4 rounded-xl bg-subtle/60 border border-hairline space-y-2.5">
                    <div className="text-xs font-mono font-semibold text-ink flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-cobalt-600 dark:text-cobalt-500" />
                      <span>Dual-Stack Architecture</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-lg bg-surface border border-hairline">
                        <div className="font-semibold text-cobalt-600 dark:text-cobalt-500">MERN</div>
                        <div className="text-[11px] text-ink-muted">Real-time Web Apps</div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-surface border border-hairline">
                        <div className="font-semibold text-ink">PHP / SQL</div>
                        <div className="text-[11px] text-ink-muted">3NF Marketplaces</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
