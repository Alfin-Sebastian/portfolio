import * as THREE from 'three';
import { GOAL_HALF_W, GOAL_HEIGHT, PITCH_HALF_L, PITCH_HALF_W } from './stadium3D';

export const BALL_RADIUS = 0.16;

// Full 11-a-side tactical formations (1 GK + 10 Outfield = 11 Players per team)
export const FORMATIONS = [
  {
    id: '4-3-3',
    name: '4-3-3 Inverted AFB',
    summary: 'Signature Esperion 11: Ashito tucks inside from left fullback alongside a 3-man midfield & front 3.',
    slots: [
      { role: 'GK', x: 0, z: 50.6 },
      { role: 'AFB', x: -24, z: 25 },
      { role: 'CB', x: -8, z: 33 },
      { role: 'CB', x: 8, z: 33 },
      { role: 'RB', x: 24, z: 25 },
      { role: 'DM', x: 0, z: 15 },
      { role: 'CM', x: -11, z: 5 },
      { role: 'AM', x: 10, z: -7 },
      { role: 'LW', x: -22, z: -18 },
      { role: 'ST', x: 0, z: -27 },
      { role: 'RW', x: 23, z: -18 },
    ],
  },
  {
    id: '4-4-2',
    name: '4-4-2 Twin Strikers',
    summary: 'Classic two banks of four with overlapping flanks feeding twin central forwards.',
    slots: [
      { role: 'GK', x: 0, z: 50.6 },
      { role: 'LB', x: -24, z: 26 },
      { role: 'CB', x: -8, z: 34 },
      { role: 'CB', x: 8, z: 34 },
      { role: 'RB', x: 24, z: 26 },
      { role: 'DM', x: -7, z: 10 },
      { role: 'CM', x: 7, z: 9 },
      { role: 'LW', x: -23, z: 0 },
      { role: 'RW', x: 23, z: 0 },
      { role: 'ST', x: -8, z: -24 },
      { role: 'ST', x: 8, z: -24 },
    ],
  },
  {
    id: '3-5-2',
    name: '3-5-2 Midfield Control',
    summary: 'Three center-backs, high wingbacks, #10 playmaker behind a deadly strike partnership.',
    slots: [
      { role: 'GK', x: 0, z: 50.6 },
      { role: 'CB', x: -14, z: 33 },
      { role: 'CB', x: 0, z: 35 },
      { role: 'CB', x: 14, z: 33 },
      { role: 'AFB', x: -25, z: 10 },
      { role: 'DM', x: -7, z: 14 },
      { role: 'CM', x: 8, z: 13 },
      { role: 'RB', x: 25, z: 8 },
      { role: 'AM', x: 0, z: -9 },
      { role: 'ST', x: -9, z: -26 },
      { role: 'ST', x: 9, z: -26 },
    ],
  },
  {
    id: '4-2-3-1',
    name: '4-2-3-1 Double Pivot',
    summary: 'Twin holding midfielders shielding back 4 while 3 creators supply the lone #9.',
    slots: [
      { role: 'GK', x: 0, z: 50.6 },
      { role: 'AFB', x: -24, z: 26 },
      { role: 'CB', x: -8, z: 34 },
      { role: 'CB', x: 8, z: 34 },
      { role: 'RB', x: 24, z: 26 },
      { role: 'DM', x: -8, z: 13 },
      { role: 'CM', x: 8, z: 13 },
      { role: 'LW', x: -21, z: -7 },
      { role: 'AM', x: 0, z: -10 },
      { role: 'RW', x: 21, z: -7 },
      { role: 'ST', x: 0, z: -28 },
    ],
  },
  {
    id: '3-4-3',
    name: '3-4-3 High Press',
    summary: 'Aggressive 3-back shape overloading wide channels and pressing high up the field.',
    slots: [
      { role: 'GK', x: 0, z: 50.6 },
      { role: 'CB', x: -14, z: 31 },
      { role: 'CB', x: 0, z: 33 },
      { role: 'CB', x: 14, z: 31 },
      { role: 'AFB', x: -24, z: 6 },
      { role: 'DM', x: -6, z: 10 },
      { role: 'CM', x: 7, z: 9 },
      { role: 'RB', x: 24, z: 5 },
      { role: 'LW', x: -18, z: -22 },
      { role: 'ST', x: 0, z: -28 },
      { role: 'RW', x: 18, z: -22 },
    ],
  },
];

// 17-Man Matchday Pool (11 Starters + 6 Bench Substitutes)
export const ESPERION_PLAYER_POOL = [
  { id: 'l1', team: 'lime', num: '1', name: 'Akiyama', prefRole: 'GK', hair: 'short', speed: 6.1, rating: 82 },
  { id: 'l33', team: 'lime', num: '33', name: 'Ashito', prefRole: 'AFB', hair: 'spiky', speed: 8.6, rating: 87 },
  { id: 'l4', team: 'lime', num: '4', name: 'Akutsu', prefRole: 'CB', hair: 'fade', speed: 7.7, rating: 89 },
  { id: 'l26', team: 'lime', num: '26', name: 'Togashi', prefRole: 'CB', hair: 'spiky', speed: 7.6, rating: 83 },
  { id: 'l21', team: 'lime', num: '21', name: 'Asari', prefRole: 'RB', hair: 'parted', speed: 8.1, rating: 82 },
  { id: 'l6', team: 'lime', num: '6', name: 'Kiriki', prefRole: 'DM', hair: 'parted', speed: 7.7, rating: 86 },
  { id: 'l8', team: 'lime', num: '8', name: 'Otomo', prefRole: 'CM', hair: 'short', speed: 7.9, rating: 84 },
  { id: 'l10', team: 'lime', num: '10', name: 'Kuribayashi', prefRole: 'AM', hair: 'swept', speed: 8.4, rating: 94 },
  { id: 'l11', team: 'lime', num: '11', name: 'Tachibana', prefRole: 'LW', hair: 'short', speed: 8.3, rating: 83 },
  { id: 'l14', team: 'lime', num: '14', name: 'Yuuma', prefRole: 'ST', hair: 'spiky', speed: 8.9, rating: 88 },
  { id: 'l7', team: 'lime', num: '7', name: 'Takasugi', prefRole: 'RW', hair: 'parted', speed: 8.3, rating: 86 },
  // Bench Substitutes (6 players)
  { id: 'l19', team: 'lime', num: '19', name: 'Kuroda', prefRole: 'CM', hair: 'short', speed: 7.9, rating: 80 },
  { id: 'l15', team: 'lime', num: '15', name: 'Takeshima', prefRole: 'CB', hair: 'fade', speed: 7.5, rating: 81 },
  { id: 'l28', team: 'lime', num: '28', name: 'Yoshitsune', prefRole: 'ST', hair: 'swept', speed: 8.7, rating: 91 },
  { id: 'l22', team: 'lime', num: '22', name: 'Shimura', prefRole: 'CB', hair: 'short', speed: 7.6, rating: 85 },
  { id: 'l24', team: 'lime', num: '24', name: 'Yamada', prefRole: 'RB', hair: 'parted', speed: 8.2, rating: 84 },
  { id: 'l17', team: 'lime', num: '17', name: 'Kobayakawa', prefRole: 'RW', hair: 'swept', speed: 8.4, rating: 85 },
];

