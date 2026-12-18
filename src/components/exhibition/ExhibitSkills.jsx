import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  Check,
  Code2,
  Copy,
  Cpu,
  Database,
  Globe,
  Layers,
  Server,
  Terminal,
} from 'lucide-react';
import { getProjectConnection } from '../SkillsMatrix';

const DOMAIN_META = [
  { id: 'frontend', cx: 260, cy: 74, color: '#C9F31D', icon: Globe, layer: 'Client & Interactive UI' },
  { id: 'backend', cx: 432, cy: 138, color: '#38BDF8', icon: Server, layer: 'APIs, Auth & Realtime' },
  { id: 'databases', cx: 416, cy: 274, color: '#34D399', icon: Database, layer: 'Relational, NoSQL & Cloud Storage' },
  { id: 'languages', cx: 260, cy: 332, color: '#FBBF24', icon: Code2, layer: 'Core Programming Languages' },
  { id: 'ai-tools', cx: 104, cy: 274, color: '#A78BFA', icon: Cpu, layer: 'AI-Assisted Engineering' },
  { id: 'dev-tools', cx: 88, cy: 138, color: '#2DD4BF', icon: Layers, layer: 'Git, Build & Local Tooling' },
];

const PROJECT_FILTERS = [
  { id: 'all', label: 'All Stack' },
  { id: 'swiperide', label: 'SwipeRide' },
  { id: 'urbanserve', label: 'UrbanServe' },
  { id: 'ai', label: 'AI Workflows' },
];

function matchesProjectFilter(skillName, projectFilter) {
  if (projectFilter === 'all') return true;
  const conn = getProjectConnection(skillName);
  const text = `${skillName} ${conn.project} ${conn.role}`.toLowerCase();
  if (projectFilter === 'swiperide') return text.includes('swiperide');
  if (projectFilter === 'urbanserve') return text.includes('urbanserve');
  if (projectFilter === 'ai') return text.includes('ai') || text.includes('claude');
  return true;
}

