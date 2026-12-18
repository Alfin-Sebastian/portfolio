import React, { useRef, useState } from 'react';
import { ArrowLeftRight, Check, Shield, Users } from 'lucide-react';
import { FORMATIONS, SQUAD_PRESETS } from './matchEngine';
import { PITCH_HALF_L, PITCH_HALF_W } from './stadium3D';

export default function TacticsSquadModal({
  isOpen,
  onClose,
  matchState,
  onSelectFormation,
  onSelectSquadPreset,
  onSubstitutePlayer,
  onSwapStarters,
  onMovePlayerAnchor,
}) {
  const [selectedId, setSelectedId] = useState(null);
  const [draggingId, setDraggingId] = useState(null);
  const boardRef = useRef(null);

  if (!isOpen || !matchState) return null;

  const starters = Object.values(matchState.players)
    .filter((p) => p.spec.team === 'lime')
    .sort((a, b) => a.slotIndex - b.slotIndex);

  const selectedPlayer = starters.find((p) => p.spec.id === selectedId) || null;
  const activeFormation = FORMATIONS.find((f) => f.id === matchState.formationId) || FORMATIONS[0];

  const handleBoardPointerMove = (e) => {
    if (!draggingId || !boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    const nx = Math.max(0.06, Math.min(0.94, (e.clientX - rect.left) / rect.width));
    const nz = Math.max(0.08, Math.min(0.86, (e.clientY - rect.top) / rect.height));
    const worldX = (nx * 2 - 1) * PITCH_HALF_W;
    const worldZ = (nz * 2 - 1) * PITCH_HALF_L;
    onMovePlayerAnchor(draggingId, worldX, worldZ);
  };

  const handleBoardPointerUp = () => {
    setDraggingId(null);
  };

  const handleStarterClick = (p) => {
    if (p.spec.role === 'GK') return;
    if (!selectedId) {
      setSelectedId(p.spec.id);
      return;
    }
    if (selectedId === p.spec.id) {
      setSelectedId(null);
      return;
    }
    // Second starter clicked -> Swap roles & formation spots!
    onSwapStarters(selectedId, p.spec.id);
    setSelectedId(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#050810]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Squad, Formation & Substitutions Manager"
    >
      <div className="w-full max-w-[1040px] rounded-2xl bg-[#0A101D] border border-white/[0.14] shadow-[0_28px_90px_rgba(0,0,0,0.85)] overflow-hidden my-auto">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/[0.1] bg-[#070B14]">
          <div className="flex items-center gap-2.5">
            <Users className="w-4 h-4 text-[#C9F31D]" />
            <h3 className="font-display font-bold text-base sm:text-lg text-[#F5F5EC]">
              Esperion XI · Tactics &amp; Matchday Squad
            </h3>
            <span className="px-2 py-0.5 rounded bg-[#C9F31D]/15 text-[#C9F31D] text-[11px] font-mono font-bold">
              {matchState.formationId}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C9F31D] text-[#090A0F] text-xs font-mono font-bold hover:brightness-105"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Apply &amp; Return to Pitch</span>
          </button>
        </div>

        {/* Squad Preset + Formation Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 px-5 py-3 border-b border-white/[0.08] bg-[#080D18]">
          <div>
            <p className="text-[10px] font-mono uppercase tracking-wider text-[#94A3B8] mb-1.5">
              1. Choose Starting Squad Preset
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SQUAD_PRESETS.map((sq) => (
                <button
                  key={sq.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(null);
                    onSelectSquadPreset(sq.id);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                    matchState.squadPresetId === sq.id
                      ? 'bg-[#38BDF8] text-[#090A0F] font-bold'
                      : 'bg-[#111827] border border-white/[0.12] text-[#CBD0DE] hover:text-white'
                  }`}
                >
                  {sq.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] font-mono uppercase tracking-wider text-[#94A3B8] mb-1.5">
              2. Formation Shape ({activeFormation.summary})
            </p>
            <div className="flex flex-wrap gap-1.5">
              {FORMATIONS.map((fm) => (
                <button
                  key={fm.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(null);
                    onSelectFormation(fm.id);
                  }}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-mono transition-colors ${
                    matchState.formationId === fm.id
                      ? 'bg-[#C9F31D] text-[#090A0F] font-bold'
                      : 'bg-[#111827] border border-white/[0.12] text-[#CBD0DE] hover:text-white'
                  }`}
                >
                  {fm.id}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content: Interactive Tactical Pitch + Active XI & Substitutes Bench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 sm:p-5">
          {/* Interactive Formation Drag & Swap Pitch */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8] mb-2">
              <span>Drag players to customize shape</span>
              <span>Attacking Up ↑</span>
            </div>

            <div
              ref={boardRef}
              onPointerMove={handleBoardPointerMove}
              onPointerUp={handleBoardPointerUp}
              onPointerLeave={handleBoardPointerUp}
              className="relative w-full aspect-[3/4] max-h-[420px] rounded-xl overflow-hidden border border-white/[0.16] bg-[#14532D] select-none touch-none"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(to bottom, #166534 0%, #166534 10%, #14532D 10%, #14532D 20%)',
              }}
            >
              {/* Pitch markings */}
              <div className="absolute inset-3 border border-white/35 rounded-sm pointer-events-none" />
              <div className="absolute left-3 right-3 top-1/2 border-t border-white/35 pointer-events-none" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-white/35 pointer-events-none" />
              <div className="absolute left-1/2 top-3 -translate-x-1/2 w-32 h-12 border border-t-0 border-white/35 pointer-events-none" />
              <div className="absolute left-1/2 bottom-3 -translate-x-1/2 w-32 h-12 border border-b-0 border-white/35 pointer-events-none" />

              {starters.map((p) => {
                const leftPct = ((p.anchorX / PITCH_HALF_W) * 0.5 + 0.5) * 100;
                const topPct = ((p.anchorZ / PITCH_HALF_L) * 0.5 + 0.5) * 100;
                const isSelected = selectedId === p.spec.id;
                const isGk = p.spec.role === 'GK';

                return (
                  <button
                    key={p.spec.id}
                    type="button"
                    onPointerDown={(e) => {
                      if (!isGk) {
                        e.currentTarget.releasePointerCapture?.(e.pointerId);
                        setDraggingId(p.spec.id);
                      }
                    }}
                    onClick={() => handleStarterClick(p)}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center group ${
                      isGk ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-extrabold shadow-lg border-2 transition-transform ${
                        isSelected
                          ? 'bg-[#38BDF8] text-[#090A0F] border-white scale-115'
                          : isGk
                            ? 'bg-[#0EA5E9] text-white border-white/80'
                            : 'bg-[#C9F31D] text-[#090A0F] border-[#090A0F]'
                      }`}
                    >
                      {p.spec.num}
                    </span>
                    <span className="mt-0.5 px-1.5 py-0.5 rounded bg-[#070B14]/90 text-[10px] font-mono text-white whitespace-nowrap border border-white/15">
                      {p.spec.name} · <span className="text-[#C9F31D]">{p.spec.role}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-2 text-[11px] font-mono text-[#94A3B8]">
              {selectedPlayer
                ? `Selected #${selectedPlayer.spec.num} ${selectedPlayer.spec.name} (${selectedPlayer.spec.role}). Click another starter to swap positions, or pick a bench sub →`
                : 'Tip: Click a starter to swap roles or sub them out; drag them on the pitch to customize shape.'}
            </p>
          </div>

          {/* Right Column: Active Lineup Stamina + Bench Substitutions */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Active 9 Starters */}
            <div className="rounded-xl bg-[#070B14] border border-white/[0.1] p-3 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-bold text-[#C9F31D] uppercase tracking-wider">
                  On Pitch (11)
                </span>
                <span className="text-[10px] font-mono text-[#94A3B8]">Click to Select / Swap</span>
              </div>
              <div className="space-y-1.5 overflow-y-auto max-h-[370px] pr-1">
                {starters.map((p) => {
                  const isSel = selectedId === p.spec.id;
                  const stam = Math.round(p.stamina ?? 100);
                  const isGk = p.spec.role === 'GK';
                  return (
                    <button
                      key={p.spec.id}
                      type="button"
                      disabled={isGk}
                      onClick={() => handleStarterClick(p)}
                      className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg border text-left transition-colors ${
                        isSel
                          ? 'bg-[#38BDF8]/15 border-[#38BDF8] text-white'
                          : isGk
                            ? 'bg-[#0D1322]/60 border-white/[0.06] text-[#94A3B8] opacity-80'
                            : 'bg-[#0D1322] border-white/[0.08] text-[#E2E8F0] hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-6 text-xs font-mono font-bold text-[#C9F31D]">#{p.spec.num}</span>
                        <div className="min-w-0">
                          <div className="text-xs font-mono font-bold truncate">{p.spec.name}</div>
                          <div className="text-[10px] font-mono text-[#94A3B8]">
                            Slot: {p.spec.role} · OVR {p.spec.rating || 84}
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end shrink-0">
                        <span className="text-[10px] font-mono text-[#CBD0DE] tabular-nums">{stam}%</span>
                        <div className="w-12 h-1.5 rounded-full bg-white/10 overflow-hidden mt-0.5">
                          <div
                            className={`h-full ${
                              stam > 75 ? 'bg-[#C9F31D]' : stam > 58 ? 'bg-[#FACC15]' : 'bg-[#FB7185]'
                            }`}
                            style={{ width: `${stam}%` }}
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Matchday Bench Substitutes */}
            <div className="rounded-xl bg-[#070B14] border border-white/[0.1] p-3 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-bold text-[#38BDF8] uppercase tracking-wider">
                  Bench Subs ({matchState.bench?.length || 0})
                </span>
                <span className="text-[10px] font-mono text-[#94A3B8]">Subs Used: {matchState.subsUsed || 0}</span>
              </div>
              <div className="space-y-1.5 overflow-y-auto max-h-[370px] pr-1">
                {(matchState.bench || []).map((b) => (
                  <div
                    key={b.id}
                    className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg bg-[#0D1322] border border-white/[0.08]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-mono font-bold text-[#38BDF8]">#{b.num}</span>
                        <span className="text-xs font-mono font-bold text-white truncate">{b.name}</span>
                      </div>
                      <div className="text-[10px] font-mono text-[#94A3B8]">
                        Pref: {b.prefRole} · OVR {b.rating} · Fresh 100%
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={!selectedPlayer}
                      onClick={() => {
                        if (!selectedPlayer) return;
                        onSubstitutePlayer(selectedPlayer.spec.id, b.id);
                        setSelectedId(null);
                      }}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-bold shrink-0 transition-colors ${
                        selectedPlayer
                          ? 'bg-[#C9F31D] text-[#090A0F] hover:brightness-105 cursor-pointer'
                          : 'bg-white/[0.06] text-white/35 cursor-not-allowed'
                      }`}
                    >
                      <ArrowLeftRight className="w-3 h-3" />
                      <span>Sub In</span>
                    </button>
                  </div>
                ))}
              </div>
              <div className="mt-auto pt-2.5 border-t border-white/[0.08] text-[10px] font-mono text-[#94A3B8] flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-[#C9F31D] shrink-0" />
                <span>
                  {selectedPlayer
                    ? `Click "Sub In" to replace #${selectedPlayer.spec.num} ${selectedPlayer.spec.name}.`
                    : 'Select an outfield starter on the left or on the pitch to bring on a substitute.'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
