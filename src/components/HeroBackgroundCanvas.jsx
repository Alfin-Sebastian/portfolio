import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

export default function HeroBackgroundCanvas() {
  const mountRef = useRef(null);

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
        powerPreference: 'low-power',
        alpha: true,
        premultipliedAlpha: true,
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);

    const initW = Math.max(container.clientWidth, 320);
    const initH = Math.max(container.clientHeight, 320);
    renderer.setSize(initW, initH);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, initW / initH, 0.1, 60);
    camera.position.set(0, 0.35, 9.5);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Subtle Topographic Wireframe Depth Plane
    const planeGeo = new THREE.PlaneGeometry(24, 14, 34, 20);
    const baseZ = new Float32Array(planeGeo.attributes.position.count);
    const posAttr = planeGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const px = posAttr.getX(i);
      const py = posAttr.getY(i);
      const z = Math.sin(px * 0.38) * 0.42 + Math.cos(py * 0.5) * 0.36;
      baseZ[i] = z;
      posAttr.setZ(i, z);
    }
    posAttr.needsUpdate = true;

    const planeMat = new THREE.MeshBasicMaterial({
      color: 0x4a600d,
      wireframe: true,
      transparent: true,
      opacity: 0.085,
      depthWrite: false,
    });
    const contourMesh = new THREE.Mesh(planeGeo, planeMat);
    contourMesh.rotation.x = -Math.PI * 0.36;
    contourMesh.position.set(0, -1.75, -3.2);
    rootGroup.add(contourMesh);

    // 2. Wide Architectural Horizon Arcs for Deep Spatial Framing
    const createArcLine = (rx, ry, zPos, rotZ, opacity) => {
      const pts = [];
      const segments = 72;
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(theta) * rx, Math.sin(theta) * ry, 0));
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: 0x4a600d,
        transparent: true,
        opacity,
        depthWrite: false,
      });
      const line = new THREE.Line(geo, mat);
      line.position.set(0, 0.1, zPos);
      line.rotation.z = rotZ;
      return { line, geo, mat };
    };

    const arcA = createArcLine(7.4, 3.2, -3.8, -0.18, 0.14);
    const arcB = createArcLine(9.8, 4.4, -6.2, 0.22, 0.09);
    rootGroup.add(arcA.line);
    rootGroup.add(arcB.line);

    // 3. Instanced Spatial Depth Nodes (1 draw call)
    const nodeCount = 84;
    const nodeGeo = new THREE.OctahedronGeometry(0.055, 0);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    instancedNodes.frustumCulled = false;

    const nodeMeta = [];
    for (let i = 0; i < nodeCount; i++) {
      // Pseudo-deterministic spread across foreground/mid/far depth planes
      const seedA = Math.sin(i * 12.9898) * 43758.5453;
      const seedB = Math.sin(i * 78.233) * 43758.5453;
      const seedC = Math.sin(i * 45.164) * 43758.5453;
      const rx = seedA - Math.floor(seedA);
      const ry = seedB - Math.floor(seedB);
      const rz = seedC - Math.floor(seedC);

      nodeMeta.push({
        x: (rx - 0.5) * 16.5,
        y: (ry - 0.5) * 8.2,
        z: -1.0 - rz * 9.5,
        scale: 0.55 + rz * 1.15,
        speed: 0.35 + (i % 5) * 0.12,
        phase: i * 0.65,
        toneIdx: i % 3,
      });
    }
    rootGroup.add(instancedNodes);

    // Theme adaptation (Light = Warm Ivory canvas, Dark = Deep Ink canvas)
    const applyThemeColors = () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      planeMat.color.setHex(isDark ? 0xc9f31d : 0x4a600d);
      planeMat.opacity = isDark ? 0.1 : 0.08;
      arcA.mat.color.setHex(isDark ? 0xc9f31d : 0x4a600d);
      arcA.mat.opacity = isDark ? 0.18 : 0.13;
      arcB.mat.color.setHex(isDark ? 0x7d9b24 : 0x090a0f);
      arcB.mat.opacity = isDark ? 0.14 : 0.08;
      nodeMat.opacity = isDark ? 0.65 : 0.45;

      const palette = isDark
        ? [0xc9f31d, 0x8fb326, 0xf5f5ec]
        : [0x4a600d, 0x84a818, 0x090a0f];

      for (let i = 0; i < nodeCount; i++) {
        _color.setHex(palette[nodeMeta[i].toneIdx]);
        instancedNodes.setColorAt(i, _color);
      }
      if (instancedNodes.instanceColor) {
        instancedNodes.instanceColor.needsUpdate = true;
      }
    };
    applyThemeColors();

    const themeObserver = new MutationObserver(applyThemeColors);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    // Mouse coordinates (-1..1) with smooth exponential damping
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      targetMouseX = THREE.MathUtils.clamp(nx, -1.25, 1.25);
      targetMouseY = THREE.MathUtils.clamp(ny, -1.25, 1.25);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Pause rendering loop when Hero leaves viewport
    let isVisible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry ? entry.isIntersecting : true;
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    // ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 280);
        const h = Math.max(entry.contentRect.height, 280);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let contextLost = false;
    const onContextLost = (e) => {
      e.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
    };
    const canvasEl = renderer.domElement;
    canvasEl.addEventListener('webglcontextlost', onContextLost);
    canvasEl.addEventListener('webglcontextrestored', onContextRestored);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb) {
      try {
        const gl = renderer.getContext();
        const sync = gl.fenceSync && gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (!sync) {
          frameId = window.setTimeout(cb, 80);
          return;
        }
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } catch {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function updateScene(dt, elapsed) {
      smoothMouseX = THREE.MathUtils.damp(smoothMouseX, targetMouseX, 4.2, dt);
      smoothMouseY = THREE.MathUtils.damp(smoothMouseY, targetMouseY, 4.2, dt);

      // Parallax camera drift reacting subtly to cursor coordinates
      camera.position.x = smoothMouseX * 0.72;
      camera.position.y = 0.35 + smoothMouseY * 0.42;
      camera.lookAt(smoothMouseX * 0.2, smoothMouseY * 0.12, -3.5);

      // Gentle tilt of topographic field & horizon arcs
      contourMesh.rotation.z = smoothMouseX * 0.05;
      contourMesh.rotation.x = -Math.PI * 0.36 + smoothMouseY * 0.04;

      if (!prefersReduced) {
        const p = planeGeo.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const px = p.getX(i);
          const py = p.getY(i);
          const mouseInfluence =
            Math.exp(-((px - smoothMouseX * 7) ** 2 + (py - smoothMouseY * 4) ** 2) * 0.08) * 0.48;
          const wave =
            baseZ[i] +
            Math.sin(px * 0.35 + elapsed * 0.65) * 0.16 +
            Math.cos(py * 0.45 + elapsed * 0.5) * 0.14 +
            mouseInfluence;
          p.setZ(i, wave);
        }
        p.needsUpdate = true;

        arcA.line.rotation.z = -0.18 + Math.sin(elapsed * 0.25) * 0.04 + smoothMouseX * 0.05;
        arcA.line.rotation.y = smoothMouseX * 0.1;
        arcB.line.rotation.z = 0.22 - Math.cos(elapsed * 0.2) * 0.04 - smoothMouseX * 0.04;
        arcB.line.rotation.x = smoothMouseY * 0.08;
      }

      for (let i = 0; i < nodeCount; i++) {
        const m = nodeMeta[i];
        const depthFactor = Math.max(0.25, 1 + m.z * 0.06);
        const bob = prefersReduced ? 0 : Math.sin(elapsed * m.speed + m.phase) * 0.18;
        _dummy.position.set(
          m.x + smoothMouseX * 0.35 * depthFactor,
          m.y + bob + smoothMouseY * 0.24 * depthFactor,
          m.z
        );
        _dummy.rotation.set(
          elapsed * 0.35 + m.phase,
          elapsed * 0.45 + m.phase,
          0
        );
        _dummy.scale.setScalar(m.scale);
        _dummy.updateMatrix();
        instancedNodes.setMatrixAt(i, _dummy.matrix);
      }
      instancedNodes.instanceMatrix.needsUpdate = true;
    }

    function tick() {
      if (disposed) return;
      if (document.hidden || !isVisible || contextLost) {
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
      io.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      canvasEl.removeEventListener('webglcontextlost', onContextLost);
      canvasEl.removeEventListener('webglcontextrestored', onContextRestored);
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);

      planeGeo.dispose();
      planeMat.dispose();
      arcA.geo.dispose();
      arcA.mat.dispose();
      arcB.geo.dispose();
      arcB.mat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      renderer.dispose();

      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 58%, rgba(0,0,0,0) 94%)',
        WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 58%, rgba(0,0,0,0) 94%)',
      }}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
    />
  );
}
