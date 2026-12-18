import * as THREE from 'three';
import { createContactShadowTexture, createKitNumberTexture } from './pitchTextures';

const SKIN_TONES = ['#F2C6A0', '#E8B38B', '#D99B72', '#F5CFAF', '#B67852'];

export function createSharedPlayerAssets() {
  const shadowTex = createContactShadowTexture();

  // Organic contoured athlete torso via LatheGeometry (waist -> ribcage -> broad shoulders -> neck base)
  const torsoPts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.175, 0.02),
    new THREE.Vector2(0.19, 0.16),
    new THREE.Vector2(0.245, 0.4),
    new THREE.Vector2(0.23, 0.5),
    new THREE.Vector2(0.11, 0.54),
    new THREE.Vector2(0.0, 0.54),
  ];
  const torsoGeo = new THREE.LatheGeometry(torsoPts, 14);
  torsoGeo.scale(1.06, 1.0, 0.72); // athletic chest depth vs shoulder width!

  // Contoured football boot geometry (heel + midfoot + rounded toe)
  const bootGeo = new THREE.CapsuleGeometry(0.056, 0.17, 4, 8);
  bootGeo.rotateX(Math.PI / 2);

  const geos = {
    torso: torsoGeo,
    chestPlate: new THREE.PlaneGeometry(0.3, 0.32),
    chestStripe: new THREE.BoxGeometry(0.34, 0.06, 0.03),
    collar: new THREE.TorusGeometry(0.108, 0.022, 6, 14),
    pelvis: new THREE.CylinderGeometry(0.185, 0.195, 0.17, 12),
    shoulderCap: new THREE.SphereGeometry(0.088, 10, 8),
    elbowCap: new THREE.SphereGeometry(0.048, 8, 8),
    kneeCap: new THREE.SphereGeometry(0.068, 8, 8),
    upperArm: new THREE.CapsuleGeometry(0.054, 0.21, 5, 8),
    forearm: new THREE.CapsuleGeometry(0.042, 0.21, 5, 8),
    hand: new THREE.SphereGeometry(0.046, 8, 8),
    glove: new THREE.BoxGeometry(0.095, 0.125, 0.062),
    thigh: new THREE.CapsuleGeometry(0.082, 0.27, 5, 10),
    shortHem: new THREE.CylinderGeometry(0.096, 0.088, 0.21, 10),
    shin: new THREE.CapsuleGeometry(0.058, 0.28, 5, 10),
    bootUpper: bootGeo,
    bootStripe: new THREE.BoxGeometry(0.122, 0.025, 0.12),
    neck: new THREE.CylinderGeometry(0.056, 0.068, 0.13, 10),
    head: new THREE.SphereGeometry(0.145, 16, 14),
    hairCap: new THREE.SphereGeometry(0.153, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairSpike: new THREE.ConeGeometry(0.048, 0.155, 6),
    hairSwept: new THREE.SphereGeometry(0.115, 12, 8),
    shadowPlane: new THREE.PlaneGeometry(1.1, 1.1),
    ring: new THREE.RingGeometry(0.58, 0.72, 28),
  };

  geos.shadowPlane.rotateX(-Math.PI / 2);
  geos.ring.rotateX(-Math.PI / 2);
  geos.collar.rotateX(Math.PI / 2);

  const sharedMats = {
    contactShadow: new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    }),
    hairDark: new THREE.MeshStandardMaterial({ color: '#141824', roughness: 0.85, metalness: 0.05 }),
    hairAsh: new THREE.MeshStandardMaterial({ color: '#1E2433', roughness: 0.82, metalness: 0.06 }),
    hairBrown: new THREE.MeshStandardMaterial({ color: '#3B281E', roughness: 0.85, metalness: 0.04 }),
    bootDark: new THREE.MeshStandardMaterial({ color: '#0F172A', roughness: 0.38, metalness: 0.25 }),
    bootLime: new THREE.MeshStandardMaterial({ color: '#C9F31D', roughness: 0.35, metalness: 0.25 }),
    bootRose: new THREE.MeshStandardMaterial({ color: '#FB7185', roughness: 0.35, metalness: 0.25 }),
    gloveMat: new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.55, metalness: 0.05 }),
    skinMats: SKIN_TONES.map(
      (hex) =>
        new THREE.MeshStandardMaterial({
          color: hex,
          roughness: 0.65,
          metalness: 0.02,
        })
    ),
  };

  return {
    geos,
    sharedMats,
    dispose() {
      shadowTex.dispose();
      Object.values(geos).forEach((g) => g.dispose());
      Object.values(sharedMats).forEach((m) => {
        if (Array.isArray(m)) m.forEach((x) => x.dispose());
        else m.dispose();
      });
    },
  };
}