export const SQUAD_PRESETS = [
  {
    id: 'youth-xi',
    label: 'Esperion Youth XI',
    formationId: '4-3-3',
    starterIds: ['l1', 'l33', 'l4', 'l26', 'l21', 'l6', 'l8', 'l10', 'l11', 'l14', 'l7'],
  },
  {
    id: 'allstar-xi',
    label: 'Senior Boost XI',
    formationId: '3-5-2',
    starterIds: ['l1', 'l4', 'l22', 'l26', 'l33', 'l6', 'l8', 'l24', 'l10', 'l28', 'l14'],
  },
  {
    id: 'counter-xi',
    label: 'Counter Blitz XI',
    formationId: '4-2-3-1',
    starterIds: ['l1', 'l33', 'l4', 'l15', 'l24', 'l6', 'l19', 'l11', 'l10', 'l17', 'l28'],
  },
];

// Full 11-player Crimson XI opponent lineup (4-2-3-1)
export const CRIMSON_STARTERS = [
  { id: 'r1', team: 'red', num: '1', name: 'Crimson GK', role: 'GK', hair: 'short', speed: 5.9, home: [0, -50.6] },
  { id: 'r2', team: 'red', num: '2', name: 'Crimson RB', role: 'RB', hair: 'short', speed: 7.6, home: [-23, -28] },
  { id: 'r5', team: 'red', num: '5', name: 'Crimson CB', role: 'CB', hair: 'fade', speed: 7.2, home: [-8, -34] },
  { id: 'r4', team: 'red', num: '4', name: 'Crimson CB', role: 'CB', hair: 'short', speed: 7.2, home: [8, -34] },
  { id: 'r3', team: 'red', num: '3', name: 'Crimson LB', role: 'LB', hair: 'parted', speed: 7.5, home: [23, -28] },
  { id: 'r6', team: 'red', num: '6', name: 'Crimson DM', role: 'DM', hair: 'short', speed: 7.4, home: [-7, -15] },
  { id: 'r8', team: 'red', num: '8', name: 'Crimson CM', role: 'CM', hair: 'swept', speed: 7.6, home: [7, -13] },
  { id: 'r11', team: 'red', num: '11', name: 'Crimson LW', role: 'LW', hair: 'short', speed: 8.0, home: [21, -2] },
  { id: 'r10', team: 'red', num: '10', name: 'Crimson AM', role: 'AM', hair: 'swept', speed: 7.9, home: [0, -4] },
  { id: 'r7', team: 'red', num: '7', name: 'Crimson RW', role: 'RW', hair: 'parted', speed: 8.0, home: [-21, -2] },
  { id: 'r9', team: 'red', num: '9', name: 'Crimson ST', role: 'ST', hair: 'spiky', speed: 8.2, home: [0, 14] },
];

export const MATCH_SCENARIOS = [
  { id: 'ashito-overlap', label: '#33 Ashito Overlap' },
  { id: 'wing-switch', label: 'Eagle-Eye Switch' },
  { id: 'live-match', label: 'Kickoff Match' },
];

export function computeBezierControlPoint(startX, startZ, endX, endZ, bulgeMeters) {
  const dx = endX - startX;
  const dz = endZ - startZ;
  const len = Math.hypot(dx, dz) || 1;
  const nx = -dz / len;
  const nz = dx / len;
  return {
    ctrlX: (startX + endX) * 0.5 + nx * bulgeMeters,
    ctrlZ: (startZ + endZ) * 0.5 + nz * bulgeMeters,
  };
}

export function computeKickPeakHeight(dist, isShot, endY) {
  if (isShot) {
    return THREE.MathUtils.clamp(0.18 + dist * 0.015, 0.22, Math.max(0.45, GOAL_HEIGHT - endY));
  }
  if (dist < 9.5) {
    return THREE.MathUtils.clamp(dist * 0.042, 0.1, 0.42);
  }
  return THREE.MathUtils.clamp(0.42 + (dist - 9.5) * 0.11, 0.42, 3.2);
}

function clampPitchX(x) {
  return THREE.MathUtils.clamp(x, -PITCH_HALF_W + 1.2, PITCH_HALF_W - 1.2);
}

function clampPitchZ(z) {
  return THREE.MathUtils.clamp(z, -PITCH_HALF_L + 1.2, PITCH_HALF_L - 1.2);
}

function findPoolPlayer(id) {
  return ESPERION_PLAYER_POOL.find((p) => p.id === id);
}

function buildLimePlayersFromPreset(starterIds, formationId) {
  const form = FORMATIONS.find((f) => f.id === formationId) || FORMATIONS[0];
  const players = {};
  starterIds.forEach((pid, idx) => {
    const base = findPoolPlayer(pid) || ESPERION_PLAYER_POOL[idx];
    const slot = form.slots[idx] || form.slots[form.slots.length - 1];
    const spec = {
      ...base,
      role: slot.role,
      home: [slot.x, slot.z],
    };
    players[spec.id] = {
      spec,
      slotIndex: idx,
      anchorX: slot.x,
      anchorZ: slot.z,
      stamina: 100,
      x: slot.x,
      z: slot.z,
      vx: 0,
      vz: 0,
      heading: Math.PI,
      speed: 0,
      targetX: slot.x,
      targetZ: slot.z,
    };
  });
  const bench = ESPERION_PLAYER_POOL.filter((p) => !starterIds.includes(p.id));
  return { players, bench, formation: form };
}

export function createInitialMatchState(
  scenarioId = 'ashito-overlap',
  squadPresetId = 'youth-xi',
  overrideFormationId = null
) {
  const preset = SQUAD_PRESETS.find((s) => s.id === squadPresetId) || SQUAD_PRESETS[0];
  const formationId = overrideFormationId || preset.formationId;
  const { players: limePlayers, bench, formation } = buildLimePlayersFromPreset(preset.starterIds, formationId);

  const players = { ...limePlayers };
  CRIMSON_STARTERS.forEach((spec, idx) => {
    players[spec.id] = {
      spec,
      slotIndex: idx,
      anchorX: spec.home[0],
      anchorZ: spec.home[1],
      stamina: 100,
      x: spec.home[0],
      z: spec.home[1],
      vx: 0,
      vz: 0,
      heading: 0,
      speed: 0,
      targetX: spec.home[0],
      targetZ: spec.home[1],
    };
  });

  const limeOutfield = Object.values(players).filter((p) => p.spec.team === 'lime' && p.spec.role !== 'GK');
  const firstDefender = limeOutfield.find((p) => p.spec.role === 'AFB' || p.spec.role === 'LB') || limeOutfield[0];
  const centralMid = limeOutfield.find((p) => p.spec.role === 'DM' || p.spec.role === 'CM') || limeOutfield[4] || limeOutfield[0];
  const playmaker = limeOutfield.find((p) => p.spec.role === 'AM' || p.spec.role === 'ST') || limeOutfield[limeOutfield.length - 1];

  let holderId = firstDefender.spec.id;
  let ballX = firstDefender.x;
  let ballZ = firstDefender.z - 0.65;

  if (scenarioId === 'wing-switch') {
    holderId = centralMid.spec.id;
    centralMid.x = -2;
    centralMid.z = 12;
    ballX = -2;
    ballZ = 11.3;
  } else if (scenarioId === 'live-match') {
    holderId = playmaker.spec.id;
    playmaker.x = -1;
    playmaker.z = 1.5;
    ballX = -0.8;
    ballZ = 0.8;
  } else {
    firstDefender.x = -22;
    firstDefender.z = 18;
    ballX = -22;
    ballZ = 17.3;
  }

  return {
    scenarioId,
    squadPresetId: preset.id,
    formationId: formation.id,
    bench,
    subsUsed: 0,
    limeScore: 0,
    crimsonScore: 0,
    matchClockSec: 18 * 60 + 20,
    possession: 'lime',
    holderId,
    lastTouchId: holderId,
    receiverTargetId: null,
    passTargetX: null,
    passTargetZ: null,
    isShotInAir: false,
    isPassInAir: false,
    kickGraceTimer: 0,
    flightCurve: null,
    shotGkState: null,
    passOffsideSnapshot: null,
    stats: {
      lime: { shots: 0, onTarget: 0, saves: 0, passes: 0, completedPasses: 0 },
      red: { shots: 0, onTarget: 0, saves: 0, passes: 0, completedPasses: 0 },
    },
    ball: {
      x: ballX,
      y: BALL_RADIUS,
      z: ballZ,
      vx: 0,
      vy: 0,
      vz: 0,
      spinY: 0,
    },
    aiDecisionCooldown: 0.6,
    tackleCooldown: 0,
    celebrationTimer: 0,
    celebrationTeam: null,
    offsideFreezeTimer: 0,
    netRippleTimer: 0,
    netRippleGoal: null,
    events: [
      {
        id: 'ev-start',
        minute: "18'",
        team: 'lime',
        text: `11v11 Matchday · ${preset.label} (${formation.id}) — customize formation or sub players anytime!`,
      },
    ],
    players,
  };
}

