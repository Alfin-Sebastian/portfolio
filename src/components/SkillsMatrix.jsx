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
  Briefcase,
  CheckCircle2,
} from 'lucide-react';
import { Reveal, KineticTextReveal } from './MotionPrimitives';
import skillsCraftImg from '../assets/images/skills_visual_craft_1796724322526.jpg';

const CATEGORY_ICONS = {
  Globe,
  Server,
  Database,
  Code2,
  Cpu,
  Layers,
};

function getProjectConnection(skillName = '') {
  const n = skillName.toLowerCase();
  if (n.includes('react') || n.includes('leaflet') || n.includes('framer')) {
    return {
      project: 'SwipeRide & This Portfolio',
      role: 'Powers interactive screens, swipeable driver cards, live trip maps, and smooth animated transitions.',
    };
  }
  if (n.includes('tailwind') || n.includes('html')) {
    return {
      project: 'UrbanServe, SwipeRide & Portfolio',
      role: 'Structures responsive layouts that adapt cleanly across phones, tablets, and desktop monitors.',
    };
  }
  if (n.includes('node') || n.includes('express') || n.includes('jwt')) {
    return {
      project: 'SwipeRide Backend',
      role: 'Handles login permissions, ride request rules, fare settings, and role guards for passengers, drivers, and admins.',
    };
  }
  if (n.includes('socket')) {
    return {
      project: 'SwipeRide Real-Time Sync',
      role: 'Keeps ride statuses, live vehicle positions, and direct passenger-driver chat updated without page reloads.',
    };
  }
  if (n.includes('php') || n.includes('mysql') || n.includes('xampp')) {
    return {
      project: 'UrbanServe Local Service Platform',
      role: 'Drives multi-filter service search, an 11-table database structure, booking slots, and admin reply threads.',
    };
  }
  if (n.includes('mongo')) {
    return {
      project: 'SwipeRide Trip Storage',
      role: 'Stores user accounts, driver verification records, ride journeys, skipped driver lists, and trip reviews.',
    };
  }
  if (n.includes('s3') || n.includes('firebase')) {
    return {
      project: 'SwipeRide & Portfolio CMS',
      role: 'Manages private cloud audio/document storage in SwipeRide and live portfolio content synchronization.',
    };
  }
  if (n.includes('claude') || n.includes('ai') || n.includes('prompt')) {
    return {
      project: 'AI-Assisted Development Workflow',
      role: 'Accelerates brainstorming, prototyping, and debugging while keeping architecture and review human-guided.',
    };
  }
  if (n.includes('english')) {
    return {
      project: 'Documentation & Collaboration',
      role: 'EF SET C2 Proficient English for clear technical writing, specifications, and team communication.',
    };
  }
  if (n.includes('java') || n.includes('c & c++')) {
    return {
      project: 'BCA Computer Science Foundation',
      role: 'Core academic problem-solving, object-oriented design, and data structure fundamentals.',
    };
  }
  return {
    project: 'Full-Stack Web Projects',
    role: 'Applied in version control, project bundling, and collaborative development workflows.',
  };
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

  const svgW = 340;
  const svgH = 290;
  const cx = svgW / 2;
  const cy = svgH / 2;
  const radius = 100;

  const getNodePoint = (idx, total) => {
    const count = Math.max(total, 1);
    const angle = (Math.PI * 2 * idx) / count - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
    };
  };

  const activeProjectConn = activeSkill ? getProjectConnection(activeSkill.name) : null;

  return (
    <section id="skills" className="py-24 scroll-mt-24 relative border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Editorial Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-xs font-mono text-accent font-semibold">
              Technology Ecosystem
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
              <KineticTextReveal text="Tools Linked Directly To Real Projects" accentWord="Projects" />
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Hover or click any technology group below to trace what each tool powers inside SwipeRide, UrbanServe, and my development workflow.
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
                      ? 'text-[#090A0F] font-bold'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-cat-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-lime border border-[#090A0F]/15"
                    />
                  )}
                  <Icon className="w-3.5 h-3.5 relative z-10" />
                  <span className="relative z-10">{cat.name}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Main Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Hairline-Ruled Tool Ledger */}
          <div className="lg:col-span-7 border-y border-hairline divide-y divide-hairline">
            {skills.map((skill, idx) => {
              const isExpanded = activeSkill?.name === skill.name;
              const projConn = getProjectConnection(skill.name);
              return (
                <div
                  key={`${activeCategoryData.id}-${skill.name}`}
                  onMouseEnter={() => setSelectedSkillName(skill.name)}
                  className={`transition-colors ${
                    isExpanded ? 'bg-surface/80' : 'hover:bg-surface/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedSkillName(skill.name)}
                    className="w-full text-left py-5 px-4 sm:px-5 flex items-center justify-between gap-4"
                    aria-expanded={isExpanded}
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <span
                        className={`text-xs font-mono pt-1 tabular-nums shrink-0 ${
                          isExpanded ? 'text-accent font-bold' : 'text-ink-muted'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="font-display font-bold text-ink text-base sm:text-lg">
                            {skill.name}
                          </span>
                          <span className="text-xs font-mono text-accent font-semibold">
                            · {skill.tag}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                          {skill.detail}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`p-2 rounded-lg border shrink-0 transition-transform duration-200 ${
                        isExpanded
                          ? 'bg-lime text-[#090A0F] border-[#090A0F]/15 rotate-180'
                          : 'bg-canvas text-ink-secondary border-hairline'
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
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 sm:px-5 pb-5 pl-11 sm:pl-12 space-y-1.5">
                          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-accent font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Project Evidence: {projConn.project}</span>
                          </div>
                          <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                            {projConn.role}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: Warm Ivory & Ink Constellation Stage (Native SVG Concentric Rotation) */}
          <Reveal delay={80} className="lg:col-span-5">
            <div className="rounded-3xl bg-surface text-ink border border-hairline p-6 space-y-5 shadow-sm">
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-ink-muted">
                <span className="inline-flex items-center gap-2 text-ink font-semibold">
                  <CategoryIcon className="w-4 h-4 text-accent" />
                  <span>{activeCategoryData.name} Constellation</span>
                </span>
                <span className="text-accent font-semibold">{skills.length} connected tools</span>
              </div>

              <div className="rounded-2xl bg-canvas studio-grid-bg border border-hairline p-3 flex items-center justify-center relative overflow-hidden">
                <svg
                  viewBox={`0 0 ${svgW} ${svgH}`}
                  className="w-full max-w-[340px] h-auto overflow-visible"
                  role="img"
                  aria-label={`${activeCategoryData.name} technology constellation`}
                >
                  <defs>
                    <radialGradient id="orbitCenterGlowIvory" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#C9F31D" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#C9F31D" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <circle cx={cx} cy={cy} r={radius + 16} fill="url(#orbitCenterGlowIvory)" />

                  {/* Concentric Outer Dashed Ring (Native SVG animateTransform guarantees exact cx,cy rotation) */}
                  <g>
                    {!prefersReduced && (
                      <animateTransform
                        attributeName="transform"
                        type="rotate"
                        from={`0 ${cx} ${cy}`}
                        to={`360 ${cx} ${cy}`}
                        dur="34s"
                        repeatCount="indefinite"
                      />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={radius}
                      fill="none"
                      stroke="currentColor"
                      className="text-hairline"
                      strokeWidth="1.25"
                      strokeDasharray="6 6"
                    />
                    <circle cx={cx + radius} cy={cy} r="3" fill="#C9F31D" stroke="#090A0F" strokeWidth="0.9" />
                    <circle cx={cx - radius} cy={cy} r="2.5" fill="#4A600D" />
                  </g>

                  {/* Counter-Rotating Inner Ring */}
                  <g>
                    {!prefersReduced && (
                      <animateTransform
                        attributeName="transform"
                        type="rotate"
                        from={`360 ${cx} ${cy}`}
                        to={`0 ${cx} ${cy}`}
                        dur="22s"
                        repeatCount="indefinite"
                      />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={radius * 0.56}
                      fill="none"
                      stroke="var(--accent-primary)"
                      strokeOpacity="0.32"
                      strokeDasharray="3 5"
                      strokeWidth="1"
                    />
                  </g>

                  {/* Edges from Center Hub to Nodes */}
                  {skills.map((skill, idx) => {
                    const pt = getNodePoint(idx, skills.length);
                    const isSelected = activeSkill?.name === skill.name;
                    const pathD = `M ${cx} ${cy} L ${pt.x} ${pt.y}`;
                    return (
                      <g key={`edge-${skill.name}`}>
                        <line
                          x1={cx}
                          y1={cy}
                          x2={pt.x}
                          y2={pt.y}
                          stroke="currentColor"
                          className={isSelected ? 'text-accent' : 'text-hairline'}
                          strokeWidth={isSelected ? '2' : '1.15'}
                        />
                        {!prefersReduced && isSelected && (
                          <>
                            <line
                              x1={cx}
                              y1={cy}
                              x2={pt.x}
                              y2={pt.y}
                              stroke="var(--accent-primary)"
                              strokeWidth="2.2"
                              strokeDasharray="5 5"
                              className="animate-dash-flow"
                            />
                            <circle r="3.4" fill="#C9F31D" stroke="#090A0F" strokeWidth="1">
                              <animateMotion dur="1.35s" repeatCount="indefinite" path={pathD} />
                            </circle>
                          </>
                        )}
                      </g>
                    );
                  })}

                  {/* Center Hub */}
                  <g>
                    <circle cx={cx} cy={cy} r="36" fill="#090A0F" stroke="#C9F31D" strokeWidth="1.8" />
                    <text x={cx} y={cy - 4} textAnchor="middle" className="text-[9px] font-mono fill-[#C9F31D]">
                      Stack
                    </text>
                    <text x={cx} y={cy + 11} textAnchor="middle" className="text-[11px] font-display font-bold fill-[#F5F5EC]">
                      {activeCategoryData.name?.split(' ')[0]}
                    </text>
                  </g>

                  {/* Peripheral Tool Nodes */}
                  {skills.map((skill, idx) => {
                    const pt = getNodePoint(idx, skills.length);
                    const isSelected = activeSkill?.name === skill.name;
                    const shortLabel = skill.name.split(' ')[0].replace('&', '');
                    const labelOffsetY = pt.y < cy ? -19 : pt.y > cy + 20 ? 23 : 21;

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
                            r="18"
                            fill="none"
                            stroke="var(--accent-primary)"
                            strokeWidth="1.3"
                            className="animate-ring-ripple"
                          />
                        )}
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isSelected ? 12 : 8.5}
                          fill={isSelected ? '#C9F31D' : 'var(--bg-surface)'}
                          stroke={isSelected ? '#090A0F' : 'var(--text-primary)'}
                          strokeWidth={isSelected ? '1.8' : '1.4'}
                        />
                        <text
                          x={pt.x}
                          y={pt.y + labelOffsetY}
                          textAnchor="middle"
                          className={`text-[10px] font-mono ${
                            isSelected ? 'fill-accent font-bold' : 'fill-ink-secondary'
                          }`}
                        >
                          {shortLabel}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Active Project Evidence Summary with Visual Studio Framing */}
              {activeSkill && activeProjectConn && (
                <div className="pt-3 border-t border-hairline flex items-start gap-3.5">
                  <div className="w-16 h-16 rounded-xl overflow-hidden border border-hairline shrink-0 bg-subtle">
                    <img
                      src={skillsCraftImg}
                      alt="Precision tactile engineering craft visual"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono text-accent font-semibold">
                      <Briefcase className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{activeProjectConn.project}</span>
                    </div>
                    <div className="text-sm font-display font-bold text-ink truncate">
                      {activeSkill.name}
                    </div>
                    <p className="text-xs text-ink-secondary leading-relaxed">
                      {activeProjectConn.role}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