export default function ExhibitSkills({ skillsData = [], focusTarget }) {
  const categories = useMemo(
    () => (Array.isArray(skillsData) ? skillsData : []),
    [skillsData]
  );

  const [activeCatIdx, setActiveCatIdx] = useState(0);
  const [selectedSkillName, setSelectedSkillName] = useState(null);
  const [projectFilter, setProjectFilter] = useState('all');
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (!focusTarget || focusTarget.kind !== 'skill') return;
    const catIdx = categories.findIndex(
      (c) => c.id === focusTarget.categoryId || c.name === focusTarget.category
    );
    if (catIdx >= 0) setActiveCatIdx(catIdx);
    if (focusTarget.id) setSelectedSkillName(focusTarget.id);
  }, [focusTarget, categories]);

  const activeCategory =
    categories[activeCatIdx] || categories[0] || { id: 'frontend', name: 'Frontend', skills: [] };
  const activeDomainMeta =
    DOMAIN_META.find((d) => d.id === activeCategory.id) || DOMAIN_META[activeCatIdx] || DOMAIN_META[0];

  const allSkillsFlat = useMemo(() => {
    return categories.flatMap((cat, catIdx) =>
      (cat.skills || []).map((skill) => ({
        ...skill,
        catIdx,
        catId: cat.id,
        catName: cat.name,
        meta: DOMAIN_META.find((d) => d.id === cat.id) || DOMAIN_META[catIdx] || DOMAIN_META[0],
      }))
    );
  }, [categories]);

  const activeSkills = activeCategory.skills || [];
  const selectedSkill =
    allSkillsFlat.find((s) => s.name === selectedSkillName) ||
    allSkillsFlat.find((s) => s.catIdx === activeCatIdx) ||
    allSkillsFlat[0] ||
    null;
  const projectConn = selectedSkill ? getProjectConnection(selectedSkill.name) : null;

  const doesDomainMatchFilter = (cat) => {
    if (projectFilter === 'all') return true;
    return (cat.skills || []).some((s) => matchesProjectFilter(s.name, projectFilter));
  };

  const handleSelectSkill = (catIdx, skillName) => {
    setActiveCatIdx(catIdx);
    setSelectedSkillName(skillName);
  };

  const handleCopySnippet = () => {
    if (!selectedSkill?.code) return;
    navigator.clipboard?.writeText(selectedSkill.code).catch(() => {});
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1800);
  };

  const totalToolCount = allSkillsFlat.length;

  return (
    <section aria-label="Unified Technical Skills Matrix & Constellation" className="space-y-8 font-sans">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.1] pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-xs font-mono font-bold text-[#38BDF8]">
            Chapter 04 · Unified Technical Stack ({categories.length} Domains · {totalToolCount} Tools)
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#F5F5EC]">
            Technical Skills &amp; Architecture
          </h1>
          <p className="text-xs sm:text-sm text-[#B2B7C6]">
            Every domain—Frontend, Backend, Databases, Languages, AI Workflows, and Developer Tools including Git &amp; GitHub—kept together in one interactive room. Click any node or skill to inspect real implementation proof.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {PROJECT_FILTERS.map((pf) => {
            const matchCount =
              pf.id === 'all'
                ? totalToolCount
                : allSkillsFlat.filter((s) => matchesProjectFilter(s.name, pf.id)).length;
            return (
              <button
                key={pf.id}
                type="button"
                onClick={() => {
                  setProjectFilter(pf.id);
                  if (pf.id !== 'all' && selectedSkill && !matchesProjectFilter(selectedSkill.name, pf.id)) {
                    const firstMatch = allSkillsFlat.find((s) => matchesProjectFilter(s.name, pf.id));
                    if (firstMatch) {
                      setActiveCatIdx(firstMatch.catIdx);
                      setSelectedSkillName(firstMatch.name);
                    }
                  }
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono border transition-colors whitespace-nowrap shrink-0 ${
                  projectFilter === pf.id
                    ? 'bg-[#C9F31D] text-[#090A0F] border-[#C9F31D] font-bold'
                    : 'border-white/[0.1] text-[#A2A7B8] hover:text-white'
                }`}
              >
                {pf.label} ({matchCount})
              </button>
            );
          })}
        </div>
      </div>

      {/* Top Row: Constellation Graph + Live Implementation Specimen */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Constellation Graph Stage (6 cols) */}
        <div className="lg:col-span-6 rounded-3xl bg-[#0B0E15] border border-white/[0.1] p-4 sm:p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-mono text-[#8E94A6] pb-2">
            <span>Capability Constellation</span>
            <span style={{ color: activeDomainMeta.color }} className="font-bold">
              {activeCategory.name}
            </span>
          </div>

          <svg viewBox="0 0 520 400" className="w-full h-[270px] sm:h-[310px] select-none">
            <circle
              cx="260"
              cy="202"
              r="144"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeDasharray="5 5"
            />
            <circle cx="260" cy="202" r="90" fill="none" stroke="rgba(56,189,248,0.18)" />

            {categories.slice(0, 6).map((cat, idx) => {
              const meta = DOMAIN_META.find((d) => d.id === cat.id) || DOMAIN_META[idx] || DOMAIN_META[0];
              const isActive = idx === activeCatIdx;
              const matches = doesDomainMatchFilter(cat);
              const catOpacity = matches ? 1 : 0.25;

              return (
                <g key={cat.id} style={{ opacity: catOpacity, transition: 'opacity 0.25s ease' }}>
                  <line
                    x1="260"
                    y1="202"
                    x2={meta.cx}
                    y2={meta.cy}
                    stroke={isActive ? meta.color : 'rgba(255,255,255,0.16)'}
                    strokeWidth={isActive ? 2.4 : 1.1}
                  />
                  {isActive && (
                    <circle r="3.5" fill={meta.color}>
                      <animateMotion
                        dur="1.7s"
                        repeatCount="indefinite"
                        path={`M 260 202 L ${meta.cx} ${meta.cy}`}
                      />
                    </circle>
                  )}

                  <g
                    onClick={() => {
                      setActiveCatIdx(idx);
                      const firstTool = (cat.skills || [])[0];
                      if (firstTool) setSelectedSkillName(firstTool.name);
                    }}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={meta.cx}
                      cy={meta.cy}
                      r={isActive ? 38 : 30}
                      fill={isActive ? meta.color : '#07080D'}
                      stroke={meta.color}
                      strokeWidth={isActive ? 2.5 : 1.4}
                    />
                    <text
                      x={meta.cx}
                      y={meta.cy + 4}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontFamily="monospace"
                      fontWeight="bold"
                      fill={isActive ? '#090A0F' : '#F5F5EC'}
                    >
                      {cat.name.split(' ')[0]}
                    </text>
                  </g>
                </g>
              );
            })}

            <circle cx="260" cy="202" r="46" fill="#07080D" stroke="#C9F31D" strokeWidth="2" />
            <text x="260" y="198" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="bold" fill="#C9F31D">
              ALFIN
            </text>
            <text x="260" y="214" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#B2B7C6">
              {activeSkills.length} Tools
            </text>
          </svg>

          <div className="pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#9EA3B3]">
            <span>Layer: {activeDomainMeta.layer}</span>
            <span className="text-[#C9F31D]">Click any skill below to trace code</span>
          </div>
        </div>

        {/* Right: Code Specimen & Application Proof (6 cols) */}
        <div className="lg:col-span-6 rounded-3xl bg-[#0B0E15] border border-white/[0.1] p-6 sm:p-7 flex flex-col justify-between space-y-6">
          {selectedSkill && projectConn && (
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedSkill.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-6 flex-1 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span className="font-bold" style={{ color: selectedSkill.meta?.color || '#38BDF8' }}>
                      {selectedSkill.catName} · {selectedSkill.meta?.layer}
                    </span>
                    <span className="text-[#8E94A6]">{selectedSkill.tag}</span>
                  </div>

                  <h2 className="text-3xl font-display font-extrabold text-[#F5F5EC]">
                    {selectedSkill.name}
                  </h2>
                  <p className="text-sm text-[#C4C8D6] leading-relaxed">{selectedSkill.detail}</p>

                  <div className="pt-4 border-t border-white/[0.08] space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#C9F31D] font-bold">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>Applied In: {projectConn.project}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#B2B7C6] leading-relaxed">
                      {projectConn.role}
                    </p>
                  </div>
                </div>

                {selectedSkill.code && (
                  <div className="space-y-2.5 pt-4 border-t border-white/[0.08]">
                    <div className="flex items-center justify-between text-xs font-mono text-[#8E94A6]">
                      <span className="inline-flex items-center gap-1.5">
                        <Terminal className="w-3.5 h-3.5 text-[#38BDF8]" /> Implementation Pattern
                      </span>
                      <button
                        type="button"
                        onClick={handleCopySnippet}
                        className="inline-flex items-center gap-1 text-[#C9F31D] hover:underline"
                      >
                        {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedCode ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <pre className="p-4 rounded-2xl bg-[#07080D] border border-white/[0.1] text-[#C9F31D] text-xs font-mono overflow-x-auto">
                      <code>{selectedSkill.code}</code>
                    </pre>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* Bottom Unified All-Domains Matrix: ALL 6 Categories & ALL Skills Visible Together */}
      <div className="space-y-4 pt-4 border-t border-white/[0.1]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <span className="text-[#C9F31D] font-bold">
            Complete Capability Matrix · All {categories.length} Categories Together
          </span>
          <span className="text-[#8E94A6]">
            Frontend, Backend, Databases, Languages, AI Tools &amp; Developer Tools (Git, Vite, XAMPP, C2)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {categories.map((cat, catIdx) => {
            const meta = DOMAIN_META.find((d) => d.id === cat.id) || DOMAIN_META[catIdx] || DOMAIN_META[0];
            const Icon = meta.icon || Layers;
            const isDomainFocused = catIdx === activeCatIdx;
            const domainMatches = doesDomainMatchFilter(cat);

            return (
              <div
                key={cat.id}
                onClick={() => setActiveCatIdx(catIdx)}
                className={`rounded-2xl border p-5 space-y-3.5 transition-all cursor-pointer ${
                  isDomainFocused
                    ? 'bg-[#0D111A] border-white/[0.28]'
                    : 'bg-[#090B11] border-white/[0.08] hover:border-white/[0.2]'
                } ${domainMatches ? 'opacity-100' : 'opacity-40'}`}
              >
                <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-2.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <Icon className="w-4 h-4 shrink-0" style={{ color: meta.color }} />
                    <h3 className="text-sm font-display font-bold text-[#F5F5EC] truncate">
                      {cat.name}
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono tabular-nums shrink-0" style={{ color: meta.color }}>
                    {(cat.skills || []).length} tools
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {(cat.skills || []).map((sk) => {
                    const isSelected = selectedSkill?.name === sk.name;
                    const toolMatches = matchesProjectFilter(sk.name, projectFilter);
                    return (
                      <button
                        key={sk.name}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelectSkill(catIdx, sk.name);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-mono border transition-all whitespace-nowrap shrink-0 ${
                          isSelected
                            ? 'text-[#090A0F] font-bold shadow-sm'
                            : toolMatches
                              ? 'border-white/[0.1] text-[#D8DCE8] hover:border-white/30 bg-white/[0.02]'
                              : 'border-white/[0.05] text-[#6D7282] opacity-45'
                        }`}
                        style={
                          isSelected
                            ? { backgroundColor: meta.color, borderColor: meta.color }
                            : undefined
                        }
                      >
                        {sk.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
