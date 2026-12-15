import * as THREE from 'three';

export type GothicWindowStyle =
  | 'stained'
  | 'brick'
  | 'monolith'
  | 'cathedral'
  | 'conservatory'
  | 'amber'
  | 'victorian_brick'
  | 'gothic_stone'
  | 'bay_gothic'
  | 'shopfront_brick'
  | 'industrial_brick';

const canvasCache = new Map<string, HTMLCanvasElement>();
const textureCache = new Map<string, THREE.CanvasTexture>();
const derivedNormalCanvasCache = new WeakMap<HTMLCanvasElement, Map<string, HTMLCanvasElement>>();
const derivedNormalTexCache = new WeakMap<HTMLCanvasElement, Map<string, THREE.CanvasTexture>>();
const derivedRoughnessCanvasCache = new WeakMap<HTMLCanvasElement, Map<string, HTMLCanvasElement>>();
const derivedRoughnessTexCache = new WeakMap<HTMLCanvasElement, Map<string, THREE.CanvasTexture>>();

function configureCanvasTexture(
  tex: THREE.CanvasTexture,
  isColor: boolean,
  wrap: boolean
): THREE.CanvasTexture {
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 2;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  if (wrap) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
  }
  return tex;
}

function getOrCreateCachedTexture(
  key: string,
  width: number,
  height: number,
  isColor: boolean,
  wrap: boolean,
  draw: (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => void
): THREE.CanvasTexture {
  const existing = textureCache.get(key);
  if (existing) return existing;

  let canvas = canvasCache.get(key);
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      draw(ctx, canvas);
    }
    canvasCache.set(key, canvas);
  }

  const tex = configureCanvasTexture(new THREE.CanvasTexture(canvas), isColor, wrap);
  textureCache.set(key, tex);
  tex.addEventListener('dispose', () => {
    if (textureCache.get(key) === tex) {
      textureCache.delete(key);
    }
  });
  return tex;
}

function safeClip(ctx: CanvasRenderingContext2D): void {
  if (typeof ctx.clip === 'function') {
    ctx.clip();
  }
}

function safeEllipse(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  rot: number,
  start: number,
  end: number
): void {
  if (typeof ctx.ellipse === 'function') {
    ctx.ellipse(x, y, rx, ry, rot, start, end);
  } else {
    ctx.arc(x, y, Math.max(rx, ry), start, end);
  }
}