export function applyFormationToState(state, formationId) {
  const form = FORMATIONS.find((f) => f.id === formationId);
  if (!form) return false;
  state.formationId = form.id;

  const limePlayers = Object.values(state.players)
    .filter((p) => p.spec.team === 'lime')
    .sort((a, b) => a.slotIndex - b.slotIndex);

  limePlayers.forEach((p, idx) => {
    const slot = form.slots[idx] || form.slots[form.slots.length - 1];
    p.spec = { ...p.spec, role: slot.role, home: [slot.x, slot.z] };
    p.anchorX = slot.x;
    p.anchorZ = slot.z;
    p.targetX = slot.x;
    p.targetZ = slot.z;
  });

  pushMatchEvent(state, 'lime', `TACTICS SWITCH: Esperion shifts into 11-man ${form.name}.`);
  return true;
}

export function updatePlayerCustomAnchor(state, playerId, anchorX, anchorZ) {
  const p = state.players[playerId];
  if (!p || p.spec.team !== 'lime' || p.spec.role === 'GK') return false;
  p.anchorX = clampPitchX(anchorX);
  p.anchorZ = THREE.MathUtils.clamp(anchorZ, -44, 44);
  p.spec = { ...p.spec, home: [p.anchorX, p.anchorZ] };
  p.targetX = p.anchorX;
  p.targetZ = p.anchorZ;
  return true;
}

export function swapFormationSlots(state, idA, idB) {
  const a = state.players[idA];
  const b = state.players[idB];
  if (!a || !b || a.spec.team !== 'lime' || b.spec.team !== 'lime') return false;
  if (a.spec.role === 'GK' || b.spec.role === 'GK') return false;

  const tempSlot = a.slotIndex;
  const tempRole = a.spec.role;
  const tempAX = a.anchorX;
  const tempAZ = a.anchorZ;

  a.slotIndex = b.slotIndex;
  a.anchorX = b.anchorX;
  a.anchorZ = b.anchorZ;
  a.spec = { ...a.spec, role: b.spec.role, home: [b.anchorX, b.anchorZ] };

  b.slotIndex = tempSlot;
  b.anchorX = tempAX;
  b.anchorZ = tempAZ;
  b.spec = { ...b.spec, role: tempRole, home: [tempAX, tempAZ] };

  pushMatchEvent(state, 'lime', `POSITION SWAP: #${a.spec.num} (${a.spec.role}) ⇄ #${b.spec.num} (${b.spec.role}).`);
  return true;
}

export function substitutePlayerInMatch(state, outId, benchId) {
  const outPlayer = state.players[outId];
  const benchSpec = state.bench.find((b) => b.id === benchId);
  if (!outPlayer || !benchSpec || outPlayer.spec.role === 'GK') return null;

  const newSpec = {
    ...benchSpec,
    role: outPlayer.spec.role,
    home: [outPlayer.anchorX, outPlayer.anchorZ],
  };

  const incoming = {
    spec: newSpec,
    slotIndex: outPlayer.slotIndex,
    anchorX: outPlayer.anchorX,
    anchorZ: outPlayer.anchorZ,
    stamina: 100,
    x: outPlayer.x,
    z: outPlayer.z,
    vx: 0,
    vz: 0,
    heading: outPlayer.heading,
    speed: 0,
    targetX: outPlayer.targetX,
    targetZ: outPlayer.targetZ,
  };

  delete state.players[outId];
  state.players[benchId] = incoming;

  const replacedBenchSpec = { ...outPlayer.spec };
  state.bench = state.bench.map((b) => (b.id === benchId ? replacedBenchSpec : b));
  state.subsUsed += 1;

  if (state.holderId === outId) state.holderId = benchId;
  if (state.lastTouchId === outId) state.lastTouchId = benchId;
  if (state.receiverTargetId === outId) state.receiverTargetId = benchId;

  pushMatchEvent(
    state,
    'lime',
    `SUBSTITUTION: #${incoming.spec.num} ${incoming.spec.name} replaces #${outPlayer.spec.num} ${outPlayer.spec.name} at ${incoming.spec.role}!`
  );
  return { outId, incomingSpec: incoming.spec, incomingPlayer: incoming };
}

export function switchSquadPresetInMatch(state, presetId) {
  const preset = SQUAD_PRESETS.find((s) => s.id === presetId);
  if (!preset) return false;
  const { players: limePlayers, bench, formation } = buildLimePlayersFromPreset(preset.starterIds, preset.formationId);

  Object.keys(state.players).forEach((pid) => {
    if (state.players[pid].spec.team === 'lime') delete state.players[pid];
  });
  Object.assign(state.players, limePlayers);
  state.bench = bench;
  state.squadPresetId = preset.id;
  state.formationId = formation.id;

  const firstLime = Object.values(state.players).find((p) => p.spec.team === 'lime' && p.spec.role !== 'GK');
  if (state.possession === 'lime' && firstLime) {
    state.holderId = firstLime.spec.id;
    state.lastTouchId = firstLime.spec.id;
    state.ball.x = firstLime.x;
    state.ball.z = firstLime.z - 0.65;
    state.ball.vx = 0;
    state.ball.vz = 0;
    state.ball.y = BALL_RADIUS;
    state.flightCurve = null;
  }

  pushMatchEvent(state, 'lime', `SQUAD SELECTED: ${preset.label} (${formation.id}).`);
  return true;
}

