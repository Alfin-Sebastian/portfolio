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
  Compass,
} from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { useExperienceMode } from '../context/ExperienceModeContext';
import skillsCraftImg from '../assets/images/skills_visual_craft_1796724322526.jpg';

const CATEGORY_ICONS = {
  Globe,
  Server,
  Database,
  Code2,
  Cpu,
  Layers,
};

export function getProjectConnection(skillName = '') {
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
  if (n.includes('javascript')) {
    return {
      project: 'SwipeRide, UrbanServe & Portfolio',
      role: 'Drives async React 18/Node.js ride matching in SwipeRide and interactive DOM filtering in UrbanServe.',
    };
  }
  if (n.includes('jwt') || n.includes('bcrypt')) {
    return {
      project: 'SwipeRide & UrbanServe Auth',
      role: 'Secures JWT bearer routes in SwipeRide and Bcrypt password hashing across SwipeRide and UrbanServe.',
    };
  }
  if (n.includes('node') || n.includes('express')) {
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
  if (n.includes('git')) {
    return {
      project: 'SwipeRide, UrbanServe & Portfolio',
      role: 'Manages feature branches, commit history, and deployment pipelines across SwipeRide, UrbanServe, and this site.',
    };
  }
  if (n.includes('vite') || n.includes('npm')) {
    return {
      project: 'SwipeRide & This Portfolio',
      role: 'Manages React/Node dependencies and compiles optimized client bundles for SwipeRide and this portfolio.',
    };
  }
  if (n.includes('claude') || n.includes('ai') || n.includes('prompt')) {
    return {
      project: 'SwipeRide & AI-Assisted Workflows',
      role: 'Accelerates brainstorming, prototyping, and debugging across SwipeRide and this portfolio while keeping architecture human-guided.',
    };
  }
  if (n.includes('english')) {
    return {
      project: 'SwipeRide, UrbanServe & Documentation',
      role: 'EF SET C2 Proficient English for project documentation, UX copy, specifications, and team collaboration.',
    };
  }
  if (n.includes('java') || n.includes('c & c++')) {
    return {
      project: 'BCA Computer Science Foundation',
      role: 'Core academic problem-solving, object-oriented design, and data structure fundamentals supporting backend logic.',
    };
  }
  return {
    project: 'SwipeRide & UrbanServe Web Projects',
    role: 'Applied in version control, project bundling, and collaborative full-stack development workflows.',
  };
}

export default function SkillsMatrix({ skillsData }) {
  const { openWorld } = useExperienceMode();
  const categories = skillsData?.categories || [];
  const [activeCategory, setActiveCategory] = useState(categories[0]?.id || 'frontend');
  const [selectedSkillName, setSelectedSkillName] = useState(null);
  const prefersReduced = useReducedMotion();

  const activeCategoryData =
    categories.find((c) => c.id === activeCategory) || categories[0] || { skills: [] };
  const skills = activeCategoryData.skills || [];
  const activeSkill =
    skills.find((s) => s.name === selectedSkillName) || skills[0] || null;
  const activeProjectConn = activeSkill ? getProjectConnection(activeSkill.name) : null;

  return (
    <section id="skills" className="py-16 sm:py-20 scroll-mt-24 relative border-t border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Editorial Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-hairline">
          <div className="space-y-2.5 max-w-2xl">
            <div className="text-xs font-mono text-accent font-semibold">
              Technology Index
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-ink">
              Tools Linked To <span className="text-accent">Real Projects</span>
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Browse capabilities by domain or inspect live code specimens inside Act IV of The Exhibition.
            </p>
          </div>

          <button
            type="button"
            onClick={() => openWorld('architecture')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface hover:bg-subtle border border-hairline hover:border-accent text-xs font-semibold text-ink transition-colors whitespace-nowrap self-start shrink-0"
          >
            <Compass className="w-4 h-4 text-accent" />
            <span>Open Stack &amp; Specimens in Act IV</span>
          </button>
        </Reveal>

        {/* Category Selector Tabs */}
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
                  isActive ? 'text-[#090A0F] font-bold' : 'text-ink-secondary hover:text-ink'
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
                  className={`transition-colors ${
                    isExpanded ? 'bg-surface/80' : 'hover:bg-surface/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedSkillName(skill.name)}
                    className="w-full text-left py-4 px-4 flex items-center justify-between gap-4"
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
                      <div className="space-y-0.5 min-w-0">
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
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 pl-12 space-y-1.5">
                          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-accent font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Project Evidence: {projConn.project}</span>
                          </div>
                          <p className="text-xs text-ink-secondary leading-relaxed">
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

          {/* Right: Editorial Craft Plate & Code Snippet Inspector */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl bg-surface text-ink border border-hairline overflow-hidden shadow-sm">
              <div className="relative h-44 bg-[#090A0F]">
                <img
                  src={skillsCraftImg}
                  alt="Precision tactile engineering craft visual"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#090A0F]/90 via-[#090A0F]/20 to-transparent"
                />
                <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between text-xs font-mono text-[#F5F5EC]">
                  <span>{activeCategoryData.name}</span>
                  <span className="text-[#C9F31D]">{skills.length} connected tools</span>
                </div>
              </div>

              {activeSkill && activeProjectConn && (
                <div className="p-6 space-y-4">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono text-accent font-semibold">
                      <Briefcase className="w-3.5 h-3.5 shrink-0" />
                      <span>{activeProjectConn.project}</span>
                    </div>
                    <h3 className="text-xl font-display font-bold text-ink">
                      {activeSkill.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {activeProjectConn.role}
                    </p>
                  </div>

                  {activeSkill.code && (
                    <pre className="p-3.5 rounded-xl bg-[#090A0F] text-[#C9F31D] text-[11px] font-mono overflow-x-auto border border-[#222531]">
                      <code>{activeSkill.code}</code>
                    </pre>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