function seededRand(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function tracePointedLancet(
  ctx: CanvasRenderingContext2D,
  cx: number,
  topY: number,
  springY: number,
  bottomY: number,
  halfW: number
): void {
  ctx.beginPath();
  ctx.moveTo(cx - halfW, bottomY);
  ctx.lineTo(cx - halfW, springY);
  ctx.quadraticCurveTo(cx - halfW, topY + (springY - topY) * 0.28, cx, topY);
  ctx.quadraticCurveTo(cx + halfW, topY + (springY - topY) * 0.28, cx + halfW, springY);
  ctx.lineTo(cx + halfW, bottomY);
  ctx.closePath();
}

function traceRoundArch(
  ctx: CanvasRenderingContext2D,
  cx: number,
  topY: number,
  springY: number,
  bottomY: number,
  halfW: number
): void {
  ctx.beginPath();
  ctx.moveTo(cx - halfW, bottomY);
  ctx.lineTo(cx - halfW, springY);
  ctx.quadraticCurveTo(cx - halfW, topY, cx, topY);
  ctx.quadraticCurveTo(cx + halfW, topY, cx + halfW, springY);
  ctx.lineTo(cx + halfW, bottomY);
  ctx.closePath();
}

function drawAshlarCourses(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  blockW: number,
  blockH: number,
  baseR: number,
  baseG: number,
  baseB: number,
  mortarHex: string,
  seed: number,
  bevelHighlight = true,
  mossySeams = false
): void {
  ctx.fillStyle = mortarHex;
  ctx.fillRect(0, 0, w, h);

  const rand = seededRand(seed);
  const rows = Math.round(h / blockH);
  for (let r = 0; r < rows; r++) {
    const y = r * blockH;
    const offset = (r % 2) * (blockW * 0.5);
    for (let x = -blockW; x < w + blockW; x += blockW) {
      const n = Math.floor((rand() - 0.5) * 14);
      const streak = ((x * 7 + y * 13) % 9) - 4;
      const cr = Math.max(6, Math.min(255, baseR + n + streak));
      const cg = Math.max(6, Math.min(255, baseG + n + streak));
      const cb = Math.max(9, Math.min(255, baseB + n + streak));
      const bx = x + offset + 1;
      const by = y + 1;
      const bw = blockW - 2;
      const bh = blockH - 2;

      ctx.fillStyle = `rgb(${cr}, ${cg}, ${cb})`;
      ctx.fillRect(bx, by, bw, bh);

      // Subtle vertical stone tooling gradient inside each block
      const blockGrad = ctx.createLinearGradient(bx, by, bx, by + bh);
      blockGrad.addColorStop(0, 'rgba(180, 195, 230, 0.045)');
      blockGrad.addColorStop(0.55, 'rgba(0, 0, 0, 0)');
      blockGrad.addColorStop(1, 'rgba(0, 0, 0, 0.22)');
      ctx.fillStyle = blockGrad;
      ctx.fillRect(bx, by, bw, bh);

      if (bevelHighlight) {
        ctx.fillStyle = 'rgba(190, 205, 240, 0.06)';
        ctx.fillRect(bx, by, bw, 1.8);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
        ctx.fillRect(bx, by + bh - 2.2, bw, 2.2);
      }

      if (mossySeams && rand() > 0.72) {
        ctx.fillStyle = 'rgba(34, 56, 44, 0.24)';
        ctx.fillRect(bx + 2, by + bh - 4, bw * (0.35 + rand() * 0.45), 3);
      }
    }
  }
}

function drawRainWeatheringStreaks(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  seed: number,
  density = 38
): void {
  const rand = seededRand(seed);
  for (let i = 0; i < density; i++) {
    const sx = Math.floor(rand() * w);
    const sy = Math.floor(rand() * h * 0.85);
    const len = 36 + rand() * 110;
    const sw = 2 + rand() * 5;
    const grad = ctx.createLinearGradient(sx, sy, sx, sy + len);
    grad.addColorStop(0, `rgba(4, 3, 7, ${0.14 + rand() * 0.22})`);
    grad.addColorStop(1, 'rgba(4, 3, 7, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(sx, sy, sw, len);

    if (rand() > 0.62) {
      ctx.fillStyle = 'rgba(165, 185, 225, 0.025)';
      ctx.fillRect(sx + sw * 0.3, sy + 4, 1, len * 0.6);
    }
  }
}

function drawWeatheringAndButtresses(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rowStride: number,
  corniceColor: string,
  pilasterColor: string,
  withCorbels: boolean
): void {
  // Subtle soot/rain weathering streaks beneath horizontal string-courses
  for (let y = 128; y < h; y += rowStride) {
    const grad = ctx.createLinearGradient(0, y + 10, 0, y + 40);
    grad.addColorStop(0, 'rgba(3, 2, 6, 0.48)');
    grad.addColorStop(1, 'rgba(3, 2, 6, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, y + 10, w, 30);

    ctx.fillStyle = corniceColor;
    ctx.fillRect(0, y, w, 8);
    // Moonlight rim highlight on upper cornice bevel
    ctx.fillStyle = 'rgba(185, 205, 240, 0.11)';
    ctx.fillRect(0, y, w, 1.8);
    ctx.fillStyle = '#060509';
    ctx.fillRect(0, y + 8, w, 4);

    if (withCorbels) {
      ctx.fillStyle = corniceColor;
      for (let dx = 6; dx < w; dx += 16) {
        ctx.fillRect(dx, y + 12, 6, 5);
        ctx.fillStyle = 'rgba(185, 205, 240, 0.06)';
        ctx.fillRect(dx, y + 12, 6, 1.2);
        ctx.fillStyle = corniceColor;
      }
    }
  }

  // Vertical carved stone buttress pilasters (tiles cleanly at x = 0 and x = 512)
  for (let x = 0; x <= w; x += 128) {
    ctx.fillStyle = pilasterColor;
    ctx.fillRect(x - 8, 0, 16, h);
    ctx.fillStyle = 'rgba(185, 205, 240, 0.07)';
    ctx.fillRect(x - 8, 0, 2.5, h);
    ctx.fillStyle = 'rgba(4, 3, 8, 0.74)';
    ctx.fillRect(x + 5, 0, 5, h);
  }
}

function drawWroughtIronBalcony(
  ctx: CanvasRenderingContext2D,
  cx: number,
  sillY: number,
  halfW: number
): void {
  ctx.fillStyle = '#09080e';
  ctx.fillRect(cx - halfW - 4, sillY, (halfW + 4) * 2, 6);
  ctx.fillStyle = 'rgba(185, 205, 238, 0.09)';
  ctx.fillRect(cx - halfW - 4, sillY, (halfW + 4) * 2, 1.5);

  ctx.strokeStyle = '#13111c';
  ctx.lineWidth = 1.9;
  for (let bx = cx - halfW; bx <= cx + halfW; bx += 7) {
    ctx.beginPath();
    ctx.moveTo(bx, sillY - 13);
    ctx.lineTo(bx, sillY + 2);
    ctx.stroke();
  }
  // Top & mid rail + refined wrought-iron scroll loops
  ctx.beginPath();
  ctx.moveTo(cx - halfW - 2, sillY - 13);
  ctx.lineTo(cx + halfW + 2, sillY - 13);
  ctx.moveTo(cx - halfW - 1, sillY - 5);
  ctx.lineTo(cx + halfW + 1, sillY - 5);
  ctx.stroke();

  ctx.lineWidth = 1.3;
  for (let sx = cx - halfW + 7; sx <= cx + halfW - 7; sx += 14) {
    ctx.beginPath();
    ctx.arc(sx, sillY - 9, 3.2, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function drawDiamondLeadLattice(
  ctx: CanvasRenderingContext2D,
  cx: number,
  topY: number,
  bottomY: number,
  halfW: number,
  step = 11
): void {
  ctx.strokeStyle = 'rgba(10, 8, 15, 0.78)';
  ctx.lineWidth = 1.25;
  for (let y = topY - halfW * 2; y < bottomY + halfW * 2; y += step) {
    ctx.beginPath();
    ctx.moveTo(cx - halfW - 4, y);
    ctx.lineTo(cx + halfW + 4, y + halfW * 2 + 8);
    ctx.moveTo(cx + halfW + 4, y);
    ctx.lineTo(cx - halfW - 4, y + halfW * 2 + 8);
    ctx.stroke();
  }
}

function drawCandlelitSashInterior(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  halfW: number,
  topY: number,
  bottomY: number,
  accentHex: string,
  variant: number
): void {
  const x0 = cx - halfW - 2;
  const w = (halfW + 2) * 2;
  const h = bottomY - topY + 4;

  // Deep nocturnal room shell
  ctx.fillStyle = '#240b07';
  ctx.fillRect(x0, topY - 2, w, h);

  // Off-center candle/table lamp depth gradient
  const gx = cx + ((variant % 3) - 1) * 4;
  const gy = cy + 10;
  const grad = ctx.createRadialGradient(gx, gy, 2, cx, cy + 2, Math.max(halfW * 2.1, h * 0.56));
  grad.addColorStop(0, '#fff2c4');
  grad.addColorStop(0.28, '#f5bc58');
  grad.addColorStop(0.58, accentHex);
  grad.addColorStop(0.86, '#5c1d0d');
  grad.addColorStop(1, '#200a07');
  ctx.fillStyle = grad;
  ctx.fillRect(x0, topY - 2, w, h);

  // Subtle room ceiling shadow & subtle distant shelf/lamp silhouette
  const topShade = ctx.createLinearGradient(cx, topY, cx, topY + h * 0.35);
  topShade.addColorStop(0, 'rgba(16, 6, 8, 0.65)');
  topShade.addColorStop(1, 'rgba(16, 6, 8, 0)');
  ctx.fillStyle = topShade;
  ctx.fillRect(x0, topY - 2, w, h * 0.38);

  // Soft velvet drapery shadows on left & right sides
  ctx.fillStyle = 'rgba(30, 8, 12, 0.72)';
  ctx.beginPath();
  ctx.moveTo(cx - halfW - 1, topY - 2);
  ctx.lineTo(cx - halfW * 0.34, topY - 2);
  ctx.quadraticCurveTo(cx - halfW * 0.55, cy + 4, cx - halfW - 1, bottomY + 2);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(cx + halfW + 1, topY - 2);
  ctx.lineTo(cx + halfW * 0.34, topY - 2);
  ctx.quadraticCurveTo(cx + halfW * 0.55, cy + 4, cx + halfW + 1, bottomY + 2);
  ctx.closePath();
  ctx.fill();

  // Delicate rain-bead vertical highlight over glass
  ctx.fillStyle = 'rgba(205, 225, 250, 0.07)';
  ctx.fillRect(cx - halfW * 0.55, topY + 4, 1.5, h - 10);
  ctx.fillRect(cx + halfW * 0.35, topY + 8, 1.2, h - 16);
}

function drawUnlitMoonlitGlass(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  halfW: number,
  topY: number,
  bottomY: number
): void {
  const x0 = cx - halfW - 2;
  const w = (halfW + 2) * 2;
  const h = bottomY - topY + 4;
  ctx.fillStyle = '#0c0e18';
  ctx.fillRect(x0, topY - 2, w, h);

  // Subtle moonlight sky sheen
  ctx.fillStyle = 'rgba(145, 175, 225, 0.085)';
  ctx.beginPath();
  ctx.moveTo(cx - halfW, cy - 6);
  ctx.lineTo(cx + halfW, topY + 6);
  ctx.lineTo(cx + halfW, topY + 22);
  ctx.lineTo(cx - halfW, cy + 12);
  ctx.closePath();
  ctx.fill();
}

function renderCathedralTexture(ctx: CanvasRenderingContext2D, accentHex: string): void {
  // Weathered nocturnal charcoal-limestone ashlar blocks (#26242d - #3a3744 range)
  drawAshlarCourses(ctx, 512, 1024, 64, 32, 34, 32, 43, '#0a090e', 41801, true, true);
  drawRainWeatheringStreaks(ctx, 512, 1024, 41809, 44);
  drawWeatheringAndButtresses(ctx, 512, 1024, 146, '#2e2b38', 'rgba(38, 35, 48, 0.88)', true);

  const stainedJewels = [
    { core: '#fff3ce', mid: accentHex, edge: '#5c141d' }, // Antique amber & ruby
    { core: '#ffe8b8', mid: '#c9433a', edge: '#3d0b14' }, // Deep ruby & gold
    { core: '#fff0c8', mid: '#d99e3b', edge: '#4d230a' }, // Antique amber
    { core: '#e3efff', mid: '#4879bf', edge: '#1a1a42' }  // Deep sapphire jewel
  ];

  const cols = 4;
  const rows = 7;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = 64 + c * 128;
      const cy = 74 + r * 146;
      const lit = (r * 7 + c * 11) % 6 !== 0;

      ctx.save();
      // Rainwater patina streak beneath stone sill
      const sillStreak = ctx.createLinearGradient(cx, cy + 48, cx, cy + 88);
      sillStreak.addColorStop(0, 'rgba(4, 3, 7, 0.42)');
      sillStreak.addColorStop(1, 'rgba(4, 3, 7, 0)');
      ctx.fillStyle = sillStreak;
      ctx.fillRect(cx - 28, cy + 48, 56, 40);

      // Miniature carved rose medallion directly above each lancet window
      const roseY = cy - 61;
      ctx.fillStyle = '#272432';
      ctx.beginPath();
      ctx.arc(cx, roseY, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#08070c';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, roseY, 8.5, 0, Math.PI * 2);
      if (lit) {
        const rg = ctx.createRadialGradient(cx, roseY, 1, cx, roseY, 9);
        rg.addColorStop(0, '#fff5d4');
        rg.addColorStop(0.55, r % 2 === 0 ? '#c9433a' : accentHex);
        rg.addColorStop(1, '#360e14');
        ctx.fillStyle = rg;
      } else {
        ctx.fillStyle = '#11121d';
      }
      ctx.fill();
      ctx.strokeStyle = '#09080f';
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(cx, roseY);
        ctx.lineTo(cx + Math.cos(a) * 8.5, roseY + Math.sin(a) * 8.5);
        ctx.stroke();
      }

      // Deep splayed carved limestone lancet surround + hood moulding
      tracePointedLancet(ctx, cx, cy - 49, cy - 11, cy + 46, 30);
      ctx.fillStyle = '#2c2938';
      ctx.fill();
      ctx.strokeStyle = '#09080e';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Inner bevel step
      tracePointedLancet(ctx, cx, cy - 45, cy - 11, cy + 42, 25);
      ctx.fillStyle = '#181622';
      ctx.fill();

      // Glowing stained glass pane clipped cleanly
      tracePointedLancet(ctx, cx, cy - 41, cy - 10, cy + 39, 21);
      ctx.save();
      safeClip(ctx);

      if (lit) {
        const pal = stainedJewels[(r * 3 + c) % stainedJewels.length];
        const grad = ctx.createRadialGradient(cx, cy + 6, 3, cx, cy, 46);
        grad.addColorStop(0, pal.core);
        grad.addColorStop(0.45, pal.mid);
        grad.addColorStop(1, pal.edge);
        ctx.fillStyle = grad;
        ctx.fillRect(cx - 24, cy - 44, 48, 86);

        // Jewel border band
        ctx.strokeStyle = 'rgba(165, 32, 46, 0.55)';
        ctx.lineWidth = 2.6;
        ctx.strokeRect(cx - 19, cy - 22, 38, 58);

        drawDiamondLeadLattice(ctx, cx, cy - 42, cy + 40, 22, 10);
      } else {
        drawUnlitMoonlitGlass(ctx, cx, cy, 22, cy - 42, cy + 40);
      }
      ctx.restore();

      // Carved stone trefoil tracery mullions
      ctx.strokeStyle = '#171520';
      ctx.lineWidth = 3.2;
      tracePointedLancet(ctx, cx, cy - 41, cy - 10, cy + 39, 21);
      ctx.stroke();

      // Twin sub-lancets + central mullion + trefoil spandrel cusps
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 22);
      ctx.lineTo(cx, cy + 39);
      ctx.moveTo(cx - 21, cy + 8);
      ctx.lineTo(cx + 21, cy + 8);
      ctx.stroke();

      // Left & right sub-arches meeting central mullion
      ctx.beginPath();
      ctx.moveTo(cx - 21, cy - 6);
      ctx.quadraticCurveTo(cx - 10.5, cy - 22, cx, cy - 6);
      ctx.moveTo(cx, cy - 6);
      ctx.quadraticCurveTo(cx + 10.5, cy - 22, cx + 21, cy - 6);
      ctx.stroke();

      // Trefoil ring in the lancet head
      ctx.beginPath();
      ctx.arc(cx, cy - 26, 6.5, 0, Math.PI * 2);
      ctx.stroke();

      // Projecting sill with moonlight rim
      ctx.fillStyle = '#363242';
      ctx.fillRect(cx - 33, cy + 40, 66, 6);
      ctx.fillStyle = 'rgba(195, 210, 242, 0.12)';
      ctx.fillRect(cx - 33, cy + 40, 66, 1.5);
      ctx.fillStyle = '#07060b';
      ctx.fillRect(cx - 31, cy + 46, 62, 4);
      ctx.restore();
    }
  }
}

function renderBrickTexture(
  ctx: CanvasRenderingContext2D,
  accentHex: string,
  industrial = false
): void {
  // Deep rain-darkened Victorian soot-brick (#2c181d - #46242a) & damp mortar (#0c070a)
  ctx.fillStyle = '#0b0709';
  ctx.fillRect(0, 0, 512, 1024);

  const rand = seededRand(industrial ? 84211 : 93777);
  const brickW = 32;
  const brickH = 16;
  const rows = 1024 / brickH;
  for (let r = 0; r < rows; r++) {
    const y = r * brickH;
    const offset = (r % 2) * (brickW * 0.5);
    for (let x = -brickW; x < 512 + brickW; x += brickW) {
      const roll = rand();
      const clinker = roll > (industrial ? 0.78 : 0.85);
      const v = Math.floor((rand() - 0.5) * 14);
      const bx = x + offset + 1;
      const by = y + 1;
      const bw = brickW - 2;
      const bh = brickH - 2;

      if (clinker) {
        ctx.fillStyle = `rgb(${24 + v}, ${14 + Math.floor(v * 0.4)}, ${18 + Math.floor(v * 0.4)})`;
      } else if (industrial) {
        ctx.fillStyle = `rgb(${46 + v}, ${20 + Math.floor(v * 0.45)}, ${24 + Math.floor(v * 0.45)})`;
      } else {
        ctx.fillStyle = `rgb(${54 + v}, ${25 + Math.floor(v * 0.45)}, ${30 + Math.floor(v * 0.45)})`;
      }
      ctx.fillRect(bx, by, bw, bh);

      // Damp brick top rim & bottom mortar shadow
      ctx.fillStyle = 'rgba(210, 165, 175, 0.05)';
      ctx.fillRect(bx, by, bw, 1.5);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
      ctx.fillRect(bx, by + bh - 1.5, bw, 1.5);
    }
  }

  drawRainWeatheringStreaks(ctx, 512, 1024, industrial ? 30221 : 93791, 48);

  // Carved sandstone string-courses & brick pier pilasters
  drawWeatheringAndButtresses(
    ctx,
    512,
    1024,
    146,
    industrial ? '#2c2529' : '#3a2c28',
    industrial ? 'rgba(30, 18, 22, 0.86)' : 'rgba(38, 19, 24, 0.84)',
    false
  );

  // Industrial cast-iron star tie-plates along spandrels
  if (industrial) {
    for (let y = 136; y < 1024; y += 146) {
      for (let x = 128; x <= 384; x += 128) {
        ctx.fillStyle = '#14131a';
        ctx.beginPath();
        ctx.arc(x, y, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(180, 195, 225, 0.14)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }

  const cols = 4;
  const rowsWin = 7;
  for (let r = 0; r < rowsWin; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = 64 + c * 128;
      const cy = 74 + r * 146;
      const lit = (r * 5 + c * 9) % 5 !== 0;

      ctx.save();
      // Rain streak weathering underneath window sill
      const streak = ctx.createLinearGradient(cx, cy + 44, cx, cy + 88);
      streak.addColorStop(0, 'rgba(3, 2, 5, 0.48)');
      streak.addColorStop(1, 'rgba(3, 2, 5, 0)');
      ctx.fillStyle = streak;
      ctx.fillRect(cx - 28, cy + 44, 56, 44);

      if (industrial) {
        // Arched brick voussoir surround & industrial iron-mullion factory window
        traceRoundArch(ctx, cx, cy - 48, cy - 18, cy + 42, 34);
        ctx.fillStyle = '#2d1a1f';
        ctx.fill();
        ctx.strokeStyle = '#090608';
        ctx.lineWidth = 1.8;
        ctx.stroke();

        traceRoundArch(ctx, cx, cy - 42, cy - 16, cy + 38, 28);
        ctx.fillStyle = '#100d12';
        ctx.fill();

        traceRoundArch(ctx, cx, cy - 39, cy - 15, cy + 36, 25);
        ctx.save();
        safeClip(ctx);
        if (lit) {
          // Concentrated warm sewing-lamp pool near lower workbench
          const grad = ctx.createRadialGradient(cx + ((c % 2) * 8 - 4), cy + 16, 3, cx, cy + 6, 44);
          grad.addColorStop(0, '#fff3c4');
          grad.addColorStop(0.38, '#f0a648');
          grad.addColorStop(0.74, '#7d2f14');
          grad.addColorStop(1, '#240c0a');
          ctx.fillStyle = grad;
          ctx.fillRect(cx - 28, cy - 42, 56, 82);

          // Subtle industrial pendant shade & workbench silhouette
          ctx.fillStyle = 'rgba(18, 8, 10, 0.65)';
          ctx.beginPath();
          ctx.moveTo(cx - 8, cy - 4);
          ctx.lineTo(cx + 8, cy - 4);
          ctx.lineTo(cx + 4, cy - 11);
          ctx.lineTo(cx - 4, cy - 11);
          ctx.closePath();
          ctx.fill();
        } else {
          drawUnlitMoonlitGlass(ctx, cx, cy, 26, cy - 40, cy + 38);
        }
        ctx.restore();

        // Crisp 3x4 iron factory muntin grid
        ctx.strokeStyle = '#121017';
        ctx.lineWidth = 2;
        for (const mx of [cx - 12, cx, cx + 12]) {
          ctx.beginPath();
          ctx.moveTo(mx, cy - 39);
          ctx.lineTo(mx, cy + 36);
          ctx.stroke();
        }
        for (const my of [cy - 16, cy + 2, cy + 20]) {
          ctx.beginPath();
          ctx.moveTo(cx - 26, my);
          ctx.lineTo(cx + 26, my);
          ctx.stroke();
        }

        // Heavy stone industrial sill
        ctx.fillStyle = '#332c30';
        ctx.fillRect(cx - 35, cy + 37, 70, 6);
        ctx.fillStyle = 'rgba(185, 200, 230, 0.10)';
        ctx.fillRect(cx - 35, cy + 37, 70, 1.5);
        ctx.fillStyle = '#070508';
        ctx.fillRect(cx - 33, cy + 43, 66, 4);
      } else {
        // Carved sandstone lintel with keystone
        traceRoundArch(ctx, cx, cy - 48, cy - 22, cy + 42, 29);
        ctx.fillStyle = '#382c27';
        ctx.fill();
        ctx.fillStyle = 'rgba(195, 205, 232, 0.08)';
        ctx.fillRect(cx - 6, cy - 51, 12, 2);
        ctx.fillStyle = '#483931';
        ctx.fillRect(cx - 5, cy - 51, 10, 12);

        // Dark oiled wood outer casing
        traceRoundArch(ctx, cx, cy - 42, cy - 20, cy + 40, 23);
        ctx.fillStyle = '#120b0c';
        ctx.fill();

        // Sash glass pane
        traceRoundArch(ctx, cx, cy - 38, cy - 18, cy + 37, 19);
        ctx.save();
        safeClip(ctx);

        if (lit) {
          drawCandlelitSashInterior(ctx, cx, cy, 19, cy - 38, cy + 37, accentHex, r * 4 + c);
        } else {
          drawUnlitMoonlitGlass(ctx, cx, cy, 19, cy - 38, cy + 37);
        }
        ctx.restore();

        // Crisp Victorian 6-over-6 sash mullions
        ctx.strokeStyle = '#140c0d';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 38);
        ctx.lineTo(cx, cy + 37);
        ctx.moveTo(cx - 19, cy - 12);
        ctx.lineTo(cx + 19, cy - 12);
        ctx.moveTo(cx - 19, cy + 12);
        ctx.lineTo(cx + 19, cy + 12);
        ctx.stroke();

        // Meeting rail
        ctx.fillStyle = '#1c1112';
        ctx.fillRect(cx - 21, cy - 2, 42, 4);

        // Carved sandstone sill with moonlight top edge
        ctx.fillStyle = '#3f312b';
        ctx.fillRect(cx - 32, cy + 38, 64, 6);
        ctx.fillStyle = 'rgba(195, 210, 235, 0.1)';
        ctx.fillRect(cx - 32, cy + 38, 64, 1.5);
        ctx.fillStyle = '#080506';
        ctx.fillRect(cx - 30, cy + 44, 60, 4);

        // Wrought-iron Juliet balcony guard on alternating floors
        if (r % 2 === 1) {
          drawWroughtIronBalcony(ctx, cx, cy + 36, 25);
        }
      }
      ctx.restore();
    }
  }
}

function renderMonolithTexture(ctx: CanvasRenderingContext2D, accentHex: string): void {
  // Bay Street Gothic-Deco dark charcoal-ashlar & fluted granite base (#191923 - #2a2a38)
  drawAshlarCourses(ctx, 512, 1024, 64, 32, 24, 24, 33, '#0a0a10', 61209, true, false);
  drawRainWeatheringStreaks(ctx, 512, 1024, 61217, 32);

  // Fluted vertical granite piers at every bay boundary
  for (let x = 0; x <= 512; x += 128) {
    ctx.fillStyle = '#1e1f2c';
    ctx.fillRect(x - 16, 0, 32, 1024);
    for (let fx = x - 12; fx <= x + 10; fx += 6) {
      ctx.fillStyle = '#090910';
      ctx.fillRect(fx, 0, 2.5, 1024);
      ctx.fillStyle = 'rgba(185, 200, 235, 0.08)';
      ctx.fillRect(fx + 2.5, 0, 1.5, 1024);
    }
  }

  // Tarnished antique-brass spandrel bands between stories
  for (let y = 126; y < 1024; y += 146) {
    const brassGrad = ctx.createLinearGradient(0, y, 0, y + 18);
    brassGrad.addColorStop(0, '#5a4320');
    brassGrad.addColorStop(0.5, '#3b2b14');
    brassGrad.addColorStop(1, '#1e160a');
    ctx.fillStyle = brassGrad;
    ctx.fillRect(0, y, 512, 18);
    ctx.fillStyle = 'rgba(225, 195, 130, 0.14)';
    ctx.fillRect(0, y, 512, 1.5);

    // Deco stepped geometric notches in brass spandrels
    ctx.fillStyle = '#6e5227';
    for (let dx = 28; dx < 512; dx += 64) {
      ctx.fillRect(dx, y + 4, 8, 10);
      ctx.fillRect(dx - 4, y + 7, 16, 4);
    }
    ctx.fillStyle = '#07070c';
    ctx.fillRect(0, y + 18, 512, 3);
  }

  // Tall luminous warm-ivory lancet tower windows (2 slim twin lancets per bay)
  const cols = 4;
  const rows = 7;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const bayCx = 64 + c * 128;
      const cy = 66 + r * 146;

      for (const side of [-20, 20]) {
        const cx = bayCx + side;
        const lit = (r * 3 + c * 7 + (side > 0 ? 1 : 0)) % 4 !== 0;

        // Stepped gothic-deco granite frame
        tracePointedLancet(ctx, cx, cy - 52, cy - 26, cy + 54, 16);
        ctx.fillStyle = '#232433';
        ctx.fill();

        tracePointedLancet(ctx, cx, cy - 48, cy - 24, cy + 50, 12.5);
        ctx.save();
        safeClip(ctx);

        if (lit) {
          drawCandlelitSashInterior(ctx, cx, cy, 13, cy - 48, cy + 50, accentHex, r * 3 + c);

          // Subtle antique-brass horizontal transom bars
          ctx.fillStyle = '#241b10';
          for (let my = cy - 22; my <= cy + 30; my += 18) {
            ctx.fillRect(cx - 14, my, 28, 2.2);
          }
        } else {
          drawUnlitMoonlitGlass(ctx, cx, cy, 13, cy - 48, cy + 50);
        }
        ctx.restore();

        // Thin tarnished-brass lancet trim
        ctx.strokeStyle = '#5c4421';
        ctx.lineWidth = 1.6;
        tracePointedLancet(ctx, cx, cy - 48, cy - 24, cy + 50, 12.5);
        ctx.stroke();
      }
    }
  }
}

function renderConservatoryTexture(ctx: CanvasRenderingContext2D, _accentHex: string): void {
  // Deep dark wrought-iron glasshouse framing over nocturnal slate dado bands
  ctx.fillStyle = '#0b1114';
  ctx.fillRect(0, 0, 512, 1024);

  // Horizontal wrought-iron spandrel girders & slate dwarf-walls
  for (let y = 128; y < 1024; y += 146) {
    ctx.fillStyle = '#151c20';
    ctx.fillRect(0, y, 512, 16);
    ctx.fillStyle = 'rgba(175, 210, 200, 0.1)';
    ctx.fillRect(0, y, 512, 1.5);
    ctx.fillStyle = '#070a0c';
    ctx.fillRect(0, y + 16, 512, 3);
    // Rivet highlights
    ctx.fillStyle = 'rgba(160, 200, 185, 0.16)';
    for (let rx = 8; rx < 512; rx += 16) {
      ctx.fillRect(rx, y + 6, 3, 3);
    }
  }

  // Vertical iron stanchions
  for (let x = 0; x <= 512; x += 128) {
    ctx.fillStyle = '#141a1e';
    ctx.fillRect(x - 6, 0, 12, 1024);
    ctx.fillStyle = 'rgba(170, 210, 190, 0.1)';
    ctx.fillRect(x - 6, 0, 2, 1024);
  }

  const cols = 4;
  const rows = 7;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = 64 + c * 128;
      const cy = 72 + r * 146;
      const lit = (r * 3 + c * 5) % 7 !== 0;

      ctx.save();
      traceRoundArch(ctx, cx, cy - 52, cy - 16, cy + 52, 46);
      ctx.save();
      safeClip(ctx);

      if (lit) {
        // Warm emerald-amber botanical interior glow
        const grad = ctx.createRadialGradient(cx, cy - 8, 6, cx, cy + 12, 68);
        grad.addColorStop(0, '#fff2b8');
        grad.addColorStop(0.32, '#9cd670');
        grad.addColorStop(0.68, '#266d4a');
        grad.addColorStop(1, '#092018');
        ctx.fillStyle = grad;
        ctx.fillRect(cx - 48, cy - 54, 96, 110);

        // Hanging warm conservatory lamp orb
        ctx.fillStyle = '#fff9d6';
        ctx.beginPath();
        ctx.arc(cx, cy - 22, 5, 0, Math.PI * 2);
        ctx.fill();

        // Leafy palm & fern frond silhouettes behind the glass
        ctx.strokeStyle = 'rgba(8, 24, 17, 0.74)';
        ctx.fillStyle = 'rgba(8, 24, 17, 0.74)';
        ctx.lineWidth = 2.2;
        const baseLeafX = cx + ((c + r) % 2 === 0 ? -18 : 18);
        const dir = (c + r) % 2 === 0 ? 1 : -1;
        ctx.beginPath();
        ctx.moveTo(baseLeafX, cy + 54);
        ctx.quadraticCurveTo(baseLeafX + dir * 16, cy + 8, baseLeafX + dir * 32, cy - 16);
        ctx.stroke();

        for (let f = 0; f < 6; f++) {
          const t = 0.22 + f * 0.14;
          const fx = baseLeafX + dir * 32 * t;
          const fy = cy + 54 - 70 * t;
          ctx.beginPath();
          safeEllipse(ctx, fx + dir * 9, fy - 3, 10, 3.2, dir * -0.45, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          safeEllipse(ctx, fx - dir * 7, fy + 2, 9, 2.8, dir * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        drawUnlitMoonlitGlass(ctx, cx, cy, 46, cy - 52, cy + 52);
      }

      // Delicate wrought-iron glasshouse grid inside arch
      ctx.strokeStyle = '#0e1418';
      ctx.lineWidth = 2;
      for (const mx of [cx - 22, cx, cx + 22]) {
        ctx.beginPath();
        ctx.moveTo(mx, cy - 54);
        ctx.lineTo(mx, cy + 54);
        ctx.stroke();
      }
      for (const my of [cy - 18, cy + 6, cy + 30]) {
        ctx.beginPath();
        ctx.moveTo(cx - 48, my);
        ctx.lineTo(cx + 48, my);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(cx, cy - 16, 46, Math.PI, 0);
      ctx.stroke();
      ctx.restore();

      // Heavy iron arch surround
      ctx.strokeStyle = '#182226';
      ctx.lineWidth = 3.5;
      traceRoundArch(ctx, cx, cy - 52, cy - 16, cy + 52, 46);
      ctx.stroke();
      ctx.restore();
    }
  }
}

function renderStainedGothicTexture(ctx: CanvasRenderingContext2D, accentHex: string): void {
  // Nocturnal gothic charcoal-stone & jewel-toned leaded stained-glass lancets
  drawAshlarCourses(ctx, 512, 1024, 64, 32, 26, 24, 35, '#09080e', 19042, true, true);
  drawRainWeatheringStreaks(ctx, 512, 1024, 19051, 36);
  drawWeatheringAndButtresses(ctx, 512, 1024, 146, '#2a2639', 'rgba(36, 33, 48, 0.84)', true);

  const stainedPalette = [accentHex, '#e2a842', '#b83c3c', '#4c7cc2', '#8f52a8'];
  const cols = 4;
  const rows = 7;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = 64 + c * 128;
      const cy = 74 + r * 146;
      const lit = (r * 7 + c * 13) % 5 !== 0;
      const tint = stainedPalette[(r + c) % stainedPalette.length];

      ctx.save();
      if (lit) {
        const halo = ctx.createRadialGradient(cx, cy + 4, 8, cx, cy + 4, 54);
        halo.addColorStop(0, 'rgba(255, 190, 90, 0.18)');
        halo.addColorStop(1, 'rgba(255, 160, 60, 0)');
        ctx.fillStyle = halo;
        ctx.fillRect(cx - 56, cy - 58, 112, 116);
      }

      // Carved stone hood-moulding arch surround
      tracePointedLancet(ctx, cx, cy - 53, cy - 12, cy + 44, 29);
      ctx.fillStyle = '#2d293c';
      ctx.fill();
      ctx.strokeStyle = '#08070d';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Inner lancet glass
      tracePointedLancet(ctx, cx, cy - 46, cy - 10, cy + 39, 21.5);
      ctx.save();
      safeClip(ctx);
      if (lit) {
        const grad = ctx.createRadialGradient(cx, cy + 8, 4, cx, cy, 48);
        grad.addColorStop(0, '#fff4cf');
        grad.addColorStop(0.42, tint);
        grad.addColorStop(1, '#36130b');
        ctx.fillStyle = grad;
        ctx.fillRect(cx - 24, cy - 48, 48, 92);
        drawDiamondLeadLattice(ctx, cx, cy - 46, cy + 40, 22, 11);
      } else {
        drawUnlitMoonlitGlass(ctx, cx, cy, 22, cy - 46, cy + 40);
      }
      ctx.restore();

      // Gothic trefoil tracery & lead mullions
      ctx.strokeStyle = '#09080e';
      ctx.lineWidth = 2.8;
      tracePointedLancet(ctx, cx, cy - 46, cy - 10, cy + 39, 21.5);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx, cy - 44);
      ctx.lineTo(cx, cy + 39);
      ctx.moveTo(cx - 21, cy + 6);
      ctx.lineTo(cx + 21, cy + 6);
      ctx.moveTo(cx - 21, cy - 14);
      ctx.lineTo(cx + 21, cy - 14);
      ctx.stroke();

      // Rose tracery ring in arch apex
      ctx.beginPath();
      ctx.arc(cx, cy - 26, 7.5, 0, Math.PI * 2);
      ctx.stroke();

      // Projecting sill
      ctx.fillStyle = '#363144';
      ctx.fillRect(cx - 32, cy + 39, 64, 5);
      ctx.fillStyle = 'rgba(195, 210, 240, 0.1)';
      ctx.fillRect(cx - 32, cy + 39, 64, 1.4);

      if (r % 2 === 1) {
        drawWroughtIronBalcony(ctx, cx, cy + 37, 27);
      }
      ctx.restore();
    }
  }
}

function paintShopfrontBay(
  ctx: CanvasRenderingContext2D,
  offsetY: number,
  seed: number
): void {
  // Rich oiled walnut wood paneling (512 x 512 bay starting at offsetY)
  const woodGrad = ctx.createLinearGradient(0, offsetY, 0, offsetY + 512);
  woodGrad.addColorStop(0, '#2b160e');
  woodGrad.addColorStop(0.5, '#200f09');
  woodGrad.addColorStop(1, '#140905');
  ctx.fillStyle = woodGrad;
  ctx.fillRect(0, offsetY, 512, 512);

  // Subtle oiled walnut wood grain
  ctx.fillStyle = 'rgba(225, 165, 105, 0.032)';
  for (let gx = 4; gx < 512; gx += 6) {
    ctx.fillRect(gx, offsetY, 1.4, 512);
  }

  // Upper carved walnut fascia frieze with tarnished antique-brass trim & dentil blocks
  ctx.fillStyle = '#180b07';
  ctx.fillRect(0, offsetY, 512, 54);
  ctx.strokeStyle = '#997230';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(14, offsetY + 10, 484, 34);
  ctx.fillStyle = 'rgba(220, 195, 140, 0.12)';
  ctx.fillRect(0, offsetY, 512, 1.8);
  ctx.fillStyle = '#361a11';
  for (let dx = 12; dx < 500; dx += 18) {
    ctx.fillRect(dx, offsetY + 50, 10, 7);
  }

  // Carved lower walnut wainscot dado panels
  ctx.fillStyle = '#160a06';
  ctx.fillRect(0, offsetY + 424, 512, 88);
  ctx.fillStyle = '#361a11';
  ctx.fillRect(0, offsetY + 420, 512, 6);
  for (const px of [24, 144, 264, 384]) {
    ctx.fillStyle = '#28130c';
    ctx.fillRect(px, offsetY + 434, 104, 62);
    ctx.strokeStyle = '#0c0503';
    ctx.lineWidth = 3;
    ctx.strokeRect(px, offsetY + 434, 104, 62);
    ctx.strokeStyle = 'rgba(175, 128, 66, 0.24)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(px + 6, offsetY + 440, 92, 50);
  }

  // Warm candlelit interior glow behind multipane display windows & transom
  ctx.save();
  ctx.fillStyle = '#0e0604';
  ctx.fillRect(32, offsetY + 66, 448, 344);

  const interiorGrad = ctx.createRadialGradient(256, offsetY + 210, 24, 256, offsetY + 238, 250);
  interiorGrad.addColorStop(0, '#fff0be');
  interiorGrad.addColorStop(0.36, '#e39a3e');
  interiorGrad.addColorStop(0.74, '#7d3611');
  interiorGrad.addColorStop(1, '#321206');
  ctx.fillStyle = interiorGrad;
  ctx.fillRect(42, offsetY + 74, 428, 330);

  // Coffered upper shadow
  ctx.fillStyle = 'rgba(24, 9, 5, 0.34)';
  ctx.fillRect(42, offsetY + 74, 428, 34);

  // 4 golden-lit bookshelves packed with leather spines & apothecary vessels
  const spineCols = [
    '#7d1a24', '#1a4364', '#215438', '#522561', '#8a5318',
    '#251f33', '#913020', '#1a5050', '#694220', '#441636'
  ];
  const rand = seededRand(seed);
  for (let shelf = 0; shelf < 4; shelf++) {
    const sy = offsetY + 192 + shelf * 66;
    ctx.fillStyle = '#241008';
    ctx.fillRect(42, sy, 428, 8);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
    ctx.fillRect(42, sy + 8, 428, 5);

    let bx = 48;
    while (bx < 454) {
      // Brass banker's lamp on shelf 2 left bay
      if (shelf === 2 && bx >= 86 && bx <= 112) {
        ctx.fillStyle = '#8c6a2b';
        ctx.fillRect(92, sy - 6, 18, 6);
        ctx.fillRect(99, sy - 28, 4, 22);
        const lampGlow = ctx.createRadialGradient(101, sy - 24, 2, 101, sy - 18, 34);
        lampGlow.addColorStop(0, 'rgba(255, 246, 198, 0.85)');
        lampGlow.addColorStop(1, 'rgba(255, 175, 65, 0)');
        ctx.fillStyle = lampGlow;
        ctx.fillRect(68, sy - 48, 66, 48);
        ctx.fillStyle = '#25613f';
        ctx.beginPath();
        ctx.moveTo(86, sy - 26);
        ctx.lineTo(116, sy - 26);
        ctx.lineTo(110, sy - 37);
        ctx.lineTo(92, sy - 37);
        ctx.closePath();
        ctx.fill();
        bx += 34;
        continue;
      }

      // Apothecary phial silhouette
      if (shelf === 1 && rand() > 0.86 && bx < 430) {
        ctx.fillStyle = 'rgba(18, 36, 42, 0.72)';
        ctx.fillRect(bx + 2, sy - 24, 12, 24);
        ctx.fillRect(bx + 5, sy - 31, 6, 7);
        ctx.fillStyle = 'rgba(255, 210, 110, 0.45)';
        ctx.fillRect(bx + 4, sy - 14, 8, 11);
        bx += 18;
        continue;
      }

      // Horizontal stacked leather books
      if (rand() > 0.86 && bx < 425) {
        for (let s = 0; s < 3; s++) {
          ctx.fillStyle = spineCols[(s + shelf) % spineCols.length];
          ctx.fillRect(bx, sy - (s + 1) * 9, 24, 8);
          ctx.fillStyle = '#d4aa5c';
          ctx.fillRect(bx + 3, sy - (s + 1) * 9 + 3, 18, 1.5);
        }
        bx += 28;
        continue;
      }

      const bw = 9 + Math.floor(rand() * 7);
      const bh = 32 + Math.floor(rand() * 20);
      const col = spineCols[Math.floor(rand() * spineCols.length)];
      ctx.fillStyle = col;
      ctx.fillRect(bx, sy - bh, bw, bh);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
      ctx.fillRect(bx + bw - 2, sy - bh, 2, bh);
      ctx.fillStyle = '#d8b060';
      ctx.fillRect(bx + 1, sy - bh + 5, bw - 2, 1.8);
      ctx.fillRect(bx + 1, sy - 8, bw - 2, 1.8);
      bx += bw + 1;
    }
  }

  // Hanging brass transom lantern in upper center bay
  const lx = 256;
  const ly = offsetY + 104;
  const lanternGlow = ctx.createRadialGradient(lx, ly + 8, 2, lx, ly + 8, 62);
  lanternGlow.addColorStop(0, 'rgba(255, 248, 205, 0.94)');
  lanternGlow.addColorStop(0.35, 'rgba(245, 175, 68, 0.46)');
  lanternGlow.addColorStop(1, 'rgba(220, 120, 30, 0)');
  ctx.fillStyle = lanternGlow;
  ctx.fillRect(lx - 64, ly - 48, 128, 128);

  ctx.strokeStyle = '#a87e34';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(lx, offsetY + 74);
  ctx.lineTo(lx, ly - 8);
  ctx.stroke();

  ctx.fillStyle = '#8f6928';
  ctx.beginPath();
  ctx.moveTo(lx - 14, ly - 2);
  ctx.lineTo(lx, ly - 12);
  ctx.lineTo(lx + 14, ly - 2);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#fff6c8';
  ctx.fillRect(lx - 8, ly - 2, 16, 20);
  ctx.strokeStyle = '#5c4115';
  ctx.lineWidth = 2;
  ctx.strokeRect(lx - 9, ly - 2, 18, 20);

  // Subtle rain-bead streaks across display window glass
  ctx.fillStyle = 'rgba(195, 218, 248, 0.065)';
  for (let rx = 64; rx < 450; rx += 38) {
    ctx.fillRect(rx, offsetY + 80, 1.4, 316);
  }
  ctx.restore();

  // Walnut multipane bow-window frames & tarnished brass inlays
  ctx.strokeStyle = '#1c0c07';
  ctx.lineWidth = 10;
  ctx.strokeRect(42, offsetY + 74, 428, 330);

  ctx.fillStyle = '#220f09';
  ctx.fillRect(38, offsetY + 134, 436, 10);
  ctx.fillStyle = '#8a6428';
  ctx.fillRect(42, offsetY + 136, 428, 2);

  // Horizontal multipane muntin bar across display bay
  ctx.fillStyle = '#1b0b07';
  ctx.fillRect(42, offsetY + 264, 428, 6);

  for (const mx of [148, 256, 364]) {
    ctx.fillStyle = mx === 256 ? '#220f09' : '#190a06';
    const mw = mx === 256 ? 14 : 8;
    ctx.fillRect(mx - mw / 2, offsetY + 74, mw, 330);
    ctx.fillStyle = 'rgba(200, 150, 74, 0.24)';
    ctx.fillRect(mx - mw / 2 + 1, offsetY + 74, 2, 330);
  }

  for (const px of [12, 476]) {
    ctx.fillStyle = '#2b140d';
    ctx.fillRect(px, offsetY + 56, 24, 364);
    ctx.fillStyle = '#110603';
    ctx.fillRect(px + 5, offsetY + 64, 4, 348);
    ctx.fillRect(px + 15, offsetY + 64, 4, 348);
  }
}

function renderShopfrontBrickTexture(ctx: CanvasRenderingContext2D, accentHex: string): void {
  // Upper-story Victorian soot-brick + ground-floor oiled-walnut bookshop/apothecary bay
  renderBrickTexture(ctx, accentHex, false);
  paintShopfrontBay(ctx, 512, 77793);
}

export function createGothicWindowTexture(
  accentHex = '#ffaa44',
  style: GothicWindowStyle = 'stained'
): THREE.CanvasTexture {
  const key = `gothic_window:${style}:${accentHex}`;
  return getOrCreateCachedTexture(key, 512, 1024, true, true, (ctx) => {
    if (style === 'cathedral' || style === 'gothic_stone') {
      renderCathedralTexture(ctx, accentHex);
    } else if (style === 'brick' || style === 'victorian_brick') {
      renderBrickTexture(ctx, accentHex, false);
    } else if (style === 'industrial_brick') {
      renderBrickTexture(ctx, accentHex, true);
    } else if (style === 'monolith' || style === 'bay_gothic') {
      renderMonolithTexture(ctx, accentHex);
    } else if (style === 'conservatory') {
      renderConservatoryTexture(ctx, accentHex);
    } else if (style === 'shopfront_brick') {
      renderShopfrontBrickTexture(ctx, accentHex);
    } else {
      renderStainedGothicTexture(ctx, accentHex);
    }
  });
}

export function createRoseWindowTexture(accentHex = '#ffb84d'): THREE.CanvasTexture {
  const key = `rose_window:${accentHex}`;
  return getOrCreateCachedTexture(key, 256, 256, true, false, (ctx) => {
    ctx.clearRect(0, 0, 256, 256);

    const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 118);
    grad.addColorStop(0, '#fff4cb');
    grad.addColorStop(0.38, accentHex);
    grad.addColorStop(0.72, '#7d1b2f');
    grad.addColorStop(1, '#180c17');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(128, 128, 116, 0, Math.PI * 2);
    ctx.fill();

    // Jewel-toned petal accents
    const jewelColors = ['rgba(68, 120, 200, 0.35)', 'rgba(185, 42, 54, 0.38)', 'rgba(230, 168, 62, 0.35)'];
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      ctx.fillStyle = jewelColors[i % jewelColors.length];
      ctx.beginPath();
      ctx.arc(128 + Math.cos(a) * 76, 128 + Math.sin(a) * 76, 16, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = '#0a0810';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(128, 128, 116, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 3;
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI * 2) / 12;
      ctx.beginPath();
      ctx.moveTo(128, 128);
      ctx.lineTo(128 + Math.cos(a) * 116, 128 + Math.sin(a) * 116);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(128 + Math.cos(a) * 76, 128 + Math.sin(a) * 76, 18, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(128, 128, 42, 0, Math.PI * 2);
    ctx.stroke();
  });
}

export function createBookstoreFacadeTexture(): THREE.CanvasTexture {
  return getOrCreateCachedTexture('bookstore_facade:v2', 512, 512, true, false, (ctx) => {
    paintShopfrontBay(ctx, 0, 77793);
  });
}

export function createSignTexture(text: string, bg = '#0f0c18', fg = '#ffd97d'): THREE.CanvasTexture {
  const key = `sign:${text}:${bg}:${fg}`;
  return getOrCreateCachedTexture(key, 512, 128, true, false, (ctx) => {
    const grad = ctx.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0, bg);
    grad.addColorStop(1, '#08060d');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 128);

    ctx.strokeStyle = fg;
    ctx.lineWidth = 5;
    ctx.strokeRect(6, 6, 500, 116);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(13, 13, 486, 102);

    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const maxTextWidth = 444;
    let fontSize = 46;
    ctx.font = `bold ${fontSize}px Georgia, serif`;
    if (typeof ctx.measureText === 'function') {
      let measured = ctx.measureText(text).width;
      while (measured > maxTextWidth && fontSize > 20) {
        fontSize -= 2;
        ctx.font = `bold ${fontSize}px Georgia, serif`;
        measured = ctx.measureText(text).width;
      }
    }
    ctx.fillText(text, 256, 66, maxTextWidth);
  });
}

