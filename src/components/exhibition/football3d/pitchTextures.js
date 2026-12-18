import * as THREE from 'three';

/**
 * Procedural zero-404 textures for the 3D Football Stadium.
 * Supports adaptive texture sizing for mobile / tablet / desktop GPUs.
 */

export function createPitchAlbedoTexture(maxAnisotropy = 4, qualityTier = 'high') {
  const size = qualityTier === 'low' ? 1024 : 2048;
  const w = size;
  const h = size;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const apronW = 84;
  const apronL = 122;
  const pitchW = 68;
  const pitchL = 105;

  const toPxX = (xm) => ((xm + apronW / 2) / apronW) * w;
  const toPxZ = (zm) => ((zm + apronL / 2) / apronL) * h;
  const scaleX = w / apronW;
  const scaleZ = h / apronL;

  // Deep lush stadium perimeter turf
  ctx.fillStyle = '#114A24';
  ctx.fillRect(0, 0, w, h);

  // 18 alternating rich mowed grass stripes + subtle cross-cut box mowing
  const stripes = 18;
  const stripeLen = pitchL / stripes;
  for (let i = -2; i < stripes + 2; i += 1) {
    const z0 = -pitchL / 2 + i * stripeLen;
    const y0 = toPxZ(z0);
    const y1 = toPxZ(z0 + stripeLen);
    ctx.fillStyle = i % 2 === 0 ? '#1C783A' : '#166430';
    ctx.fillRect(toPxX(-pitchW / 2 - 4), y0, (pitchW + 8) * scaleX, y1 - y0 + 1);
  }

  // Subtle vertical lawn cut sheen inside penalty boxes for broadcast realism
  ctx.fillStyle = 'rgba(255, 255, 255, 0.025)';
  for (let x = -pitchW / 2; x < pitchW / 2; x += 6.8) {
    if (Math.round(x / 6.8) % 2 === 0) {
      ctx.fillRect(toPxX(x), toPxZ(-pitchL / 2), 6.8 * scaleX, pitchL * scaleZ);
    }
  }

  // Fast tiled grass blade micro-grain pattern (<5ms on mobile & low-end devices)
  const grainTile = document.createElement('canvas');
  grainTile.width = 128;
  grainTile.height = 128;
  const gCtx = grainTile.getContext('2d');
  for (let i = 0; i < 650; i += 1) {
    const gx = (i * 73) % 128;
    const gy = (i * 137) % 128;
    gCtx.fillStyle = i % 3 === 0 ? 'rgba(185, 248, 145, 0.055)' : 'rgba(6, 26, 12, 0.075)';
    gCtx.fillRect(gx, gy, 2, 2);
  }
  const grainPattern = ctx.createPattern(grainTile, 'repeat');
  if (grainPattern) {
    ctx.fillStyle = grainPattern;
    ctx.fillRect(0, 0, w, h);
  }

  // Authentic goalmouth turf wear
  const drawWear = (zCenter) => {
    const grad = ctx.createRadialGradient(
      toPxX(0),
      toPxZ(zCenter),
      1.5 * scaleX,
      toPxX(0),
      toPxZ(zCenter),
      8.5 * scaleX
    );
    grad.addColorStop(0, 'rgba(72, 62, 32, 0.22)');
    grad.addColorStop(1, 'rgba(72, 62, 32, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(toPxX(-10), toPxZ(zCenter - 9), 20 * scaleX, 18 * scaleZ);
  };
  drawWear(-49.5);
  drawWear(49.5);

  // Crisp bright FIFA chalk markings
  ctx.strokeStyle = 'rgba(248, 252, 250, 0.95)';
  ctx.fillStyle = 'rgba(248, 252, 250, 0.95)';
  ctx.lineWidth = Math.max(2.4, 0.24 * scaleX);

  ctx.strokeRect(toPxX(-pitchW / 2), toPxZ(-pitchL / 2), pitchW * scaleX, pitchL * scaleZ);

  ctx.beginPath();
  ctx.moveTo(toPxX(-pitchW / 2), toPxZ(0));
  ctx.lineTo(toPxX(pitchW / 2), toPxZ(0));
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(toPxX(0), toPxZ(0), 9.15 * scaleX, 9.15 * scaleZ, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(toPxX(0), toPxZ(0), 0.45 * scaleX, 0.45 * scaleZ, 0, 0, Math.PI * 2);
  ctx.fill();

  const drawEndMarkings = (sign) => {
    const goalLineZ = sign * (pitchL / 2);
    const boxW = 40.32;
    const boxD = 16.5;
    const boxZStart = sign === -1 ? goalLineZ : goalLineZ - boxD;
    ctx.strokeRect(toPxX(-boxW / 2), toPxZ(boxZStart), boxW * scaleX, boxD * scaleZ);

    const sixW = 18.32;
    const sixD = 5.5;
    const sixZStart = sign === -1 ? goalLineZ : goalLineZ - sixD;
    ctx.strokeRect(toPxX(-sixW / 2), toPxZ(sixZStart), sixW * scaleX, sixD * scaleZ);

    const spotZ = goalLineZ - sign * 11;
    ctx.beginPath();
    ctx.ellipse(toPxX(0), toPxZ(spotZ), 0.4 * scaleX, 0.4 * scaleZ, 0, 0, Math.PI * 2);
    ctx.fill();

    const halfAngle = Math.acos((boxD - 11) / 9.15);
    ctx.beginPath();
    ctx.ellipse(
      toPxX(0),
      toPxZ(spotZ),
      9.15 * scaleX,
      9.15 * scaleZ,
      0,
      sign === -1 ? Math.PI / 2 - halfAngle : -Math.PI / 2 - halfAngle,
      sign === -1 ? Math.PI / 2 + halfAngle : -Math.PI / 2 + halfAngle
    );
    ctx.stroke();

    [-pitchW / 2, pitchW / 2].forEach((cx) => {
      const startA =
        sign === -1
          ? cx < 0
            ? 0
            : Math.PI / 2
          : cx < 0
            ? -Math.PI / 2
            : Math.PI;
      ctx.beginPath();
      ctx.ellipse(toPxX(cx), toPxZ(goalLineZ), 1.3 * scaleX, 1.3 * scaleZ, 0, startA, startA + Math.PI / 2);
      ctx.stroke();
    });
  };

  drawEndMarkings(-1);
  drawEndMarkings(1);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createTurfBumpTexture() {
  const size = 256;
  const data = new Uint8Array(size * size * 4);
  for (let i = 0; i < size * size; i += 1) {
    const v = 100 + ((i * 2654435761) % 120);
    const idx = i * 4;
    data[idx] = v;
    data[idx + 1] = v;
    data[idx + 2] = v;
    data[idx + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, size, size);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(36, 52);
  tex.needsUpdate = true;
  return tex;
}

export function createGoalNetTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, size, size);
  ctx.strokeStyle = 'rgba(244, 248, 255, 0.88)';
  ctx.lineWidth = 3.2;

  const step = 32;
  ctx.beginPath();
  for (let x = -size; x <= size * 2; x += step) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x + size, size);
    ctx.moveTo(x, size);
    ctx.lineTo(x + size, 0);
  }
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(10, 4);
  tex.needsUpdate = true;
  return tex;
}

