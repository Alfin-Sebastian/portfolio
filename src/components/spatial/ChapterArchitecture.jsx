import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  Code2,
  Layers,
  Terminal,
  Zap,
  Shield,
  Database,
  HardDrive,
  Radio,
  Globe,
} from 'lucide-react';
import { ARCHITECTURE_LAYERS } from '../ArchitectureSection';
import { getProjectConnection } from '../SkillsMatrix';
import abstractLayersImg from '../../assets/images/project_abstract_layers_1796724326180.jpg';
import skillsVisualImg from '../../assets/images/skills_visual_craft_1796724322526.jpg';

const SCENARIOS = [
  {
    id: 'match',
    label: 'Swipe Match Ping',
    latency: '18ms · Socket.io',
    route: 'POST /api/rides/swipe -> io.to(driver).emit()',
    activeLayers: [0, 1, 2, 3, 4, 5],
  },
  {
    id: 'sos',
    label: 'SOS Audio S3 Stream',
    latency: '310ms · AWS S3',
    route: 'MediaRecorder Blob -> S3 PutObject -> Admin Alert',
    activeLayers: [0, 1, 2, 3, 4, 6],
  },
  {
    id: 'booking',
    label: 'UrbanServe 3NF Booking',
    latency: '14ms · MySQL Prepared',
    route: 'POST /book_service.php -> INSERT bookings (FK)',
    activeLayers: [0, 1, 2, 3, 5],
  },
];

const LAYER_META = [
  {
    key: 'frontend',
    fallbackTitle: 'React 18 / PHP Presentation',
    icon: Globe,
    snippet: 'const { mode, setActiveWorld } = useExperienceMode();',
  },
  {
    key: 'apis',
    fallbackTitle: 'REST & Axios Intercept Gate',
    icon: Layers,
    snippet: 'axios.interceptors.request.use(attachBearerJwt);',
  },
  {
    key: 'auth',
    fallbackTitle: 'JWT / Bcrypt / Session Auth',
    icon: Shield,
    snippet: 'password_verify($input, $row["password_hash"]);',
  },
  {
    key: 'backend',
    fallbackTitle: 'Node + Express & PHP Controllers',
    icon: Cpu,
    snippet: 'router.post("/rides/:id/accept", authGuard, assignDriver);',
  },
  {
    key: 'realtime',
    fallbackTitle: 'Socket.io Bi-Directional Rooms',
    icon: Radio,
    snippet: 'socket.to(`ride:${rideId}`).emit("driver:loc", coords);',
  },
  {
    key: 'database',
    fallbackTitle: 'MongoDB Atlas + 11-Table MySQL',
    icon: Database,
    snippet: 'Ride.findByIdAndUpdate(id, { $addToSet: { rejectionList } });',
  },
  {
    key: 'storage',
    fallbackTitle: 'AWS S3 (ap-south-1) Private Media',
    icon: HardDrive,
    snippet: 'await s3Client.send(new PutObjectCommand({ Bucket, Key, Body }));',
  },
];

