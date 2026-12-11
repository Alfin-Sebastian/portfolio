import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const _dummy = new THREE.Object3D();
const _targetColor = new THREE.Color();

function createRadialGlowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    6,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, 'rgba(201, 243, 29, 0.34)');
  grad.addColorStop(0.45, 'rgba(74, 96, 13, 0.12)');
  grad.addColorStop(1, 'rgba(201, 243, 29, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRoundedSlabGeometry(width, depth, height, radius = 0.16) {
  const hw = width / 2;
  const hd = depth / 2;
  const r = Math.min(radius, hw * 0.4, hd * 0.4);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hd);
  shape.lineTo(hw - r, -hd);
  shape.quadraticCurveTo(hw, -hd, hw, -hd + r);
  shape.lineTo(hw, hd - r);
  shape.quadraticCurveTo(hw, hd, hw - r, hd);
  shape.lineTo(-hw + r, hd);
  shape.quadraticCurveTo(-hw, hd, -hw, hd - r);
  shape.lineTo(-hw, -hd + r);
  shape.quadraticCurveTo(-hw, -hd, -hw + r, -hd);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.035,
    bevelSegments: 2,
  });
  geo.rotateX(Math.PI / 2);
  geo.center();
  return geo;
}

function createRibbonCurveGeometry(scaleX = 1.9, scaleY = 0.72, twist = 0) {
  const pts = [];
  const segs = 36;
  for (let i = 0; i <= segs; i++) {
    const t = (i / segs) * Math.PI * 2;
    const x = Math.cos(t) * scaleX;
    const y = Math.sin(t * 2 + twist) * scaleY;
    const z = Math.sin(t) * scaleX;
    pts.push(new THREE.Vector3(x, y, z));
  }
  const curve = new THREE.CatmullRomCurve3(pts, true);
  return new THREE.TubeGeometry(curve, 96, 0.022, 10, true);
}