export function createPlayerRig3D(playerSpec, assets, isLowPerf = false) {
  const { geos, sharedMats } = assets;
  const isLime = playerSpec.team === 'lime';
  const isGk = playerSpec.role === 'GK';

  const jerseyHex = isGk
    ? isLime
      ? '#0EA5E9'
      : '#F59E0B'
    : isLime
      ? '#C9F31D'
      : '#E11D48';
  const trimHex = isGk ? '#FFFFFF' : isLime ? '#090A0F' : '#FFFFFF';
  const shortsHex = isLime ? '#0F172A' : '#3B0718';
  const sockHex = isGk ? '#0F172A' : isLime ? '#C9F31D' : '#BE123C';

  const kitTex = createKitNumberTexture(playerSpec.num, jerseyHex, trimHex);
  const jerseyMat = new THREE.MeshStandardMaterial({ color: jerseyHex, roughness: 0.7, metalness: 0.04 });
  const backNumberMat = new THREE.MeshStandardMaterial({ map: kitTex, roughness: 0.66, metalness: 0.04 });
  const shortsMat = new THREE.MeshStandardMaterial({ color: shortsHex, roughness: 0.76, metalness: 0.03 });
  const sockMat = new THREE.MeshStandardMaterial({ color: sockHex, roughness: 0.74, metalness: 0.02 });
  const trimMat = new THREE.MeshStandardMaterial({ color: trimHex, roughness: 0.45, metalness: 0.12 });

  const skinIdx = (parseInt(playerSpec.num, 10) || 1) % sharedMats.skinMats.length;
  const skinMat = sharedMats.skinMats[skinIdx];
  const hairMat =
    playerSpec.hair === 'swept'
      ? sharedMats.hairBrown
      : playerSpec.hair === 'spiky'
        ? sharedMats.hairDark
        : sharedMats.hairAsh;
  const bootAccentMat = isLime ? sharedMats.bootLime : sharedMats.bootRose;

  const ringMat = new THREE.MeshBasicMaterial({
    color: isLime ? '#C9F31D' : '#FB7185',
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
  });

  // Grounded bottom-center at y = 0
  const root = new THREE.Group();
  root.scale.setScalar(1.16);

  const contactShadow = new THREE.Mesh(geos.shadowPlane, sharedMats.contactShadow);
  contactShadow.position.y = 0.015;
  root.add(contactShadow);

  const ring = new THREE.Mesh(geos.ring, ringMat);
  ring.position.y = 0.024;
  root.add(ring);

  const bodyPivot = new THREE.Group();
  bodyPivot.position.y = 0.92;
  root.add(bodyPivot);

  const pelvis = new THREE.Mesh(geos.pelvis, shortsMat);
  pelvis.scale.set(1.04, 1.0, 0.78);
  pelvis.castShadow = !isLowPerf;
  bodyPivot.add(pelvis);

  const torsoGroup = new THREE.Group();
  torsoGroup.position.y = 0.06;
  bodyPivot.add(torsoGroup);

  const torsoMesh = new THREE.Mesh(geos.torso, jerseyMat);
  torsoMesh.castShadow = !isLowPerf;
  torsoGroup.add(torsoMesh);

  // Front chest accent bar & back number plate
  const chestStripe = new THREE.Mesh(geos.chestStripe, trimMat);
  chestStripe.position.set(0, 0.34, 0.175);
  torsoGroup.add(chestStripe);

  const backNumPlate = new THREE.Mesh(geos.chestPlate, backNumberMat);
  backNumPlate.position.set(0, 0.28, -0.178);
  backNumPlate.rotation.y = Math.PI;
  torsoGroup.add(backNumPlate);

  const collar = new THREE.Mesh(geos.collar, trimMat);
  collar.position.y = 0.53;
  torsoGroup.add(collar);

  // Head & Neck
  const headGroup = new THREE.Group();
  headGroup.position.y = 0.54;
  torsoGroup.add(headGroup);

  const neck = new THREE.Mesh(geos.neck, skinMat);
  neck.position.y = 0.04;
  headGroup.add(neck);

  const head = new THREE.Mesh(geos.head, skinMat);
  head.position.y = 0.19;
  head.scale.set(0.92, 1.08, 0.96);
  head.castShadow = !isLowPerf;
  headGroup.add(head);

  const hairBase = new THREE.Mesh(geos.hairCap, hairMat);
  hairBase.position.set(0, 0.21, -0.015);
  hairBase.rotation.x = -0.22;
  headGroup.add(hairBase);

  if (playerSpec.hair === 'spiky') {
    const spikes = [
      [0, 0.36, 0.04, 0.35, 0],
      [-0.08, 0.34, 0.03, 0.3, 0.45],
      [0.08, 0.34, 0.03, 0.3, -0.45],
      [0, 0.35, -0.06, -0.45, 0],
    ];
    spikes.forEach(([sx, sy, sz, rx, rz]) => {
      const sp = new THREE.Mesh(geos.hairSpike, hairMat);
      sp.position.set(sx, sy, sz);
      sp.rotation.set(rx, 0, rz);
      headGroup.add(sp);
    });
  } else if (playerSpec.hair === 'swept') {
    const swept = new THREE.Mesh(geos.hairSwept, hairMat);
    swept.position.set(0.02, 0.29, 0.04);
    swept.scale.set(1.15, 0.58, 1.05);
    swept.rotation.set(0.2, 0.15, -0.15);
    headGroup.add(swept);
  }

  // Arms with seamless spherical shoulder & elbow joints
  const buildArm = (sideSign) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(sideSign * 0.26, 0.45, 0);
    torsoGroup.add(shoulder);

    const sleeve = new THREE.Mesh(geos.shoulderCap, jerseyMat);
    shoulder.add(sleeve);

    const upperArm = new THREE.Mesh(geos.upperArm, skinMat);
    upperArm.position.y = -0.15;
    upperArm.castShadow = !isLowPerf;
    shoulder.add(upperArm);

    const elbow = new THREE.Group();
    elbow.position.y = -0.29;
    shoulder.add(elbow);

    const elbowCap = new THREE.Mesh(geos.elbowCap, skinMat);
    elbow.add(elbowCap);

    const forearm = new THREE.Mesh(geos.forearm, skinMat);
    forearm.position.y = -0.14;
    elbow.add(forearm);

    const hand = new THREE.Mesh(isGk ? geos.glove : geos.hand, isGk ? sharedMats.gloveMat : skinMat);
    hand.position.y = -0.28;
    elbow.add(hand);

    return { shoulder, elbow };
  };

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  // Legs with seamless spherical knee joints & contoured football cleats
  const buildLeg = (sideSign) => {
    const hip = new THREE.Group();
    hip.position.set(sideSign * 0.11, -0.05, 0);
    bodyPivot.add(hip);

    const shortLeg = new THREE.Mesh(geos.shortHem, shortsMat);
    shortLeg.position.y = -0.1;
    hip.add(shortLeg);

    const thigh = new THREE.Mesh(geos.thigh, skinMat);
    thigh.position.y = -0.22;
    thigh.castShadow = !isLowPerf;
    hip.add(thigh);

    const knee = new THREE.Group();
    knee.position.y = -0.43;
    hip.add(knee);

    const kneeCap = new THREE.Mesh(geos.kneeCap, skinMat);
    knee.add(kneeCap);

    const shin = new THREE.Mesh(geos.shin, sockMat);
    shin.position.y = -0.2;
    shin.castShadow = !isLowPerf;
    knee.add(shin);

    const boot = new THREE.Group();
    boot.position.set(0, -0.4, 0.055);
    knee.add(boot);

    const upper = new THREE.Mesh(geos.bootUpper, sharedMats.bootDark);
    upper.scale.set(1.0, 0.72, 1.0);
    upper.castShadow = !isLowPerf;
    boot.add(upper);

    const stripe = new THREE.Mesh(geos.bootStripe, bootAccentMat);
    stripe.position.set(0, 0.008, 0.01);
    boot.add(stripe);

    return { hip, knee, boot };
  };

  const leftLeg = buildLeg(-1);
  const rightLeg = buildLeg(1);

  return {
    id: playerSpec.id,
    spec: playerSpec,
    root,
    bodyPivot,
    torsoGroup,
    headGroup,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    ringMat,
    animState: {
      stridePhase: (parseInt(playerSpec.num, 10) || 1) * 0.7,
      kickTimer: 0,
      kickKind: 'pass',
      diveTimer: 0,
      diveDir: 0,
      celebrateTimer: 0,
    },
    dispose() {
      kitTex.dispose();
      jerseyMat.dispose();
      backNumberMat.dispose();
      shortsMat.dispose();
      sockMat.dispose();
      trimMat.dispose();
      ringMat.dispose();
    },
  };
}

