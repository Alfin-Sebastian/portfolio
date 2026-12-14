import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Pause, StepForward, RotateCcw, Layers } from 'lucide-react';
import { ARCHITECTURE_LAYERS } from '../ArchitectureSection';
import { getProjectConnection } from '../SkillsMatrix';
import abstractLayersImg from '../../assets/images/project_abstract_layers_1796724326180.jpg';
import skillsCraftImg from '../../assets/images/skills_visual_craft_1796724322526.jpg';

gsap.registerPlugin(ScrollTrigger);

const TRACE_SCENARIOS = [
  {
    id: 'swipe-match',
    label: 'SwipeRide · Swipe Match',
    steps: [
      {
        layerId: 'frontend',
        action: 'Passenger swipes driver card',
        payload: 'POST /api/rides/:id/swipe',
      },
      {
        layerId: 'apis',
        action: 'Express validates request',
        payload: 'matchController.processSwipe',
      },
      {
        layerId: 'auth',
        action: 'JWT checks Passenger role',
        payload: 'verifyJWT -> role === "passenger"',
      },
      {
        layerId: 'backend',
        action: 'Filters excluded driver IDs',
        payload: 'Check availability & rejectionList',
      },
      {
        layerId: 'database',
        action: 'MongoDB stores match state',
        payload: '$addToSet: { rejectionList: driverId }',
      },
      {
        layerId: 'realtime',
        action: 'Socket.io syncs driver screen',
        payload: 'io.to(`driver:${id}`).emit("ride:matched")',
      },
    ],
  },
  {
    id: 'sos-s3',
    label: 'SwipeRide · SOS Audio → AWS S3',
    steps: [
      {
        layerId: 'frontend',
        action: 'Captures SOS audio clip',
        payload: 'MediaRecorder -> audio/webm',
      },
      {
        layerId: 'apis',
        action: 'Requests pre-signed S3 URL',
        payload: 'POST /api/sos/presign',
      },
      {
        layerId: 'auth',
        action: 'Confirms active rider session',
        payload: 'verifyJWT -> Ride.passenger',
      },
      {
        layerId: 'backend',
        action: 'Generates expiring IAM link',
        payload: 'getSignedUrl(PutObjectCommand, 120s)',
      },
      {
        layerId: 'storage',
        action: 'Uploads clip to private S3',
        payload: 's3://swiperide-vault/sos/clip.webm',
      },
      {
        layerId: 'realtime',
        action: 'Alerts Admin SOS console',
        payload: 'io.to("admin:sos").emit("sos:alert")',
      },
    ],
  },
  {
    id: 'urbanserve-sql',
    label: 'UrbanServe · Booking → MySQL',
    steps: [
      {
        layerId: 'frontend',
        action: 'Customer filters city & books slot',
        payload: 'services.php?city=Kottayam',
      },
      {
        layerId: 'apis',
        action: 'PHP sanitizes booking form',
        payload: 'filter_input(INPUT_POST, ...)',
      },
      {
        layerId: 'auth',
        action: 'Session verifies Customer',
        payload: '$_SESSION["role"] === "customer"',
      },
      {
        layerId: 'backend',
        action: 'Resolves provider pricing rate',
        payload: 'Lookup provider_services fee',
      },
      {
        layerId: 'database',
        action: 'Prepared SQL writes booking',
        payload: 'INSERT INTO bookings VALUES (?, ?, ?)',
      },
    ],
  },
];

