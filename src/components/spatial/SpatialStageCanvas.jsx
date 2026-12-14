import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// Pre-allocated zero-GC math helpers
const _camTargetPos = new THREE.Vector3();
const _camTargetLook = new THREE.Vector3();
const _currentLook = new THREE.Vector3(0, 0, -2);
const _bgTarget = new THREE.Color(0x07080d);
const _fogTarget = new THREE.Color(0x07080d);
const _keyColorTarget = new THREE.Color(0xfff8eb);
const _rimColorTarget = new THREE.Color(0xc9f31d);
const _tmpVecA = new THREE.Vector3();
const _tmpVecB = new THREE.Vector3();
const _tmpColor = new THREE.Color();
const _dummy = new THREE.Object3D();

const COLOR_OBSIDIAN = new THREE.Color(0x07080d);
const COLOR_ASPHALT = new THREE.Color(0x05070e);
const COLOR_ALABASTER = new THREE.Color(0xf4f3ea);
const COLOR_SLATE = new THREE.Color(0x090c14);
const COLOR_PITCH = new THREE.Color(0x06130e);

const COLOR_LIME = new THREE.Color(0xc9f31d);
const COLOR_SOS_RED = new THREE.Color(0xf43f5e);
const COLOR_OLIVE = new THREE.Color(0x4a600d);
const COLOR_CYAN = new THREE.Color(0x38bdf8);
const COLOR_AMBER = new THREE.Color(0xfbbf24);

function createAsphaltGridTexture(maxAnisotropy) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#05070d';
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = 'rgba(245, 245, 236, 0.055)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 512; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(201, 243, 29, 0.22)';
    ctx.lineWidth = 1.8;
    for (let i = 0; i <= 512; i += 256) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(22, 24);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createTowerFacadeTexture(maxAnisotropy) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0c101a';
    ctx.fillRect(0, 0, 256, 512);

    for (let y = 12; y < 500; y += 16) {
      for (let x = 14; x < 242; x += 22) {
        const seed = Math.abs(Math.sin(x * 12.9898 + y * 78.233));
        if (seed > 0.66) {
          ctx.fillStyle = seed > 0.94 ? 'rgba(201, 243, 29, 0.72)' : 'rgba(218, 232, 255, 0.34)';
          ctx.fillRect(x, y, 12, 7);
        } else {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
          ctx.fillRect(x, y, 12, 7);
        }
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createPitchTexture(maxAnisotropy) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Mowed deep stadium turf bands
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#091b14' : '#0b2118';
      ctx.fillRect(i * 64, 0, 64, 640);
    }
    ctx.strokeStyle = 'rgba(201, 243, 29, 0.36)';
    ctx.lineWidth = 3;
    ctx.strokeRect(44, 44, 936, 552);
    // Halfway line
    ctx.beginPath();
    ctx.moveTo(512, 44);
    ctx.lineTo(512, 596);
    ctx.stroke();
    // Center circle
    ctx.beginPath();
    ctx.arc(512, 320, 92, 0, Math.PI * 2);
    ctx.stroke();
    // Penalty boxes
    ctx.strokeRect(44, 152, 150, 336);
    ctx.strokeRect(830, 152, 150, 336);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function buildCompositeCab(accentHex = 0xc9f31d) {
  const cab = new THREE.Group();

  const shape = new THREE.Shape();
  shape.moveTo(-0.56, 0.14);
  shape.lineTo(0.58, 0.14);
  shape.lineTo(0.62, 0.3);
  shape.lineTo(0.34, 0.48);
  shape.lineTo(-0.26, 0.49);
  shape.lineTo(-0.58, 0.32);
  shape.closePath();

  const bodyGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.72,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.04,
    bevelThickness: 0.04,
  });
  bodyGeo.center();
  bodyGeo.rotateY(Math.PI / 2);

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: 0x1b202e,
    metalness: 0.85,
    roughness: 0.2,
    clearcoat: 0.95,
    clearcoatRoughness: 0.08,
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  bodyMesh.position.y = 0.26;
  cab.add(bodyMesh);

  const canopyGeo = new THREE.BoxGeometry(0.6, 0.18, 0.62);
  const canopyMat = new THREE.MeshPhysicalMaterial({
    color: 0x090d16,
    metalness: 0.18,
    roughness: 0.06,
    clearcoat: 1.0,
  });
  const canopy = new THREE.Mesh(canopyGeo, canopyMat);
  canopy.position.set(0, 0.44, -0.02);
  cab.add(canopy);

  const beaconGeo = new THREE.BoxGeometry(0.36, 0.055, 0.14);
  const beaconMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 1.75,
    roughness: 0.2,
    metalness: 0.1,
  });
  const beacon = new THREE.Mesh(beaconGeo, beaconMat);
  beacon.position.set(0, 0.56, 0.04);
  cab.add(beacon);

  const headGeo = new THREE.BoxGeometry(0.62, 0.05, 0.05);
  const headMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xfef9c3,
    emissiveIntensity: 2.2,
  });
  const headlights = new THREE.Mesh(headGeo, headMat);
  headlights.position.set(0, 0.24, 0.62);
  cab.add(headlights);

  const tailMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    emissive: 0xf43f5e,
    emissiveIntensity: 1.9,
  });
  const taillights = new THREE.Mesh(headGeo, tailMat);
  taillights.position.set(0, 0.26, -0.62);
  cab.add(taillights);

  const wheelGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.1, 14);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelMat = new THREE.MeshStandardMaterial({
    color: 0x090a0f,
    roughness: 0.72,
    metalness: 0.2,
  });
  const offsets = [
    [-0.38, 0.12, 0.38],
    [0.38, 0.12, 0.38],
    [-0.38, 0.12, -0.38],
    [0.38, 0.12, -0.38],
  ];
  for (const [wx, wy, wz] of offsets) {
    const w = new THREE.Mesh(wheelGeo, wheelMat);
    w.position.set(wx, wy, wz);
    cab.add(w);
  }

  const shadowGeo = new THREE.PlaneGeometry(1.3, 1.8);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = new THREE.MeshBasicMaterial({
    color: 0x000000,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
  });
  const shadow = new THREE.Mesh(shadowGeo, shadowMat);
  shadow.position.y = 0.028;
  cab.add(shadow);

  cab.scale.setScalar(1.38);

  return { cab, beaconMat };
}

