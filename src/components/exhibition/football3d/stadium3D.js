import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  createAdBoardTexture,
  createGoalNetTexture,
  createPitchAlbedoTexture,
  createTurfBumpTexture,
} from './pitchTextures';

export const PITCH_HALF_W = 34;
export const PITCH_HALF_L = 52.5;
export const GOAL_HALF_W = 3.66;
export const GOAL_HEIGHT = 2.44;
export const GOAL_DEPTH = 2.2;

function buildGoalAssembly(zPos, facingSign, postMat, netMat, isLowPerf) {
  const group = new THREE.Group();
  group.position.set(0, 0, zPos);

  const postRadius = 0.085;
  const postGeo = new THREE.CylinderGeometry(postRadius, postRadius, GOAL_HEIGHT, 12);
  const crossGeo = new THREE.CylinderGeometry(postRadius, postRadius, GOAL_HALF_W * 2 + postRadius * 2, 12);
  crossGeo.rotateZ(Math.PI / 2);

  const leftPost = new THREE.Mesh(postGeo, postMat);
  leftPost.position.set(-GOAL_HALF_W, GOAL_HEIGHT / 2, 0);
  leftPost.castShadow = !isLowPerf;
  group.add(leftPost);

  const rightPost = new THREE.Mesh(postGeo, postMat);
  rightPost.position.set(GOAL_HALF_W, GOAL_HEIGHT / 2, 0);
  rightPost.castShadow = !isLowPerf;
  group.add(rightPost);

  const crossbar = new THREE.Mesh(crossGeo, postMat);
  crossbar.position.set(0, GOAL_HEIGHT, 0);
  crossbar.castShadow = !isLowPerf;
  group.add(crossbar);

  const backZ = -facingSign * GOAL_DEPTH;
  const frameGeos = [];
  const addFramePart = (geo, px, py, pz, rx = 0) => {
    const g = geo.clone();
    if (rx) g.rotateX(rx);
    g.translate(px, py, pz);
    frameGeos.push(g);
    geo.dispose();
  };

  addFramePart(
    new THREE.CylinderGeometry(0.045, 0.045, GOAL_HALF_W * 2, 8).rotateZ(Math.PI / 2),
    0,
    0.045,
    backZ
  );
  [-GOAL_HALF_W, GOAL_HALF_W].forEach((x) => {
    addFramePart(
      new THREE.CylinderGeometry(0.045, 0.045, GOAL_DEPTH, 8).rotateX(Math.PI / 2),
      x,
      0.045,
      backZ / 2
    );
    addFramePart(
      new THREE.CylinderGeometry(0.04, 0.04, GOAL_DEPTH * 0.85, 8).rotateX(Math.PI / 2),
      x,
      GOAL_HEIGHT - 0.05,
      backZ * 0.42
    );
    addFramePart(
      new THREE.CylinderGeometry(0.038, 0.038, Math.hypot(GOAL_HEIGHT, GOAL_DEPTH * 0.25), 8),
      x,
      GOAL_HEIGHT / 2,
      backZ * 0.92,
      facingSign * 0.22
    );
  });

  const mergedBackFrame = mergeGeometries(frameGeos);
  frameGeos.forEach((g) => g.dispose());
  const frameMesh = new THREE.Mesh(mergedBackFrame, postMat);
  group.add(frameMesh);

  const netGroup = new THREE.Group();
  const backNet = new THREE.Mesh(new THREE.PlaneGeometry(GOAL_HALF_W * 2, GOAL_HEIGHT, 8, 4), netMat);
  backNet.position.set(0, GOAL_HEIGHT / 2, backZ);
  if (facingSign < 0) backNet.rotation.y = Math.PI;
  netGroup.add(backNet);

  const roofNet = new THREE.Mesh(new THREE.PlaneGeometry(GOAL_HALF_W * 2, GOAL_DEPTH, 8, 3), netMat);
  roofNet.rotation.x = Math.PI / 2;
  roofNet.position.set(0, GOAL_HEIGHT - 0.02, backZ / 2);
  netGroup.add(roofNet);

  [-GOAL_HALF_W, GOAL_HALF_W].forEach((x) => {
    const sideNet = new THREE.Mesh(new THREE.PlaneGeometry(GOAL_DEPTH, GOAL_HEIGHT, 3, 4), netMat);
    sideNet.position.set(x, GOAL_HEIGHT / 2, backZ / 2);
    sideNet.rotation.y = x < 0 ? Math.PI / 2 : -Math.PI / 2;
    netGroup.add(sideNet);
  });

  group.add(netGroup);
  return { group, netGroup, extraGeos: [postGeo, crossGeo, mergedBackFrame] };
}