export function createSoccerBallTexture(maxAnisotropy = 4) {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#F6F8FC';
  ctx.fillRect(0, 0, w, h);

  const drawPentagon = (cx, cy, r) => {
    ctx.beginPath();
    for (let i = 0; i < 5; i += 1) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = '#111827';
    ctx.fill();
    ctx.strokeStyle = '#090D16';
    ctx.lineWidth = 3;
    ctx.stroke();

    for (let i = 0; i < 5; i += 1) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      ctx.lineTo(cx + Math.cos(a) * r * 1.9, cy + Math.sin(a) * r * 1.9);
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.45)';
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }
  };

  const rows = [
    { y: 80, cols: 4, offset: 0, r: 44 },
    { y: 256, cols: 6, offset: 85, r: 48 },
    { y: 432, cols: 4, offset: 128, r: 44 },
  ];
  rows.forEach((row) => {
    const step = w / row.cols;
    for (let c = -1; c <= row.cols; c += 1) {
      drawPentagon(c * step + row.offset, row.y, row.r);
    }
  });

  ctx.fillStyle = 'rgba(201, 243, 29, 0.78)';
  ctx.fillRect(0, 250, w, 12);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function createAdBoardTexture(text, bgHex, accentHex, maxAnisotropy = 4) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 64);

  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 0, 512, 5);
  ctx.fillRect(0, 59, 512, 5);

  ctx.fillStyle = '#F8FAFC';
  ctx.font = 'bold 24px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 33);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

export function createKitNumberTexture(num, jerseyHex, trimHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = jerseyHex;
  ctx.fillRect(0, 0, 128, 128);

  // Subtle woven mesh knit pattern
  ctx.fillStyle = 'rgba(0,0,0,0.06)';
  for (let x = 8; x < 128; x += 24) {
    ctx.fillRect(x, 0, 10, 128);
  }

  ctx.fillStyle = trimHex;
  ctx.font = 'bold 74px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(num), 64, 68);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createContactShadowTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.58)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.25)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}