export default function SpatialStageCanvas({
  chapterTimelineRef,
  overtureStateRef,
  swipeStateRef,
  urbanStateRef,
  archStateRef,
}) {
  const mountRef = useRef(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param) || '');
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setFallbackMode(true);
      return undefined;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));

    const initW = Math.max(container.clientWidth, 320);
    const initH = Math.max(container.clientHeight, 320);
    renderer.setSize(initW, initH);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = COLOR_OBSIDIAN.clone();
    scene.fog = new THREE.FogExp2(0x07080d, 0.0175);

    const camera = new THREE.PerspectiveCamera(42, initW / initH, 0.1, 220);
    camera.position.set(0, 0.25, 7.6);
    camera.lookAt(0, 0, 0);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    const hemiLight = new THREE.HemisphereLight(0xf5f5ec, 0x090a0f, 0.72);
    const keyLight = new THREE.DirectionalLight(0xfff8eb, 2.2);
    keyLight.position.set(8, 12, 10);
    const rimLight = new THREE.PointLight(0xc9f31d, 8.5, 48, 1.45);
    rimLight.position.set(-4.5, 2.2, 2.0);
    scene.add(hemiLight, keyLight, rimLight);

    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy() || 4, 8);
    const disposables = [];

    // =========================================================================
    // WORLD 1 (z = 0): OVERTURE GYROSCOPE & CAMERA-FACING HORIZON SHADER
    // =========================================================================
    const horizonShaderMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uFade: { value: 1 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uFade;
        varying vec2 vUv;
        void main() {
          vec2 p = vUv - 0.5;
          float r = length(p * vec2(1.3, 1.1));
          float wave = sin(p.x * 5.2 + uTime * 0.42) * cos(p.y * 4.1 - uTime * 0.32);
          float band = smoothstep(0.46, 0.04, r + wave * 0.035);
          vec3 limeGlow = vec3(0.788, 0.953, 0.114);
          vec3 col = limeGlow * (0.16 * band);
          gl_FragColor = vec4(col, band * 0.85 * uFade);
        }
      `,
      transparent: true,
      depthWrite: false,
    });
    const horizonGeo = new THREE.PlaneGeometry(46, 36);
    const horizonMesh = new THREE.Mesh(horizonGeo, horizonShaderMat);
    horizonMesh.position.set(0.8, 0, -10.5);
    scene.add(horizonMesh);
    disposables.push(horizonGeo, horizonShaderMat);

    const overtureGroup = new THREE.Group();
    overtureGroup.position.set(1.85, 0, 0);
    scene.add(overtureGroup);

    const crystalGeo = new THREE.OctahedronGeometry(1.75, 0);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xe3fa92,
      metalness: 0.08,
      roughness: 0.09,
      transmission: isSoftwareGl ? 0 : 0.86,
      transparent: true,
      opacity: isSoftwareGl ? 0.36 : 0.95,
      ior: 1.54,
      thickness: 1.7,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });
    const outerCrystal = new THREE.Mesh(crystalGeo, crystalMat);
    outerCrystal.scale.set(0.84, 1.26, 0.84);
    overtureGroup.add(outerCrystal);

    const coreGeo = new THREE.OctahedronGeometry(0.62, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x161923,
      metalness: 0.94,
      roughness: 0.16,
    });
    const coreCrystal = new THREE.Mesh(coreGeo, coreMat);
    coreCrystal.scale.set(0.85, 1.25, 0.85);
    overtureGroup.add(coreCrystal);

    const edgesGeo = new THREE.EdgesGeometry(crystalGeo);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0xc9f31d,
      transparent: true,
      opacity: 0.5,
    });
    const cageLines = new THREE.LineSegments(edgesGeo, edgesMat);
    cageLines.scale.set(0.92, 1.36, 0.92);
    overtureGroup.add(cageLines);

    const ringGeoA = new THREE.TorusGeometry(2.35, 0.018, 12, 84);
    const ringGeoB = new THREE.TorusGeometry(2.75, 0.014, 12, 84);
    const ringMatTitanium = new THREE.MeshStandardMaterial({
      color: 0x9ba3b6,
      metalness: 0.9,
      roughness: 0.22,
    });
    const ringMatLime = new THREE.MeshStandardMaterial({
      color: 0xc9f31d,
      emissive: 0xc9f31d,
      emissiveIntensity: 0.65,
      metalness: 0.3,
      roughness: 0.4,
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMatTitanium);
    ringA.rotation.set(0.72, 0.32, 0);
    const ringB = new THREE.Mesh(ringGeoB, ringMatLime);
    ringB.rotation.set(-0.55, 0.85, 0.25);
    overtureGroup.add(ringA, ringB);

    disposables.push(
      crystalGeo,
      crystalMat,
      coreGeo,
      coreMat,
      edgesGeo,
      edgesMat,
      ringGeoA,
      ringGeoB,
      ringMatTitanium,
      ringMatLime
    );

    // =========================================================================
    // WORLD 2 (z = -110): SWIPERIDE 3D NIGHT METROPOLIS & HIGHWAY
    // =========================================================================
    const swipeGroup = new THREE.Group();
    swipeGroup.position.set(0, -1.9, -110);
    scene.add(swipeGroup);

    const asphaltTex = createAsphaltGridTexture(maxAnisotropy);
    const groundGeo = new THREE.PlaneGeometry(220, 260);
    groundGeo.rotateX(-Math.PI / 2);
    const groundMat = new THREE.MeshStandardMaterial({
      map: asphaltTex,
      roughness: 0.32,
      metalness: 0.35,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    });
    const groundMesh = new THREE.Mesh(groundGeo, groundMat);
    groundMesh.position.z = 10; // Spans z=-220 to z=+20 in world space!
    swipeGroup.add(groundMesh);
    disposables.push(asphaltTex, groundGeo, groundMat);

    const facadeTex = createTowerFacadeTexture(maxAnisotropy);
    const towerGeo = new THREE.BoxGeometry(1, 1, 1);
    const towerMat = new THREE.MeshStandardMaterial({
      map: facadeTex,
      emissiveMap: facadeTex,
      emissive: 0xffffff,
      emissiveIntensity: 0.85,
      roughness: 0.45,
      metalness: 0.55,
    });
    const towerCoords = [];
    for (let z = -48; z <= 48; z += 4.8) {
      for (let tier = 0; tier < 3; tier++) {
        const xL = -10.8 - tier * 5.4 - ((Math.abs(z * 7 + tier) % 3) * 0.9);
        const hL = 6.0 + ((Math.abs(Math.sin(z * 0.45 + tier * 1.7)) * 16.0) | 0);
        towerCoords.push({ x: xL, z: z + (tier % 2) * 1.4, w: 2.8, h: hL, d: 3.0 });

        const xR = 10.8 + tier * 5.4 + ((Math.abs(z * 5 + tier) % 3) * 0.9);
        const hR = 5.6 + ((Math.abs(Math.cos(z * 0.38 + tier * 1.3)) * 16.5) | 0);
        towerCoords.push({ x: xR, z: z - (tier % 2) * 1.4, w: 2.8, h: hR, d: 3.0 });
      }
    }
    const towerInst = new THREE.InstancedMesh(towerGeo, towerMat, towerCoords.length);
    towerCoords.forEach((tc, i) => {
      _dummy.position.set(tc.x, tc.h * 0.5, tc.z);
      _dummy.scale.set(tc.w, tc.h, tc.d);
      _dummy.rotation.set(0, 0, 0);
      _dummy.updateMatrix();
      towerInst.setMatrixAt(i, _dummy.matrix);
      const shade = 0.55 + (i % 4) * 0.14;
      _tmpColor.setRGB(shade, shade * 1.05, shade * 1.2);
      towerInst.setColorAt(i, _tmpColor);
    });
    towerInst.instanceMatrix.needsUpdate = true;
    if (towerInst.instanceColor) towerInst.instanceColor.needsUpdate = true;
    towerInst.computeBoundingSphere();
    swipeGroup.add(towerInst);
    disposables.push(facadeTex, towerGeo, towerMat);

    const curveQuick = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.0, 0.1, 30),
      new THREE.Vector3(-2.4, 0.1, 10),
      new THREE.Vector3(0.5, 0.1, -4),
      new THREE.Vector3(2.8, 0.1, -18),
      new THREE.Vector3(4.2, 0.1, -38),
    ]);
    const curveSwipe = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-5.6, 0.12, 30),
      new THREE.Vector3(-5.8, 0.12, 8),
      new THREE.Vector3(0.0, 0.12, -5),
      new THREE.Vector3(5.2, 0.12, -19),
      new THREE.Vector3(3.0, 0.12, -38),
    ]);
    const curveSmart = new THREE.CatmullRomCurve3([
      new THREE.Vector3(4.6, 0.11, 30),
      new THREE.Vector3(2.2, 0.11, 12),
      new THREE.Vector3(-3.0, 0.11, -2),
      new THREE.Vector3(-1.2, 0.11, -18),
      new THREE.Vector3(4.2, 0.11, -38),
    ]);

    const makeRouteTube = (curve, hex, radius) => {
      const geo = new THREE.TubeGeometry(curve, 72, radius, 8, false);
      const mat = new THREE.MeshStandardMaterial({
        color: hex,
        emissive: hex,
        emissiveIntensity: 1.0,
        roughness: 0.25,
        metalness: 0.2,
        transparent: true,
        opacity: 0.88,
      });
      const mesh = new THREE.Mesh(geo, mat);
      swipeGroup.add(mesh);
      disposables.push(geo, mat);
      return { mesh, mat, curve };
    };

    const routeQuick = makeRouteTube(curveQuick, 0x38bdf8, 0.085);
    const routeSwipe = makeRouteTube(curveSwipe, 0xc9f31d, 0.115);
    const routeSmart = makeRouteTube(curveSmart, 0x94a3b8, 0.085);

    const cab1 = buildCompositeCab(0xc9f31d);
    const cab2 = buildCompositeCab(0x38bdf8);
    const cab3 = buildCompositeCab(0xf5f5ec);
    swipeGroup.add(cab1.cab, cab2.cab, cab3.cab);
    const vehicles = [
      { ...cab1, curve: curveSwipe, offset: 0.28, speed: 0.085 },
      { ...cab2, curve: curveQuick, offset: 0.56, speed: 0.098 },
      { ...cab3, curve: curveSmart, offset: 0.78, speed: 0.074 },
    ];

    const buildBeacon = (x, z, colorHex) => {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      const pillarGeo = new THREE.CylinderGeometry(0.1, 0.2, 5.2, 12);
      const pillarMat = new THREE.MeshStandardMaterial({
        color: colorHex,
        emissive: colorHex,
        emissiveIntensity: 1.35,
        transparent: true,
        opacity: 0.65,
      });
      const pillar = new THREE.Mesh(pillarGeo, pillarMat);
      pillar.position.y = 2.6;
      const ringGeo = new THREE.RingGeometry(1.1, 1.45, 36);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.y = 0.055;
      g.add(pillar, ring);
      swipeGroup.add(g);
      disposables.push(pillarGeo, pillarMat, ringGeo, ringMat);
      return { g, pillarMat, ringMat, ring };
    };
    buildBeacon(-4.8, 16.0, 0xf5f5ec);
    const destBeacon = buildBeacon(3.2, -22.0, 0xc9f31d);

    // =========================================================================
    // WORLD 3 (z = -240): URBANSERVE ARCHITECTURAL ATRIUM & PORTAL MONOLITHS
    // =========================================================================
    const urbanGroup = new THREE.Group();
    urbanGroup.position.set(0, -1.6, -240);
    scene.add(urbanGroup);

    const floorPlaneGeo = new THREE.PlaneGeometry(320, 320);
    floorPlaneGeo.rotateX(-Math.PI / 2);
    const floorPlaneMat = new THREE.MeshStandardMaterial({
      color: 0xf4f3ea,
      roughness: 0.9,
      metalness: 0.02,
    });
    const urbanFloor = new THREE.Mesh(floorPlaneGeo, floorPlaneMat);
    urbanFloor.position.y = -2.2;
    urbanGroup.add(urbanFloor);
    disposables.push(floorPlaneGeo, floorPlaneMat);

    // 3 Stepped Architectural Portal Terraces (Customer / Provider / Admin)
    const portalPillars = [];
    const portalXOffsets = [-5.2, 0, 5.2];
    const portalGeo = new THREE.BoxGeometry(3.4, 7.6, 1.6);
    const capGeo = new THREE.BoxGeometry(3.9, 0.35, 2.0);

    portalXOffsets.forEach((px, idx) => {
      const pGroup = new THREE.Group();
      pGroup.position.set(px, 1.6, -idx * 2.4);

      const stoneMat = new THREE.MeshStandardMaterial({
        color: idx === 0 ? 0xdeddd2 : 0xd3d1c4,
        roughness: 0.72,
        metalness: 0.06,
      });
      const column = new THREE.Mesh(portalGeo, stoneMat);
      const capMat = new THREE.MeshStandardMaterial({
        color: 0x4a600d,
        roughness: 0.35,
        metalness: 0.25,
      });
      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.y = 3.95;

      const archFrame = new THREE.LineSegments(
        new THREE.EdgesGeometry(portalGeo),
        new THREE.LineBasicMaterial({ color: 0x4a600d, transparent: true, opacity: 0.45 })
      );

      pGroup.add(column, cap, archFrame);
      urbanGroup.add(pGroup);
      portalPillars.push({ group: pGroup, stoneMat, capMat, baseZ: -idx * 2.4 });
      disposables.push(stoneMat, capMat);
    });
    disposables.push(portalGeo, capGeo);

    // =========================================================================
    // WORLD 4 (z = -370): EXPLODED 7-LAYER SYSTEMS ARCHITECTURE STACK
    // =========================================================================
    const archGroup = new THREE.Group();
    archGroup.position.set(2.4, 0, -370);
    scene.add(archGroup);

    const layerPlates = [];
    const plateGeo = new THREE.BoxGeometry(5.6, 0.24, 3.6);
    const plateEdgesGeo = new THREE.EdgesGeometry(plateGeo);

    for (let i = 0; i < 7; i++) {
      const plateMat = new THREE.MeshPhysicalMaterial({
        color: i === 0 ? 0xc9f31d : 0x182032,
        metalness: 0.35,
        roughness: 0.22,
        transparent: true,
        opacity: 0.82,
        clearcoat: 0.85,
      });
      const plateMesh = new THREE.Mesh(plateGeo, plateMat);
      const edgeMat = new THREE.LineBasicMaterial({
        color: i % 2 === 0 ? 0xc9f31d : 0x38bdf8,
        transparent: true,
        opacity: 0.65,
      });
      const edges = new THREE.LineSegments(plateEdgesGeo, edgeMat);
      plateMesh.add(edges);
      const baseY = (3 - i) * 0.72;
      plateMesh.position.y = baseY;
      archGroup.add(plateMesh);
      layerPlates.push({ mesh: plateMesh, mat: plateMat, edgeMat, baseY });
      disposables.push(plateMat, edgeMat);
    }
    disposables.push(plateGeo, plateEdgesGeo);

    // Vertical Optical Data Conduits + Animated Packets (InstancedMesh)
    const conduitCurveA = new THREE.LineCurve3(
      new THREE.Vector3(-1.4, -3.2, 0.8),
      new THREE.Vector3(-1.4, 3.2, 0.8)
    );
    const conduitCurveB = new THREE.LineCurve3(
      new THREE.Vector3(1.4, -3.2, -0.8),
      new THREE.Vector3(1.4, 3.2, -0.8)
    );
    const conduitMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.45,
    });
    const conduitA = new THREE.Mesh(new THREE.TubeGeometry(conduitCurveA, 12, 0.035, 8, false), conduitMat);
    const conduitB = new THREE.Mesh(new THREE.TubeGeometry(conduitCurveB, 12, 0.035, 8, false), conduitMat);
    archGroup.add(conduitA, conduitB);

    const packetGeo = new THREE.SphereGeometry(0.14, 12, 12);
    const packetMat = new THREE.MeshBasicMaterial({ color: 0xc9f31d });
    const packetCount = 12;
    const packetInst = new THREE.InstancedMesh(packetGeo, packetMat, packetCount);
    archGroup.add(packetInst);
    disposables.push(conduitMat, packetGeo, packetMat);

    // =========================================================================
    // WORLD 5 (z = -500): ARCHIVE & TACTICAL FLOODLIGHT PITCH
    // =========================================================================
    const pitchGroup = new THREE.Group();
    pitchGroup.position.set(0, -1.6, -500);
    scene.add(pitchGroup);

    const pitchTex = createPitchTexture(maxAnisotropy);
    const pitchPlaneGeo = new THREE.PlaneGeometry(24, 15);
    pitchPlaneGeo.rotateX(-Math.PI / 2);
    const pitchPlaneMat = new THREE.MeshStandardMaterial({
      map: pitchTex,
      roughness: 0.72,
      metalness: 0.08,
    });
    const pitchMesh = new THREE.Mesh(pitchPlaneGeo, pitchPlaneMat);
    pitchGroup.add(pitchMesh);

    const passCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-7.5, 0.15, 3.2),
      new THREE.Vector3(-2.5, 1.4, 0.2),
      new THREE.Vector3(2.8, 0.9, -2.5),
      new THREE.Vector3(8.0, 0.2, -0.8),
    ]);
    const passTubeGeo = new THREE.TubeGeometry(passCurve, 48, 0.06, 8, false);
    const passTubeMat = new THREE.MeshStandardMaterial({
      color: 0xc9f31d,
      emissive: 0xc9f31d,
      emissiveIntensity: 1.2,
    });
    const passTube = new THREE.Mesh(passTubeGeo, passTubeMat);
    pitchGroup.add(passTube);
    disposables.push(pitchTex, pitchPlaneGeo, pitchPlaneMat, passTubeGeo, passTubeMat);

    // =========================================================================
    // WORLD 6 (z = -620): COLOPHON EQUILIBRIUM PRISM
    // =========================================================================
    const colophonGroup = new THREE.Group();
    colophonGroup.position.set(-3.2, 0.15, -622);
    scene.add(colophonGroup);

    const endCrystal = new THREE.Mesh(crystalGeo, crystalMat);
    endCrystal.scale.set(0.62, 0.96, 0.62);
    const endRingGeo = new THREE.TorusGeometry(1.55, 0.015, 12, 72);
    const endRing = new THREE.Mesh(endRingGeo, ringMatLime);
    endRing.rotation.set(0.6, 0.4, 0);
    colophonGroup.add(endCrystal, endRing);
    disposables.push(endRingGeo);

    // =========================================================================
    // PERSISTENT 3D CORRIDOR STARFIELD (Parallax flight particles z = +14 -> -638)
    // =========================================================================
    const dustCount = 340;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const i3 = i * 3;
      const angle = (i * 2.39996) % (Math.PI * 2);
      const radius = 5.5 + (i % 13) * 1.15;
      dustPositions[i3] = Math.cos(angle) * radius;
      dustPositions[i3 + 1] = Math.sin(angle) * radius * 0.68;
      dustPositions[i3 + 2] = 14 - (i / dustCount) * 655;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xc9f31d,
      size: 0.13,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });
    const dustField = new THREE.Points(dustGeo, dustMat);
    scene.add(dustField);
    disposables.push(dustGeo, dustMat);

    // =========================================================================
    // INPUT, RESIZE, SOFTWARE-WEBGL PACING & LOOP
    // =========================================================================
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e) => {
      pointer.x = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointer.y = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let contextLost = false;
    const onContextLost = (e) => {
      e.preventDefault();
      contextLost = true;
      setFallbackMode(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 280);
      const h = Math.max(container.clientHeight, 280);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb) {
      const gl = renderer.getContext();
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 75);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const st = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (st === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 75);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function update(dt, elapsed) {
      const tl = chapterTimelineRef?.current ?? 0;
      const overtureState = overtureStateRef?.current || {
        spinSpeed: 1,
        palette: 'lime',
      };
      const swipeState = swipeStateRef?.current || {
        matchMode: 'swipe',
        rideStage: 1,
        sosActive: false,
      };
      const urbanState = urbanStateRef?.current || { activeRoleIdx: 0 };
      const archState = archStateRef?.current || { activeLayerIdx: 0, scenarioIdx: 0 };
      const isMobile = window.innerWidth < 768;

      // 1. Overture Gyroscope Sculpture + Camera-Aligned Horizon Shader
      const overtureT = THREE.MathUtils.clamp(tl, 0, 1);
      overtureGroup.visible = tl < 1.05;
      horizonMesh.visible = tl < 1.02;
      horizonShaderMat.uniforms.uTime.value = prefersReduced ? 0 : elapsed;
      horizonShaderMat.uniforms.uFade.value = Math.max(0, 1 - overtureT * 1.35);

      const paletteTarget =
        overtureState.palette === 'cyan'
          ? COLOR_CYAN
          : overtureState.palette === 'amber'
          ? COLOR_AMBER
          : COLOR_LIME;
      ringMatLime.color.lerp(paletteTarget, Math.min(1, dt * 6));
      ringMatLime.emissive.lerp(paletteTarget, Math.min(1, dt * 6));
      edgesMat.color.lerp(paletteTarget, Math.min(1, dt * 6));
      dustMat.color.lerp(paletteTarget, Math.min(1, dt * 5));

      const spinMult = Math.max(0.25, overtureState.spinSpeed || 1);
      const rotBase = prefersReduced ? 0.45 : elapsed * 0.21 * spinMult;
      overtureGroup.position.x = isMobile ? 0.15 : 1.9 - overtureT * 1.4;
      overtureGroup.position.y = isMobile ? -0.35 : 0;
      overtureGroup.scale.setScalar(isMobile ? 0.72 : 1.0);
      overtureGroup.rotation.y = THREE.MathUtils.damp(
        overtureGroup.rotation.y,
        rotBase + pointer.x * 0.34,
        4.0,
        dt
      );
      overtureGroup.rotation.x = THREE.MathUtils.damp(
        overtureGroup.rotation.x,
        0.14 + pointer.y * 0.22 + overtureT * 0.5,
        4.0,
        dt
      );
      coreCrystal.rotation.y = prefersReduced ? 0 : -elapsed * 0.32 * spinMult;
      ringA.rotation.z = prefersReduced ? 0.2 : elapsed * 0.28 * spinMult;
      ringB.rotation.z = prefersReduced ? -0.3 : -elapsed * 0.2 * spinMult;
      ringA.scale.setScalar(1 + overtureT * 1.75);
      ringB.scale.setScalar(1 + overtureT * 2.25);

      // 2. Clean World Visibility Culling (prevents chapter bleed at transition edges)
      swipeGroup.visible = tl > 0.25 && tl < 1.98;
      urbanGroup.visible = tl >= 1.88 && tl < 2.98;
      archGroup.visible = tl >= 2.88 && tl < 3.98;
      pitchGroup.visible = tl >= 3.88 && tl < 4.98;
      colophonGroup.visible = tl >= 4.88;

      // 3. Per-Chapter Camera Choreography
      if (tl <= 1.0) {
        const t = THREE.MathUtils.smoothstep(tl, 0, 1);
        _camTargetPos.set(
          pointer.x * 0.45,
          THREE.MathUtils.lerp(0.2, 4.4, t) - pointer.y * 0.3,
          THREE.MathUtils.lerp(7.6, -88.0, t)
        );
        _camTargetLook.set(
          0,
          THREE.MathUtils.lerp(0, -0.6, t),
          THREE.MathUtils.lerp(-2.0, -112.0, t)
        );
        _bgTarget.copy(COLOR_OBSIDIAN).lerp(COLOR_ASPHALT, t);
        _rimColorTarget.copy(COLOR_LIME);
        _keyColorTarget.setHex(0xfff8eb);
      } else if (tl <= 2.0) {
        const localT = tl - 1.0;
        const stageBias = (swipeState.rideStage - 1) / 3;
        const chaseYaw = Math.sin((localT * 0.8 + stageBias * 0.5) * Math.PI) * (isMobile ? 2.2 : 4.2);
        const chaseHeight = swipeState.rideStage === 3 ? 2.8 : swipeState.rideStage === 4 ? 5.6 : 4.2;
        const chaseZ = THREE.MathUtils.lerp(-88.0, -120.0, Math.min(1, localT * 0.72 + stageBias * 0.28));

        _camTargetPos.set(
          chaseYaw + pointer.x * 0.8,
          chaseHeight - localT * 0.5 - pointer.y * 0.35,
          chaseZ
        );
        _camTargetLook.set(-chaseYaw * 0.3, -0.8, chaseZ - 22.0);

        const exitBlend = THREE.MathUtils.smoothstep(localT, 0.85, 1.0);
        _bgTarget.copy(COLOR_ASPHALT).lerp(COLOR_ALABASTER, exitBlend);
        _rimColorTarget.copy(swipeState.sosActive ? COLOR_SOS_RED : COLOR_LIME);
        _keyColorTarget.setHex(swipeState.sosActive ? 0xffd2d9 : 0xdfe9ff);
      } else if (tl <= 3.0) {
        const localT = tl - 2.0;
        _camTargetPos.set(
          pointer.x * 0.9 - 1.5,
          2.6 - pointer.y * 0.35,
          THREE.MathUtils.lerp(-222.0, -244.0, localT)
        );
        _camTargetLook.set(0.5, 0.4, -242.0);
        const exitBlend = THREE.MathUtils.smoothstep(localT, 0.85, 1.0);
        _bgTarget.copy(COLOR_ALABASTER).lerp(COLOR_SLATE, exitBlend);
        _rimColorTarget.copy(COLOR_OLIVE);
        _keyColorTarget.setHex(0xfffcf2);
      } else if (tl <= 4.0) {
        const localT = tl - 3.0;
        _camTargetPos.set(
          -1.8 + pointer.x * 0.9,
          1.4 - localT * 0.6 - pointer.y * 0.35,
          THREE.MathUtils.lerp(-354.0, -372.0, localT)
        );
        _camTargetLook.set(2.2, 0.0, -370.0);
        const exitBlend = THREE.MathUtils.smoothstep(localT, 0.85, 1.0);
        _bgTarget.copy(COLOR_SLATE).lerp(COLOR_PITCH, exitBlend);
        _rimColorTarget.copy(COLOR_CYAN);
        _keyColorTarget.setHex(0xdcebff);
      } else if (tl <= 5.0) {
        const localT = tl - 4.0;
        _camTargetPos.set(
          pointer.x * 1.1,
          5.8 - localT * 1.4 - pointer.y * 0.35,
          THREE.MathUtils.lerp(-478.0, -504.0, localT)
        );
        _camTargetLook.set(0, -1.2, -502.0);
        const exitBlend = THREE.MathUtils.smoothstep(localT, 0.85, 1.0);
        _bgTarget.copy(COLOR_PITCH).lerp(COLOR_OBSIDIAN, exitBlend);
        _rimColorTarget.copy(COLOR_LIME);
        _keyColorTarget.setHex(0xebfff3);
      } else {
        _camTargetPos.set(pointer.x * 0.6, 0.4 - pointer.y * 0.3, -610.0);
        _camTargetLook.set(-1.5, 0.1, -620.0);
        _bgTarget.copy(COLOR_OBSIDIAN);
        _rimColorTarget.copy(paletteTarget);
        _keyColorTarget.setHex(0xfff8eb);
      }

      // Snap Z only on instant large hops across multiple wings; glide cleanly between neighboring exhibits
      if (Math.abs(camera.position.z - _camTargetPos.z) > 155) {
        camera.position.copy(_camTargetPos);
        _currentLook.copy(_camTargetLook);
        scene.background.copy(_bgTarget);
      } else {
        const dampLambda = isSoftwareGl ? 9.5 : 6.2;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _camTargetPos.x, dampLambda, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _camTargetPos.y, dampLambda, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _camTargetPos.z, dampLambda, dt);

        _currentLook.x = THREE.MathUtils.damp(_currentLook.x, _camTargetLook.x, dampLambda, dt);
        _currentLook.y = THREE.MathUtils.damp(_currentLook.y, _camTargetLook.y, dampLambda, dt);
        _currentLook.z = THREE.MathUtils.damp(_currentLook.z, _camTargetLook.z, dampLambda, dt);
      }
      camera.lookAt(_currentLook);

      scene.background.lerp(_bgTarget, Math.min(1, dt * 6));
      _fogTarget.copy(scene.background);
      scene.fog.color.copy(_fogTarget);
      rimLight.color.lerp(_rimColorTarget, Math.min(1, dt * 6));
      keyLight.color.lerp(_keyColorTarget, Math.min(1, dt * 6));
      rimLight.position.set(camera.position.x - 4, camera.position.y + 1.5, camera.position.z - 8);

      // 4. World-Specific Interactive & Continuous Animations
      if (swipeGroup.visible) {
        const activeMode = swipeState.matchMode || 'swipe';
        const setRouteEmphasis = (route, isSelected) => {
          const col = swipeState.sosActive && isSelected ? COLOR_SOS_RED : isSelected ? COLOR_LIME : COLOR_SLATE;
          route.mat.color.lerp(col, Math.min(1, dt * 7));
          route.mat.emissive.lerp(
            isSelected ? (swipeState.sosActive ? COLOR_SOS_RED : COLOR_LIME) : COLOR_CYAN,
            Math.min(1, dt * 7)
          );
          route.mat.emissiveIntensity = isSelected ? 1.55 : 0.35;
          route.mat.opacity = isSelected ? 0.96 : 0.42;
        };
        setRouteEmphasis(routeQuick, activeMode === 'quick');
        setRouteEmphasis(routeSwipe, activeMode === 'swipe');
        setRouteEmphasis(routeSmart, activeMode === 'smart');

        const beaconCol = swipeState.sosActive ? COLOR_SOS_RED : COLOR_LIME;
        destBeacon.pillarMat.color.lerp(beaconCol, Math.min(1, dt * 7));
        destBeacon.pillarMat.emissive.lerp(beaconCol, Math.min(1, dt * 7));
        destBeacon.ringMat.color.lerp(beaconCol, Math.min(1, dt * 7));
        if (!prefersReduced) {
          const pulse = 1 + ((elapsed * (swipeState.sosActive ? 1.8 : 0.85)) % 1) * 0.95;
          destBeacon.ring.scale.setScalar(pulse);
          destBeacon.ringMat.opacity = Math.max(0.08, 0.85 - (pulse - 1) * 0.72);
        }

        const speedBoost = swipeState.rideStage === 3 ? 1.45 : swipeState.sosActive ? 1.65 : 1.0;
        vehicles.forEach((v, idx) => {
          const tParam = prefersReduced
            ? v.offset
            : (v.offset + elapsed * v.speed * speedBoost) % 1;
          v.curve.getPointAt(tParam, _tmpVecA);
          v.curve.getTangentAt(tParam, _tmpVecB);
          v.cab.position.copy(_tmpVecA);
          _tmpVecB.add(_tmpVecA);
          v.cab.lookAt(_tmpVecB);
          v.beaconMat.emissiveIntensity = swipeState.sosActive && idx === 0 ? 2.5 : 1.5;
        });
      }

      if (urbanGroup.visible) {
        const activeR = urbanState.activeRoleIdx ?? 0;
        portalPillars.forEach((p, idx) => {
          const targetY = idx === activeR ? 2.35 : 1.45;
          p.group.position.y = THREE.MathUtils.damp(p.group.position.y, targetY, 5, dt);
          p.group.rotation.y = THREE.MathUtils.damp(
            p.group.rotation.y,
            idx === activeR ? pointer.x * 0.2 : 0,
            4,
            dt
          );
        });
      }

      if (archGroup.visible) {
        const explodeFactor = 1.0 + THREE.MathUtils.clamp((tl - 2.8) * 0.65, 0, 0.85);
        const selIdx = archState.activeLayerIdx ?? 0;
        archGroup.rotation.y = (prefersReduced ? 0.4 : elapsed * 0.14) + pointer.x * 0.25;
        layerPlates.forEach((pl, i) => {
          const targetY = (3 - i) * 0.72 * explodeFactor;
          pl.mesh.position.y = THREE.MathUtils.damp(pl.mesh.position.y, targetY, 6, dt);
          const isSel = i === selIdx;
          pl.mesh.scale.setScalar(THREE.MathUtils.damp(pl.mesh.scale.x, isSel ? 1.12 : 1.0, 6, dt));
          pl.edgeMat.opacity = isSel ? 0.98 : 0.42;
        });

        for (let i = 0; i < packetCount; i++) {
          const phase = ((prefersReduced ? 0.2 : elapsed * 0.35) + i / packetCount) % 1;
          const onB = i % 2 === 1;
          _dummy.position.set(
            onB ? 1.4 : -1.4,
            onB ? THREE.MathUtils.lerp(-3.2, 3.2, phase) : THREE.MathUtils.lerp(3.2, -3.2, phase),
            onB ? -0.8 : 0.8
          );
          _dummy.scale.setScalar(1);
          _dummy.updateMatrix();
          packetInst.setMatrixAt(i, _dummy.matrix);
        }
        packetInst.instanceMatrix.needsUpdate = true;
      }

      if (pitchGroup.visible) {
        pitchGroup.rotation.y = THREE.MathUtils.damp(
          pitchGroup.rotation.y,
          pointer.x * 0.16 + (prefersReduced ? 0 : Math.sin(elapsed * 0.25) * 0.08),
          4,
          dt
        );
      }

      if (colophonGroup.visible) {
        endCrystal.rotation.y = prefersReduced ? 0.5 : elapsed * 0.22;
        endRing.rotation.z = prefersReduced ? 0.2 : -elapsed * 0.2;
      }
    }

    function tick() {
      if (disposed) return;
      if (document.hidden || contextLost) {
        frameId = window.setTimeout(tick, 200);
        return;
      }
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      update(dt, elapsed);
      renderer.render(scene, camera);

      if (prefersReduced) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    update(0.016, 0);
    renderer.render(scene, camera);
    if (!prefersReduced) {
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);

      disposables.forEach((item) => item?.dispose?.());
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose?.();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose?.());
          else obj.material.dispose?.();
        }
      });
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [chapterTimelineRef, overtureStateRef, swipeStateRef, urbanStateRef, archStateRef]);

  if (fallbackMode) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[#07080D]"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 70% 55% at 68% 36%, rgba(201, 243, 29, 0.12), transparent 65%)',
        }}
      />
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none"
    />
  );
}