export function getSecondLastDefenderZ(state, defendingTeam) {
  const zs = Object.values(state.players)
    .filter((p) => p.spec.team === defendingTeam)
    .map((p) => p.z);
  if (defendingTeam === 'red') {
    zs.sort((a, b) => a - b);
    return zs.length >= 2 ? zs[1] : -36;
  }
  zs.sort((a, b) => b - a);
  return zs.length >= 2 ? zs[1] : 36;
}

export function isPlayerOffsideAtKick(playerZ, team, secondLastOppZ, ballZ) {
  if (team === 'lime') {
    return playerZ < 0 && playerZ < secondLastOppZ - 0.6 && playerZ < ballZ - 0.8;
  }
  return playerZ > 0 && playerZ > secondLastOppZ + 0.6 && playerZ > ballZ + 0.8;
}

function pushMatchEvent(state, team, text) {
  const min = Math.floor(state.matchClockSec / 60);
  state.events = [
    {
      id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      minute: `${min}'`,
      team,
      text,
    },
    ...state.events.slice(0, 5),
  ];
}

function updateTacticalTargets(state, autoPlay) {
  const { ball, possession, holderId, receiverTargetId, shotGkState } = state;
  const bz = ball.z;
  const bx = ball.x;
  const limeAttacking = possession === 'lime';

  const limeProg = THREE.MathUtils.clamp((52.5 - bz) / 105, 0, 1);
  const redProg = THREE.MathUtils.clamp((bz + 52.5) / 105, 0, 1);
  const secondLastRedZ = getSecondLastDefenderZ(state, 'red');
  const secondLastLimeZ = getSecondLastDefenderZ(state, 'lime');

  Object.values(state.players).forEach((p) => {
    const id = p.spec.id;
    if (id === holderId) return;

    if (id === receiverTargetId && state.isPassInAir && state.passTargetX !== null && state.passTargetZ !== null) {
      p.targetX = clampPitchX(state.passTargetX);
      p.targetZ = clampPitchZ(state.passTargetZ);
      return;
    }

    if (p.spec.role === 'GK') {
      const isDefendingNorthGoal = p.spec.team === 'red';
      p.targetZ = isDefendingNorthGoal ? -50.6 : 50.6;

      if (state.isShotInAir && shotGkState && shotGkState.gkId === id) {
        p.targetX = shotGkState.reactionTimer > 0 ? p.x : shotGkState.diveTargetX;
        return;
      }

      p.targetX = THREE.MathUtils.clamp(bx * 0.082, -GOAL_HALF_W * 0.58, GOAL_HALF_W * 0.58);
      return;
    }

    if (p.spec.team === 'lime') {
      const role = p.spec.role;
      const ax = p.anchorX;
      const az = p.anchorZ;
      const ballSideShift = THREE.MathUtils.clamp(bx * 0.16, -6, 6);
      const teamPushZ = limeAttacking ? -limeProg * 14 : (1 - limeProg) * 9;

      if (role === 'AFB') {
        if (!limeAttacking) {
          p.targetX = clampPitchX(ax * 0.92 + ballSideShift * 0.5);
          p.targetZ = THREE.MathUtils.clamp(az + 6, 12, 40);
        } else if (limeProg < 0.5) {
          p.targetX = clampPitchX(ax * 0.72);
          p.targetZ = THREE.MathUtils.clamp(az - 12, -16, 26);
        } else {
          p.targetX = clampPitchX(ax * 1.08);
          p.targetZ = Math.max(secondLastRedZ + 1.4, az - 36, -42);
        }
      } else if (role === 'CB' || role === 'LB' || role === 'RB') {
        p.targetX = clampPitchX(ax + ballSideShift * 0.7);
        const depthShift = limeAttacking ? -10 * limeProg : 6;
        p.targetZ = THREE.MathUtils.clamp(az + depthShift, -8, 43);
      } else if (role === 'DM' || role === 'CM') {
        p.targetX = clampPitchX(ax + ballSideShift);
        p.targetZ = THREE.MathUtils.clamp(az + teamPushZ * 0.85, -30, 32);
      } else if (role === 'AM') {
        p.targetX = clampPitchX(ax + ballSideShift * 0.85);
        const idealZ = limeAttacking ? az - limeProg * 16 : az + 8;
        p.targetZ = Math.max(secondLastRedZ + 1.3, THREE.MathUtils.clamp(idealZ, -40, 22));
      } else {
        p.targetX = clampPitchX(ax + ballSideShift * 0.45);
        const idealZ = limeAttacking ? az - limeProg * 16 : az + 12;
        p.targetZ = Math.max(secondLastRedZ + 1.35, THREE.MathUtils.clamp(idealZ, -44, 16));
      }
      return;
    }

    if (p.spec.team === 'red') {
      const defLineZ = THREE.MathUtils.lerp(-38, -22, redProg * 0.6);
      if (id === 'r2') {
        p.targetX = clampPitchX(-22 + bx * 0.25);
        p.targetZ = THREE.MathUtils.clamp(defLineZ + 2, -42, -12);
      } else if (id === 'r5') {
        p.targetX = clampPitchX(-8 + bx * 0.28);
        p.targetZ = defLineZ;
      } else if (id === 'r4') {
        p.targetX = clampPitchX(8 + bx * 0.28);
        p.targetZ = defLineZ;
      } else if (id === 'r3') {
        p.targetX = clampPitchX(22 + bx * 0.25);
        p.targetZ = THREE.MathUtils.clamp(defLineZ + 2, -42, -12);
      } else if (id === 'r6') {
        p.targetX = clampPitchX(-7 + bx * 0.45);
        p.targetZ = THREE.MathUtils.clamp(bz - 9, -32, 22);
      } else if (id === 'r8') {
        p.targetX = clampPitchX(7 + bx * 0.45);
        p.targetZ = THREE.MathUtils.clamp(bz - 8, -28, 28);
      } else if (id === 'r7') {
        p.targetX = clampPitchX(-20 + bx * 0.25);
        p.targetZ = limeAttacking ? THREE.MathUtils.clamp(bz - 6, -24, 12) : Math.min(secondLastLimeZ - 1.5, 16 + redProg * 24);
      } else if (id === 'r10') {
        p.targetX = clampPitchX(bx * 0.4);
        p.targetZ = limeAttacking ? THREE.MathUtils.clamp(bz - 4, -20, 14) : Math.min(secondLastLimeZ - 1.8, 12 + redProg * 24);
      } else if (id === 'r11') {
        p.targetX = clampPitchX(20 + bx * 0.25);
        p.targetZ = limeAttacking ? THREE.MathUtils.clamp(bz - 6, -24, 12) : Math.min(secondLastLimeZ - 1.5, 16 + redProg * 24);
      } else if (id === 'r9') {
        p.targetX = clampPitchX(-bx * 0.25);
        p.targetZ = limeAttacking ? 6 : Math.min(secondLastLimeZ - 1.4, 22 + redProg * 24);
      }
    }
  });

  const defTeam = possession === 'lime' ? 'red' : 'lime';
  let bestPresser = null;
  let bestDist = Infinity;
  Object.values(state.players).forEach((p) => {
    if (p.spec.team !== defTeam || p.spec.role === 'GK') return;
    const d = Math.hypot(p.x - ball.x, p.z - ball.z);
    if (d < bestDist) {
      bestDist = d;
      bestPresser = p;
    }
  });
  if (bestPresser && bestDist < 24) {
    if (!autoPlay && possession === 'lime' && holderId) {
      bestPresser.targetX = clampPitchX(ball.x * 0.92);
      bestPresser.targetZ = clampPitchZ(ball.z - 4.8);
    } else {
      bestPresser.targetX = clampPitchX(ball.x);
      bestPresser.targetZ = clampPitchZ(ball.z);
    }
  }
}

