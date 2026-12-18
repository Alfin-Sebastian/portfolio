import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  Bot,
  Camera,
  ChevronDown,
  ChevronUp,
  Film,
  Gauge,
  Pause,
  Play,
  RotateCcw,
  Shield,
  Target,
  Users,
  Zap,
} from 'lucide-react';
import { createContactShadowTexture, createSoccerBallTexture } from './pitchTextures';
import { buildStadium3D, GOAL_HALF_W, GOAL_HEIGHT, PITCH_HALF_L, PITCH_HALF_W } from './stadium3D';
import {
  createPlayerRig3D,
  createSharedPlayerAssets,
  updatePlayerKinematics,
} from './playerRig3D';
import {
  applyFormationToState,
  BALL_RADIUS,
  computeBezierControlPoint,
  computeKickPeakHeight,
  createInitialMatchState,
  getSecondLastDefenderZ,
  isPlayerOffsideAtKick,
  launchCurvedKick,
  MATCH_SCENARIOS,
  stepMatchSimulation,
  substitutePlayerInMatch,
  swapFormationSlots,
  switchSquadPresetInMatch,
  triggerUserPass,
  triggerUserPressTackle,
  triggerUserShoot,
  updatePlayerCustomAnchor,
} from './matchEngine';
import TacticsSquadModal from './TacticsSquadModal';

const CAMERAS = [
  { id: 'hero', label: 'Hero Cam' },
  { id: 'broadcast', label: 'Broadcast' },
  { id: 'touchline', label: 'Touchline' },
  { id: 'goalcam', label: 'Goal Cam' },
];

const QUALITY_MODES = ['auto', 'high', 'eco'];

const _camDesiredPos = new THREE.Vector3();
const _camDesiredLook = new THREE.Vector3();
const _camCurrentLook = new THREE.Vector3(0, 0.9, -10);
const _rollAxis = new THREE.Vector3();
const _upVec = new THREE.Vector3(0, 1, 0);
const _velVec = new THREE.Vector3();
const _raycaster = new THREE.Raycaster();
const _ndc = new THREE.Vector2();
const _groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const _goalPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), PITCH_HALF_L);
const _hitPoint = new THREE.Vector3();
const _goalHit = new THREE.Vector3();
const _projVec = new THREE.Vector3();

function detectHardwareProfile() {
  let isSoftwareGl = false;
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) {
      isSoftwareGl = true;
    } else {
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param) || '');
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    }
  } catch {
    isSoftwareGl = true;
  }

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 4 : 4;
  const mem = typeof navigator !== 'undefined' ? navigator.deviceMemory || 4 : 4;

  let recommendedTier = 'high';
  if (isSoftwareGl || (isMobile && (cores <= 4 || mem <= 3))) {
    recommendedTier = 'low';
  } else if (isMobile || cores <= 4) {
    recommendedTier = 'medium';
  }

  return { isSoftwareGl, isMobile, recommendedTier };
}