export function updatePlayerKinematics(rig, dt, speed, headingRad, isHolder, time, isGoalCelebration) {
  const st = rig.animState;

  const targetRingOp = isHolder ? 0.92 : 0.0;
  rig.ringMat.opacity = THREE.MathUtils.damp(rig.ringMat.opacity, targetRingOp, 10, dt);

  let angleDiff = headingRad - rig.root.rotation.y;
  while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
  while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
  rig.root.rotation.y += angleDiff * Math.min(1, dt * 11);

  let bodyY = 0.92;
  let bodyPitch = 0;
  let bodyRoll = 0;
  let torsoPitch = 0;
  let headYaw = 0;
  let lHipX = 0;
  let rHipX = 0;
  let lKneeX = 0.06;
  let rKneeX = 0.06;
  let lArmX = 0;
  let rArmX = 0;
  let lArmZ = 0.14;
  let rArmZ = -0.14;
  let lElbowX = -0.25;
  let rElbowX = -0.25;

  if (st.diveTimer > 0) {
    st.diveTimer = Math.max(0, st.diveTimer - dt);
    const t = Math.sin((st.diveTimer / 0.85) * Math.PI);
    bodyRoll = st.diveDir * t * 1.32;
    bodyY = 0.92 + t * 0.42;
    lArmX = -2.3 * t;
    rArmX = -2.3 * t;
    lArmZ = 0.35;
    rArmZ = -0.35;
    lKneeX = 0.4 * t;
    rKneeX = 0.25 * t;
  } else if (isGoalCelebration && st.celebrateTimer > 0) {
    st.celebrateTimer = Math.max(0, st.celebrateTimer - dt);
    const hop = Math.abs(Math.sin(time * 8.5 + parseInt(rig.spec.num, 10)));
    bodyY = 0.92 + hop * 0.35;
    lArmX = -2.6 + Math.sin(time * 10) * 0.25;
    rArmX = -2.6 - Math.sin(time * 10) * 0.25;
    lArmZ = 0.55;
    rArmZ = -0.55;
    lKneeX = hop * 0.65;
    rKneeX = hop * 0.55;
  } else if (speed > 0.35) {
    const norm = Math.min(1, speed / 7.8);
    st.stridePhase += dt * (4.4 + norm * 8.5);
    const s = Math.sin(st.stridePhase);
    const c = Math.cos(st.stridePhase);
    const swingAmp = 0.26 + norm * 0.72;

    lHipX = s * swingAmp;
    rHipX = -s * swingAmp;
    lKneeX = Math.max(0.06, -c * (0.35 + norm * 0.65) + 0.16);
    rKneeX = Math.max(0.06, c * (0.35 + norm * 0.65) + 0.16);

    lArmX = -s * (0.28 + norm * 0.62);
    rArmX = s * (0.28 + norm * 0.62);
    lElbowX = -0.45 - norm * 0.55;
    rElbowX = -0.45 - norm * 0.55;

    torsoPitch = 0.08 + norm * 0.24;
    bodyY = 0.92 + Math.abs(c) * (0.03 + norm * 0.065);
  } else {
    // Athletic match-ready stance + Eagle-Eye field scanning for ball holder!
    const breath = Math.sin(time * 2.8 + parseInt(rig.spec.num, 10));
    bodyY = 0.9 + breath * 0.015;
    lKneeX = 0.18;
    rKneeX = 0.18;
    lHipX = -0.09;
    rHipX = -0.09;
    lArmX = 0.12 + breath * 0.04;
    rArmX = 0.12 - breath * 0.04;
    lArmZ = 0.2;
    rArmZ = -0.2;
    lElbowX = -0.45;
    rElbowX = -0.45;
    if (isHolder) {
      headYaw = Math.sin(time * 1.9) * 0.28;
    }
  }

  if (st.kickTimer > 0) {
    st.kickTimer = Math.max(0, st.kickTimer - dt);
    const p = 1 - st.kickTimer / 0.36;
    if (st.kickKind === 'tackle') {
      const lunge = Math.sin(p * Math.PI);
      bodyY = 0.92 - lunge * 0.35;
      bodyPitch = -0.35 * lunge;
      rHipX = -1.1 * lunge;
      rKneeX = 0.15;
      lHipX = 0.45 * lunge;
      lKneeX = 0.8 * lunge;
    } else {
      const kickAmp = st.kickKind === 'shoot' ? 1.25 : 0.88;
      if (p < 0.38) {
        const w = p / 0.38;
        rHipX = 0.65 * w * kickAmp;
        rKneeX = 0.95 * w;
        lArmX = -0.5 * w;
      } else {
        const f = Math.sin(((p - 0.38) / 0.62) * Math.PI);
        rHipX = -0.95 * f * kickAmp;
        rKneeX = 0.15;
        torsoPitch = -0.1 * f;
        lArmX = 0.6 * f;
      }
    }
  }

  const dampFactor = Math.min(1, dt * 16);
  rig.bodyPivot.position.y = THREE.MathUtils.lerp(rig.bodyPivot.position.y, bodyY, dampFactor);
  rig.bodyPivot.rotation.x = THREE.MathUtils.lerp(rig.bodyPivot.rotation.x, bodyPitch, dampFactor);
  rig.bodyPivot.rotation.z = THREE.MathUtils.lerp(rig.bodyPivot.rotation.z, bodyRoll, dampFactor);
  rig.torsoGroup.rotation.x = THREE.MathUtils.lerp(rig.torsoGroup.rotation.x, torsoPitch, dampFactor);
  rig.headGroup.rotation.y = THREE.MathUtils.lerp(rig.headGroup.rotation.y, headYaw, dampFactor);

  rig.leftLeg.hip.rotation.x = THREE.MathUtils.lerp(rig.leftLeg.hip.rotation.x, lHipX, dampFactor);
  rig.rightLeg.hip.rotation.x = THREE.MathUtils.lerp(rig.rightLeg.hip.rotation.x, rHipX, dampFactor);
  rig.leftLeg.knee.rotation.x = THREE.MathUtils.lerp(rig.leftLeg.knee.rotation.x, lKneeX, dampFactor);
  rig.rightLeg.knee.rotation.x = THREE.MathUtils.lerp(rig.rightLeg.knee.rotation.x, rKneeX, dampFactor);

  rig.leftArm.shoulder.rotation.x = THREE.MathUtils.lerp(rig.leftArm.shoulder.rotation.x, lArmX, dampFactor);
  rig.rightArm.shoulder.rotation.x = THREE.MathUtils.lerp(rig.rightArm.shoulder.rotation.x, rArmX, dampFactor);
  rig.leftArm.shoulder.rotation.z = THREE.MathUtils.lerp(rig.leftArm.shoulder.rotation.z, lArmZ, dampFactor);
  rig.rightArm.shoulder.rotation.z = THREE.MathUtils.lerp(rig.rightArm.shoulder.rotation.z, rArmZ, dampFactor);
  rig.leftArm.elbow.rotation.x = THREE.MathUtils.lerp(rig.leftArm.elbow.rotation.x, lElbowX, dampFactor);
  rig.rightArm.elbow.rotation.x = THREE.MathUtils.lerp(rig.rightArm.elbow.rotation.x, rElbowX, dampFactor);
}