export function launchCurvedKick(
  state,
  rigs,
  {
    toX,
    toZ,
    bulgeMeters = 0,
    isShot = false,
    receiverId = null,
    targetShotY = 1.35,
  }
) {
  const kicker = state.players[state.holderId];
  const fromX = state.ball.x;
  const fromY = Math.max(BALL_RADIUS, state.ball.y);
  const fromZ = state.ball.z;
  const dx = toX - fromX;
  const dz = toZ - fromZ;
  const dist = Math.max(1.2, Math.hypot(dx, dz));

  const team = kicker ? kicker.spec.team : state.possession;
  const defTeam = team === 'lime' ? 'red' : 'lime';

  const endY = isShot ? THREE.MathUtils.clamp(targetShotY, 0.35, GOAL_HEIGHT - 0.18) : BALL_RADIUS;
  const peakH = computeKickPeakHeight(dist, isShot, endY);
  const { ctrlX, ctrlZ } = computeBezierControlPoint(fromX, fromZ, toX, toZ, bulgeMeters);

  const duration = isShot
    ? THREE.MathUtils.clamp(dist / (26 + dist * 0.24), 0.36, 1.15)
    : THREE.MathUtils.clamp(dist / (15 + dist * 0.34), 0.32, 1.5);

  const secondLastOppZ = getSecondLastDefenderZ(state, defTeam);
  state.passOffsideSnapshot = {};
  Object.values(state.players).forEach((pl) => {
    if (pl.spec.team === team && pl.spec.id !== state.holderId) {
      state.passOffsideSnapshot[pl.spec.id] = isPlayerOffsideAtKick(
        pl.z,
        team,
        secondLastOppZ,
        state.ball.z
      );
    }
  });

  let finalReceiverId = receiverId;
  if (!isShot && !finalReceiverId) {
    let bestD = Infinity;
    Object.values(state.players).forEach((pl) => {
      if (pl.spec.team !== team || pl.spec.id === state.holderId || pl.spec.role === 'GK') return;
      const d = Math.hypot(pl.x - toX, pl.z - toZ);
      if (d < bestD) {
        bestD = d;
        finalReceiverId = pl.spec.id;
      }
    });
  }

  state.flightCurve = {
    startX: fromX,
    startY: fromY,
    startZ: fromZ,
    ctrlX,
    ctrlZ,
    endX: toX,
    endY,
    endZ: toZ,
    peakH,
    elapsed: 0,
    duration,
    bulgeMeters,
  };

  const dirX = (ctrlX - fromX) / Math.max(0.1, Math.hypot(ctrlX - fromX, ctrlZ - fromZ));
  const dirZ = (ctrlZ - fromZ) / Math.max(0.1, Math.hypot(ctrlX - fromX, ctrlZ - fromZ));
  const launchSpd = dist / duration;
  state.ball.vx = dirX * launchSpd;
  state.ball.vz = dirZ * launchSpd;
  state.ball.vy = (endY - fromY) / duration + 2.5 * peakH;
  state.ball.spinY = THREE.MathUtils.clamp(bulgeMeters * 0.65, -7, 7);

  if (kicker && rigs[kicker.spec.id]) {
    kicker.heading = Math.atan2(ctrlX - fromX, ctrlZ - fromZ);
    const rig = rigs[kicker.spec.id];
    rig.animState.kickTimer = 0.36;
    rig.animState.kickKind = isShot ? 'shoot' : 'pass';
  }

  if (isShot) {
    state.stats[team].shots += 1;
    if (Math.abs(toX) <= GOAL_HALF_W && endY <= GOAL_HEIGHT) {
      state.stats[team].onTarget += 1;
    }
    const gkId = team === 'lime' ? 'r1' : 'l1';
    const gk = state.players[gkId];
    if (gk) {
      const maxDiveSpan = 2.1;
      const desiredX = THREE.MathUtils.clamp(toX, -GOAL_HALF_W + 0.2, GOAL_HALF_W - 0.2);
      const reachableX = THREE.MathUtils.clamp(desiredX, gk.x - maxDiveSpan, gk.x + maxDiveSpan);
      state.shotGkState = {
        gkId,
        reactionTimer: 0.16,
        committed: false,
        shotTargetX: desiredX,
        diveTargetX: reachableX,
      };
    }
  } else {
    state.stats[team].passes += 1;
    state.shotGkState = null;
  }

  state.lastTouchId = state.holderId;
  state.holderId = null;
  state.receiverTargetId = finalReceiverId;
  state.passTargetX = toX;
  state.passTargetZ = toZ;
  state.isShotInAir = isShot;
  state.isPassInAir = !isShot;
  state.kickGraceTimer = 0.12;
  state.aiDecisionCooldown = 0.55;
}

export function triggerUserPass(state, rigs, kind = 'pass') {
  if (state.possession !== 'lime' || !state.holderId || state.celebrationTimer > 0) return false;
  const carrier = state.players[state.holderId];
  if (!carrier) return false;

  const secondLastRedZ = getSecondLastDefenderZ(state, 'red');
  const candidates = Object.values(state.players).filter((p) => {
    if (p.spec.team !== 'lime' || p.spec.id === carrier.spec.id || p.spec.role === 'GK') return false;
    return !isPlayerOffsideAtKick(p.z, 'lime', secondLastRedZ, state.ball.z);
  });
  if (!candidates.length) return false;

  candidates.sort((a, b) => {
    const scoreA = (carrier.z - a.z) + (a.spec.role === 'AFB' || a.spec.role === 'AM' ? 6 : 0);
    const scoreB = (carrier.z - b.z) + (b.spec.role === 'AFB' || b.spec.role === 'AM' ? 6 : 0);
    return scoreB - scoreA;
  });

  const mate = candidates[0];
  const leadZ = kind === 'through' || mate.z < 5 ? mate.z - 4.8 : mate.z - 1.2;
  const bulge = mate.x < carrier.x ? -3.4 : 3.4;

  launchCurvedKick(state, rigs, {
    toX: clampPitchX(mate.x),
    toZ: clampPitchZ(leadZ),
    bulgeMeters: bulge,
    isShot: false,
    receiverId: mate.spec.id,
  });
  pushMatchEvent(state, 'lime', `#${carrier.spec.num} ${carrier.spec.name} bends a pass to #${mate.spec.num} ${mate.spec.name}.`);
  return true;
}

export function triggerUserShoot(state, rigs) {
  if (state.possession !== 'lime' || !state.holderId || state.celebrationTimer > 0) return false;
  const carrier = state.players[state.holderId];
  if (!carrier) return false;
  const gkX = state.players.r1?.x || 0;
  const cornerX = gkX >= 0 ? -GOAL_HALF_W * 0.8 : GOAL_HALF_W * 0.8;
  const bulge = cornerX > carrier.x ? -4.2 : 4.2;

  launchCurvedKick(state, rigs, {
    toX: cornerX,
    toZ: -PITCH_HALF_L - 0.5,
    bulgeMeters: bulge,
    isShot: true,
    targetShotY: 1.72,
    receiverId: null,
  });
  pushMatchEvent(state, 'lime', `STRIKE! #${carrier.spec.num} ${carrier.spec.name} curls toward the open far post!`);
  return true;
}

