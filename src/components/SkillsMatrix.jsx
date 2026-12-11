import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Globe,
  Server,
  Database,
  Code2,
  Cpu,
  Layers,
  ChevronDown,
  Terminal,
  Sparkles,
} from 'lucide-react';
import { Reveal, SpotlightCard } from './MotionPrimitives';

const CATEGORY_ICONS = {
  Globe,
  Server,
  Database,
  Code2,
  Cpu,
  Layers,
};

function getCodeFallback(skillName = '') {
  const n = skillName.toLowerCase();
  if (n.includes('react')) return "const [state, setState] = useState(initial);";
  if (n.includes('tailwind')) return '<section className="grid grid-cols-1 lg:grid-cols-12 gap-6">';
  if (n.includes('node') || n.includes('express')) return "app.use('/api/v1', verifyJWT, apiRouter);";
  if (n.includes('socket')) return "io.to(roomId).emit('ride:update', payload);";
  if (n.includes('php')) return "$stmt = $conn->prepare('SELECT * FROM services WHERE city = ?');";
  if (n.includes('mysql') || n.includes('sql')) return 'SELECT s.name, COUNT(b.id) FROM services s JOIN bookings b ON b.service_id = s.id;';
  if (n.includes('mongo')) return 'await Ride.findByIdAndUpdate(id, { status: "MATCHED" });';
  if (n.includes('claude')) return '// Agentic spec-to-implementation verification loop';
  return `// Applied in SwipeRide & UrbanServe production builds`;
}

