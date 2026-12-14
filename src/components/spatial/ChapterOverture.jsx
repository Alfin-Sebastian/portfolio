import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  MapPin,
  Sparkles,
  Gauge,
  Palette,
  Compass,
  CarFront,
  Building2,
  Cpu,
  Trophy,
  Send,
} from 'lucide-react';
import heroWorkspaceImg from '../../assets/images/hero_workspace_clean_1796724570235.jpg';
import { SPATIAL_CHAPTERS } from './spatialConfig';

const PALETTES = [
  { id: 'lime', label: 'Acid Lime', hex: '#C9F31D' },
  { id: 'cyan', label: 'Telemetry Cyan', hex: '#38BDF8' },
  { id: 'amber', label: 'Warm Amber', hex: '#FBBF24' },
];

const SPEEDS = [
  { value: 0.55, label: '0.5× Calm' },
  { value: 1.0, label: '1.0× Orbit' },
  { value: 2.35, label: '2.4× Warp' },
];

const WING_ICONS = {
  swiperide: CarFront,
  urbanserve: Building2,
  architecture: Cpu,
  archive: Trophy,
  dispatch: Send,
};

export default function ChapterOverture({
  personal,
  stats = [],
  onAdvance,
  onJumpAct,
  onSyncOvertureState,
}) {
  const [palette, setPalette] = useState('lime');
  const [spinSpeed, setSpinSpeed] = useState(1.0);

  const activeHex = PALETTES.find((p) => p.id === palette)?.hex || '#C9F31D';

  const updateCore = (nextPalette, nextSpeed) => {
    setPalette(nextPalette);
    setSpinSpeed(nextSpeed);
    onSyncOvertureState?.({ palette: nextPalette, spinSpeed: nextSpeed });
  };

  return (
    <section aria-label="Wing I Overture" className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
      {/* Left: Editorial Monument & Quick Wing Portals */}
      <div className="lg:col-span-7 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-[0.2em] border bg-black/50 backdrop-blur-md"
            style={{ borderColor: `${activeHex}55`, color: activeHex }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: activeHex }}
            />
            {personal?.availability || 'Open to Full-Stack Roles & Builds'}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono text-[#A6AAB8] border border-white/[0.1] bg-white/[0.04]">
            <MapPin className="w-3 h-3" style={{ color: activeHex }} />
            {personal?.location || 'Kerala, India'} {personal?.pincode ? `· ${personal.pincode}` : ''}
          </span>
        </div>

        <div className="space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#8E92A4]">
            Wing I // The Spatial Studio Exhibition
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl xl:text-[58px] leading-[0.98] tracking-tight text-[#F5F5EC]">
            Alfin{' '}
            <span
              className="font-serif italic font-semibold transition-colors duration-500"
              style={{ color: activeHex }}
            >
              Sebastian.
            </span>
          </h1>
          <p className="text-base sm:text-lg font-display font-semibold text-[#D6DAE6]">
            {personal?.title || 'AI-Native Full-Stack Developer · BCA 2026 Graduate'}
          </p>
          <p className="text-xs sm:text-sm text-[#A0A5B5] max-w-2xl leading-relaxed line-clamp-3">
            {personal?.bio}
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onAdvance}
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-[#07080D] transition-all hover:scale-[1.02] shadow-[0_14px_34px_rgba(201,243,29,0.22)]"
            style={{ backgroundColor: activeHex }}
          >
            <span>Enter Gallery Wing II</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onJumpAct?.('dispatch')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-mono text-[#F5F5EC] border border-white/[0.14] bg-white/[0.05] hover:bg-white/[0.1] transition-all"
          >
            <Sparkles className="w-4 h-4" style={{ color: activeHex }} />
            <span>Direct Inquiry</span>
          </button>
        </div>

        {/* 4 Telemetry Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {stats.slice(0, 4).map((st, idx) => (
            <motion.div
              key={st.label || idx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * idx, duration: 0.35 }}
              className="rounded-2xl p-3 border border-white/[0.09] bg-[#0B0E17]/80 backdrop-blur-xl"
            >
              <div
                className="text-lg sm:text-xl font-display font-extrabold tracking-tight"
                style={{ color: idx === 0 ? activeHex : '#F5F5EC' }}
              >
                {st.value}
              </div>
              <div className="text-[10px] font-mono text-[#8E93A4] mt-0.5 leading-snug">
                {st.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick-Launch Teleport Tiles for Wings II..VI */}
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#7E8394] mb-2">
            Direct Wing Portals (or press Keys 2–6)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {SPATIAL_CHAPTERS.slice(1).map((chap) => {
              const Icon = WING_ICONS[chap.id] || Compass;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => onJumpAct?.(chap.id)}
                  className="group text-left p-2 rounded-2xl border border-white/[0.09] bg-[#0B0E17]/80 hover:bg-white/[0.09] hover:border-white/[0.24] transition-all"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#888D9E]">
                    <span>{chap.roman}</span>
                    <Icon
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                      style={{ color: activeHex }}
                    />
                  </div>
                  <div className="text-xs font-display font-bold text-[#F5F5EC] mt-1 truncate">
                    {chap.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right: Interactive 3D Gyroscope Core Console + Studio Card */}
      <div className="lg:col-span-5 space-y-4">
        <div className="rounded-3xl border border-white/[0.12] bg-[#0B0E17]/85 backdrop-blur-2xl p-4 sm:p-5 space-y-4 shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
          {/* Top Specimen Image */}
          <div className="relative rounded-2xl overflow-hidden aspect-[16/8] border border-white/[0.08]">
            <img
              src={heroWorkspaceImg}
              alt="Spatial Exhibition Desk"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07080D] via-[#07080D]/25 to-transparent" />
            <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between">
              <div>
                <div
                  className="text-[10px] font-mono uppercase tracking-[0.2em]"
                  style={{ color: activeHex }}
                >
                  Live 3D Stage Link
                </div>
                <div className="text-sm font-display font-bold text-[#F5F5EC]">
                  Gyroscope Core & Depth Corridor
                </div>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/60 border border-white/15 text-[#D1D5E2]">
                Z +7.6m
              </span>
            </div>
          </div>

          {/* 3D Gyroscope Spectrum Tuner */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#9EA3B3]">
              <span className="inline-flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5" style={{ color: activeHex }} />
                3D Sculpture Spectrum
              </span>
              <span className="uppercase" style={{ color: activeHex }}>
                {palette}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {PALETTES.map((p) => {
                const selected = palette === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => updateCore(p.id, spinSpeed)}
                    className={`px-3 py-2 rounded-xl text-[11px] font-mono border flex items-center justify-center gap-2 transition-all ${
                      selected
                        ? 'bg-white/[0.12] border-white/[0.35] text-white font-bold'
                        : 'bg-white/[0.03] border-white/[0.08] text-[#9499A9] hover:text-white'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: p.hex,
                        boxShadow: selected ? `0 0 12px ${p.hex}` : 'none',
                      }}
                    />
                    <span className="truncate">{p.label.split(' ')[1] || p.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Gyro Spin Speed */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#9EA3B3]">
              <span className="inline-flex items-center gap-1.5">
                <Gauge className="w-3.5 h-3.5" style={{ color: activeHex }} />
                Rotor Velocity
              </span>
              <span>{spinSpeed.toFixed(1)}×</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {SPEEDS.map((sp) => {
                const selected = Math.abs(spinSpeed - sp.value) < 0.05;
                return (
                  <button
                    key={sp.label}
                    type="button"
                    onClick={() => updateCore(palette, sp.value)}
                    className={`px-2.5 py-2 rounded-xl text-[11px] font-mono border transition-all ${
                      selected
                        ? 'text-[#07080D] font-bold border-transparent'
                        : 'bg-white/[0.03] border-white/[0.08] text-[#9499A9] hover:text-white'
                    }`}
                    style={selected ? { backgroundColor: activeHex } : undefined}
                  >
                    {sp.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between text-[10px] font-mono text-[#7C8192]">
            <span>Move pointer to orbit 3D rings</span>
            <span>Use / to open Specimen Finder</span>
          </div>
        </div>
      </div>
    </section>
  );
}
