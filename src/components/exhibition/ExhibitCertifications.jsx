import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  RotateCw,
  ShieldCheck,
} from 'lucide-react';
import certVisualImg from '../../assets/images/cert_ai_craft_visual_1796723906130.jpg';

export default function ExhibitCertifications({ certifications = [], focusTarget }) {
  const [issuerFilter, setIssuerFilter] = useState('All');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [inspectMeta, setInspectMeta] = useState(false);

  const stageRef = useRef(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateY = useSpring(useTransform(px, [0, 1], [-9, 9]), { stiffness: 200, damping: 24 });
  const rotateX = useSpring(useTransform(py, [0, 1], [8, -8]), { stiffness: 200, damping: 24 });
  const [spot, setSpot] = useState({ x: 50, y: 40 });

  const issuers = useMemo(() => {
    const uniq = Array.from(new Set(certifications.map((c) => c.issuer).filter(Boolean)));
    return ['All', ...uniq];
  }, [certifications]);

  const filtered = useMemo(() => {
    if (issuerFilter === 'All') return certifications;
    return certifications.filter((c) => c.issuer === issuerFilter);
  }, [certifications, issuerFilter]);

  useEffect(() => {
    if (!focusTarget || focusTarget.kind !== 'cert' || !focusTarget.id) return;
    const idx = certifications.findIndex(
      (c) => String(c.id || c.title) === String(focusTarget.id)
    );
    if (idx >= 0) {
      setIssuerFilter('All');
      setSelectedIdx(idx);
    }
  }, [focusTarget, certifications]);

  const activeCert = filtered[selectedIdx] || filtered[0] || null;

  const handleStageMove = (e) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    px.set(nx);
    py.set(ny);
    setSpot({ x: Math.round(nx * 100), y: Math.round(ny * 100) });
  };

  const handleStageLeave = () => {
    px.set(0.5);
    py.set(0.5);
    setSpot({ x: 50, y: 40 });
  };

  const stepCert = (dir) => {
    if (!filtered.length) return;
    setSelectedIdx((prev) => (prev + dir + filtered.length) % filtered.length);
  };

  return (
    <section aria-label="Certifications Interactive Vault" className="space-y-8 font-sans">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.1] pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-xs font-mono font-bold text-[#FBBF24]">
            Chapter 05 · Verified Credentials Vault
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-[#F5F5EC]">
            Verified Credentials
          </h1>
          <p className="text-xs sm:text-sm text-[#B2B7C6]">
            Tilt the credential plaque with your cursor to shift prism light across {certifications.length} verified records, inspect verification details, or choose from the light-table shelf.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {issuers.map((iss) => {
            const active = issuerFilter === iss;
            return (
              <button
                key={iss}
                type="button"
                onClick={() => {
                  setIssuerFilter(iss);
                  setSelectedIdx(0);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono border transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#FBBF24] text-[#090A0F] border-[#FBBF24] font-bold'
                    : 'border-white/[0.1] text-[#A3A8B8] hover:text-white'
                }`}
              >
                {iss}
              </button>
            );
          })}
        </div>
      </div>

      {activeCert && (
        <div className="relative flex flex-col items-center">
          <div
            ref={stageRef}
            onMouseMove={handleStageMove}
            onMouseLeave={handleStageLeave}
            style={{ perspective: 1300 }}
            className="w-full max-w-4xl"
          >
            <motion.div
              key={activeCert.id || activeCert.title}
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-3xl overflow-hidden border border-[#FBBF24]/35 bg-[#0B0D13] shadow-[0_36px_90px_rgba(0,0,0,0.72)]"
            >
              <img
                src={certVisualImg}
                alt="Credential chamber specimen"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-30"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-[#07080D]/92 via-[#07080D]/76 to-[#FBBF24]/15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(520px circle at ${spot.x}% ${spot.y}%, rgba(251,191,36,0.24), rgba(56,189,248,0.08) 38%, transparent 72%)`,
                }}
              />

              <div className="relative z-10 p-6 sm:p-10 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-xs font-mono text-[#FBBF24]">
                    <Award className="w-4 h-4" />
                    <span className="font-bold">{activeCert.issuer}</span>
                    <span className="text-[#8E94A6]">·</span>
                    <span className="text-[#C9F31D] tabular-nums">{activeCert.date}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setInspectMeta((v) => !v)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-black/55 border border-white/[0.15] hover:border-[#FBBF24]/60 text-xs font-mono text-[#F5F5EC] transition-colors whitespace-nowrap shrink-0"
                    >
                      <RotateCw className="w-3.5 h-3.5 text-[#FBBF24]" />
                      <span>{inspectMeta ? 'Show Plaque' : 'Inspect Scope'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => stepCert(-1)}
                      aria-label="Previous credential"
                      className="p-2 rounded-xl bg-black/55 border border-white/[0.14] hover:border-[#FBBF24] text-white transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepCert(1)}
                      aria-label="Next credential"
                      className="p-2 rounded-xl bg-black/55 border border-white/[0.14] hover:border-[#FBBF24] text-white transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {!inspectMeta ? (
                    <motion.div
                      key="plaque-face"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4"
                    >
                      <h2 className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight text-[#F5F5EC] leading-tight max-w-2xl">
                        {activeCert.title}
                      </h2>

                      <p className="text-sm sm:text-base text-[#D1D5E2] leading-relaxed max-w-2xl">
                        {activeCert.description}
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="meta-face"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2 border-t border-white/[0.1]"
                    >
                      <div className="space-y-1.5">
                        <div className="text-[11px] font-mono text-[#8E94A6]">Authority</div>
                        <div className="text-sm font-display font-bold text-[#F5F5EC]">
                          {activeCert.issuer}
                        </div>
                        <div className="text-xs font-mono text-[#FBBF24]">
                          {activeCert.badge || activeCert.highlight}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="text-[11px] font-mono text-[#8E94A6]">Verification</div>
                        <div className="text-sm font-display font-bold text-[#C9F31D] inline-flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4" /> Official Record
                        </div>
                        <div className="text-xs font-mono text-[#B2B7C6]">
                          Issued {activeCert.date}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="text-[11px] font-mono text-[#8E94A6]">Core Domains</div>
                        <div className="text-xs text-[#E5E8F0] leading-relaxed">
                          {Array.isArray(activeCert.tags)
                            ? activeCert.tags.join(' · ')
                            : activeCert.highlight}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="pt-4 border-t border-white/[0.1] flex flex-wrap items-center justify-between gap-4">
                  <div className="text-xs font-mono text-[#9EA3B3] tabular-nums">
                    {selectedIdx + 1} / {filtered.length} ·{' '}
                    <span className="text-[#F5F5EC]">
                      {Array.isArray(activeCert.tags)
                        ? activeCert.tags.join(' · ')
                        : activeCert.highlight}
                    </span>
                  </div>

                  {activeCert.credentialUrl && (
                    <a
                      href={activeCert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FBBF24] hover:bg-[#fcd34d] text-[#090A0F] text-xs font-mono font-bold transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Verify Official Credential</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}

      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono text-[#8E94A6]">
          <span>Archival Light-Table Shelf</span>
          <span>Click any plaque to mount on pedestal</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {filtered.map((cert, idx) => {
            const selected = idx === selectedIdx;
            return (
              <motion.button
                key={cert.id || cert.title}
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setSelectedIdx(idx);
                  setInspectMeta(false);
                }}
                className={`text-left rounded-2xl p-4 border transition-all flex flex-col justify-between gap-3 ${
                  selected
                    ? 'bg-[#FBBF24]/15 border-[#FBBF24]'
                    : 'bg-[#0B0D13] border-white/[0.1] hover:border-white/30'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className={selected ? 'text-[#FBBF24] font-bold' : 'text-[#C9F31D]'}>
                      {cert.issuer}
                    </span>
                    <span className="text-[#8E94A6] tabular-nums">{cert.date}</span>
                  </div>
                  <div className="text-sm font-display font-bold text-[#F5F5EC] leading-snug line-clamp-2">
                    {cert.title}
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-[#9EA3B3] pt-2 border-t border-white/[0.08]">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2
                      className={`w-3.5 h-3.5 ${selected ? 'text-[#FBBF24]' : 'text-[#C9F31D]'}`}
                    />
                    {cert.highlight || 'Verified'}
                  </span>
                  {selected && <span className="text-[#FBBF24] font-bold">Active</span>}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