export function triggerUserPressTackle(state, rigs) {
  if (state.possession !== 'red' || state.celebrationTimer > 0) return false;
  let nearestLime = null;
  let bestD = Infinity;
  Object.values(state.players).forEach((p) => {
    if (p.spec.team !== 'lime' || p.spec.role === 'GK') return;
    const d = Math.hypot(p.x - state.ball.x, p.z - state.ball.z);
    if (d < bestD) {
      bestD = d;
      nearestLime = p;
    }
  });
  if (!nearestLime) return false;

  nearestLime.x = clampPitchX(state.ball.x + (Math.random() - 0.5) * 0.5);
  nearestLime.z = clampPitchZ(state.ball.z + 0.7);
  if (rigs[nearestLime.spec.id]) {
    rigs[nearestLime.spec.id].animState.kickTimer = 0.36;
    rigs[nearestLime.spec.id].animState.kickKind = 'tackle';
  }
  state.possession = 'lime';
  state.holderId = nearestLime.spec.id;
  state.isPassInAir = false;
  state.isShotInAir = false;
  state.flightCurve = null;
  state.shotGkState = null;
  state.ball.vx = 0;
  state.ball.vy = 0;
  state.ball.vz = 0;
  state.aiDecisionCooldown = 0.6;
  pushMatchEvent(state, 'lime', `CLEAN STEAL by #${nearestLime.spec.num} ${nearestLime.spec.name}! Draw your next pass!`);
  return true;
}

function resetForKickoff(state, kickoffTeam = 'lime') {
  Object.values(state.players).forEach((p) => {
    p.x = p.anchorX;
    p.z = p.anchorZ;
    p.vx = 0;
    p.vz = 0;
    p.speed = 0;
    p.targetX = p.anchorX;
    p.targetZ = p.anchorZ;
    p.heading = p.spec.team === 'lime' ? Math.PI : 0;
  });

  const limeKickoff = Object.values(state.players).find((p) => p.spec.team === 'lime' && p.spec.role !== 'GK');
  const starterId = kickoffTeam === 'lime' ? (limeKickoff?.spec.id || 'l33') : 'r8';
  state.players[starterId].x = 0;
  state.players[starterId].z = kickoffTeam === 'lime' ? 1.2 : -1.2;
  state.possession = kickoffTeam;
  state.holderId = starterId;
  state.lastTouchId = starterId;
  state.receiverTargetId = null;
  state.isShotInAir = false;
  state.isPassInAir = false;
  state.flightCurve = null;
  state.shotGkState = null;
  state.ball = { x: 0, y: BALL_RADIUS, z: 0, vx: 0, vy: 0, vz: 0, spinY: 0 };
  state.aiDecisionCooldown = 0.65;
}