export default function ChapterArchitecture({ skillsData = [], focusTarget, onSyncArchState }) {
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [activeSkillCat, setActiveSkillCat] = useState(0);
  const [highlightedSkill, setHighlightedSkill] = useState(null);

  const layers = useMemo(() => {
    return LAYER_META.map((meta, idx) => {
      const raw = ARCHITECTURE_LAYERS?.[idx] || {};
      const titleText = raw.label
        ? raw.shortLabel
          ? `${raw.label} — ${raw.shortLabel}`
          : raw.label
        : raw.title || raw.name || meta.fallbackTitle;
      return {
        idx,
        id: raw.id || meta.key,
        title: titleText,
        tag: raw.tag || raw.layer || `0${idx + 1}`,
        description:
          raw.responsibility ||
          raw.description ||
          raw.summary ||
          'Coordinated full-stack request & persistence layer.',
        techs: raw.tech || raw.technologies || raw.items || [],
        icon: meta.icon,
        snippet: meta.snippet,
      };
    });
  }, []);

  useEffect(() => {
    if (!focusTarget) return;
    if (focusTarget.kind === 'layer' && typeof focusTarget.id === 'number') {
      setActiveLayerIdx(Math.min(Math.max(focusTarget.id, 0), layers.length - 1));
    } else if (focusTarget.kind === 'skill' && focusTarget.category) {
      const catIndex = skillsData.findIndex(
        (c) => (c.name || c.title) === focusTarget.category
      );
      if (catIndex >= 0) setActiveSkillCat(catIndex);
      setHighlightedSkill(focusTarget.id || null);
    }
  }, [focusTarget, layers.length, skillsData]);

  useEffect(() => {
    onSyncArchState?.({ activeLayerIdx, scenarioIdx });
  }, [activeLayerIdx, scenarioIdx, onSyncArchState]);

  const currentLayer = layers[activeLayerIdx] || layers[0];
  const currentScenario = SCENARIOS[scenarioIdx] || SCENARIOS[0];
  const activeCatObj = skillsData[activeSkillCat] || skillsData[0];

  return (
    <section aria-label="Wing IV Stack and Architecture" className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.09] pb-4">
        <div className="space-y-1.5">
          <div className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#38BDF8]">
            Wing IV // Exploded System Stack & Engineering Telemetry
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#F5F5EC]">
            7-Layer Pipeline & Skill Matrix
          </h2>
          <p className="text-sm text-[#A1A6B6] max-w-2xl">
            Inspect every request packet from React/PHP down through JWT gates, Socket.io rooms,
            MongoDB / 3NF MySQL & AWS S3 object vaults — synchronized with the 3D glass plates.
          </p>
        </div>

        {/* Scenario Tracer Selector */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-[#0B0E17] border border-white/[0.1]">
          {SCENARIOS.map((sc, idx) => {
            const active = scenarioIdx === idx;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setScenarioIdx(idx);
                  setActiveLayerIdx(sc.activeLayers[sc.activeLayers.length - 1] ?? 0);
                }}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-mono transition-all ${
                  active
                    ? 'bg-[#38BDF8] text-[#07080D] font-bold'
                    : 'text-[#9DA2B3] hover:text-white'
                }`}
              >
                {sc.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left (6 cols): Interactive 7-Layer Blueprint + Animated Packet Flow SVG */}
        <div className="lg:col-span-6 rounded-3xl border border-white/[0.12] bg-[#0B0E17]/95 backdrop-blur-2xl p-5 space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="inline-flex items-center gap-1.5 text-[#38BDF8] font-bold">
              <Zap className="w-3.5 h-3.5" /> {currentScenario.route}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#38BDF8]/15 border border-[#38BDF8]/35 text-[#38BDF8]">
              {currentScenario.latency}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
            {/* Animated Vertical Packet Pipeline SVG */}
            <div className="hidden sm:flex sm:col-span-2 flex-col items-center justify-center py-2">
              <svg viewBox="0 0 48 310" className="w-12 h-72">
                <line
                  x1="24"
                  y1="18"
                  x2="24"
                  y2="292"
                  stroke="rgba(56,189,248,0.22)"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <circle r="4.5" fill="#C9F31D">
                  <animateMotion dur="2.6s" repeatCount="indefinite" path="M 24 18 L 24 292" />
                </circle>
                {layers.map((layer, idx) => {
                  const cy = 22 + idx * 44;
                  const inScenario = currentScenario.activeLayers.includes(idx);
                  const isSel = activeLayerIdx === idx;
                  return (
                    <circle
                      key={layer.id}
                      cx="24"
                      cy={cy}
                      r={isSel ? 8 : 5}
                      fill={isSel ? '#C9F31D' : inScenario ? '#38BDF8' : '#1E2436'}
                      stroke={isSel ? '#FFFFFF' : 'rgba(255,255,255,0.25)'}
                      strokeWidth="1.5"
                      onClick={() => setActiveLayerIdx(idx)}
                      className="cursor-pointer"
                    />
                  );
                })}
              </svg>
            </div>

            {/* Interactive 7 Layer Buttons */}
            <div className="sm:col-span-10 space-y-1.5">
              {layers.map((layer, idx) => {
                const Icon = layer.icon;
                const isSel = activeLayerIdx === idx;
                const inScenario = currentScenario.activeLayers.includes(idx);
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveLayerIdx(idx)}
                    className={`w-full text-left px-3.5 py-2 rounded-xl border flex items-center justify-between gap-2 transition-all ${
                      isSel
                        ? 'bg-[#38BDF8]/20 border-[#38BDF8] text-white shadow-[0_0_24px_rgba(56,189,248,0.2)]'
                        : inScenario
                        ? 'bg-white/[0.04] border-white/[0.12] text-[#D7DBE6] hover:bg-white/[0.08]'
                        : 'bg-white/[0.02] border-white/[0.05] text-[#7D8294] hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                          isSel ? 'bg-[#38BDF8] text-[#07080D] font-bold' : 'bg-black/40 text-[#989DAE]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <Icon className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                      <span className="text-xs font-semibold truncate">{layer.title}</span>
                    </div>
                    <span className="text-[10px] font-mono text-[#888D9E] shrink-0">
                      {inScenario ? 'ACTIVE' : 'STANDBY'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Layer Specimen Details + Code Pattern */}
          <div className="rounded-2xl bg-[#070910] border border-white/[0.09] p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="text-sm font-display font-bold text-[#F5F5EC]">
                {currentLayer.title}
              </div>
              <img
                src={abstractLayersImg}
                alt="Layer specimen"
                className="w-9 h-9 rounded-lg object-cover border border-white/10"
              />
            </div>
            <p className="text-xs text-[#9EA3B3] leading-relaxed">{currentLayer.description}</p>
            <div className="rounded-xl bg-black/70 border border-white/[0.07] px-3 py-2 font-mono text-[11px] text-[#C9F31D] flex items-center gap-2 overflow-x-auto">
              <Terminal className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
              <code className="whitespace-nowrap">{currentLayer.snippet}</code>
            </div>
            {Array.isArray(currentLayer.techs) && currentLayer.techs.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {currentLayer.techs.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-[10px] font-mono text-[#CFD3E0]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right (6 cols): Interactive Skill Telemetry Matrix with Circular SVG Rings */}
        <div className="lg:col-span-6 rounded-3xl border border-white/[0.12] bg-[#0B0E17]/95 backdrop-blur-2xl p-5 space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#C9F31D]">
                Verified Engineering Telemetry
              </div>
              <h3 className="text-lg font-display font-extrabold text-[#F5F5EC] mt-0.5">
                Interactive Skill Matrix & Connections
              </h3>
            </div>
            <img
              src={skillsVisualImg}
              alt="Skills Craft"
              className="w-14 h-10 rounded-xl object-cover border border-white/10 hidden sm:block"
            />
          </div>

          {/* Skill Category Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {skillsData.map((cat, idx) => {
              const active = idx === activeSkillCat;
              const catLabel = cat.name || cat.title;
              return (
                <button
                  key={cat.id || catLabel}
                  type="button"
                  onClick={() => {
                    setActiveSkillCat(idx);
                    setHighlightedSkill(null);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-mono border transition-all ${
                    active
                      ? 'bg-[#C9F31D] text-[#07080D] border-[#C9F31D] font-bold'
                      : 'bg-white/[0.04] border-white/[0.08] text-[#9EA3B3] hover:text-white'
                  }`}
                >
                  {catLabel}
                </button>
              );
            })}
          </div>

          {/* Circular Progress Rings Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 flex-1">
            {(activeCatObj?.skills || []).map((sk) => {
              const level = Math.min(100, Math.max(10, Number(sk.level) || 75));
              const radius = 16;
              const circ = 2 * Math.PI * radius;
              const offset = circ * (1 - level / 100);
              const rawConn = getProjectConnection?.(sk.name);
              const projectConn =
                typeof rawConn === 'string' ? rawConn : rawConn?.project || '';
              const isFocus = highlightedSkill === sk.name;

              return (
                <motion.div
                  key={sk.name}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`rounded-2xl p-3 border flex items-center gap-3 transition-all ${
                    isFocus
                      ? 'bg-[#C9F31D]/20 border-[#C9F31D] shadow-[0_0_24px_rgba(201,243,29,0.2)]'
                      : 'bg-white/[0.03] border-white/[0.08] hover:border-white/20'
                  }`}
                >
                  {/* Circular Gauge SVG */}
                  <div className="relative w-11 h-11 shrink-0 flex items-center justify-center">
                    <svg className="w-11 h-11 -rotate-90" viewBox="0 0 40 40">
                      <circle
                        cx="20"
                        cy="20"
                        r={radius}
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="3.2"
                      />
                      <motion.circle
                        cx="20"
                        cy="20"
                        r={radius}
                        fill="none"
                        stroke={isFocus ? '#C9F31D' : '#38BDF8'}
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeDasharray={circ}
                        initial={{ strokeDashoffset: circ }}
                        animate={{ strokeDashoffset: offset }}
                        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </svg>
                    <span className="absolute text-[9px] font-mono font-bold text-white">
                      {level}%
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <Code2 className="w-3 h-3 text-[#C9F31D] shrink-0" />
                      <div className="text-xs font-bold text-[#F5F5EC] truncate">{sk.name}</div>
                    </div>
                    {projectConn ? (
                      <div className="text-[10px] font-mono text-[#38BDF8] truncate mt-0.5">
                        ↳ {projectConn}
                      </div>
                    ) : (
                      <div className="text-[10px] font-mono text-[#7E8394] truncate mt-0.5">
                        {sk.tag || activeCatObj?.name || activeCatObj?.title}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