export function createModernGlassTexture(): THREE.CanvasTexture {
  return getOrCreateCachedTexture('modern_glass:v1', 256, 512, true, true, (ctx) => {
    const grad = ctx.createLinearGradient(0, 0, 256, 512);
    grad.addColorStop(0, '#96cef0');
    grad.addColorStop(0.5, '#629cc4');
    grad.addColorStop(1, '#3f7296');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 512);

    for (let y = 0; y < 512; y += 32) {
      for (let x = 0; x < 256; x += 32) {
        ctx.fillStyle = (x + y) % 64 === 0 ? 'rgba(255,255,255,0.2)' : 'rgba(20,50,75,0.12)';
        ctx.fillRect(x + 2, y + 2, 28, 28);
      }
    }
    ctx.strokeStyle = 'rgba(225, 242, 255, 0.55)';
    ctx.lineWidth = 2;
    for (let y = 0; y < 512; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
    }
    for (let x = 0; x < 256; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }
  });
}

export function createCandleGlowTexture(): THREE.CanvasTexture {
  return getOrCreateCachedTexture('candle_glow:v1', 128, 128, true, false, (ctx) => {
    const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
    grad.addColorStop(0, 'rgba(255, 246, 205, 1.0)');
    grad.addColorStop(0.25, 'rgba(255, 178, 72, 0.76)');
    grad.addColorStop(0.6, 'rgba(225, 100, 32, 0.24)');
    grad.addColorStop(1, 'rgba(180, 40, 10, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  });
}

export type ArcaneSigilKind = 'hexagram' | 'eye_of_horus' | 'tree' | 'babalon' | 'magnetism' | 'abrahadabra';

export function createArcaneSigilTexture(kind: ArcaneSigilKind, color = '#f2b84b'): THREE.CanvasTexture {
  const key = `arcane_sigil:${kind}:${color}`;
  return getOrCreateCachedTexture(key, 256, 256, true, false, (ctx) => {
    ctx.clearRect(0, 0, 256, 256);

    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 3;
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;

    ctx.beginPath();
    ctx.arc(128, 128, 114, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(128, 128, 104, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 2.8;
    if (kind === 'hexagram') {
      const pts: [number, number][] = [
        [128, 36],
        [198, 176],
        [58, 102],
        [198, 102],
        [58, 176],
        [128, 220]
      ];
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(128, 128, 16, 0, Math.PI * 2);
      ctx.stroke();
    } else if (kind === 'eye_of_horus') {
      ctx.beginPath();
      ctx.moveTo(128, 34);
      ctx.lineTo(208, 184);
      ctx.lineTo(48, 184);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      safeEllipse(ctx, 128, 134, 42, 20, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(128, 134, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(128, 154);
      ctx.lineTo(128, 176);
      ctx.moveTo(148, 150);
      ctx.quadraticCurveTo(164, 174, 146, 178);
      ctx.stroke();
    } else if (kind === 'tree') {
      const nodes: [number, number][] = [
        [128, 42], [172, 68], [84, 68], [172, 114], [84, 114],
        [128, 134], [172, 162], [84, 162], [128, 184], [128, 214]
      ];
      ctx.lineWidth = 1.6;
      const edges = [
        [0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [1, 5], [2, 5], [3, 4],
        [3, 5], [4, 5], [3, 6], [4, 7], [5, 6], [5, 7], [5, 8], [6, 7],
        [6, 8], [7, 8], [8, 9]
      ];
      for (const [a, b] of edges) {
        ctx.beginPath();
        ctx.moveTo(nodes[a][0], nodes[a][1]);
        ctx.lineTo(nodes[b][0], nodes[b][1]);
        ctx.stroke();
      }
      for (const [x, y] of nodes) {
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (kind === 'babalon') {
      ctx.beginPath();
      for (let i = 0; i <= 7; i++) {
        const idx = (i * 3) % 7;
        const a = -Math.PI / 2 + (idx * Math.PI * 2) / 7;
        const x = 128 + Math.cos(a) * 90;
        const y = 128 + Math.sin(a) * 90;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.font = 'bold 26px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('93', 128, 138);
    } else if (kind === 'magnetism') {
      ctx.beginPath();
      ctx.moveTo(128, 42);
      ctx.lineTo(128, 214);
      ctx.stroke();
      for (const rx of [28, 52, 76]) {
        ctx.beginPath();
        safeEllipse(ctx, 128 - rx * 0.65, 128, rx * 0.65, 72, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        safeEllipse(ctx, 128 + rx * 0.65, 128, rx * 0.65, 72, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else {
      for (let i = 0; i < 11; i++) {
        const a = (i * Math.PI * 2) / 11;
        ctx.beginPath();
        ctx.moveTo(128 + Math.cos(a) * 32, 128 + Math.sin(a) * 32);
        ctx.lineTo(128 + Math.cos(a) * 94, 128 + Math.sin(a) * 94);
        ctx.stroke();
      }
      ctx.font = 'bold 28px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('418', 128, 138);
    }
  });
}

function getSourceImageBytes(
  sourceCanvas: HTMLCanvasElement,
  targetW: number,
  targetH: number
): Uint8ClampedArray | null {
  if (targetW <= 0 || targetH <= 0) return null;
  if (sourceCanvas.width === targetW && sourceCanvas.height === targetH) {
    const sctx = sourceCanvas.getContext('2d');
    if (sctx && typeof sctx.getImageData === 'function') {
      return sctx.getImageData(0, 0, targetW, targetH).data;
    }
    return null;
  }
  const tmp = document.createElement('canvas');
  tmp.width = targetW;
  tmp.height = targetH;
  const tctx = tmp.getContext('2d');
  if (!tctx || typeof tctx.drawImage !== 'function' || typeof tctx.getImageData !== 'function') {
    return null;
  }
  tctx.drawImage(sourceCanvas, 0, 0, targetW, targetH);
  return tctx.getImageData(0, 0, targetW, targetH).data;
}

/**
 * Generates a crisp, grain-free tangent-space Sobel normal map directly from any
 * procedural canvas (e.g. gothic facades) so masonry courses, pilasters, sills,
 * and window recesses catch streetlamp & moonlit relief in 1:1 alignment.
 */
export function buildNormalMapFromCanvas(
  sourceCanvas: HTMLCanvasElement,
  strength = 2.4,
  repeat = true
): THREE.CanvasTexture {
  const key = `${strength.toFixed(2)}:${repeat ? '1' : '0'}`;
  let texMap = derivedNormalTexCache.get(sourceCanvas);
  const existing = texMap?.get(key);
  if (existing) return existing;

  let canvasMap = derivedNormalCanvasCache.get(sourceCanvas);
  let normCanvas = canvasMap?.get(key);
  if (!normCanvas) {
    const srcW = Math.max(16, sourceCanvas.width || 256);
    const srcH = Math.max(16, sourceCanvas.height || 256);
    const scaleDown = Math.max(srcW, srcH) > 512 ? 0.5 : 1;
    const w = Math.max(16, Math.min(512, Math.round(srcW * scaleDown)));
    const h = Math.max(16, Math.min(512, Math.round(srcH * scaleDown)));

    normCanvas = document.createElement('canvas');
    normCanvas.width = w;
    normCanvas.height = h;
    const nctx = normCanvas.getContext('2d');
    if (nctx && typeof nctx.createImageData === 'function' && typeof nctx.putImageData === 'function') {
      const srcData = getSourceImageBytes(sourceCanvas, w, h);
      const out = nctx.createImageData(w, h);
      const dst = out.data;

      if (srcData && srcData.length >= w * h * 4) {
        const rawH = new Float32Array(w * h);
        for (let i = 0; i < w * h; i++) {
          const p = i * 4;
          const r = srcData[p] / 255;
          const g = srcData[p + 1] / 255;
          const b = srcData[p + 2] / 255;
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          // Recessed glowing windows sit deeper than surrounding stone/brick lintels
          rawH[i] = lum > 0.45 ? 0.12 : Math.min(1, 0.25 + lum * 1.45);
        }

        // Gentle 3x3 smoothing eliminates noisy micro-speckle before Sobel
        const smoothH = new Float32Array(w * h);
        for (let y = 0; y < h; y++) {
          const ym = (y - 1 + h) % h;
          const yp = (y + 1) % h;
          for (let x = 0; x < w; x++) {
            const xm = (x - 1 + w) % w;
            const xp = (x + 1) % w;
            smoothH[y * w + x] =
              (rawH[ym * w + xm] +
                rawH[ym * w + x] * 2 +
                rawH[ym * w + xp] +
                rawH[y * w + xm] * 2 +
                rawH[y * w + x] * 4 +
                rawH[y * w + xp] * 2 +
                rawH[yp * w + xm] +
                rawH[yp * w + x] * 2 +
                rawH[yp * w + xp]) /
              16;
          }
        }

        for (let y = 0; y < h; y++) {
          const ym = (y - 1 + h) % h;
          const yp = (y + 1) % h;
          for (let x = 0; x < w; x++) {
            const xm = (x - 1 + w) % w;
            const xp = (x + 1) % w;

            const tl = smoothH[ym * w + xm];
            const tc = smoothH[ym * w + x];
            const tr = smoothH[ym * w + xp];
            const ml = smoothH[y * w + xm];
            const mr = smoothH[y * w + xp];
            const bl = smoothH[yp * w + xm];
            const bc = smoothH[yp * w + x];
            const br = smoothH[yp * w + xp];

            const dX = tr + 2 * mr + br - (tl + 2 * ml + bl);
            const dY = bl + 2 * bc + br - (tl + 2 * tc + tr);

            const nx = -dX * strength;
            const ny = dY * strength;
            const nz = 1.0;
            const invLen = 1.0 / Math.hypot(nx, ny, nz);

            const idx = (y * w + x) * 4;
            dst[idx] = Math.round((nx * invLen * 0.5 + 0.5) * 255);
            dst[idx + 1] = Math.round((ny * invLen * 0.5 + 0.5) * 255);
            dst[idx + 2] = Math.round((nz * invLen * 0.5 + 0.5) * 255);
            dst[idx + 3] = 255;
          }
        }
      } else {
        for (let i = 0; i < w * h; i++) {
          const idx = i * 4;
          dst[idx] = 128;
          dst[idx + 1] = 128;
          dst[idx + 2] = 255;
          dst[idx + 3] = 255;
        }
      }
      nctx.putImageData(out, 0, 0);
    }

    if (!canvasMap) {
      canvasMap = new Map<string, HTMLCanvasElement>();
      derivedNormalCanvasCache.set(sourceCanvas, canvasMap);
    }
    canvasMap.set(key, normCanvas);
  }

  const tex = configureCanvasTexture(new THREE.CanvasTexture(normCanvas), false, repeat);
  if (!texMap) {
    texMap = new Map<string, THREE.CanvasTexture>();
    derivedNormalTexCache.set(sourceCanvas, texMap);
  }
  texMap.set(key, tex);
  tex.addEventListener('dispose', () => {
    const map = derivedNormalTexCache.get(sourceCanvas);
    if (map?.get(key) === tex) map.delete(key);
  });
  return tex;
}

/**
 * Builds a matching wet-sheen roughness map from a facade canvas so glass panes,
 * brass trim, and damp brick/stone catch nocturnal lamp glints while mortar stays matte.
 */
export function buildRoughnessMapFromCanvas(
  sourceCanvas: HTMLCanvasElement,
  repeat = true
): THREE.CanvasTexture {
  const key = repeat ? '1' : '0';
  let texMap = derivedRoughnessTexCache.get(sourceCanvas);
  const existing = texMap?.get(key);
  if (existing) return existing;

  let canvasMap = derivedRoughnessCanvasCache.get(sourceCanvas);
  let roughCanvas = canvasMap?.get(key);
  if (!roughCanvas) {
    const srcW = Math.max(16, sourceCanvas.width || 256);
    const srcH = Math.max(16, sourceCanvas.height || 256);
    const scaleDown = Math.max(srcW, srcH) > 512 ? 0.5 : 1;
    const w = Math.max(16, Math.min(512, Math.round(srcW * scaleDown)));
    const h = Math.max(16, Math.min(512, Math.round(srcH * scaleDown)));

    roughCanvas = document.createElement('canvas');
    roughCanvas.width = w;
    roughCanvas.height = h;
    const rctx = roughCanvas.getContext('2d');
    if (rctx && typeof rctx.createImageData === 'function' && typeof rctx.putImageData === 'function') {
      const srcData = getSourceImageBytes(sourceCanvas, w, h);
      const out = rctx.createImageData(w, h);
      const dst = out.data;

      if (srcData && srcData.length >= w * h * 4) {
        for (let i = 0; i < w * h; i++) {
          const p = i * 4;
          const lum = (0.299 * srcData[p] + 0.587 * srcData[p + 1] + 0.114 * srcData[p + 2]) / 255;
          const yNorm = Math.floor(i / w) / h;
          const xNorm = (i % w) / w;
          const rainDrip = 0.08 * Math.sin(xNorm * 42 + Math.cos(yNorm * 14) * 0.8);

          // Glossy glass / bright brass -> lower roughness (~0.32-0.46),
          // damp masonry faces -> medium (~0.72), deep mortar recesses -> matte (~0.94)
          let rVal: number;
          if (lum > 0.42) {
            rVal = 0.34;
          } else if (lum < 0.065) {
            rVal = 0.94;
          } else {
            rVal = Math.max(0.55, Math.min(0.92, 0.78 - lum * 0.45 - rainDrip * 0.35));
          }
          const byteVal = Math.round(rVal * 255);
          dst[p] = byteVal;
          dst[p + 1] = byteVal;
          dst[p + 2] = byteVal;
          dst[p + 3] = 255;
        }
      } else {
        for (let i = 0; i < w * h; i++) {
          const p = i * 4;
          dst[p] = 200;
          dst[p + 1] = 200;
          dst[p + 2] = 200;
          dst[p + 3] = 255;
        }
      }
      rctx.putImageData(out, 0, 0);
    }

    if (!canvasMap) {
      canvasMap = new Map<string, HTMLCanvasElement>();
      derivedRoughnessCanvasCache.set(sourceCanvas, canvasMap);
    }
    canvasMap.set(key, roughCanvas);
  }

  const tex = configureCanvasTexture(new THREE.CanvasTexture(roughCanvas), false, repeat);
  if (!texMap) {
    texMap = new Map<string, THREE.CanvasTexture>();
    derivedRoughnessTexCache.set(sourceCanvas, texMap);
  }
  texMap.set(key, tex);
  tex.addEventListener('dispose', () => {
    const map = derivedRoughnessTexCache.get(sourceCanvas);
    if (map?.get(key) === tex) map.delete(key);
  });
  return tex;
}

// Twelve alternating elemental signs and compass diamonds. One cached atlas
// entry for every room, independent of the inner seal's orientation.
export function createExitBandTexture() {
  return getOrCreateCachedTexture('threshold-elements',384,384,true,false,c=>{
    c.translate(192,192);
    c.strokeStyle='#ffdc8a';
    c.fillStyle='#fff1bc';
    c.lineJoin='round';
    c.shadowColor='#ff913a';
    c.shadowBlur=6;
    for(const r of [131,174,181]){
      c.lineWidth=r===174?4:2;
      c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke();
    }
    for(let i=0;i<12;i++){
      c.save();
      c.rotate(i*Math.PI/6);
      c.translate(0,-153);
      if(i%2) c.rotate(Math.PI);
      c.lineWidth=3.5;
      c.beginPath();c.moveTo(0,-14);c.lineTo(13,10);c.lineTo(-13,10);c.closePath();c.stroke();
      if(i%4>=2) {
        c.beginPath();c.moveTo(-14,1);c.lineTo(14,1);c.stroke();
      }
      c.restore();
      c.save();
      c.rotate((i+.5)*Math.PI/6);
      c.beginPath();c.moveTo(0,-171);c.lineTo(6,-153);c.lineTo(0,-136);c.lineTo(-6,-153);c.closePath();c.fill();
      c.restore();
    }
  });
}