export default function Hero3DCanvas({ activeMode = 'swiperide' }) {
  const mountRef = useRef(null);
  const modeRef = useRef(activeMode);

  useEffect(() => {
    modeRef.current = activeMode;
  }, [activeMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
        alpha: true,
        premultipliedAlpha: true,
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x000000, 0);

    const initW = Math.max(container.clientWidth, 320);
    const initH = Math.max(container.clientHeight, 320);
    renderer.setSize(initW, initH);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, initW / initH, 0.1, 100);
    camera.position.set(0, 1.05, 5.75);
    camera.lookAt(0, 0.05, 0);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x151722, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff6e8, 2.4);
    keyLight.position.set(4.8, 6.8, 5.4);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xc9f31d, 4.0, 16, 1.8);
    rimLight.position.set(-3.2, 2.0, -2.5);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x94a3b8, 0.85);
    fillLight.position.set(-4, -2, 3);
    scene.add(fillLight);

    // Ground glow & architectural compass ring
    const glowTex = createRadialGlowTexture();
    const groundMat = new THREE.MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
    const groundGeo = new THREE.PlaneGeometry(5.8, 5.8);
    const groundMesh = new THREE.Mesh(groundGeo, groundMat);
    groundMesh.rotation.x = -Math.PI / 2;
    groundMesh.position.y = -1.72;
    groundMesh.renderOrder = 1;
    scene.add(groundMesh);

    const floorRingGeo = new THREE.RingGeometry(1.92, 1.95, 72);
    const floorRingMat = new THREE.MeshBasicMaterial({
      color: 0x4a600d,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35,
    });
    const floorRing = new THREE.Mesh(floorRingGeo, floorRingMat);
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.y = -1.7;
    scene.add(floorRing);

    const rootGroup = new THREE.Group();
    rootGroup.position.y = 0.14;
    scene.add(rootGroup);

    // Materials
    const darkTitaniumMat = new THREE.MeshStandardMaterial({
      color: 0x161a24,
      metalness: 0.9,
      roughness: 0.22,
    });
    const matteGraphiteMat = new THREE.MeshStandardMaterial({
      color: 0x11131a,
      metalness: 0.42,
      roughness: 0.56,
    });
    const limeEmissiveMat = new THREE.MeshStandardMaterial({
      color: 0xc9f31d,
      emissive: 0x9ec90e,
      emissiveIntensity: 0.36,
      metalness: 0.25,
      roughness: 0.2,
    });
    const oliveWireMat = new THREE.MeshBasicMaterial({
      color: 0x4a600d,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    });
    const ribbonAccentMat = new THREE.MeshStandardMaterial({
      color: 0xc9f31d,
      emissive: 0x7ca608,
      emissiveIntensity: 0.25,
      metalness: 0.45,
      roughness: 0.25,
    });
    const crystalCoreMat = new THREE.MeshPhysicalMaterial({
      color: 0xe3fb7a,
      metalness: 0.08,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.82,
      transparent: true,
      opacity: isSoftwareGl ? 0.68 : 1,
      ior: 1.52,
      thickness: 1.1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });

    // Core sub-assembly
    const coreGroup = new THREE.Group();
    rootGroup.add(coreGroup);

    const innerOctGeo = new THREE.OctahedronGeometry(0.72, 0);
    const innerOct = new THREE.Mesh(innerOctGeo, crystalCoreMat);
    innerOct.castShadow = !isSoftwareGl;
    coreGroup.add(innerOct);

    const cageGeo = new THREE.IcosahedronGeometry(0.9, 0);
    const cageMesh = new THREE.Mesh(cageGeo, oliveWireMat);
    coreGroup.add(cageMesh);

    const coreBeaconGeo = new THREE.OctahedronGeometry(0.28, 1);
    const coreBeacon = new THREE.Mesh(coreBeaconGeo, limeEmissiveMat);
    coreGroup.add(coreBeacon);

    // Gyroscopic Outer & Inner Rings
    const outerRingGroup = new THREE.Group();
    const outerRingGeo = new THREE.TorusGeometry(1.72, 0.048, 20, 96);
    const outerRing = new THREE.Mesh(outerRingGeo, darkTitaniumMat);
    outerRingGroup.add(outerRing);

    const accentArcGeo = new THREE.TorusGeometry(1.72, 0.064, 16, 48, Math.PI * 0.62);
    const accentArc = new THREE.Mesh(accentArcGeo, limeEmissiveMat);
    outerRingGroup.add(accentArc);
    rootGroup.add(outerRingGroup);

    const midRingGroup = new THREE.Group();
    const midRingGeo = new THREE.TorusGeometry(1.32, 0.032, 16, 84);
    const midRing = new THREE.Mesh(midRingGeo, limeEmissiveMat);
    midRingGroup.add(midRing);

    const pinGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.15, 12);
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      const pin = new THREE.Mesh(pinGeo, darkTitaniumMat);
      pin.position.set(Math.cos(angle) * 1.32, Math.sin(angle) * 1.32, 0);
      pin.rotation.z = angle;
      midRingGroup.add(pin);
    }
    rootGroup.add(midRingGroup);

    // Sweeping Spline Orbital Ribbons
    const ribbonGeoA = createRibbonCurveGeometry(1.92, 0.65, 0);
    const ribbonMeshA = new THREE.Mesh(ribbonGeoA, ribbonAccentMat);
    rootGroup.add(ribbonMeshA);

    const ribbonGeoB = createRibbonCurveGeometry(1.54, 0.52, Math.PI * 0.5);
    const ribbonMeshB = new THREE.Mesh(ribbonGeoB, darkTitaniumMat);
    rootGroup.add(ribbonMeshB);

    // 3 Architectural Slabs
    const slabs = [];
    const slabConfigs = [
      { w: 1.92, d: 1.92, h: 0.11, mat: matteGraphiteMat },
      { w: 1.56, d: 1.56, h: 0.1, mat: darkTitaniumMat },
      { w: 1.22, d: 1.22, h: 0.09, mat: matteGraphiteMat },
    ];
    const slabGeos = [];
    const rimGeoList = [];
    const rimMats = [];
    slabConfigs.forEach((cfg, idx) => {
      const slabGroup = new THREE.Group();
      const slabGeo = createRoundedSlabGeometry(cfg.w, cfg.d, cfg.h, 0.14);
      slabGeos.push(slabGeo);
      const mesh = new THREE.Mesh(slabGeo, cfg.mat);
      mesh.receiveShadow = !isSoftwareGl;
      slabGroup.add(mesh);

      const rimGeo = new THREE.EdgesGeometry(slabGeo);
      rimGeoList.push(rimGeo);
      const rimMat = new THREE.LineBasicMaterial({
        color: idx === 1 ? 0xc9f31d : 0x4a600d,
        transparent: true,
        opacity: idx === 1 ? 0.9 : 0.65,
      });
      rimMats.push(rimMat);
      const rimLine = new THREE.LineSegments(rimGeo, rimMat);
      slabGroup.add(rimLine);
      rootGroup.add(slabGroup);
      slabs.push(slabGroup);
    });

    // Instanced Orbiting Nodes
    const NODE_COUNT = 26;
    const nodeGeo = new THREE.SphereGeometry(0.052, 12, 12);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xc9f31d,
      emissiveIntensity: 0.3,
      roughness: 0.25,
      metalness: 0.7,
    });
    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, NODE_COUNT);
    instancedNodes.frustumCulled = false;

    const applyThemePalette = () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      oliveWireMat.color.setHex(isDark ? 0xc9f31d : 0x4a600d);
      oliveWireMat.opacity = isDark ? 0.42 : 0.55;
      floorRingMat.color.setHex(isDark ? 0xc9f31d : 0x4a600d);
      floorRingMat.opacity = isDark ? 0.28 : 0.35;
      for (let i = 0; i < NODE_COUNT; i++) {
        _targetColor.set(i % 3 === 0 ? 0xc9f31d : isDark ? 0xf5f5ec : 0x161922);
        instancedNodes.setColorAt(i, _targetColor);
      }
      if (instancedNodes.instanceColor) instancedNodes.instanceColor.needsUpdate = true;
    };

    applyThemePalette();
    rootGroup.add(instancedNodes);

    const themeObserver = new MutationObserver(applyThemePalette);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const dragState = {
      isDown: false,
      lastX: 0,
      lastY: 0,
      rotY: -0.35,
      rotX: 0.16,
      targetRotY: -0.35,
      targetRotX: 0.16,
      hoverX: 0,
      hoverY: 0,
    };

    const canvasEl = renderer.domElement;
    const onPointerDown = (e) => {
      dragState.isDown = true;
      dragState.lastX = e.clientX;
      dragState.lastY = e.clientY;
      canvasEl.style.cursor = 'grabbing';
    };
    const onPointerMove = (e) => {
      const rect = canvasEl.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        dragState.hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        dragState.hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      }
      if (!dragState.isDown) return;
      const dx = e.clientX - dragState.lastX;
      const dy = e.clientY - dragState.lastY;
      dragState.lastX = e.clientX;
      dragState.lastY = e.clientY;
      dragState.targetRotY += dx * 0.0085;
      dragState.targetRotX = THREE.MathUtils.clamp(
        dragState.targetRotX + dy * 0.006,
        -0.75,
        0.75
      );
    };
    const onPointerUp = () => {
      dragState.isDown = false;
      canvasEl.style.cursor = 'grab';
    };

    let contextLost = false;
    const onContextLost = (e) => {
      e.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
    };

    canvasEl.style.cursor = 'grab';
    canvasEl.addEventListener('pointerdown', onPointerDown);
    canvasEl.addEventListener('webglcontextlost', onContextLost);
    canvasEl.addEventListener('webglcontextrestored', onContextRestored);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 320);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb) {
      const gl = renderer.getContext();
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function updateScene(dt, elapsed) {
      const mode = modeRef.current;

      if (!dragState.isDown && !prefersReduced) {
        dragState.targetRotY += dt * 0.24;
      }

      const dampFactor = prefersReduced ? 1 : dt;
      dragState.rotY = THREE.MathUtils.damp(
        dragState.rotY,
        dragState.targetRotY + dragState.hoverX * 0.18,
        5,
        dampFactor
      );
      dragState.rotX = THREE.MathUtils.damp(
        dragState.rotX,
        dragState.targetRotX + dragState.hoverY * 0.14,
        5,
        dampFactor
      );

      rootGroup.rotation.y = dragState.rotY;
      rootGroup.rotation.x = dragState.rotX;

      const isUrbanServe = mode === 'urbanserve';
      const isAiCore = mode === 'ai-workflow';

      const targetCoreScale = isUrbanServe ? 0.56 : isAiCore ? 1.14 : 0.94;
      const s = THREE.MathUtils.damp(coreGroup.scale.x, targetCoreScale, 4.5, dampFactor);
      coreGroup.scale.setScalar(s);

      if (!prefersReduced) {
        coreGroup.rotation.y = elapsed * (isAiCore ? 0.95 : 0.55);
        coreGroup.rotation.z = Math.sin(elapsed * 0.7) * 0.16;
        coreGroup.position.y = Math.sin(elapsed * 1.4) * 0.08 + (isUrbanServe ? 0.92 : 0);
      } else {
        coreGroup.position.y = isUrbanServe ? 0.92 : 0;
      }

      const outerTiltX = isUrbanServe ? Math.PI * 0.48 : isAiCore ? 0.62 : 1.05;
      const outerTiltZ = isUrbanServe ? 0 : isAiCore ? -0.45 : 0.35;
      outerRingGroup.rotation.x = THREE.MathUtils.damp(
        outerRingGroup.rotation.x,
        outerTiltX,
        4.2,
        dampFactor
      );
      outerRingGroup.rotation.z = THREE.MathUtils.damp(
        outerRingGroup.rotation.z,
        outerTiltZ,
        4.2,
        dampFactor
      );
      if (!prefersReduced) {
        outerRingGroup.rotation.y = elapsed * (isAiCore ? 0.6 : 0.32);
      }

      const midTiltX = isUrbanServe ? Math.PI * 0.5 : isAiCore ? -0.78 : -0.72;
      midRingGroup.rotation.x = THREE.MathUtils.damp(
        midRingGroup.rotation.x,
        midTiltX,
        4.2,
        dampFactor
      );
      if (!prefersReduced) {
        midRingGroup.rotation.y = -elapsed * (isAiCore ? 0.85 : 0.48);
        midRingGroup.rotation.z = elapsed * 0.22;
      }

      const targetRibbonScale = isUrbanServe ? 0.72 : isAiCore ? 1.06 : 0.96;
      const rScale = THREE.MathUtils.damp(ribbonMeshA.scale.x, targetRibbonScale, 4.5, dampFactor);
      ribbonMeshA.scale.setScalar(rScale);
      ribbonMeshB.scale.setScalar(rScale * 0.92);
      if (!prefersReduced) {
        ribbonMeshA.rotation.y = elapsed * 0.38;
        ribbonMeshA.rotation.x = Math.sin(elapsed * 0.4) * 0.25;
        ribbonMeshB.rotation.y = -elapsed * 0.46;
        ribbonMeshB.rotation.z = Math.cos(elapsed * 0.35) * 0.3;
      }

      slabs.forEach((slab, idx) => {
        const targetY = isUrbanServe
          ? -0.78 + idx * 0.52 + (prefersReduced ? 0 : Math.sin(elapsed * 1.5 + idx) * 0.04)
          : isAiCore
          ? -1.28 - idx * 0.05
          : -1.16 + idx * 0.12;
        const targetScale = isUrbanServe ? 1.02 : isAiCore ? 0.34 : 0.62;
        const targetRotY = isUrbanServe
          ? Math.PI * 0.25 + (prefersReduced ? 0 : Math.sin(elapsed * 0.5 + idx) * 0.06)
          : Math.PI * 0.25 + idx * 0.35;

        slab.position.y = THREE.MathUtils.damp(slab.position.y, targetY, 4.8, dampFactor);
        slab.rotation.y = THREE.MathUtils.damp(slab.rotation.y, targetRotY, 4.2, dampFactor);
        const sc = THREE.MathUtils.damp(slab.scale.x, targetScale, 4.8, dampFactor);
        slab.scale.setScalar(sc);
      });

      const orbitRadius = isUrbanServe ? 1.88 : isAiCore ? 1.52 : 2.08;
      for (let i = 0; i < NODE_COUNT; i++) {
        const speed = isAiCore ? 0.82 : 0.44;
        const t = (i / NODE_COUNT) * Math.PI * 2 + (prefersReduced ? 0 : elapsed * speed);
        const tier = i % 3;
        const r = orbitRadius - tier * 0.22;
        const yOff =
          tier === 0
            ? Math.sin(t * 2) * 0.38
            : tier === 1
            ? Math.cos(t * 2) * 0.46
            : Math.sin(t + 1.2) * 0.56;

        _dummy.position.set(
          Math.cos(t) * r,
          yOff + (isUrbanServe ? (tier - 1) * 0.45 : 0),
          Math.sin(t) * r
        );
        const pulseScale = i % 4 === 0 ? 1.32 : 0.8;
        _dummy.scale.setScalar(pulseScale);
        _dummy.updateMatrix();
        instancedNodes.setMatrixAt(i, _dummy.matrix);
      }
      instancedNodes.instanceMatrix.needsUpdate = true;
    }

    function tick() {
      if (disposed) return;
      if (document.hidden || contextLost) {
        frameId = window.setTimeout(tick, 180);
        return;
      }

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      updateScene(dt, elapsed);
      renderer.render(scene, camera);

      if (prefersReduced) {
        return;
      }
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    updateScene(0.016, 0);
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
      themeObserver.disconnect();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      canvasEl.removeEventListener('pointerdown', onPointerDown);
      canvasEl.removeEventListener('webglcontextlost', onContextLost);
      canvasEl.removeEventListener('webglcontextrestored', onContextRestored);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);

      innerOctGeo.dispose();
      cageGeo.dispose();
      coreBeaconGeo.dispose();
      outerRingGeo.dispose();
      accentArcGeo.dispose();
      midRingGeo.dispose();
      pinGeo.dispose();
      ribbonGeoA.dispose();
      ribbonGeoB.dispose();
      nodeGeo.dispose();
      groundGeo.dispose();
      floorRingGeo.dispose();
      slabGeos.forEach((g) => g.dispose());
      rimGeoList.forEach((g) => g.dispose());
      rimMats.forEach((m) => m.dispose());

      darkTitaniumMat.dispose();
      matteGraphiteMat.dispose();
      limeEmissiveMat.dispose();
      oliveWireMat.dispose();
      ribbonAccentMat.dispose();
      crystalCoreMat.dispose();
      nodeMat.dispose();
      groundMat.dispose();
      floorRingMat.dispose();
      glowTex.dispose();
      envTarget.dispose();

      renderer.dispose();
      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, []);

  return <div ref={mountRef} className="w-full h-full touch-pan-y select-none" />;
}