export function buildStadium3D(scene, renderer, isSoftwareGl, qualityTier = 'high') {
  const disposables = [];
  const isLowPerf = isSoftwareGl || qualityTier === 'low';
  const maxAniso = isLowPerf ? 1 : Math.min(8, renderer?.capabilities?.getMaxAnisotropy?.() || 4);

  // 1. Sky & Seamless Night Fog
  scene.background = new THREE.Color('#070C18');
  scene.fog = new THREE.FogExp2('#070C18', 0.0042);

  // 2. Ground Bowl + Track Perimeter + FIFA Turf Pitch
  const outerGroundGeo = new THREE.PlaneGeometry(340, 340);
  outerGroundGeo.rotateX(-Math.PI / 2);
  const outerGroundMat = new THREE.MeshStandardMaterial({
    color: '#0D1524',
    roughness: 0.92,
    metalness: 0.04,
  });
  const outerGround = new THREE.Mesh(outerGroundGeo, outerGroundMat);
  outerGround.position.y = -0.04;
  outerGround.receiveShadow = !isLowPerf;
  scene.add(outerGround);
  disposables.push(outerGroundGeo, outerGroundMat);

  const trackGeo = new THREE.PlaneGeometry(98, 136);
  trackGeo.rotateX(-Math.PI / 2);
  const trackMat = new THREE.MeshStandardMaterial({
    color: '#1A2438',
    roughness: 0.86,
    metalness: 0.08,
  });
  const trackMesh = new THREE.Mesh(trackGeo, trackMat);
  trackMesh.position.y = -0.02;
  trackMesh.receiveShadow = !isLowPerf;
  scene.add(trackMesh);
  disposables.push(trackGeo, trackMat);

  const pitchTex = createPitchAlbedoTexture(maxAniso, qualityTier);
  const turfBump = isLowPerf ? null : createTurfBumpTexture();
  const pitchGeo = new THREE.PlaneGeometry(84, 122);
  pitchGeo.rotateX(-Math.PI / 2);
  const pitchMat = new THREE.MeshStandardMaterial({
    map: pitchTex,
    ...(turfBump ? { bumpMap: turfBump, bumpScale: 0.028 } : {}),
    roughness: 0.84,
    metalness: 0.02,
  });
  const pitchMesh = new THREE.Mesh(pitchGeo, pitchMat);
  pitchMesh.position.y = 0;
  pitchMesh.receiveShadow = !isLowPerf;
  scene.add(pitchMesh);
  disposables.push(pitchTex, turfBump, pitchGeo, pitchMat);

  // 3. Goals (North & South)
  const netTex = createGoalNetTexture();
  const postMat = new THREE.MeshStandardMaterial({
    color: '#F1F5F9',
    roughness: 0.28,
    metalness: 0.65,
  });
  const netMat = new THREE.MeshStandardMaterial({
    map: netTex,
    transparent: true,
    alphaTest: 0.15,
    side: THREE.DoubleSide,
    roughness: 0.78,
  });
  const northGoal = buildGoalAssembly(-PITCH_HALF_L, 1, postMat, netMat, isLowPerf);
  const southGoal = buildGoalAssembly(PITCH_HALF_L, -1, postMat, netMat, isLowPerf);
  scene.add(northGoal.group);
  scene.add(southGoal.group);
  disposables.push(netTex, postMat, netMat, ...northGoal.extraGeos, ...southGoal.extraGeos);

  // 4. Corner Flags with Fluttering Pennants
  const flagPoleGeo = new THREE.CylinderGeometry(0.035, 0.035, 1.5, 8);
  const flagPoleMat = new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.4 });
  const flagClothGeo = new THREE.PlaneGeometry(0.45, 0.32, 3, 1);
  flagClothGeo.translate(0.225, 0, 0);
  const flagClothMat = new THREE.MeshStandardMaterial({
    color: '#C9F31D',
    side: THREE.DoubleSide,
    roughness: 0.65,
  });
  disposables.push(flagPoleGeo, flagPoleMat, flagClothGeo, flagClothMat);

  const flagCloths = [];
  [
    [-PITCH_HALF_W, -PITCH_HALF_L],
    [PITCH_HALF_W, -PITCH_HALF_L],
    [-PITCH_HALF_W, PITCH_HALF_L],
    [PITCH_HALF_W, PITCH_HALF_L],
  ].forEach(([fx, fz]) => {
    const pole = new THREE.Mesh(flagPoleGeo, flagPoleMat);
    pole.position.set(fx, 0.75, fz);
    scene.add(pole);

    const cloth = new THREE.Mesh(flagClothGeo, flagClothMat);
    cloth.position.set(fx, 1.32, fz);
    scene.add(cloth);
    flagCloths.push(cloth);
  });

  // 5. Team Dugout Benches along West Touchline
  const dugoutGeo = new THREE.BoxGeometry(1.4, 2.2, 8.5);
  const dugoutMat = new THREE.MeshStandardMaterial({
    color: '#1E293B',
    roughness: 0.45,
    metalness: 0.35,
  });
  [-12, 12].forEach((dz) => {
    const bench = new THREE.Mesh(dugoutGeo, dugoutMat);
    bench.position.set(-40.5, 1.1, dz);
    scene.add(bench);
  });
  disposables.push(dugoutGeo, dugoutMat);

  // 6. Perimeter LED Ad Boards
  const boardTexA = createAdBoardTexture('ESPERION FC · AO ASHI', '#080D18', '#C9F31D', maxAniso);
  const boardTexB = createAdBoardTexture('SCORE! HERO 3D GAME', '#140914', '#FB7185', maxAniso);
  const boardTexC = createAdBoardTexture('ALFIN · DEVELOPER', '#09111F', '#38BDF8', maxAniso);
  const boardMats = [boardTexA, boardTexB, boardTexC].map(
    (map) =>
      new THREE.MeshStandardMaterial({
        map,
        emissiveMap: map,
        emissive: new THREE.Color('#ffffff'),
        emissiveIntensity: 0.32,
        roughness: 0.45,
      })
  );
  const sideBoardGeo = new THREE.BoxGeometry(0.25, 1.05, 14);
  const endBoardGeo = new THREE.BoxGeometry(11, 1.05, 0.25);
  disposables.push(boardTexA, boardTexB, boardTexC, ...boardMats, sideBoardGeo, endBoardGeo);

  for (let i = 0; i < 7; i += 1) {
    const zPos = -45 + i * 15;
    [-38.5, 38.5].forEach((xPos, idx) => {
      const m = new THREE.Mesh(sideBoardGeo, boardMats[(i + idx) % 3]);
      m.position.set(xPos, 0.53, zPos);
      scene.add(m);
    });
  }
  for (let i = 0; i < 6; i += 1) {
    const xPos = -30 + i * 12;
    [-57.5, 57.5].forEach((zPos, idx) => {
      const m = new THREE.Mesh(endBoardGeo, boardMats[(i + idx) % 3]);
      m.position.set(xPos, 0.53, zPos);
      scene.add(m);
    });
  }

  // 7. Merged Stadium Stands & Canopies (Single Draw Call per Material!)
  const concreteMat = new THREE.MeshStandardMaterial({ color: '#1A2234', roughness: 0.88, metalness: 0.1 });
  const roofMat = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.5, metalness: 0.52 });
  const pylonMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.4, metalness: 0.72 });
  const floodPanelMat = new THREE.MeshStandardMaterial({
    color: '#FFFFFF',
    emissive: new THREE.Color('#FFFBEB'),
    emissiveIntensity: 2.2,
    roughness: 0.2,
  });
  const beamMat = new THREE.MeshBasicMaterial({
    color: '#E0F2FE',
    transparent: true,
    opacity: 0.045,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  disposables.push(concreteMat, roofMat, pylonMat, floodPanelMat, beamMat);

  const standConfigs = [
    { x: -53, z: 0, w: 18, l: 118, tiers: 7, axis: 'x', dir: -1 },
    { x: 53, z: 0, w: 18, l: 118, tiers: 7, axis: 'x', dir: 1 },
    { x: 0, z: -72, w: 86, l: 16, tiers: 6, axis: 'z', dir: -1 },
    { x: 0, z: 72, w: 86, l: 16, tiers: 6, axis: 'z', dir: 1 },
  ];

  const concreteGeos = [];
  const roofGeos = [];
  const seatPositions = [];

  standConfigs.forEach((st) => {
    for (let t = 0; t < st.tiers; t += 1) {
      const y = 1.1 + t * 1.45;
      const offset = t * 2.1;
      if (st.axis === 'x') {
        const g = new THREE.BoxGeometry(2.2, 1.45, st.l);
        g.translate(st.x + st.dir * offset, y, st.z);
        concreteGeos.push(g);

        const rows = isLowPerf ? 16 : 36;
        for (let r = 0; r < rows; r += 1) {
          if ((r + t) % 5 === 0) continue;
          const sz = -st.l / 2 + 2.5 + (r / rows) * (st.l - 5);
          seatPositions.push({
            x: st.x + st.dir * (offset - 0.35),
            y: y + 0.72,
            z: sz,
            rotY: st.dir < 0 ? Math.PI / 2 : -Math.PI / 2,
          });
        }
      } else {
        const g = new THREE.BoxGeometry(st.w, 1.45, 2.2);
        g.translate(st.x, y, st.z + st.dir * offset);
        concreteGeos.push(g);

        const cols = isLowPerf ? 14 : 30;
        for (let c = 0; c < cols; c += 1) {
          if ((c + t) % 6 === 0) continue;
          const sx = -st.w / 2 + 2.5 + (c / cols) * (st.w - 5);
          seatPositions.push({
            x: sx,
            y: y + 0.72,
            z: st.z + st.dir * (offset - 0.35),
            rotY: st.dir < 0 ? 0 : Math.PI,
          });
        }
      }
    }

    if (st.axis === 'x') {
      const rg = new THREE.BoxGeometry(19, 0.7, st.l + 4);
      rg.rotateZ(-st.dir * 0.1);
      rg.translate(st.x + st.dir * (st.tiers * 1.15), 14.5, 0);
      roofGeos.push(rg);
    } else {
      const rg = new THREE.BoxGeometry(st.w + 4, 0.7, 17);
      rg.rotateX(st.dir * 0.1);
      rg.translate(0, 13.5, st.z + st.dir * (st.tiers * 1.15));
      roofGeos.push(rg);
    }
  });

  const mergedConcrete = mergeGeometries(concreteGeos);
  concreteGeos.forEach((g) => g.dispose());
  scene.add(new THREE.Mesh(mergedConcrete, concreteMat));

  const mergedRoof = mergeGeometries(roofGeos);
  roofGeos.forEach((g) => g.dispose());
  scene.add(new THREE.Mesh(mergedRoof, roofMat));
  disposables.push(mergedConcrete, mergedRoof);

  // 8. Corner Floodlight Pylons + Subtle Light Cones
  const pylonGeo = new THREE.CylinderGeometry(0.55, 0.85, 34, 8);
  const headGeo = new THREE.BoxGeometry(8.5, 4.2, 0.9);
  const coneGeo = new THREE.ConeGeometry(16, 46, 12, 1, true);
  coneGeo.translate(0, -23, 0);
  coneGeo.rotateX(-Math.PI / 2);
  disposables.push(pylonGeo, headGeo, coneGeo);

  [
    [-52, -68],
    [52, -68],
    [-52, 68],
    [52, 68],
  ].forEach(([tx, tz]) => {
    const pylon = new THREE.Mesh(pylonGeo, pylonMat);
    pylon.position.set(tx, 17, tz);
    scene.add(pylon);

    const lightHead = new THREE.Mesh(headGeo, floodPanelMat);
    lightHead.position.set(tx, 34.5, tz);
    lightHead.lookAt(0, 0, 0);
    scene.add(lightHead);

    if (!isLowPerf) {
      const beam = new THREE.Mesh(coneGeo, beamMat);
      beam.position.set(tx, 34, tz);
      beam.lookAt(0, 0, 0);
      scene.add(beam);
    }
  });

  // 9. Instanced Stadium Crowd Spectators
  const crowdGeo = new THREE.CapsuleGeometry(0.28, 0.56, 3, 5);
  const crowdMat = new THREE.MeshStandardMaterial({ roughness: 0.78, metalness: 0.05 });
  const crowdMesh = new THREE.InstancedMesh(crowdGeo, crowdMat, seatPositions.length);
  const dummy = new THREE.Object3D();
  const cColor = new THREE.Color();
  const palette = ['#C9F31D', '#FB7185', '#E2E8F0', '#38BDF8', '#334155', '#F8FAFC'];

  seatPositions.forEach((sp, i) => {
    const s = 0.88 + ((i * 37) % 24) * 0.01;
    dummy.position.set(sp.x, sp.y + 0.44 * s, sp.z);
    dummy.rotation.set(0, sp.rotY, 0);
    dummy.scale.setScalar(s);
    dummy.updateMatrix();
    crowdMesh.setMatrixAt(i, dummy.matrix);

    cColor.set(palette[(i * 7 + (i % 3)) % palette.length]);
    crowdMesh.setColorAt(i, cColor);
  });
  crowdMesh.instanceMatrix.needsUpdate = true;
  if (crowdMesh.instanceColor) crowdMesh.instanceColor.needsUpdate = true;
  crowdMesh.computeBoundingSphere();
  crowdMesh.frustumCulled = false;
  scene.add(crowdMesh);
  disposables.push(crowdGeo, crowdMat);

  // 10. Stadium Lighting Rig
  const hemiLight = new THREE.HemisphereLight('#A8CEFF', '#123A22', 1.18);
  hemiLight.position.set(0, 60, 0);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight('#FFF6E5', 2.25);
  keyLight.position.set(36, 54, 34);
  keyLight.castShadow = !isSoftwareGl;
  if (!isSoftwareGl) {
    const shadowRes = qualityTier === 'high' ? 2048 : 1024;
    keyLight.shadow.mapSize.width = shadowRes;
    keyLight.shadow.mapSize.height = shadowRes;
    keyLight.shadow.camera.near = 10;
    keyLight.shadow.camera.far = 165;
    keyLight.shadow.camera.left = -62;
    keyLight.shadow.camera.right = 62;
    keyLight.shadow.camera.top = 62;
    keyLight.shadow.camera.bottom = -62;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight('#C2E0FF', 1.1);
  rimLight.position.set(-42, 44, -46);
  scene.add(rimLight);

  return {
    northGoalNet: northGoal.netGroup,
    southGoalNet: southGoal.netGroup,
    updateStadiumAtmosphere(time, goalExcitement) {
      // Flutter corner flags subtly in night breeze
      for (let i = 0; i < flagCloths.length; i += 1) {
        flagCloths[i].rotation.y = 0.35 + Math.sin(time * 4.5 + i * 1.4) * 0.25;
      }
      if (goalExcitement > 0.02) {
        crowdMesh.position.y = Math.abs(Math.sin(time * 11)) * 0.44 * goalExcitement;
      } else {
        crowdMesh.position.y = THREE.MathUtils.lerp(crowdMesh.position.y, 0, 0.12);
      }
    },
    dispose() {
      disposables.forEach((d) => d?.dispose?.());
    },
  };
}