export default function FootballGameCanvas() {
  const mountRef = useRef(null);

  const [scenarioId, setScenarioId] = useState('ashito-overlap');
  const [isPlaying, setIsPlaying] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false); // OFF by default: Touch/Click controls every play!
  const [cameraMode, setCameraMode] = useState('hero');
  const [qualityMode, setQualityMode] = useState('auto');
  const [activeTierLabel, setActiveTierLabel] = useState('High');
  const [isReplay, setIsReplay] = useState(false);
  const [hudCollapsed, setHudCollapsed] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [tacticsOpen, setTacticsOpen] = useState(false);
  const [, setTacticsRev] = useState(0);

  const engineRef = useRef({
    match: createInitialMatchState('ashito-overlap'),
    rigs: {},
    passOptionRings: {},
    sceneRef: null,
    sharedAssetsRef: null,
    optionRingGeoRef: null,
    optionRingMatRef: null,
    isLowPerf: false,
    tacticsOpen: false,
    playing: true,
    autoPlay: false,
    cameraMode: 'hero',
    isReplay: false,
    replayBuffer: [],
    replayCursor: 0,
    replayAccum: 0,
    aimPoints: [],
    isDraggingAim: false,
    pointerDownClient: null,
    rendererRef: null,
    isSoftwareGl: false,
  });

  const [activeLimeLineup, setActiveLimeLineup] = useState(() =>
    Object.values(engineRef.current.match.players)
      .filter((p) => p.spec.team === 'lime' && p.spec.role !== 'GK')
      .map((p) => p.spec)
  );
  const [activeFormationId, setActiveFormationId] = useState('4-3-3');

  const [hudState, setHudState] = useState({
    limeScore: 0,
    crimsonScore: 0,
    clockText: '18:20',
    possession: 'lime',
    holderLabel: '#33 Ashito',
    latestEvent: 'Tap a teammate or swipe a wide curve around defenders—shoot away from where the keeper stands!',
    goalFlash: null,
    stats: {
      lime: { shots: 0, onTarget: 0, saves: 0, passes: 0, completedPasses: 0 },
      red: { shots: 0, onTarget: 0, saves: 0, passes: 0, completedPasses: 0 },
    },
  });

  const labelRefs = useRef({});

  useEffect(() => {
    engineRef.current.playing = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    engineRef.current.tacticsOpen = tacticsOpen;
  }, [tacticsOpen]);

  useEffect(() => {
    engineRef.current.autoPlay = autoPlay;
  }, [autoPlay]);

  useEffect(() => {
    engineRef.current.cameraMode = cameraMode;
  }, [cameraMode]);

  useEffect(() => {
    engineRef.current.isReplay = isReplay;
    if (isReplay) {
      engineRef.current.replayCursor = 0;
      engineRef.current.replayAccum = 0;
    }
  }, [isReplay]);

  // Apply explicit Quality Mode changes dynamically to WebGL renderer without tearing down scene
  useEffect(() => {
    const eng = engineRef.current;
    const renderer = eng.rendererRef;
    if (!renderer) return;
    if (eng.isSoftwareGl || qualityMode === 'eco') {
      renderer.setPixelRatio(1);
      renderer.shadowMap.enabled = false;
      setActiveTierLabel(eng.isSoftwareGl ? 'Safe GL' : 'Eco');
    } else if (qualityMode === 'high') {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      setActiveTierLabel('High');
    } else {
      const { recommendedTier } = detectHardwareProfile();
      const dpr = recommendedTier === 'low' ? 1 : recommendedTier === 'medium' ? Math.min(window.devicePixelRatio || 1, 1.5) : Math.min(window.devicePixelRatio || 1, 2);
      renderer.setPixelRatio(dpr);
      renderer.shadowMap.enabled = recommendedTier !== 'low';
      setActiveTierLabel(recommendedTier === 'low' ? 'Mobile Eco' : recommendedTier === 'medium' ? 'Balanced' : 'High');
    }
  }, [qualityMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const hw = detectHardwareProfile();
    engineRef.current.isSoftwareGl = hw.isSoftwareGl;
    setActiveTierLabel(
      hw.isSoftwareGl ? 'Safe GL' : hw.recommendedTier === 'low' ? 'Mobile Eco' : hw.recommendedTier === 'medium' ? 'Balanced' : 'High'
    );

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 540;

    const renderer = new THREE.WebGLRenderer({
      antialias: !hw.isSoftwareGl && hw.recommendedTier !== 'low',
      powerPreference: 'high-performance',
    });
    engineRef.current.rendererRef = renderer;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    const initDpr =
      hw.isSoftwareGl || hw.recommendedTier === 'low'
        ? 1
        : hw.recommendedTier === 'medium'
          ? Math.min(window.devicePixelRatio || 1, 1.5)
          : Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(initDpr);
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !hw.isSoftwareGl && hw.recommendedTier !== 'low';
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    const onContextLost = (e) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => setContextLost(false);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.5, 420);
    camera.position.set(-14, 9.2, 36);
    camera.lookAt(-6, 1.0, -8);

    // 1. Stadium & Pitch
    const stadium = buildStadium3D(scene, renderer, hw.isSoftwareGl, hw.recommendedTier);

    // 2. 22 Articulated 3D Players (11v11, dynamically synchronized when squads or substitutes change)
    const sharedPlayerAssets = createSharedPlayerAssets();
    const rigs = {};
    const passOptionRings = {};
    const optionRingGeo = new THREE.RingGeometry(0.46, 0.58, 22);
    optionRingGeo.rotateX(-Math.PI / 2);
    const optionRingMat = new THREE.MeshBasicMaterial({
      color: '#38BDF8',
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const isLowPerf = hw.isSoftwareGl || hw.recommendedTier === 'low';

    engineRef.current.sceneRef = scene;
    engineRef.current.sharedAssetsRef = sharedPlayerAssets;
    engineRef.current.optionRingGeoRef = optionRingGeo;
    engineRef.current.optionRingMatRef = optionRingMat;
    engineRef.current.passOptionRings = passOptionRings;
    engineRef.current.isLowPerf = isLowPerf;

    Object.values(engineRef.current.match.players).forEach((pState) => {
      const { spec } = pState;
      const rig = createPlayerRig3D(spec, sharedPlayerAssets, isLowPerf);
      rig.root.position.set(pState.x, 0, pState.z);
      rig.root.rotation.y = pState.heading;
      scene.add(rig.root);
      rigs[spec.id] = rig;

      if (spec.team === 'lime' && spec.role !== 'GK') {
        const ring = new THREE.Mesh(optionRingGeo, optionRingMat);
        ring.position.set(pState.x, 0.03, pState.z);
        ring.visible = false;
        scene.add(ring);
        passOptionRings[spec.id] = ring;
      }
    });
    engineRef.current.rigs = rigs;

    // 3. Textured 3D Match Football + Dynamic Ground Shadow
    const maxAniso = hw.isSoftwareGl ? 1 : Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const ballTex = createSoccerBallTexture(maxAniso);
    const ballGeo = new THREE.SphereGeometry(BALL_RADIUS, 22, 16);
    const ballMat = new THREE.MeshStandardMaterial({
      map: ballTex,
      roughness: 0.36,
      metalness: 0.06,
    });
    const ballMesh = new THREE.Mesh(ballGeo, ballMat);
    ballMesh.castShadow = !hw.isSoftwareGl && hw.recommendedTier !== 'low';
    scene.add(ballMesh);

    const ballShadowTex = createContactShadowTexture();
    const ballShadowGeo = new THREE.PlaneGeometry(0.68, 0.68);
    ballShadowGeo.rotateX(-Math.PI / 2);
    const ballShadowMat = new THREE.MeshBasicMaterial({
      map: ballShadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
    const ballShadow = new THREE.Mesh(ballShadowGeo, ballShadowMat);
    ballShadow.position.y = 0.02;
    scene.add(ballShadow);

    // 4. Score! Hero Live 3D Aiming Curve Line & Landing Target Ring
    const aimCurveVerts = new Float32Array(25 * 3);
    const aimLineGeo = new THREE.BufferGeometry();
    aimLineGeo.setAttribute('position', new THREE.BufferAttribute(aimCurveVerts, 3));
    const aimLineMat = new THREE.LineBasicMaterial({
      color: '#C9F31D',
      transparent: true,
      opacity: 0.94,
    });
    const aimLine = new THREE.Line(aimLineGeo, aimLineMat);
    aimLine.visible = false;
    aimLine.frustumCulled = false;
    scene.add(aimLine);

    const aimTargetGeo = new THREE.RingGeometry(0.48, 0.78, 24);
    aimTargetGeo.rotateX(-Math.PI / 2);
    const aimTargetMat = new THREE.MeshBasicMaterial({
      color: '#C9F31D',
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
    });
    const aimTargetRing = new THREE.Mesh(aimTargetGeo, aimTargetMat);
    aimTargetRing.position.y = 0.04;
    aimTargetRing.visible = false;
    scene.add(aimTargetRing);

    if (!hw.isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObs = new ResizeObserver(handleResize);
    resizeObs.observe(container);

    // Dual Raycast: intersects 3D Goal Mouth Plane first for top-corner shots, then Pitch Grass!
    const getPitchHit = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      _raycaster.setFromCamera(_ndc, camera);

      // 1. Check 3D North Goal Mouth Plane (z = -PITCH_HALF_L)
      if (_raycaster.ray.intersectPlane(_goalPlane, _goalHit)) {
        if (
          Math.abs(_goalHit.x) <= GOAL_HALF_W + 3.2 &&
          _goalHit.y >= 0.05 &&
          _goalHit.y <= GOAL_HEIGHT + 2.8
        ) {
          return {
            x: THREE.MathUtils.clamp(_goalHit.x, -GOAL_HALF_W + 0.25, GOAL_HALF_W - 0.25),
            z: -PITCH_HALF_L - 0.7,
            shotY: THREE.MathUtils.clamp(_goalHit.y, 0.4, GOAL_HEIGHT - 0.25),
            isGoalHit: true,
          };
        }
      }

      // 2. Check Horizontal Ground Plane (y = 0)
      if (_raycaster.ray.intersectPlane(_groundPlane, _hitPoint)) {
        return {
          x: THREE.MathUtils.clamp(_hitPoint.x, -PITCH_HALF_W, PITCH_HALF_W),
          z: THREE.MathUtils.clamp(_hitPoint.z, -PITCH_HALF_L - 2.0, PITCH_HALF_L + 2.0),
          shotY: 1.35,
          isGoalHit: false,
        };
      }

      // 3. Horizon safety fallback if ray points above horizon toward far goal end
      return {
        x: THREE.MathUtils.clamp(_ndc.x * PITCH_HALF_W, -PITCH_HALF_W, PITCH_HALF_W),
        z: -PITCH_HALF_L,
        shotY: 1.45,
        isGoalHit: Math.abs(_ndc.x * PITCH_HALF_W) <= GOAL_HALF_W + 3,
      };
    };

    // Screen-space teammate picker so tapping directly on a 3D player body targets them accurately
    const findTeammateUnderPointer = (clientX, clientY, eng) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      let bestMate = null;
      let bestScreenDist = 42; // generous touch radius in pixels around 3D torso/label

      Object.values(eng.match.players).forEach((pl) => {
        if (pl.spec.team !== 'lime' || pl.spec.id === eng.match.holderId || pl.spec.role === 'GK') return;
        _projVec.set(pl.x, 1.15, pl.z);
        _projVec.project(camera);
        if (_projVec.z > 1 || _projVec.z < -1) return;
        const sx = (_projVec.x * 0.5 + 0.5) * rect.width;
        const sy = (-_projVec.y * 0.5 + 0.5) * rect.height;
        const sd = Math.hypot(sx - px, sy - py);
        if (sd < bestScreenDist) {
          bestScreenDist = sd;
          bestMate = pl;
        }
      });
      return bestMate;
    };

    const computeSwipeBulge = (startX, startZ, endX, endZ, points) => {
      const dx = endX - startX;
      const dz = endZ - startZ;
      const len = Math.hypot(dx, dz) || 1;
      const nx = -dz / len;
      const nz = dx / len;
      let maxAbs = 0;
      let signedBulge = 0;
      for (const pt of points) {
        const d = (pt.x - startX) * nx + (pt.z - startZ) * nz;
        if (Math.abs(d) > maxAbs) {
          maxAbs = Math.abs(d);
          signedBulge = d;
        }
      }
      return maxAbs > 0.65 ? THREE.MathUtils.clamp(signedBulge * 2.0, -14, 14) : 0;
    };

    const updateAimVisual = (points) => {
      const eng = engineRef.current;
      if (!points.length || !eng.match.holderId) {
        aimLine.visible = false;
        aimTargetRing.visible = false;
        return;
      }
      const startX = eng.match.ball.x;
      const startZ = eng.match.ball.z;
      const end = points[points.length - 1];
      const dist = Math.hypot(end.x - startX, end.z - startZ) || 1;

      const bulgeMeters = computeSwipeBulge(startX, startZ, end.x, end.z, points);
      const { ctrlX, ctrlZ } = computeBezierControlPoint(startX, startZ, end.x, end.z, bulgeMeters);

      const attr = aimLine.geometry.getAttribute('position');
      const isGoalShot =
        Boolean(end.isGoalHit) ||
        (end.z <= -PITCH_HALF_L + 4.5 && Math.abs(end.x) <= GOAL_HALF_W + 3.4);
      const endY = isGoalShot ? THREE.MathUtils.clamp(end.shotY || 1.35, 0.35, GOAL_HEIGHT - 0.18) : BALL_RADIUS;
      const peakH = computeKickPeakHeight(dist, isGoalShot, endY);

      for (let i = 0; i < 25; i += 1) {
        const t = i / 24;
        const mt = 1 - t;
        const px = mt * mt * startX + 2 * mt * t * ctrlX + t * t * end.x;
        const pz = mt * mt * startZ + 2 * mt * t * ctrlZ + t * t * end.z;
        const baseLineY = BALL_RADIUS + (endY - BALL_RADIUS) * t;
        const py = baseLineY + Math.sin(t * Math.PI) * peakH;
        attr.setXYZ(i, px, py, pz);
      }
      attr.needsUpdate = true;
      aimLine.material.color.set(isGoalShot ? '#FACC15' : '#C9F31D');
      aimTargetRing.material.color.set(isGoalShot ? '#FACC15' : '#C9F31D');
      aimLine.visible = true;
      aimTargetRing.rotation.x = isGoalShot ? Math.PI / 2 : 0;
      aimTargetRing.position.set(end.x, isGoalShot ? endY : 0.05, end.z);
      aimTargetRing.visible = true;
    };

    const onPointerDown = (e) => {
      const eng = engineRef.current;
      if (eng.isReplay || eng.match.celebrationTimer > 0) return;

      if (eng.match.possession === 'red') {
        eng.playing = true;
        setIsPlaying(true);
        triggerUserPressTackle(eng.match, eng.rigs);
        return;
      }

      if (eng.match.possession !== 'lime' || !eng.match.holderId) return;
      const pt = getPitchHit(e.clientX, e.clientY);
      if (!pt) return;
      eng.isDraggingAim = true;
      eng.pointerDownClient = { x: e.clientX, y: e.clientY };
      eng.aimPoints = [pt];
      renderer.domElement.setPointerCapture?.(e.pointerId);
      updateAimVisual(eng.aimPoints);
    };

    const onPointerMove = (e) => {
      const eng = engineRef.current;
      if (!eng.isDraggingAim) return;
      const pt = getPitchHit(e.clientX, e.clientY);
      if (!pt) return;
      eng.aimPoints.push(pt);
      if (eng.aimPoints.length > 48) eng.aimPoints.shift();
      updateAimVisual(eng.aimPoints);
    };

    const onPointerUp = (e) => {
      const eng = engineRef.current;
      if (!eng.isDraggingAim) return;
      eng.isDraggingAim = false;
      renderer.domElement.releasePointerCapture?.(e.pointerId);

      const tapDistPx = eng.pointerDownClient
        ? Math.hypot(e.clientX - eng.pointerDownClient.x, e.clientY - eng.pointerDownClient.y)
        : 99;
      const tapPt = getPitchHit(e.clientX, e.clientY);
      const pts = eng.aimPoints;
      eng.aimPoints = [];
      eng.pointerDownClient = null;
      aimLine.visible = false;
      aimTargetRing.visible = false;

      if (!pts.length || eng.match.possession !== 'lime' || !eng.match.holderId) return;

      const isSingleTap = tapDistPx < 10;
      const tappedMate = isSingleTap ? findTeammateUnderPointer(e.clientX, e.clientY, eng) : null;

      let end = isSingleTap && tapPt ? tapPt : pts[pts.length - 1];
      let receiverId = tappedMate ? tappedMate.spec.id : null;

      if (tappedMate) {
        // Lead the tapped teammate slightly forward toward goal in their stride!
        end = {
          x: THREE.MathUtils.clamp(tappedMate.x, -PITCH_HALF_W + 1.5, PITCH_HALF_W - 1.5),
          z: THREE.MathUtils.clamp(tappedMate.z - 1.8, -PITCH_HALF_L + 2, PITCH_HALF_L - 2),
          shotY: 1.35,
          isGoalHit: false,
        };
      }

      const startX = eng.match.ball.x;
      const startZ = eng.match.ball.z;
      const dx = end.x - startX;
      const dz = end.z - startZ;
      const len = Math.hypot(dx, dz);
      if (len < 1.2) return;

      let bulgeMeters = 0;
      if (!isSingleTap) {
        bulgeMeters = computeSwipeBulge(startX, startZ, end.x, end.z, pts);
      } else {
        // Check if an opponent stands on the line between ball & target; bend around their free side!
        const dirX = dx / len;
        const dirZ = dz / len;
        const nx = -dirZ;
        const nz = dirX;
        let closestLaneSide = null;
        let closestPerp = 2.4;
        Object.values(eng.match.players).forEach((opp) => {
          if (opp.spec.team !== 'red' || opp.spec.role === 'GK') return;
          const along = (opp.x - startX) * dirX + (opp.z - startZ) * dirZ;
          if (along <= 0.8 || along >= len - 0.8) return;
          const lat = (opp.x - startX) * nx + (opp.z - startZ) * nz;
          if (Math.abs(lat) < closestPerp) {
            closestPerp = Math.abs(lat);
            closestLaneSide = lat >= 0 ? -1 : 1;
          }
        });
        if (closestLaneSide !== null) {
          bulgeMeters = closestLaneSide * Math.min(5.2, 2.8 + len * 0.14);
        } else if (len > 11) {
          bulgeMeters = end.x < startX ? -1.8 : 1.8;
        }
      }

      const isGoalShot =
        !tappedMate &&
        (Boolean(end.isGoalHit) ||
          (end.z <= -PITCH_HALF_L + 4.5 && Math.abs(end.x) <= GOAL_HALF_W + 3.4));

      if (!isGoalShot && !receiverId) {
        let bestD = 12;
        Object.values(eng.match.players).forEach((pl) => {
          if (pl.spec.team !== 'lime' || pl.spec.id === eng.match.holderId || pl.spec.role === 'GK') return;
          const d = Math.hypot(pl.x - end.x, pl.z - end.z);
          if (d < bestD) {
            bestD = d;
            receiverId = pl.spec.id;
          }
        });
      }

      launchCurvedKick(eng.match, eng.rigs, {
        toX: isGoalShot ? THREE.MathUtils.clamp(end.x, -GOAL_HALF_W + 0.28, GOAL_HALF_W - 0.28) : end.x,
        toZ: isGoalShot ? -PITCH_HALF_L - 0.6 : end.z,
        bulgeMeters,
        isShot: isGoalShot,
        targetShotY: end.shotY || 1.35,
        receiverId,
      });

      const kicker = eng.match.players[eng.match.lastTouchId]?.spec;
      eng.match.events = [
        {
          id: `user-${Date.now()}`,
          minute: `${Math.floor(eng.match.matchClockSec / 60)}'`,
          team: 'lime',
          text: isGoalShot
            ? `CURLED SHOT by #${kicker?.num || '33'} ${kicker?.name || 'Ashito'}!`
            : `#${kicker?.num || '33'} ${kicker?.name || 'Ashito'} passes ${receiverId ? `to #${eng.match.players[receiverId]?.spec.num} ${eng.match.players[receiverId]?.spec.name}` : 'into open space'}.`,
        },
        ...eng.match.events.slice(0, 5),
      ];
      eng.isReplay = false;
      eng.playing = true;
      setIsReplay(false);
      setIsPlaying(true);
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerUp);

    // 5. Render Loop with Software-GL Pacing + Adaptive Performance Watchdog
    let frameId = 0;
    let lastTime = performance.now();
    let hudSyncAccum = 0;
    let replayRecordAccum = 0;
    let slowFrameCount = 0;
    let autoDownscaled = false;
    let disposed = false;

    const afterDraw = (cb) => {
      const gl = renderer.getContext();
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (status === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const elapsedMs = now - lastTime;
      const rawDt = Math.min(0.05, elapsedMs / 1000);
      lastTime = now;
      const elapsed = now / 1000;
      const eng = engineRef.current;
      const m = eng.match;

      // Cross-device thermal/FPS protection: if GPU drops below ~24fps consistently, step down DPR/shadows smoothly!
      if (!hw.isSoftwareGl && !autoDownscaled && elapsedMs > 44) {
        slowFrameCount += 1;
        if (slowFrameCount > 28) {
          autoDownscaled = true;
          renderer.setPixelRatio(1);
          renderer.shadowMap.enabled = false;
          setActiveTierLabel('Auto-Eco');
        }
      } else if (elapsedMs < 28) {
        slowFrameCount = Math.max(0, slowFrameCount - 1);
      }

      if (eng.isReplay && eng.replayBuffer.length > 5) {
        eng.replayAccum += rawDt * 0.62;
        const framePeriod = 1 / 30;
        while (eng.replayAccum >= framePeriod) {
          eng.replayAccum -= framePeriod;
          eng.replayCursor = (eng.replayCursor + 1) % eng.replayBuffer.length;
        }
        const snap = eng.replayBuffer[eng.replayCursor];
        if (snap) {
          ballMesh.position.set(snap.bx, snap.by, snap.bz);
          ballShadow.position.set(snap.bx, 0.02, snap.bz);
          Object.entries(snap.players).forEach(([id, ps]) => {
            const rig = eng.rigs[id];
            if (!rig) return;
            rig.root.position.set(ps.x, 0, ps.z);
            updatePlayerKinematics(rig, rawDt * 0.62, ps.speed, ps.heading, id === snap.holderId, elapsed, false);
          });
        }
      } else {
        const dt = eng.playing && !eng.isDraggingAim && !eng.tacticsOpen ? rawDt : 0;
        if (dt > 0) {
          stepMatchSimulation(m, eng.rigs, dt, { autoPlay: eng.autoPlay });
        }

        ballMesh.position.set(m.ball.x, m.ball.y, m.ball.z);
        ballShadow.position.set(m.ball.x, 0.02, m.ball.z);
        const shadowScale = Math.max(0.45, 1 - (m.ball.y - BALL_RADIUS) * 0.14);
        ballShadow.scale.setScalar(shadowScale);
        ballShadow.material.opacity = Math.max(0.18, 0.74 - (m.ball.y - BALL_RADIUS) * 0.1);

        if (dt > 0) {
          _velVec.set(m.ball.vx, 0, m.ball.vz);
          const groundSpeed = _velVec.length();
          if (groundSpeed > 0.1) {
            _rollAxis.crossVectors(_upVec, _velVec).normalize();
            ballMesh.rotateOnWorldAxis(_rollAxis, (groundSpeed * dt) / BALL_RADIUS);
          }
          if (Math.abs(m.ball.spinY) > 0.05) {
            ballMesh.rotateOnWorldAxis(_upVec, m.ball.spinY * dt * 3.5);
          }
        }

        const isGoalCeleb = m.celebrationTimer > 0;
        const showPassTargets = !eng.autoPlay && m.possession === 'lime' && Boolean(m.holderId) && !isGoalCeleb;
        const secondLastRedZ = showPassTargets ? getSecondLastDefenderZ(m, 'red') : -99;

        Object.values(m.players).forEach((p) => {
          const rig = eng.rigs[p.spec.id];
          if (!rig) return;
          rig.root.position.set(p.x, 0, p.z);
          updatePlayerKinematics(
            rig,
            rawDt,
            dt > 0 ? p.speed : 0,
            p.heading,
            p.spec.id === m.holderId,
            elapsed,
            isGoalCeleb && p.spec.team === m.celebrationTeam
          );

          const optRing = eng.passOptionRings[p.spec.id];
          if (optRing) {
            if (showPassTargets && p.spec.id !== m.holderId) {
              const off = isPlayerOffsideAtKick(p.z, 'lime', secondLastRedZ, m.ball.z);
              optRing.visible = !off;
              optRing.position.set(p.x, 0.03, p.z);
            } else {
              optRing.visible = false;
            }
          }
        });

        if (m.netRippleTimer > 0 && m.netRippleGoal) {
          const netGrp = m.netRippleGoal === 'north' ? stadium.northGoalNet : stadium.southGoalNet;
          netGrp.rotation.x = Math.sin(elapsed * 26) * 0.07 * (m.netRippleTimer / 1.4);
        } else {
          stadium.northGoalNet.rotation.x = 0;
          stadium.southGoalNet.rotation.x = 0;
        }

        if (dt > 0) {
          replayRecordAccum += dt;
          if (replayRecordAccum >= 1 / 30) {
            replayRecordAccum = 0;
            const pSnap = {};
            Object.values(m.players).forEach((p) => {
              pSnap[p.spec.id] = { x: p.x, z: p.z, speed: p.speed, heading: p.heading };
            });
            eng.replayBuffer.push({
              bx: m.ball.x,
              by: m.ball.y,
              bz: m.ball.z,
              holderId: m.holderId,
              players: pSnap,
            });
            if (eng.replayBuffer.length > 180) eng.replayBuffer.shift();
          }
        }
      }

      const goalExcitement = m.celebrationTimer > 0 ? Math.min(1, m.celebrationTimer) : 0;
      stadium.updateStadiumAtmosphere(elapsed, goalExcitement);

      const focusX = ballMesh.position.x;
      const focusZ = ballMesh.position.z;

      if (m.celebrationTimer > 0) {
        const orbitAngle = elapsed * 0.72;
        _camDesiredPos.set(focusX + Math.sin(orbitAngle) * 10.5, 3.2, focusZ + Math.cos(orbitAngle) * 10.5);
        _camDesiredLook.set(focusX, 1.3, focusZ);
      } else if (eng.isReplay) {
        _camDesiredPos.set(focusX + 13, 6.8, focusZ + 17);
        _camDesiredLook.set(focusX, 1.0, focusZ);
      } else if (eng.cameraMode === 'hero') {
        _camDesiredPos.set(
          THREE.MathUtils.clamp(focusX * 0.58, -18, 18),
          11.2,
          THREE.MathUtils.clamp(focusZ + 24, -18, 62)
        );
        _camDesiredLook.set(focusX * 0.25, 1.0, Math.max(-52.5, focusZ - 26));
      } else if (eng.cameraMode === 'touchline') {
        _camDesiredPos.set(-35, 4.8, THREE.MathUtils.clamp(focusZ * 0.68 + 10, -40, 48));
        _camDesiredLook.set(focusX * 0.65, 1.1, focusZ);
      } else if (eng.cameraMode === 'goalcam') {
        _camDesiredPos.set(focusX * 0.25, 7.6, -60);
        _camDesiredLook.set(focusX * 0.5, 0.9, Math.min(20, focusZ + 12));
      } else {
        _camDesiredPos.set(36, 22.5, THREE.MathUtils.clamp(focusZ * 0.44 + 10, -28, 42));
        _camDesiredLook.set(focusX * 0.42, 0.8, focusZ * 0.72);
      }

      const camLambda = 4.8;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, _camDesiredPos.x, camLambda, rawDt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _camDesiredPos.y, camLambda, rawDt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, _camDesiredPos.z, camLambda, rawDt);
      _camCurrentLook.x = THREE.MathUtils.damp(_camCurrentLook.x, _camDesiredLook.x, camLambda + 1.2, rawDt);
      _camCurrentLook.y = THREE.MathUtils.damp(_camCurrentLook.y, _camDesiredLook.y, camLambda + 1.2, rawDt);
      _camCurrentLook.z = THREE.MathUtils.damp(_camCurrentLook.z, _camDesiredLook.z, camLambda + 1.2, rawDt);
      camera.lookAt(_camCurrentLook);

      renderer.render(scene, camera);

      // Update projected overhead nameplates for Esperion XI players without React re-renders
      const vw = container.clientWidth || 960;
      const vh = container.clientHeight || 540;
      Object.entries(labelRefs.current).forEach(([id, el]) => {
        if (!el) return;
        const rig = eng.rigs[id];
        const pObj = m.players[id];
        if (!rig || !pObj) {
          el.style.opacity = '0';
          return;
        }
        _projVec.set(rig.root.position.x, 2.35, rig.root.position.z);
        _projVec.project(camera);
        if (_projVec.z > 1 || _projVec.z < -1) {
          el.style.opacity = '0';
          return;
        }
        const sx = (_projVec.x * 0.5 + 0.5) * vw;
        const sy = (-_projVec.y * 0.5 + 0.5) * vh;
        if (sx < 24 || sx > vw - 24 || sy < 48 || sy > vh - 80) {
          el.style.opacity = '0';
          return;
        }
        const isBallHolder = m.holderId === id;
        const isReceiver = m.receiverTargetId === id && m.isPassInAir;
        const keyRole = pObj.spec.role === 'AFB' || pObj.spec.role === 'AM' || pObj.spec.role === 'ST' || pObj.spec.role === 'RW';
        el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -100%)`;
        el.style.opacity = isBallHolder || isReceiver || keyRole ? '1' : '0.72';
        el.style.borderColor = isBallHolder ? '#C9F31D' : isReceiver ? '#38BDF8' : 'rgba(255,255,255,0.16)';
      });

      hudSyncAccum += rawDt;
      if (hudSyncAccum >= 0.16) {
        hudSyncAccum = 0;
        const mins = Math.floor(m.matchClockSec / 60);
        const secs = Math.floor(m.matchClockSec % 60);
        const clockText = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
        const holderSpec = m.holderId ? m.players[m.holderId]?.spec : null;
        setHudState({
          limeScore: m.limeScore,
          crimsonScore: m.crimsonScore,
          clockText,
          possession: m.possession,
          holderLabel: holderSpec ? `#${holderSpec.num} ${holderSpec.name}` : 'Ball In Flight',
          latestEvent: m.events[0]?.text || '',
          goalFlash: m.celebrationTimer > 0 ? m.celebrationTeam : null,
          stats: {
            lime: { ...m.stats.lime },
            red: { ...m.stats.red },
          },
        });
      }

      if (hw.isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    if (hw.isSoftwareGl) afterDraw(tick);
    else frameId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObs.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointercancel', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      Object.values(rigs).forEach((r) => r.dispose());
      sharedPlayerAssets.dispose();
      stadium.dispose();
      optionRingGeo.dispose();
      optionRingMat.dispose();
      ballTex.dispose();
      ballGeo.dispose();
      ballMat.dispose();
      ballShadowTex.dispose();
      ballShadowGeo.dispose();
      ballShadowMat.dispose();
      aimLineGeo.dispose();
      aimLineMat.dispose();
      aimTargetGeo.dispose();
      aimTargetMat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const syncLimeRigsWithMatch = () => {
    const eng = engineRef.current;
    const scene = eng.sceneRef;
    const assets = eng.sharedAssetsRef;
    if (!scene || !assets) return;

    // Remove & dispose any lime rig/ring no longer on pitch
    Object.keys(eng.rigs).forEach((rid) => {
      if (rid.startsWith('l') && !eng.match.players[rid]) {
        const oldRig = eng.rigs[rid];
        scene.remove(oldRig.root);
        oldRig.dispose();
        delete eng.rigs[rid];
        if (eng.passOptionRings[rid]) {
          scene.remove(eng.passOptionRings[rid]);
          delete eng.passOptionRings[rid];
        }
      }
    });

    // Add newly subbed-in or squad-selected lime rigs cleanly
    Object.values(eng.match.players).forEach((pState) => {
      const { spec } = pState;
      if (spec.team !== 'lime') return;
      if (!eng.rigs[spec.id]) {
        const rig = createPlayerRig3D(spec, assets, eng.isLowPerf);
        rig.root.position.set(pState.x, 0, pState.z);
        rig.root.rotation.y = pState.heading;
        scene.add(rig.root);
        eng.rigs[spec.id] = rig;

        if (spec.role !== 'GK' && eng.optionRingGeoRef && eng.optionRingMatRef) {
          const ring = new THREE.Mesh(eng.optionRingGeoRef, eng.optionRingMatRef);
          ring.position.set(pState.x, 0.03, pState.z);
          ring.visible = false;
          scene.add(ring);
          eng.passOptionRings[spec.id] = ring;
        }
      }
    });

    setActiveLimeLineup(
      Object.values(eng.match.players)
        .filter((p) => p.spec.team === 'lime' && p.spec.role !== 'GK')
        .map((p) => p.spec)
    );
    setActiveFormationId(eng.match.formationId);
    setTacticsRev((r) => r + 1);
  };

  const handleLoadScenario = (id) => {
    setScenarioId(id);
    const eng = engineRef.current;
    eng.isReplay = false;
    eng.playing = true;
    setIsReplay(false);
    const prevLime = eng.match.limeScore;
    const prevCrim = eng.match.crimsonScore;
    const prevPreset = eng.match.squadPresetId;
    const prevForm = eng.match.formationId;
    const nextMatch = createInitialMatchState(id, prevPreset, prevForm);
    nextMatch.limeScore = prevLime;
    nextMatch.crimsonScore = prevCrim;
    eng.match = nextMatch;
    eng.replayBuffer = [];
    syncLimeRigsWithMatch();
    Object.values(nextMatch.players).forEach((p) => {
      const rig = eng.rigs[p.spec.id];
      if (rig) {
        rig.root.position.set(p.x, 0, p.z);
        rig.root.rotation.y = p.heading;
      }
    });
    setIsPlaying(true);
  };

  const handleSelectFormation = (formationId) => {
    const eng = engineRef.current;
    applyFormationToState(eng.match, formationId);
    setActiveFormationId(formationId);
    setTacticsRev((r) => r + 1);
  };

  const handleSelectSquadPreset = (presetId) => {
    const eng = engineRef.current;
    switchSquadPresetInMatch(eng.match, presetId);
    syncLimeRigsWithMatch();
    Object.values(eng.match.players).forEach((p) => {
      const rig = eng.rigs[p.spec.id];
      if (rig) {
        rig.root.position.set(p.x, 0, p.z);
        rig.root.rotation.y = p.heading;
      }
    });
  };

  const handleSubstitutePlayer = (outId, benchId) => {
    const eng = engineRef.current;
    substitutePlayerInMatch(eng.match, outId, benchId);
    syncLimeRigsWithMatch();
  };

  const handleSwapStarters = (idA, idB) => {
    const eng = engineRef.current;
    swapFormationSlots(eng.match, idA, idB);
    setActiveLimeLineup(
      Object.values(eng.match.players)
        .filter((p) => p.spec.team === 'lime' && p.spec.role !== 'GK')
        .map((p) => p.spec)
    );
    setTacticsRev((r) => r + 1);
  };

  const handleMovePlayerAnchor = (playerId, worldX, worldZ) => {
    const eng = engineRef.current;
    updatePlayerCustomAnchor(eng.match, playerId, worldX, worldZ);
    setTacticsRev((r) => r + 1);
  };

  const handleQuickAction = (type) => {
    const eng = engineRef.current;
    eng.isReplay = false;
    eng.playing = true;
    setIsReplay(false);
    setIsPlaying(true);
    if (type === 'pass') triggerUserPass(eng.match, eng.rigs, 'pass');
    else if (type === 'through') triggerUserPass(eng.match, eng.rigs, 'through');
    else if (type === 'shoot') triggerUserShoot(eng.match, eng.rigs);
    else if (type === 'tackle') triggerUserPressTackle(eng.match, eng.rigs);
  };

  const cycleQuality = () => {
    const next = QUALITY_MODES[(QUALITY_MODES.indexOf(qualityMode) + 1) % QUALITY_MODES.length];
    setQualityMode(next);
  };

  return (
    <div className="relative rounded-3xl overflow-hidden border border-white/[0.14] bg-[#060A12] shadow-[0_28px_80px_rgba(0,0,0,0.72)]">
      {/* Isolated 3D WebGL Stadium Viewport */}
      <div
        ref={mountRef}
        className="w-full h-[500px] sm:h-[580px] lg:h-[640px] cursor-crosshair select-none"
        aria-label="Interactive 3D Football Stadium Game"
      />

      {/* Crisp Floating 3D Projected Player Nameplates (updates cleanly on Substitutions!) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-[5]">
        {activeLimeLineup.map((p) => (
          <div
            key={p.id}
            ref={(el) => {
              labelRefs.current[p.id] = el;
            }}
            style={{ opacity: 0, willChange: 'transform, opacity' }}
            className="absolute top-0 left-0 px-2 py-0.5 rounded bg-[#070B14]/85 border text-[10px] font-mono font-bold text-[#F8FAFC] whitespace-nowrap"
          >
            <span className="text-[#C9F31D] mr-1">#{p.num}</span>
            {p.name}
          </div>
        ))}
      </div>

      {contextLost && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#070B14] text-center p-6">
          <p className="text-sm font-mono text-[#D1D5E2]">
            Restoring 3D Stadium WebGL context...
          </p>
        </div>
      )}

      {/* Top Broadcast Scoreboard + Live League Standings */}
      <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-start justify-between gap-2 z-10">
        <div className="pointer-events-auto flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-3 px-4 py-2 rounded-xl bg-[#070B14]/90 border border-white/[0.14] text-xs font-mono">
            <span className="font-bold text-[#C9F31D]">ESPERION XI</span>
            <span className="font-display font-extrabold text-base text-white tabular-nums">
              {hudState.limeScore} — {hudState.crimsonScore}
            </span>
            <span className="font-bold text-[#FB7185]">CRIMSON XI</span>
            <span className="text-white/25" aria-hidden="true">|</span>
            <span className="text-[#E2E8F0] tabular-nums font-bold">{hudState.clockText}</span>
            <span className="hidden md:inline text-white/25" aria-hidden="true">·</span>
            <span className="hidden md:inline text-[#38BDF8]">{hudState.holderLabel}</span>
          </div>

          {/* Live Youth Premier Standings & Keeper Saves Strip */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-3.5 py-1 rounded-lg bg-[#070B14]/82 border border-white/[0.1] text-[10px] font-mono text-[#CBD0DE] tabular-nums">
            <span className="text-[#C9F31D]">
              #1 ESP {hudState.limeScore > hudState.crimsonScore ? '45' : hudState.limeScore === hudState.crimsonScore ? '43' : '42'}pts · Sh {hudState.stats.lime.shots} · Sv {hudState.stats.lime.saves}
            </span>
            <span className="text-white/20">|</span>
            <span className="text-[#FB7185]">
              #2 CRM {hudState.crimsonScore > hudState.limeScore ? '45' : hudState.crimsonScore === hudState.limeScore ? '43' : '42'}pts · Sh {hudState.stats.red.shots} · Sv {hudState.stats.red.saves}
            </span>
          </div>
        </div>

        {/* Scenario Selector */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#070B14]/90 border border-white/[0.14] text-[11px] font-mono">
          {MATCH_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => handleLoadScenario(sc.id)}
              className={`px-2.5 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                scenarioId === sc.id
                  ? 'bg-[#C9F31D] text-[#090A0F] font-bold'
                  : 'text-[#B8BDCC] hover:text-white'
              }`}
            >
              {sc.label}
            </button>
          ))}
        </div>
      </div>

      {/* Goal Celebration Overlay */}
      {hudState.goalFlash && (
        <div className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 z-10">
          <div
            className={`px-6 py-2.5 rounded-xl font-display font-extrabold text-lg sm:text-2xl tracking-tight shadow-2xl ${
              hudState.goalFlash === 'lime'
                ? 'bg-[#C9F31D] text-[#090A0F]'
                : 'bg-[#FB7185] text-[#090A0F]'
            }`}
          >
            {hudState.goalFlash === 'lime' ? 'GOAL · ESPERION XI!' : 'GOAL · CRIMSON XI!'}
          </div>
        </div>
      )}

      {/* Collapsible Unified Bottom Game Dock */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 w-[96%] max-w-[1000px] flex flex-col items-center z-10">
        <button
          type="button"
          onClick={() => setHudCollapsed((c) => !c)}
          className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-t-lg bg-[#070B14]/90 border border-b-0 border-white/[0.14] text-[11px] font-mono text-[#CBD0DE] hover:text-white"
        >
          {hudCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              <span>Show Match Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {!hudCollapsed && (
          <div className="pointer-events-auto w-full rounded-2xl bg-[#070B14]/92 border border-white/[0.14] p-2.5 sm:px-4 sm:py-3 space-y-2 shadow-2xl">
            {/* Live Commentary & Touch Control Prompt */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono border-b border-white/[0.08] pb-2">
              <span className="text-[#F5F5EC] truncate max-w-full sm:max-w-[60%]">
                {isReplay ? 'Instant Replay (0.6x Slow Motion)' : hudState.latestEvent}
              </span>
              <span className="text-[#C9F31D] hidden sm:inline">
                {autoPlay
                  ? 'Auto-Play Active · Watching AI Tactics'
                  : 'Touch Mode · Tap teammate/goal or swipe to curve'}
              </span>
            </div>

            {/* Playable Actions + Auto-Play Toggle + Cameras + Device Performance Tier */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsReplay(false);
                    setIsPlaying((p) => !p);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C9F31D] text-[#090A0F] text-xs font-mono font-bold hover:brightness-105 whitespace-nowrap shrink-0"
                >
                  {isPlaying && !isReplay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying && !isReplay ? 'Pause' : 'Resume'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsReplay(false);
                    setIsPlaying(true);
                    setAutoPlay((a) => !a);
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-mono transition-colors whitespace-nowrap shrink-0 ${
                    autoPlay
                      ? 'bg-[#38BDF8] text-[#090A0F] border-[#38BDF8] font-bold'
                      : 'bg-[#111827] border-white/[0.14] text-[#CBD0DE] hover:text-white'
                  }`}
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span>{autoPlay ? 'Auto-Play: On' : 'Auto-Play: Off'}</span>
                </button>

                {hudState.possession === 'lime' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => handleQuickAction('pass')}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#111827] border border-white/[0.14] text-xs font-mono text-[#E2E8F0] hover:border-[#38BDF8] whitespace-nowrap shrink-0"
                    >
                      <Zap className="w-3.5 h-3.5 text-[#38BDF8]" />
                      <span>Pass</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickAction('through')}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#111827] border border-white/[0.14] text-xs font-mono text-[#E2E8F0] hover:border-[#C9F31D] whitespace-nowrap shrink-0"
                    >
                      <span>Through</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickAction('shoot')}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#111827] border border-[#FACC15]/40 text-xs font-mono text-[#FACC15] hover:bg-[#FACC15]/10 whitespace-nowrap shrink-0"
                    >
                      <Target className="w-3.5 h-3.5" />
                      <span>Shoot</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleQuickAction('tackle')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FB7185] text-[#090A0F] text-xs font-mono font-bold hover:brightness-105 whitespace-nowrap shrink-0"
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>Press &amp; Tackle</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setIsReplay((r) => !r)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-mono transition-colors whitespace-nowrap shrink-0 ${
                    isReplay
                      ? 'bg-[#A78BFA] text-[#090A0F] border-[#A78BFA] font-bold'
                      : 'bg-[#111827] border-white/[0.14] text-[#CBD0DE] hover:text-white'
                  }`}
                >
                  <Film className="w-3.5 h-3.5" />
                  <span>{isReplay ? 'Exit Replay' : 'Replay'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setTacticsOpen(true)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#111827] border border-[#C9F31D]/45 text-xs font-mono font-bold text-[#C9F31D] hover:bg-[#C9F31D]/10 whitespace-nowrap shrink-0"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Squad &amp; {activeFormationId}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleLoadScenario(scenarioId)}
                  aria-label="Reset Match"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#111827] border border-white/[0.14] text-xs font-mono text-[#CBD0DE] hover:text-white whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {/* Adaptive Quality Tier Toggle */}
                <button
                  type="button"
                  onClick={cycleQuality}
                  title="Switch graphics performance tier for your device"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0B101B] border border-white/[0.12] text-[11px] font-mono text-[#94A3B8] hover:text-white whitespace-nowrap shrink-0"
                >
                  <Gauge className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>{qualityMode.toUpperCase()} ({activeTierLabel})</span>
                </button>

                {/* Camera Angle Switcher */}
                <div className="flex items-center gap-1 bg-[#0B101B] p-0.5 rounded-lg border border-white/[0.1] text-[11px] font-mono">
                  <Camera className="w-3.5 h-3.5 text-[#94A3B8] mx-1.5 hidden sm:inline" />
                  {CAMERAS.map((cam) => (
                    <button
                      key={cam.id}
                      type="button"
                      onClick={() => setCameraMode(cam.id)}
                      className={`px-2 py-1 rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        cameraMode === cam.id
                          ? 'bg-[#38BDF8] text-[#090A0F] font-bold'
                          : 'text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      {cam.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Live Squad, Formation Editor & Bench Substitutions Modal */}
      <TacticsSquadModal
        isOpen={tacticsOpen}
        onClose={() => setTacticsOpen(false)}
        matchState={engineRef.current.match}
        onSelectFormation={handleSelectFormation}
        onSelectSquadPreset={handleSelectSquadPreset}
        onSubstitutePlayer={handleSubstitutePlayer}
        onSwapStarters={handleSwapStarters}
        onMovePlayerAnchor={handleMovePlayerAnchor}
      />
    </div>
  );
}