export function stepMatchSimulation(state, rigs, dt, { autoPlay = false, onGoal, onSave, onKickoff } = {}) {
  state.matchClockSec += dt * 4.5;
  if (state.netRippleTimer > 0) state.netRippleTimer = Math.max(0, state.netRippleTimer - dt);
  if (state.tackleCooldown > 0) state.tackleCooldown = Math.max(0, state.tackleCooldown - dt);
  if (state.kickGraceTimer > 0) state.kickGraceTimer = Math.max(0, state.kickGraceTimer - dt);

  if (state.celebrationTimer > 0) {
    state.celebrationTimer -= dt;
    if (state.celebrationTimer <= 0) {
      const kickoffTeam = state.celebrationTeam === 'lime' ? 'red' : 'lime';
      state.celebrationTeam = null;
      resetForKickoff(state, kickoffTeam);
      onKickoff?.();
    }
    Object.values(state.players).forEach((p) => {
      p.speed *= 0.88;
    });
    return;
  }

  if (state.offsideFreezeTimer > 0) {
    state.offsideFreezeTimer -= dt;
    if (state.offsideFreezeTimer <= 0) {
      const freeKickTeam = state.possession === 'lime' ? 'red' : 'lime';
      const fallback = Object.values(state.players).find((p) => p.spec.team === freeKickTeam && p.spec.role === 'CB')
        || Object.values(state.players).find((p) => p.spec.team === freeKickTeam);
      const kickerId = fallback?.spec.id || 'r4';
      state.possession = freeKickTeam;
      state.holderId = kickerId;
      state.flightCurve = null;
      state.shotGkState = null;
      state.ball.vx = 0;
      state.ball.vy = 0;
      state.ball.vz = 0;
      state.ball.y = BALL_RADIUS;
      state.ball.x = state.players[kickerId].x;
      state.ball.z = state.players[kickerId].z;
      state.aiDecisionCooldown = 0.6;
    }
    return;
  }

  if (state.shotGkState && state.isShotInAir) {
    const gkS = state.shotGkState;
    if (gkS.reactionTimer > 0) {
      gkS.reactionTimer -= dt;
    } else if (!gkS.committed) {
      gkS.committed = true;
      const gk = state.players[gkS.gkId];
      const gkRig = rigs[gkS.gkId];
      if (gk && gkRig) {
        const diveWorldRight = gkS.diveTargetX >= gk.x;
        const dirSign = gk.spec.team === 'red' ? -1 : 1;
        gkRig.animState.diveTimer = 0.85;
        gkRig.animState.diveDir = diveWorldRight ? dirSign : -dirSign;
      }
    }
  }

  updateTacticalTargets(state, autoPlay);

  if (state.holderId && state.players[state.holderId]) {
    const carrier = state.players[state.holderId];
    const attackingDirZ = carrier.spec.team === 'lime' ? -1 : 1;
    const goalZ = attackingDirZ * PITCH_HALF_L;

    if (!autoPlay && carrier.spec.team === 'lime') {
      carrier.targetX = carrier.x;
      carrier.targetZ = carrier.z;
      carrier.heading = THREE.MathUtils.lerp(carrier.heading, Math.PI, Math.min(1, dt * 4));
    } else {
      let targetX = carrier.x;
      if (carrier.spec.role === 'AFB' && carrier.z < -12) {
        targetX = THREE.MathUtils.lerp(carrier.x, -8, 0.08);
      } else if (carrier.spec.role === 'GK') {
        targetX = 0;
      } else {
        targetX = THREE.MathUtils.lerp(carrier.x, 0, 0.03);
      }
      carrier.targetX = clampPitchX(targetX);
      carrier.targetZ = clampPitchZ(
        carrier.spec.role === 'GK' ? carrier.anchorZ : carrier.z + attackingDirZ * 10
      );
    }

    const forwardX = Math.sin(carrier.heading);
    const forwardZ = Math.cos(carrier.heading);
    state.ball.x = THREE.MathUtils.lerp(state.ball.x, carrier.x + forwardX * 0.62, Math.min(1, dt * 18));
    state.ball.z = THREE.MathUtils.lerp(state.ball.z, carrier.z + forwardZ * 0.62, Math.min(1, dt * 18));
    state.ball.y = BALL_RADIUS;
    state.ball.vx = carrier.vx;
    state.ball.vz = carrier.vz;
    state.ball.vy = 0;

    const allowCloseSteal = autoPlay || carrier.spec.team === 'red';
    if (allowCloseSteal && state.tackleCooldown <= 0) {
      const oppTeam = carrier.spec.team === 'lime' ? 'red' : 'lime';
      for (const opp of Object.values(state.players)) {
        if (opp.spec.team !== oppTeam) continue;
        const d = Math.hypot(opp.x - carrier.x, opp.z - carrier.z);
        if (d < 1.35) {
          state.tackleCooldown = 1.25;
          if (rigs[opp.spec.id]) {
            rigs[opp.spec.id].animState.kickTimer = 0.36;
            rigs[opp.spec.id].animState.kickKind = 'tackle';
          }
          state.possession = oppTeam;
          state.holderId = opp.spec.id;
          state.aiDecisionCooldown = 0.5;
          pushMatchEvent(
            state,
            oppTeam,
            `TACKLE! #${opp.spec.num} ${opp.spec.name} dispossesses #${carrier.spec.num}.`
          );
          break;
        }
      }
    }

    const shouldAiAct = carrier.spec.team === 'red' || autoPlay;
    if (shouldAiAct) {
      state.aiDecisionCooldown -= dt;
      if (state.aiDecisionCooldown <= 0 && state.holderId === carrier.spec.id) {
        const distToGoal = Math.hypot(carrier.x, goalZ - carrier.z);
        const nearestThreat = Math.min(
          ...Object.values(state.players)
            .filter((o) => o.spec.team !== carrier.spec.team)
            .map((o) => Math.hypot(o.x - carrier.x, o.z - carrier.z))
        );

        if (carrier.spec.role !== 'GK' && distToGoal < 25) {
          const oppGkX = state.players[carrier.spec.team === 'lime' ? 'r1' : 'l1']?.x || 0;
          const cornerX = oppGkX >= 0 ? -GOAL_HALF_W * 0.78 : GOAL_HALF_W * 0.78;
          launchCurvedKick(state, rigs, {
            toX: cornerX,
            toZ: goalZ + attackingDirZ * 0.6,
            bulgeMeters: cornerX > carrier.x ? -3.4 : 3.4,
            isShot: true,
            targetShotY: 1.55,
          });
          pushMatchEvent(
            state,
            carrier.spec.team,
            `SHOT! #${carrier.spec.num} ${carrier.spec.name} fires toward the far post!`
          );
        } else if (nearestThreat < 5.8 || carrier.spec.role === 'GK' || Math.random() < 0.35) {
          const defTeam = carrier.spec.team === 'lime' ? 'red' : 'lime';
          const secondLastOppZ = getSecondLastDefenderZ(state, defTeam);
          const teammates = Object.values(state.players).filter((m) => {
            if (m.spec.team !== carrier.spec.team || m.spec.id === carrier.spec.id || m.spec.role === 'GK') return false;
            return !isPlayerOffsideAtKick(m.z, carrier.spec.team, secondLastOppZ, state.ball.z);
          });

          if (teammates.length) {
            teammates.sort((a, b) => {
              const gainA = (carrier.spec.team === 'lime' ? carrier.z - a.z : a.z - carrier.z) + (a.spec.role === 'AFB' || a.spec.role === 'AM' ? 5 : 0);
              const gainB = (carrier.spec.team === 'lime' ? carrier.z - b.z : b.z - carrier.z) + (b.spec.role === 'AFB' || b.spec.role === 'AM' ? 5 : 0);
              return gainB - gainA;
            });
            const pick = teammates[Math.random() < 0.7 ? 0 : Math.min(1, teammates.length - 1)];
            launchCurvedKick(state, rigs, {
              toX: clampPitchX(pick.x),
              toZ: clampPitchZ(pick.z + attackingDirZ * 2.5),
              bulgeMeters: pick.x < carrier.x ? -3.2 : 3.2,
              isShot: false,
              receiverId: pick.spec.id,
            });
          } else {
            state.aiDecisionCooldown = 0.45;
          }
        } else {
          state.aiDecisionCooldown = 0.5;
        }
      }
    }
  } else {
    const b = state.ball;
    const fc = state.flightCurve;
    let flightProgress = 1;

    if (fc) {
      fc.elapsed += dt;
      const u = Math.min(1, fc.elapsed / fc.duration);
      flightProgress = u;
      const mt = 1 - u;

      const nextX = mt * mt * fc.startX + 2 * mt * u * fc.ctrlX + u * u * fc.endX;
      const nextZ = mt * mt * fc.startZ + 2 * mt * u * fc.ctrlZ + u * u * fc.endZ;
      const baseLineY = fc.startY + (fc.endY - fc.startY) * u;
      const nextY = Math.max(BALL_RADIUS, baseLineY + Math.sin(u * Math.PI) * fc.peakH);

      b.vx = (nextX - b.x) / Math.max(0.001, dt);
      b.vy = (nextY - b.y) / Math.max(0.001, dt);
      b.vz = (nextZ - b.z) / Math.max(0.001, dt);
      b.x = nextX;
      b.y = nextY;
      b.z = nextZ;

      if (u >= 1) {
        b.vx *= 0.48;
        b.vz *= 0.48;
        b.vy = state.isShotInAir ? -2.2 : -1.5;
        state.flightCurve = null;
      }
    } else {
      b.vy -= 21 * dt;
      b.vx *= Math.exp(-0.28 * dt);
      b.vz *= Math.exp(-0.28 * dt);
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.z += b.vz * dt;

      if (b.y <= BALL_RADIUS) {
        b.y = BALL_RADIUS;
        if (b.vy < -1.2) {
          b.vy = -b.vy * 0.54;
        } else {
          b.vy = 0;
          const rollDrag = Math.exp(-2.1 * dt);
          b.vx *= rollDrag;
          b.vz *= rollDrag;
          b.spinY *= 0.9;
        }
      }
    }

    if (Math.abs(Math.abs(b.z) - PITCH_HALF_L) < 0.25 && b.y <= GOAL_HEIGHT + 0.15) {
      if (Math.abs(Math.abs(b.x) - GOAL_HALF_W) < 0.24) {
        state.flightCurve = null;
        b.vz = -b.vz * 0.62;
        b.vx = -b.vx * 0.55;
        b.z = Math.sign(b.z) * (PITCH_HALF_L - 0.38);
        pushMatchEvent(state, state.possession, 'OFF THE POST!! Clangs off the woodwork!');
      }
    }

    const inGoalX = Math.abs(b.x) < GOAL_HALF_W - 0.14;
    const underCrossbar = b.y < GOAL_HEIGHT - 0.1;

    if (b.z <= -PITCH_HALF_L && inGoalX && underCrossbar) {
      state.limeScore += 1;
      state.celebrationTimer = 2.6;
      state.celebrationTeam = 'lime';
      state.netRippleTimer = 1.4;
      state.netRippleGoal = 'north';
      state.flightCurve = null;
      state.shotGkState = null;
      b.vx *= 0.15;
      b.vz = 0.8;
      const scorer = state.players[state.lastTouchId]?.spec;
      Object.values(state.players).forEach((p) => {
        if (p.spec.team === 'lime' && rigs[p.spec.id]) {
          rigs[p.spec.id].animState.celebrateTimer = 2.6;
        }
      });
      pushMatchEvent(state, 'lime', `GOAL!! #${scorer?.num || '33'} ${scorer?.name || 'Ashito'} beats the keeper!`);
      onGoal?.('lime', scorer);
      return;
    }

    if (b.z >= PITCH_HALF_L && inGoalX && underCrossbar) {
      state.crimsonScore += 1;
      state.celebrationTimer = 2.6;
      state.celebrationTeam = 'red';
      state.netRippleTimer = 1.4;
      state.netRippleGoal = 'south';
      state.flightCurve = null;
      state.shotGkState = null;
      b.vx *= 0.15;
      b.vz = -0.8;
      const scorer = state.players[state.lastTouchId]?.spec;
      Object.values(state.players).forEach((p) => {
        if (p.spec.team === 'red' && rigs[p.spec.id]) {
          rigs[p.spec.id].animState.celebrateTimer = 2.6;
        }
      });
      pushMatchEvent(state, 'red', `GOAL! Crimson XI #${scorer?.num || '9'} scores on the counter!`);
      onGoal?.('red', scorer);
      return;
    }

    if (Math.abs(b.x) > PITCH_HALF_W + 0.5 || Math.abs(b.z) > PITCH_HALF_L + 0.6) {
      const gkId = b.z < 0 ? 'r1' : 'l1';
      const gk = state.players[gkId];
      state.possession = gk.spec.team;
      state.holderId = gkId;
      state.isPassInAir = false;
      state.isShotInAir = false;
      state.flightCurve = null;
      state.shotGkState = null;
      b.x = gk.x;
      b.z = gk.z;
      b.y = BALL_RADIUS;
      b.vx = 0;
      b.vy = 0;
      b.vz = 0;
      state.aiDecisionCooldown = 0.55;
      pushMatchEvent(state, gk.spec.team, `Wide! ${gk.spec.name} restarts from the 6-yard box.`);
      return;
    }

    const kickerTeam = state.players[state.lastTouchId]?.spec.team || state.possession;
    if (state.kickGraceTimer <= 0) {
      for (const p of Object.values(state.players)) {
        if (p.spec.id === state.lastTouchId) continue;

        const isGk = p.spec.role === 'GK';
        const isTeammate = p.spec.team === kickerTeam;

        if (isGk) {
          if (isTeammate) continue;
          const maxVertReach = 2.02;
          if (b.y > maxVertReach) continue;

          const latDist = Math.abs(b.x - p.x);
          const depthDist = Math.abs(b.z - p.z);
          const reachX = b.y > 1.55 ? 1.05 : 1.38;

          if (latDist <= reachX && depthDist <= 1.15) {
            if (state.isShotInAir) {
              state.stats[p.spec.team].saves += 1;
              pushMatchEvent(state, p.spec.team, `SAVE! ${p.spec.name} gets fingertips to the shot!`);
              onSave?.(p.spec);
            }
            state.possession = p.spec.team;
            state.holderId = p.spec.id;
            state.receiverTargetId = null;
            state.isPassInAir = false;
            state.isShotInAir = false;
            state.flightCurve = null;
            state.shotGkState = null;
            b.vx = 0;
            b.vy = 0;
            b.vz = 0;
            b.y = BALL_RADIUS;
            state.aiDecisionCooldown = 0.5;
            break;
          }
          continue;
        }

        if (b.y > 1.38) continue;

        if (state.isPassInAir && isTeammate && state.receiverTargetId && p.spec.id !== state.receiverTargetId && flightProgress < 0.78) {
          continue;
        }

        const captureRadius =
          isTeammate && p.spec.id === state.receiverTargetId && flightProgress >= 0.42
            ? 1.35
            : isTeammate
              ? 0.92
              : 0.62;

        const d = Math.hypot(p.x - b.x, p.z - b.z);
        if (d < captureRadius) {
          if (state.isPassInAir && isTeammate && state.passOffsideSnapshot?.[p.spec.id]) {
            state.offsideFreezeTimer = 1.4;
            state.isPassInAir = false;
            state.isShotInAir = false;
            state.flightCurve = null;
            b.vx = 0;
            b.vz = 0;
            b.vy = 0;
            pushMatchEvent(
              state,
              p.spec.team === 'lime' ? 'red' : 'lime',
              `OFFSIDE! #${p.spec.num} ${p.spec.name} moved past Crimson's last defender.`
            );
            return;
          }

          if (state.isPassInAir && isTeammate) {
            state.stats[p.spec.team].completedPasses += 1;
          } else if (!isTeammate) {
            pushMatchEvent(state, p.spec.team, `BLOCKED! #${p.spec.num} ${p.spec.name} cuts out the ball.`);
          }

          if (p.spec.team === 'lime') {
            pushMatchEvent(state, 'lime', `#${p.spec.num} ${p.spec.name} controls cleanly—tap or curve next!`);
          }

          state.possession = p.spec.team;
          state.holderId = p.spec.id;
          state.receiverTargetId = null;
          state.isPassInAir = false;
          state.isShotInAir = false;
          state.flightCurve = null;
          state.shotGkState = null;
          b.vx = 0;
          b.vy = 0;
          b.vz = 0;
          b.y = BALL_RADIUS;
          state.aiDecisionCooldown = p.spec.team === 'lime' ? 0.5 : 0.45;
          break;
        }
      }
    }
  }

  Object.values(state.players).forEach((p) => {
    const dx = p.targetX - p.x;
    const dz = p.targetZ - p.z;
    const dist = Math.hypot(dx, dz);
    const isReceiving = p.spec.id === state.receiverTargetId && state.isPassInAir;

    if (p.speed > 4.2 && p.spec.role !== 'GK') {
      p.stamina = Math.max(48, p.stamina - dt * 0.55);
    } else {
      p.stamina = Math.min(100, p.stamina + dt * 0.25);
    }
    const staminaFactor = 0.86 + (p.stamina / 100) * 0.14;

    const maxSpd =
      (p.spec.id === state.holderId
        ? p.spec.speed * 0.9
        : p.spec.role === 'GK' && state.isShotInAir
          ? 5.2
          : isReceiving
            ? p.spec.speed * 1.22
            : p.spec.speed) * staminaFactor;

    let desiredVx = 0;
    let desiredVz = 0;
    if (dist > 0.22) {
      const ramp = Math.min(1, dist / 1.8);
      desiredVx = (dx / dist) * maxSpd * ramp;
      desiredVz = (dz / dist) * maxSpd * ramp;
    }

    const accel = Math.min(1, dt * 8.0);
    p.vx = THREE.MathUtils.lerp(p.vx, desiredVx, accel);
    p.vz = THREE.MathUtils.lerp(p.vz, desiredVz, accel);
    p.x = clampPitchX(p.x + p.vx * dt);
    p.z = clampPitchZ(p.z + p.vz * dt);
    p.speed = Math.hypot(p.vx, p.vz);

    if (p.speed > 0.45) {
      p.heading = Math.atan2(p.vx, p.vz);
    } else if (p.spec.id !== state.holderId) {
      p.heading = Math.atan2(state.ball.x - p.x, state.ball.z - p.z);
    }
  });
}
