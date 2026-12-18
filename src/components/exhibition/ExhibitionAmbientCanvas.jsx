import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const _targetAccent = new THREE.Color(0xc9f31d);
const _currentAccent = new THREE.Color(0xc9f31d);
const _targetSecondary = new THREE.Color(0x38bdf8);
const _currentSecondary = new THREE.Color(0x38bdf8);

export default function ExhibitionAmbientCanvas({
  accentHex = '#C9F31D',
  secondaryHex = '#38BDF8',
  isExpanded = false,
  activeIndex = 0,
}) {
  const mountRef = useRef(null);
  const stateRef = useRef({
    accentHex,
    secondaryHex,
    isExpanded,
    activeIndex,
  });
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    stateRef.current = { accentHex, secondaryHex, isExpanded, activeIndex };
  }, [accentHex, secondaryHex, isExpanded, activeIndex]);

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
      setFallback(true);
      return undefined;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));

    const initW = Math.max(container.clientWidth, 320);
    const initH = Math.max(container.clientHeight, 320);
    renderer.setSize(initW, initH);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x07080d);
    scene.fog = new THREE.FogExp2(0x07080d, 0.025);

    const camera = new THREE.PerspectiveCamera(42, initW / initH, 0.1, 140);
    camera.position.set(0, 0.35, 16.5);

    const disposables = [];

    // 1. Atmospheric Shader Backdrop with Kinetic Aurora Gradients
    const backdropGeo = new THREE.PlaneGeometry(72, 44);
    const backdropMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uAccent: { value: new THREE.Color(accentHex) },
        uSecondary: { value: new THREE.Color(secondaryHex) },
        uExpand: { value: isExpanded ? 1.0 : 0.0 },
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
        uniform vec3 uAccent;
        uniform vec3 uSecondary;
        uniform float uExpand;
        varying vec2 vUv;

        void main() {
          vec2 p = vUv - 0.5;
          float ripple = sin(p.x * 4.6 + uTime * 0.24) * cos(p.y * 3.2 - uTime * 0.19) * 0.05;
          float distMain = length((p - vec2(0.18, 0.06)) * vec2(1.15, 1.4)) + ripple;
          float distSec = length((p + vec2(0.25, 0.14)) * vec2(1.05, 1.25)) - ripple;

          float glowA = smoothstep(0.68, 0.02, distMain) * mix(0.16, 0.22, uExpand);
          float glowB = smoothstep(0.74, 0.04, distSec) * 0.11;

          vec3 base = vec3(0.027, 0.031, 0.049);
          vec3 col = base + uAccent * glowA + uSecondary * glowB;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
      depthWrite: false,
    });
    const backdropMesh = new THREE.Mesh(backdropGeo, backdropMat);
    backdropMesh.position.set(0, 0, -26);
    scene.add(backdropMesh);
    disposables.push(backdropGeo, backdropMat);

    // 2. Architectural Astrolabe Sculpture (Three-Axis Precision Gyroscope + Morphing Core)
    const astrolabeGroup = new THREE.Group();
    astrolabeGroup.position.set(2.2, 0.1, -7.5);
    scene.add(astrolabeGroup);

    const coreOctGeo = new THREE.OctahedronGeometry(2.6, 2);
    const coreWireGeo = new THREE.EdgesGeometry(coreOctGeo);
    const coreWireMat = new THREE.LineBasicMaterial({
      color: 0xc9f31d,
      transparent: true,
      opacity: 0.22,
    });
    const coreWire = new THREE.LineSegments(coreWireGeo, coreWireMat);
    astrolabeGroup.add(coreWire);

    const ringGeoA = new THREE.TorusGeometry(5.2, 0.02, 12, 120);
    const ringMatA = new THREE.MeshBasicMaterial({
      color: 0xc9f31d,
      transparent: true,
      opacity: 0.26,
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMatA);
    ringA.rotation.set(0.62, 0.35, 0);

    const ringGeoB = new THREE.TorusGeometry(7.1, 0.016, 12, 120);
    const ringMatB = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.16,
    });
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.rotation.set(-0.48, 0.52, 0.22);

    const ringGeoC = new THREE.TorusGeometry(9.4, 0.012, 10, 120);
    const ringMatC = new THREE.MeshBasicMaterial({
      color: 0xf5f5ec,
      transparent: true,
      opacity: 0.08,
    });
    const ringC = new THREE.Mesh(ringGeoC, ringMatC);
    ringC.rotation.set(1.1, -0.25, 0.4);

    astrolabeGroup.add(ringA, ringB, ringC);
    disposables.push(
      coreOctGeo,
      coreWireGeo,
      coreWireMat,
      ringGeoA,
      ringMatA,
      ringGeoB,
      ringMatB,
      ringGeoC,
      ringMatC
    );

    // 3. Architectural Horizon Grid
    const gridHelper = new THREE.GridHelper(50, 30, 0xc9f31d, 0x1a2030);
    gridHelper.position.set(0, -5.6, -10);
    if (Array.isArray(gridHelper.material)) {
      gridHelper.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.16;
      });
    } else {
      gridHelper.material.transparent = true;
      gridHelper.material.opacity = 0.16;
    }
    scene.add(gridHelper);
    disposables.push(gridHelper.geometry, gridHelper.material);

    // 4. Orbital Starfield Cloud
    const particleCount = isSoftwareGl ? 150 : 320;
    const posArr = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const golden = (i * 2.39996) % (Math.PI * 2);
      const radius = 3.2 + (i % 21) * 0.92;
      posArr[i3] = Math.cos(golden) * radius * 1.55;
      posArr[i3 + 1] = ((i % 29) / 28 - 0.5) * 15;
      posArr[i3 + 2] = -2 - (i / particleCount) * 28;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: 0xc9f31d,
      size: 0.088,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const particleCloud = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particleCloud);
    disposables.push(particlesGeo, particlesMat);

    const pointer = { x: 0, y: 0 };
    const smoothPointer = { x: 0, y: 0 };
    const onPointerMove = (e) => {
      pointer.x = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointer.y = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let contextLost = false;
    const onContextLost = (e) => {
      e.preventDefault();
      contextLost = true;
      setFallback(true);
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
    let expandMix = stateRef.current.isExpanded ? 1 : 0;
    let indexSpring = stateRef.current.activeIndex || 0;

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
      const st = stateRef.current;
      _targetAccent.set(st.accentHex || '#C9F31D');
      _targetSecondary.set(st.secondaryHex || '#38BDF8');

      const lerpAlpha = Math.min(1, dt * 4.5);
      _currentAccent.lerp(_targetAccent, lerpAlpha);
      _currentSecondary.lerp(_targetSecondary, lerpAlpha);

      expandMix = THREE.MathUtils.damp(expandMix, st.isExpanded ? 1 : 0, 5, dt);
      indexSpring = THREE.MathUtils.damp(indexSpring, st.activeIndex || 0, 5.2, dt);

      smoothPointer.x = THREE.MathUtils.damp(smoothPointer.x, pointer.x, 4.5, dt);
      smoothPointer.y = THREE.MathUtils.damp(smoothPointer.y, pointer.y, 4.5, dt);

      backdropMat.uniforms.uTime.value = prefersReduced ? 0 : elapsed;
      backdropMat.uniforms.uAccent.value.copy(_currentAccent);
      backdropMat.uniforms.uSecondary.value.copy(_currentSecondary);
      backdropMat.uniforms.uExpand.value = expandMix;

      coreWireMat.color.copy(_currentAccent);
      coreWireMat.opacity = THREE.MathUtils.lerp(0.22, 0.08, expandMix);
      ringMatA.color.copy(_currentAccent);
      ringMatA.opacity = THREE.MathUtils.lerp(0.26, 0.09, expandMix);
      ringMatB.color.copy(_currentSecondary);
      ringMatB.opacity = THREE.MathUtils.lerp(0.16, 0.06, expandMix);
      ringMatC.opacity = THREE.MathUtils.lerp(0.08, 0.03, expandMix);
      particlesMat.color.copy(_currentAccent);

      const rotFactor = prefersReduced ? 0 : elapsed;
      astrolabeGroup.position.x = THREE.MathUtils.lerp(2.2, 0, expandMix);
      astrolabeGroup.position.z = THREE.MathUtils.lerp(-7.5, -13, expandMix);
      astrolabeGroup.rotation.y = smoothPointer.x * 0.24 + indexSpring * 0.28 + rotFactor * 0.08;
      astrolabeGroup.rotation.x = -smoothPointer.y * 0.16 + rotFactor * 0.035;
      ringA.rotation.z = rotFactor * 0.09 + indexSpring * 0.14;
      ringB.rotation.z = -rotFactor * 0.06;
      ringC.rotation.y = rotFactor * 0.04;

      gridHelper.position.y = THREE.MathUtils.lerp(-5.6, -7.8, expandMix);
      particleCloud.rotation.y = smoothPointer.x * 0.09 + indexSpring * 0.08 + rotFactor * 0.015;
      particleCloud.rotation.x = -smoothPointer.y * 0.06;

      // Subtle camera flight path tied to chapter index & room entry
      const chapterBankX = Math.sin(indexSpring * 0.55) * 0.9;
      camera.position.x = smoothPointer.x * 0.78 + chapterBankX * (1 - expandMix);
      camera.position.y = 0.35 - smoothPointer.y * 0.45;
      camera.position.z = THREE.MathUtils.lerp(16.5, 11.2, expandMix);
      camera.lookAt(THREE.MathUtils.lerp(0.6, 0, expandMix), -0.25, -8);
    }

    function tick() {
      if (disposed) return;
      if (document.hidden || contextLost) {
        frameId = window.setTimeout(tick, 220);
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

      disposables.forEach((d) => d?.dispose?.());
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose?.();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose?.());
          else obj.material.dispose?.();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[#07080D]"
        style={{
          backgroundImage: `radial-gradient(ellipse 65% 50% at 68% 36%, ${accentHex}22, transparent 70%), radial-gradient(ellipse 55% 45% at 22% 72%, ${secondaryHex}16, transparent 70%)`,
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