export default function SkillsMatrix({ skillsData }) {
  const categories = skillsData?.categories || [];
  const [activeCategory, setActiveCategory] = useState(categories[0]?.id || 'frontend');
  const [selectedSkillName, setSelectedSkillName] = useState(null);
  const prefersReduced = useReducedMotion();

  const activeCategoryData =
    categories.find((c) => c.id === activeCategory) || categories[0] || { skills: [] };
  const skills = activeCategoryData.skills || [];
  const activeSkill =
    skills.find((s) => s.name === selectedSkillName) || skills[0] || null;

  const CategoryIcon = CATEGORY_ICONS[activeCategoryData.icon] || Layers;

  // Compute radial node coordinates inside a clean SVG constellation
  const svgW = 340;
  const svgH = 290;
  const cx = svgW / 2;
  const cy = svgH / 2;
  const radius = 102;

  const getNodePoint = (idx, total) => {
    const count = Math.max(total, 1);
    const angle = (Math.PI * 2 * idx) / count - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
    };
  };

  return (
    <section id="skills" className="py-24 relative border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Editorial Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-mono text-accent tracking-wide uppercase">
              04 · Technology Stack
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
              Interactive Node Map &amp;{' '}
              <span className="text-accent">Practical Craft</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Technologies organized by engineering responsibility—from client interfaces and backend
              APIs to relational schemas, AI coding workflows, and local developer tooling.
            </p>
          </div>
        </Reveal>

        {/* Category Selector Tabs */}
        <Reveal delay={50}>
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-subtle border border-hairline w-fit">
            {categories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.icon] || Layers;
              const isActive = cat.id === activeCategoryData.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setSelectedSkillName(null);
                  }}
                  className={`relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-accent-ink font-semibold'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-cat-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-accent"
                    />
                  )}
                  <Icon className="w-3.5 h-3.5 relative z-10" />
                  <span className="relative z-10">{cat.name}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Main 12-Col Grid: Interactive Node Constellation + Expandable Skill Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Technology Node Constellation */}
          <Reveal delay={80} className="lg:col-span-5">
            <SpotlightCard className="rounded-3xl studio-card p-6 space-y-5">
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-ink-muted">
                <span className="inline-flex items-center gap-2 text-ink font-semibold">
                  <CategoryIcon className="w-4 h-4 text-accent" />
                  <span>{activeCategoryData.name} Constellation</span>
                </span>
                <span>{skills.length} nodes</span>
              </div>

              <div className="rounded-2xl bg-canvas border border-hairline studio-grid-bg p-3 flex items-center justify-center">
                <svg
                  viewBox={`0 0 ${svgW} ${svgH}`}
                  className="w-full max-w-[340px] h-auto overflow-visible"
                  role="img"
                  aria-label={`${activeCategoryData.name} technology nodes`}
                >
                  {/* Concentric Orbit Rings */}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={radius}
                    fill="none"
                    stroke="#222531"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx={cx}
                    cy={cy}
                    r={radius * 0.52}
                    fill="none"
                    stroke="#222531"
                    strokeWidth="1"
                  />

                  {/* Animated Connection Lines from Hub to Each Skill Node */}
                  {skills.map((skill, idx) => {
                    const pt = getNodePoint(idx, skills.length);
                    const isSelected = activeSkill?.name === skill.name;
                    return (
                      <g key={`edge-${skill.name}`}>
                        <line
                          x1={cx}
                          y1={cy}
                          x2={pt.x}
                          y2={pt.y}
                          stroke={isSelected ? '#C9F31D' : '#2E3242'}
                          strokeWidth={isSelected ? '2' : '1.2'}
                        />
                        {!prefersReduced && isSelected && (
                          <line
                            x1={cx}
                            y1={cy}
                            x2={pt.x}
                            y2={pt.y}
                            stroke="#C9F31D"
                            strokeWidth="2.2"
                            strokeDasharray="6 6"
                            className="animate-dash-flow"
                          />
                        )}
                      </g>
                    );
                  })}

                  {/* Central Category Hub */}
                  <g>
                    <circle
                      cx={cx}
                      cy={cy}
                      r="34"
                      fill="#11131A"
                      stroke="#C9F31D"
                      strokeWidth="1.5"
                    />
                    <text
                      x={cx}
                      y={cy - 4}
                      textAnchor="middle"
                      className="text-[10px] font-mono fill-[#C9F31D] uppercase"
                    >
                      STACK
                    </text>
                    <text
                      x={cx}
                      y={cy + 11}
                      textAnchor="middle"
                      className="text-[11px] font-display font-bold fill-[#F5F5F0]"
                    >
                      {activeCategoryData.name?.split(' ')[0]}
                    </text>
                  </g>

                  {/* Interactive Skill Nodes */}
                  {skills.map((skill, idx) => {
                    const pt = getNodePoint(idx, skills.length);
                    const isSelected = activeSkill?.name === skill.name;
                    const shortLabel = skill.name.split(' ')[0].replace('&', '');
                    const labelOffsetY = pt.y < cy ? -20 : pt.y > cy + 20 ? 24 : 22;

                    return (
                      <g
                        key={skill.name}
                        className="cursor-pointer"
                        onClick={() => setSelectedSkillName(skill.name)}
                      >
                        {isSelected && !prefersReduced && (
                          <circle
                            cx={pt.x}
                            cy={pt.y}
                            r="17"
                            fill="none"
                            stroke="#C9F31D"
                            strokeWidth="1.25"
                            className="animate-ring-ripple"
                          />
                        )}
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isSelected ? 12 : 9}
                          fill={isSelected ? '#C9F31D' : '#161923'}
                          stroke={isSelected ? '#090A0F' : '#C9F31D'}
                          strokeWidth="1.75"
                          style={{ transition: 'all 0.25s ease' }}
                        />
                        <text
                          x={pt.x}
                          y={pt.y + labelOffsetY}
                          textAnchor="middle"
                          className={`text-[10px] font-mono ${
                            isSelected ? 'fill-[#C9F31D] font-bold' : 'fill-[#A1A1AA]'
                          }`}
                        >
                          {shortLabel}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Active Code Pattern Card */}
              {activeSkill && (
                <div className="p-4 rounded-2xl bg-canvas border border-hairline space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="inline-flex items-center gap-1.5 text-accent font-semibold">
                      <Terminal className="w-3.5 h-3.5" />
                      <span>{activeSkill.name}</span>
                    </span>
                    <span className="text-ink-muted">{activeSkill.tag}</span>
                  </div>
                  <pre className="p-3 rounded-xl bg-surface border border-hairline text-[11px] font-mono text-ink overflow-x-auto whitespace-pre-wrap leading-relaxed">
                    {activeSkill.code || getCodeFallback(activeSkill.name)}
                  </pre>
                </div>
              )}
            </SpotlightCard>
          </Reveal>

          {/* Right: Expandable Skill Cards (No Percentage Bars) */}
          <div className="lg:col-span-7 space-y-3">
            {skills.map((skill, idx) => {
              const isExpanded = activeSkill?.name === skill.name;
              const codeSnippet = skill.code || getCodeFallback(skill.name);
              return (
                <Reveal key={`${activeCategoryData.id}-${skill.name}`} delay={idx * 45} y={18}>
                  <div
                    className={`rounded-2xl studio-card transition-all duration-200 overflow-hidden ${
                      isExpanded
                        ? 'border-accent/60 shadow-[0_12px_32px_-16px_rgba(201,243,29,0.2)]'
                        : 'hover:border-accent/30'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedSkillName(skill.name)}
                      className="w-full text-left p-5 flex items-center justify-between gap-4"
                      aria-expanded={isExpanded}
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="font-display font-bold text-ink text-base sm:text-lg">
                            {skill.name}
                          </span>
                          <span className="text-xs font-mono text-accent">
                            · {skill.tag}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                          {skill.detail}
                        </p>
                      </div>

                      <span
                        className={`p-2 rounded-lg border shrink-0 transition-transform duration-200 ${
                          isExpanded
                            ? 'bg-accent text-accent-ink border-accent rotate-180'
                            : 'bg-subtle text-ink-secondary border-hairline'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pt-2 border-t border-hairline bg-canvas/60 space-y-2.5">
                            <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted">
                              <span className="inline-flex items-center gap-1.5 text-accent">
                                <Sparkles className="w-3 h-3" />
                                <span>Practical Pattern</span>
                              </span>
                              <span>Applied in Full-Stack Builds</span>
                            </div>
                            <pre className="p-3 rounded-xl bg-surface border border-hairline text-xs font-mono text-ink overflow-x-auto whitespace-pre-wrap leading-relaxed">
                              {codeSnippet}
                            </pre>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