export default function ChapterArchitecture({ skillsData, onSyncArchState }) {
  const categories = skillsData?.categories || [];
  const [scenarioId, setScenarioId] = useState(TRACE_SCENARIOS[0].id);
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeCatId, setActiveCatId] = useState(categories[0]?.id || 'frontend');
  const [selectedSkillName, setSelectedSkillName] = useState(
    categories[0]?.skills?.[0]?.name || 'React.js'
  );

  const sectionRef = useRef(null);
  const plateRef = useRef(null);

  const scenario =
    TRACE_SCENARIOS.find((s) => s.id === scenarioId) || TRACE_SCENARIOS[0];
  const scenarioIdx = TRACE_SCENARIOS.findIndex((s) => s.id === scenario.id);
  const currentStep = scenario.steps[stepIdx] || scenario.steps[0];
  const activeLayerIdx = Math.max(
    0,
    ARCHITECTURE_LAYERS.findIndex((l) => l.id === currentStep?.layerId)
  );
  const activeLayer = ARCHITECTURE_LAYERS[activeLayerIdx] || ARCHITECTURE_LAYERS[0];

  useEffect(() => {
    onSyncArchState?.({
      activeLayerIdx,
      scenarioIdx: Math.max(0, scenarioIdx),
    });
  }, [activeLayerIdx, scenarioIdx, onSyncArchState]);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const t = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % scenario.steps.length);
    }, 2200);
    return () => clearInterval(t);
  }, [isPlaying, scenario.steps.length]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !plateRef.current) return undefined;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      gsap.fromTo(
        plateRef.current,
        { y: 30, rotateY: -10, clipPath: 'inset(6% 4% 6% 4%)' },
        {
          y: 0,
          rotateY: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: {
            trigger: plateRef.current,
            start: 'top 85%',
            end: 'top 30%',
            scrub: 0.7,
          },
        }
      );
    });
    return () => mm.revert();
  }, []);

  const activeCategory =
    categories.find((c) => c.id === activeCatId) || categories[0] || { skills: [] };
  const skills = activeCategory.skills || [];
  const activeSkill =
    skills.find((s) => s.name === selectedSkillName) || skills[0] || null;
  const activeConn = activeSkill ? getProjectConnection(activeSkill.name) : null;

  return (
    <section
      id="act-architecture"
      data-act="architecture"
      ref={sectionRef}
      className="relative z-10 scroll-mt-12 text-[#F5F5EC] py-20 sm:py-28 px-5 sm:px-10 lg:pl-14 lg:pr-20 overflow-x-clip"
    >
      {/* Left-weighted drafting slate gradient leaving the 3D Exploded 7-Layer Stack unobstructed on right */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 76% 78% at 24% 48%, rgba(9,12,20,0.88) 0%, rgba(9,12,20,0.48) 65%, rgba(9,12,20,0.78) 100%)',
        }}
      />

      <div className="relative z-10 max-w-[1380px] mx-auto space-y-20 sm:space-y-24">
        {/* Opening Left-Weighted Spread over Live 3D Exploded Stack */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end border-t border-white/15 pt-8"
          style={{ perspective: '1200px' }}
        >
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-baseline gap-4">
              <span className="font-serif italic text-3xl sm:text-4xl text-[#C9F31D]">
                04 · Systems &amp; Stack
              </span>
              <span className="text-xs font-mono text-white/65">
                Exploded 7-Layer Spatial Cross-Section
              </span>
            </div>

            <h2 className="font-display font-extrabold text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.9] tracking-[-0.03em]">
              Seven Strata,{' '}
              <span className="block font-serif italic font-semibold text-[#C9F31D] text-[clamp(2.2rem,4.4vw,4rem)] mt-1">
                One Request Path
              </span>
            </h2>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
              Scroll expands the 7 physical glass strata on the right. Select any stratum or trace
              scenario below to pulse its live 3D plane and inspect syntax patterns across both apps.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div
              ref={plateRef}
              className="relative aspect-[16/9] overflow-hidden border border-white/20 bg-[#090C14] will-change-transform"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <img
                src={abstractLayersImg}
                alt="Isometric 7-layer software architecture blueprint"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090C14]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono">
                <span className="inline-flex items-center gap-1.5 text-white/85">
                  <Layers className="w-3.5 h-3.5 text-[#C9F31D]" />
                  <span>7-Layer Blueprint</span>
                </span>
                <span className="text-[#C9F31D] font-bold">Active: {activeLayer.label}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Strata & Trace Controls */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
            <div className="flex flex-wrap gap-6">
              {TRACE_SCENARIOS.map((sc) => {
                const isSel = sc.id === scenario.id;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => {
                      setScenarioId(sc.id);
                      setStepIdx(0);
                      setIsPlaying(true);
                    }}
                    className={`pb-2 text-xs sm:text-sm font-mono border-b-2 transition-colors -mb-[17px] ${
                      isSel
                        ? 'border-[#C9F31D] text-[#C9F31D] font-bold'
                        : 'border-transparent text-white/60 hover:text-white'
                    }`}
                  >
                    {sc.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#C9F31D] text-[#090A0F] text-xs font-bold"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause Trace' : 'Play Trace'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx((prev) => (prev + 1) % scenario.steps.length);
                }}
                aria-label="Next trace step"
                className="p-1.5 border border-white/25 text-white hover:border-[#C9F31D]"
              >
                <StepForward className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setStepIdx(0);
                  setIsPlaying(false);
                }}
                aria-label="Reset trace"
                className="p-1.5 border border-white/25 text-white hover:border-[#C9F31D]"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 7 Full-Width Strata Bands (Zero nested cards) */}
          <div className="divide-y divide-white/15 border-b border-white/15">
            {ARCHITECTURE_LAYERS.map((layer, idx) => {
              const isCurrent = layer.id === activeLayer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => {
                    const match = scenario.steps.findIndex((s) => s.layerId === layer.id);
                    setIsPlaying(false);
                    if (match !== -1) {
                      setStepIdx(match);
                    } else {
                      const nextScenario = TRACE_SCENARIOS.find((sc) =>
                        sc.steps.some((st) => st.layerId === layer.id)
                      );
                      if (nextScenario) {
                        setScenarioId(nextScenario.id);
                        setStepIdx(
                          nextScenario.steps.findIndex((st) => st.layerId === layer.id)
                        );
                      }
                    }
                  }}
                  className={`w-full text-left py-4 px-3 sm:px-5 transition-colors grid grid-cols-1 lg:grid-cols-12 gap-3 items-center ${
                    isCurrent
                      ? 'bg-[#C9F31D] text-[#090A0F]'
                      : 'bg-[#090C14]/55 hover:bg-[#090C14]/85 text-[#F5F5EC]'
                  }`}
                >
                  <div className="lg:col-span-4 flex items-baseline gap-4">
                    <span
                      className={`text-xs font-mono tabular-nums ${
                        isCurrent ? 'text-[#090A0F] font-bold' : 'text-[#C9F31D]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="font-display font-bold text-base sm:text-lg">
                      {layer.label}
                    </span>
                    <span
                      className={`text-xs font-mono ${
                        isCurrent ? 'text-[#090A0F]/80' : 'text-white/55'
                      }`}
                    >
                      {layer.shortLabel}
                    </span>
                  </div>

                  <div
                    className={`lg:col-span-4 text-xs sm:text-sm ${
                      isCurrent ? 'text-[#090A0F] font-semibold' : 'text-white/75'
                    }`}
                  >
                    {isCurrent ? currentStep.action : layer.responsibility}
                  </div>

                  <div
                    className={`lg:col-span-4 text-xs font-mono lg:text-right truncate ${
                      isCurrent ? 'text-[#090A0F] font-bold' : 'text-white/55'
                    }`}
                  >
                    {isCurrent ? currentStep.payload : layer.tech.join(' · ')}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stack Index & Syntax Specimens */}
        <div className="pt-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-mono text-[#C9F31D]">
              Stack Index &amp; Syntax Specimens (6 Domains)
            </div>

            <div className="flex flex-wrap gap-5 border-b border-white/15 pb-3">
              {categories.map((cat) => {
                const isSel = cat.id === activeCategory.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setActiveCatId(cat.id);
                      setSelectedSkillName(cat.skills?.[0]?.name || '');
                    }}
                    className={`pb-2 text-xs sm:text-sm font-display font-bold border-b-2 transition-colors -mb-[13px] ${
                      isSel
                        ? 'border-[#C9F31D] text-[#C9F31D]'
                        : 'border-transparent text-white/55 hover:text-white'
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>

            <div className="divide-y divide-white/12 border-b border-white/12">
              {skills.map((sk) => {
                const isSel = activeSkill?.name === sk.name;
                return (
                  <button
                    key={sk.name}
                    type="button"
                    onClick={() => setSelectedSkillName(sk.name)}
                    className={`w-full text-left py-3.5 px-2 transition-colors flex items-baseline justify-between gap-4 ${
                      isSel ? 'text-[#C9F31D]' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="font-display font-bold text-sm sm:text-base">
                        {sk.name}
                      </span>
                      <span className="ml-3 text-xs font-mono text-white/50">{sk.tag}</span>
                    </div>
                    <span className="text-xs font-mono shrink-0">
                      {isSel ? 'Active Specimen' : 'Inspect'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="aspect-[16/9] overflow-hidden border border-white/20 bg-[#090A0F]">
              <img
                src={skillsCraftImg}
                alt="Precision engineering stack detail"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            {activeSkill && activeConn && (
              <div className="space-y-3 pt-1">
                <div className="text-xs font-mono text-[#C9F31D]">
                  {activeConn.project}
                </div>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  {activeConn.role}
                </p>
                {activeSkill.code && (
                  <pre className="p-4 border border-white/15 bg-[#07080D]/90 text-[#C9F31D] text-xs font-mono overflow-x-auto">
                    <code>{activeSkill.code}</code>
                  </pre>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
