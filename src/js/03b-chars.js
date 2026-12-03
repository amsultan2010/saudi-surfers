/* ---------- characters: high-poly Riyadh runner outfits, Saudi police officer, royal falcon ---------- */
const OUTFITS = [
  { id: 'thobe', name: 'Classic Thobe', ar: 'ثوب وشماغ', accent: '#c82032' },
  { id: 'street', name: 'Riyadh Street', ar: 'ستايل الرياض', accent: '#008c45' },
  { id: 'bisht', name: 'Diriyah Bisht', ar: 'بشت الدرعية', accent: '#d4a017' }
];

const CHAR_MAT = {};
function charMats() {
  if (CHAR_MAT.ready) return CHAR_MAT;
  CHAR_MAT.ready = true;
  // Crisp high-res 512px traditional Saudi red-and-white checkered shemagh weave
  const shemTex = canvasTex(512, 512, (g, W, H) => {
    g.fillStyle = '#fdfcf9';
    g.fillRect(0, 0, W, H);
    // Fine cotton twill diagonal weave texture
    g.fillStyle = 'rgba(204,28,46,0.06)';
    for (let i = 0; i < W; i += 4) g.fillRect(i, 0, 1, H);
    for (let i = 0; i < H; i += 8) g.fillRect(0, i, W, 1);
    const step = 48;
    for (let y = 0; y < H; y += step) {
      for (let x = 0; x < W; x += step) {
        // Woven crimson grid bands with crisp thread relief
        g.fillStyle = '#d1172c';
        g.fillRect(x + 18, y, 12, step);
        g.fillRect(x, y + 18, step, 12);
        // Inner white houndstooth cross-threads
        g.fillStyle = '#ffffff';
        g.fillRect(x + 21, y + 5, 6, 6);
        g.fillRect(x + 21, y + 37, 6, 6);
        g.fillRect(x + 5, y + 21, 6, 6);
        g.fillRect(x + 37, y + 21, 6, 6);
        // Deep burgundy-crimson intersection knots with bright ruby core
        g.fillStyle = '#9e0e1f';
        g.fillRect(x + 16, y + 16, 16, 16);
        g.fillStyle = '#e5243b';
        g.fillRect(x + 19, y + 19, 10, 10);
        g.fillStyle = '#ff5768';
        g.fillRect(x + 22, y + 22, 4, 4);
        // Authentic small corner chevron flecks
        g.fillStyle = '#d1172c';
        g.fillRect(x + 5, y + 5, 5, 5);
        g.fillRect(x + 38, y + 38, 5, 5);
        g.fillStyle = 'rgba(209,23,44,0.45)';
        g.fillRect(x + 38, y + 5, 4, 4);
        g.fillRect(x + 5, y + 38, 4, 4);
      }
    }
  });
  shemTex.repeat.set(2.4, 2.4);
  CHAR_MAT.shemagh = new THREE.MeshToonMaterial({ map: shemTex, gradientMap: TOON_GRAD, side: THREE.DoubleSide });

  // Crisp snowy-white 512px Diriyah ghutra cotton damask weave
  const ghutTex = canvasTex(512, 512, (g, W, H) => {
    g.fillStyle = '#fcfbf7';
    g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(214,205,186,0.20)';
    for (let i = 0; i < W; i += 8) {
      g.fillRect(i, 0, 2, H);
      g.fillRect(0, i, W, 2);
    }
    g.fillStyle = 'rgba(255,255,255,0.55)';
    for (let i = 4; i < W; i += 16) {
      g.fillRect(i, 0, 2, H);
      g.fillRect(0, i, W, 2);
    }
    // Subtle woven geometric damask dots
    g.fillStyle = 'rgba(205,192,165,0.18)';
    for (let y = 16; y < H; y += 32) {
      for (let x = 16; x < W; x += 32) {
        g.beginPath(); g.moveTo(x, y - 5); g.lineTo(x + 5, y); g.lineTo(x, y + 5); g.lineTo(x - 5, y); g.closePath(); g.fill();
      }
    }
  });
  ghutTex.repeat.set(2.2, 2.2);
  CHAR_MAT.ghutra = new THREE.MeshToonMaterial({ map: ghutTex, gradientMap: TOON_GRAD, side: THREE.DoubleSide });

  // Gleaming metallic gold zari embroidery & royal brass accents
  CHAR_MAT.gold = new THREE.MeshPhongMaterial({
    color: 0xf0be2c, emissive: 0x4a2f00, emissiveIntensity: 0.25, specular: 0xfff3b8, shininess: 95, side: THREE.DoubleSide
  });

  // Glossy specular material for sunglasses, metallic crests, polished accents
  CHAR_MAT.gloss = new THREE.MeshPhongMaterial({
    vertexColors: true, specular: 0xdcf2ff, shininess: 120
  });

  // Flowing 512px Diriyah bisht espresso-charcoal wool cloth with rich multi-band gold zari embroidery
  const bishtTex = canvasTex(512, 512, (g, W, H) => {
    g.fillStyle = '#1e1916';
    g.fillRect(0, 0, W, H);
    // Fine woven camel-wool ribs
    g.fillStyle = 'rgba(255,248,235,0.038)';
    for (let y = 0; y < H; y += 6) g.fillRect(0, y, W, 2);
    // Multi-band gold zari embroidered border along sides and hem
    const drawZariBand = (x, y, w, h, vertical) => {
      g.fillStyle = '#b9820c'; g.fillRect(x, y, w, h);
      if (vertical) {
        g.fillStyle = '#ecc034'; g.fillRect(x + 5, y, w - 10, h);
        g.fillStyle = '#fff0a0'; g.fillRect(x + w * 0.36, y, w * 0.24, h);
        g.fillStyle = '#6c4404';
        for (let py = 10; py < h - 10; py += 20) {
          g.beginPath(); g.moveTo(x + w * 0.5, py - 5); g.lineTo(x + w - 6, py); g.lineTo(x + w * 0.5, py + 5); g.lineTo(x + 6, py); g.closePath(); g.fill();
        }
      } else {
        g.fillStyle = '#ecc034'; g.fillRect(x, y + 5, w, h - 10);
        g.fillStyle = '#fff0a0'; g.fillRect(x, y + h * 0.36, w, h * 0.24);
        g.fillStyle = '#6c4404';
        for (let px = 10; px < w - 10; px += 20) {
          g.beginPath(); g.moveTo(px - 5, y + h * 0.5); g.lineTo(px, y + h - 6); g.lineTo(px + 5, y + h * 0.5); g.lineTo(px, y + 6); g.closePath(); g.fill();
        }
      }
    };
    drawZariBand(0, 0, 44, H, true);
    drawZariBand(W - 44, 0, 44, H, true);
    drawZariBand(0, H - 44, W, 44, false);
    // Thin secondary inner gold pinstripe
    g.fillStyle = '#e8ba2e';
    g.fillRect(52, 0, 5, H - 52);
    g.fillRect(W - 57, 0, 5, H - 52);
    g.fillRect(52, H - 57, W - 104, 5);
  }, false);
  CHAR_MAT.bishtTail = new THREE.MeshToonMaterial({ map: bishtTex, gradientMap: TOON_GRAD, side: THREE.DoubleSide });
  return CHAR_MAT;
}

/* ---------- high-poly character sculpting primitives ---------- */
function shadeVerts(g, fn) {
  if (g.index) g = g.toNonIndexed();
  const pos = g.attributes.position;
  const col = g.attributes.color;
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    c.setRGB(col.getX(i), col.getY(i), col.getZ(i));
    fn(pos.getX(i), pos.getY(i), pos.getZ(i), c);
    col.setXYZ(i, clamp(c.r, 0, 1), clamp(c.g, 0, 1), clamp(c.b, 0, 1));
  }
  col.needsUpdate = true;
  return g;
}

function sculptLathe(pts, col, t, seg = 40, opts = null) {
  if (pts[0][1] > pts[pts.length - 1][1]) pts = pts.slice().reverse();
  const g = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(0, r), y)), seg);
  if (opts) {
    const pos = g.attributes.position;
    let yMin = Infinity, yMax = -Infinity;
    for (let i = 0; i < pos.count; i++) { const y = pos.getY(i); if (y < yMin) yMin = y; if (y > yMax) yMax = y; }
    const ySpan = Math.max(0.001, yMax - yMin);
    const pleats = opts.pleats || 0, pAmp = opts.pleatAmp || 0;
    const pStart = opts.pleatStart == null ? 0 : opts.pleatStart;
    const pEnd = opts.pleatEnd == null ? 1 : opts.pleatEnd;
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const u = (y - yMin) / ySpan; // 0 bottom .. 1 top
      if (pleats && pAmp) {
        const a = Math.atan2(z, x);
        const w = clamp((pEnd - u) / Math.max(0.01, pEnd - pStart), 0, 1);
        const wave = 1 + Math.sin(a * pleats) * pAmp * w * w;
        x *= wave; z *= wave;
      }
      if (opts.deform) {
        const d = opts.deform(x, y, z, u);
        if (d) { x = d[0]; y = d[1]; z = d[2]; }
      }
      pos.setXYZ(i, x, y, z);
    }
    pos.needsUpdate = true;
    g.computeVertexNormals();
  }
  const out = tint(g, col);
  if (opts && opts.shade) shadeVerts(out, opts.shade);
  return xf(out, t);
}

const lathe = (pts, col, t, seg = 40) => sculptLathe(pts, col, t, seg);

function tubeCurve(pts, radius, col, t, tubularSegs = 24, radialSegs = 10, closed = false, caps = false) {
  const curve = new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)), closed);
  const g = new THREE.TubeGeometry(curve, tubularSegs, radius, radialSegs, closed);
  if (!caps || closed) return xf(tint(g, col), t);
  const p0 = pts[0], p1 = pts[pts.length - 1];
  const s0 = P.sph(radius, col, { x: p0[0], y: p0[1], z: p0[2] }, radialSegs, 8);
  const s1 = P.sph(radius, col, { x: p1[0], y: p1[1], z: p1[2] }, radialSegs, 8);
  return xf(merge([tint(g, col), s0, s1]), t);
}

// Sculpted contoured anatomical limb from y = 0 down to y = -len with smooth muscle taper & joint caps
function sculptLimb(r0, r1, len, col, seg = 28, bulge = 0.08, bulgeAt = 0.38) {
  const pts = [];
  const steps = 8;
  for (let i = 0; i <= steps; i++) {
    const f = i / steps; // 0 top .. 1 bottom
    const baseR = lerp(r0, r1, f);
    const bell = Math.exp(-Math.pow((f - bulgeAt) / 0.28, 2));
    const r = baseR * (1 + bulge * bell);
    pts.push([r, -f * len]);
  }
  const shaft = sculptLathe(pts, col, null, seg, {
    shade: (x, y, z, c) => {
      const f = clamp(-y / Math.max(0.01, len), 0, 1);
      const ao = 1 - 0.07 * Math.pow(Math.abs(f - 0.45) * 1.4, 2);
      c.multiplyScalar(ao);
    }
  });
  return [
    shaft,
    P.sph(r0 * 1.01, col, { y: 0 }, seg, 16),
    P.sph(r1 * 1.01, col, { y: -len }, seg, 16)
  ];
}
const limb = (r0, r1, len, col, seg = 28) => sculptLimb(r0, r1, len, col, seg, 0.08, 0.36);

// Curved sculpted multi-segment cloth tail / panel (subtle natural vertical camber + transverse cup)
function sculptClothPanel(w, h, segX = 5, segY = 8, cup = 0.035, arch = 0.04, taperTop = 0.85, taperBot = 1.08) {
  const g = new THREE.PlaneGeometry(w, h, segX, segY);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i), y = pos.getY(i);
    const v = 0.5 - y / h; // 0 top .. 1 bottom
    const u = x / Math.max(0.001, w * 0.5); // -1 .. +1
    const widthScale = lerp(taperTop, taperBot, smooth(v));
    x *= widthScale;
    // Natural outward drape curve & subtle vertical pleats
    const z = Math.sin(v * Math.PI) * arch + (1 - u * u) * cup * (0.4 + 0.6 * v) + Math.cos(u * Math.PI * 2) * 0.012 * v;
    pos.setXYZ(i, x, y - h * 0.5, z);
  }
  pos.needsUpdate = true;
  g.computeVertexNormals();
  return g;
}

/* ---------- sculpted multi-finger hands ---------- */
function handParts(r, skin, side, y, glove) {
  const c = glove || skin;
  const cShade = new THREE.Color(c).multiplyScalar(0.88).getHex();
  const palmY = y - 0.052;
  const p = [
    // Tapered wrist transition
    P.cyl(r * 0.72, r * 0.80, 0.045, 18, c, { y: y - 0.018 }),
    // Sculpted palm cushion (contoured metacarpals & knuckle ridge)
    P.sph(r * 1.02, c, { y: palmY, sx: 0.92, sy: 0.98, sz: 0.64 }, 22, 16),
    P.sph(r * 0.56, cShade, { x: -side * r * 0.25, y: palmY - r * 0.1, z: -r * 0.28, sx: 1.1, sy: 0.9, sz: 0.65 }, 12, 10)
  ];
  // 4 distinct tapered, gently curled fingers with knuckle + fingertip pads
  const fLens = [0.84, 0.96, 0.90, 0.74];
  for (let i = 0; i < 4; i++) {
    const fx = (i - 1.5) * r * 0.42;
    const fl = r * fLens[i];
    const fy = palmY - r * 0.62 - (1 - Math.abs(i - 1.5) * 0.14) * r * 0.15;
    p.push(
      P.sph(r * 0.22, c, { x: fx, y: fy, z: -r * 0.04 }, 10, 8),
      P.cyl(r * 0.175, r * 0.215, fl * 0.62, 12, c, { x: fx, y: fy - fl * 0.30, z: -r * 0.12, rx: 0.34 }),
      P.cyl(r * 0.145, r * 0.175, fl * 0.52, 12, c, { x: fx, y: fy - fl * 0.76, z: -r * 0.34, rx: 0.78 }),
      P.sph(r * 0.15, c, { x: fx, y: fy - fl * 0.98, z: -r * 0.50 }, 10, 8)
    );
  }
  // Opposable sculpted thumb with base pad & curved tip
  p.push(
    P.sph(r * 0.30, c, { x: -side * r * 0.58, y: palmY - r * 0.12, z: -r * 0.22 }, 12, 10),
    P.cyl(r * 0.19, r * 0.24, r * 0.62, 12, c, { x: -side * r * 0.80, y: palmY - r * 0.38, z: -r * 0.36, rz: side * 0.58, rx: 0.46 }),
    P.sph(r * 0.195, c, { x: -side * r * 0.96, y: palmY - r * 0.64, z: -r * 0.48 }, 10, 8)
  );
  return p;
}

/* ---------- expressive Pixar/Subway Surfers eyes & sculpted head ---------- */
function eyeParts(x, y, z, iris, s = 1, side = 1) {
  const irisHi = new THREE.Color(iris).lerp(new THREE.Color(0xf6b962), 0.36).getHex();
  const irisDk = new THREE.Color(iris).multiplyScalar(0.55).getHex();
  return [
    // Smooth glossy almond sclera
    P.sph(0.078 * s, 0xfdfdff, { x, y, z, sx: 1.04, sy: 1.08, sz: 0.52 }, 24, 18),
    // Subtle dark outer limbal ring for cartoon pop
    P.sph(0.053 * s, irisDk, { x, y: y - 0.004 * s, z: z - 0.028 * s, sy: 1.06, sz: 0.48 }, 20, 16),
    // Rich warm iris core + lower amber bounce ring
    P.sph(0.045 * s, iris, { x, y: y - 0.005 * s, z: z - 0.034 * s, sy: 1.04, sz: 0.46 }, 18, 14),
    P.sph(0.030 * s, irisHi, { x, y: y - 0.017 * s, z: z - 0.039 * s, sx: 1.15, sy: 0.72, sz: 0.44 }, 14, 10),
    // Crisp deep pupil
    P.sph(0.026 * s, 0x0b0708, { x, y: y - 0.004 * s, z: z - 0.044 * s, sy: 1.05, sz: 0.45 }, 16, 12),
    // Twin bright specular catchlights (big upper-right + tiny lower-left)
    P.sph(0.0155 * s, 0xffffff, { x: x + 0.017 * s, y: y + 0.020 * s, z: z - 0.054 * s }, 10, 8),
    P.sph(0.0085 * s, 0xffffff, { x: x - 0.015 * s, y: y - 0.015 * s, z: z - 0.051 * s }, 8, 6),
    // Curved expressive upper eyelid lash line
    tubeCurve([
      [x - 0.078 * s * side, y + 0.014 * s, z - 0.018 * s],
      [x - 0.032 * s * side, y + 0.064 * s, z - 0.038 * s],
      [x + 0.036 * s * side, y + 0.066 * s, z - 0.038 * s],
      [x + 0.082 * s * side, y + 0.022 * s, z - 0.016 * s]
    ], 0.0125 * s, 0x1a110c, null, 18, 8, false, true)
  ];
}

function sculptedHeadBase(skin, opts = {}) {
  const rad = opts.rad || 0.285;
  const chinTaper = opts.chinTaper == null ? 0.23 : opts.chinTaper;
  const cheekFull = opts.cheekFull == null ? 0.015 : opts.cheekFull;
  const jawSquare = opts.jawSquare || 0;
  const sy = opts.sy || 1.07;
  const g = new THREE.SphereGeometry(rad, 44, 34);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const nx = x / rad, ny = y / rad, nz = z / rad;
    // Tapered appealing Subway Surfers chin (or stronger square jaw for guard)
    if (ny < -0.1) {
      const k = smooth(clamp((-ny - 0.1) / 0.9, 0, 1));
      x *= 1 - chinTaper * k + jawSquare * Math.sin(k * Math.PI) * 0.12;
      if (nz < 0) z -= 0.016 * k * Math.max(0, -nz);
    }
    // Rounded expressive cheeks on front-lower sides
    if (nz < -0.15 && ny < 0.05 && ny > -0.62) {
      const cx = Math.exp(-Math.pow((Math.abs(nx) - 0.56) / 0.28, 2));
      const cy = Math.exp(-Math.pow((ny + 0.24) / 0.24, 2));
      const bump = cheekFull * cx * cy * clamp(-nz, 0, 1);
      x += Math.sign(x) * bump * 0.9;
      z -= bump * 0.85;
    }
    // Subtle eye socket contour so large expressive eyes nest naturally
    if (nz < -0.45 && ny > -0.06 && ny < 0.34) {
      const ex = Math.exp(-Math.pow((Math.abs(nx) - 0.34) / 0.19, 2));
      const ey = Math.exp(-Math.pow((ny - 0.12) / 0.17, 2));
      z += 0.012 * ex * ey;
    }
    y *= sy;
    pos.setXYZ(i, x, y + (opts.y || 0.245), z);
  }
  pos.needsUpdate = true;
  g.computeVertexNormals();
  const out = tint(g, skin);
  const blushCol = new THREE.Color(opts.blush || 0xea8b68);
  const chinSh = new THREE.Color(skin).multiplyScalar(0.86);
  shadeVerts(out, (x, y, z, c) => {
    const dy = (y - (opts.y || 0.245)) / (rad * sy);
    const nx = x / rad, nz = z / rad;
    // Soft rosy cheek blush baked seamlessly into vertices
    if (opts.blush !== false && nz < -0.4) {
      const bx = Math.exp(-Math.pow((Math.abs(nx) - 0.52) / 0.22, 2));
      const by = Math.exp(-Math.pow((dy + 0.20) / 0.18, 2));
      const w = bx * by * clamp(-nz - 0.35, 0, 1) * 0.42;
      if (w > 0.01) c.lerp(blushCol, w);
    }
    // Gentle warm under-chin shading
    if (dy < -0.62) {
      const w = smooth(clamp((-dy - 0.62) / 0.38, 0, 1)) * 0.55;
      c.lerp(chinSh, w);
    }
  });
  return out;
}

function earParts(skin, xOff = 0.278, yOff = 0.232, s = 1) {
  const inner = new THREE.Color(skin).multiplyScalar(0.80).getHex();
  return [-1, 1].flatMap((side) => [
    P.sph(0.064 * s, skin, { x: side * xOff, y: yOff, z: 0.01, sx: 0.48, sy: 1.15, sz: 0.85, rz: -side * 0.12 }, 18, 14),
    P.tor(0.044 * s, 0.015 * s, 8, 18, Math.PI * 1.45, skin, { x: side * (xOff + 0.008 * s), y: yOff + 0.005 * s, z: 0.008, ry: side * Math.PI * 0.48, rz: -0.4 }),
    P.sph(0.036 * s, inner, { x: side * (xOff + 0.012 * s), y: yOff - 0.004 * s, z: -0.005, sx: 0.36, sy: 0.95, sz: 0.72 }, 12, 10)
  ]);
}

function runnerFaceParts(skin) {
  const noseCol = new THREE.Color(skin).lerp(new THREE.Color(0xc47e52), 0.32).getHex();
  return [
    // Smooth tapered neck blending cleanly into jaw & collar
    sculptLathe([[0.095, -0.04], [0.082, 0.04], [0.092, 0.12]], skin, { y: 0 }, 24),
    // High-poly sculpted cartoon head with tapered chin, soft cheeks & baked blush
    sculptedHeadBase(skin, { rad: 0.286, y: 0.245, sy: 1.07, chinTaper: 0.23, cheekFull: 0.016 }),
    // Sculpted ears with helix rim
    ...earParts(skin, 0.276, 0.232, 1.0),
    // Large glossy Subway Surfers eyes with twin catchlights & curved upper lash line
    ...eyeParts(-0.095, 0.272, -0.228, 0x5c361c, 1.06, -1),
    ...eyeParts(0.095, 0.272, -0.228, 0x5c361c, 1.06, 1),
    // Expressive sculpted curved arched eyebrows (tapered tubes, not boxes)
    tubeCurve([[-0.162, 0.342, -0.238], [-0.115, 0.364, -0.258], [-0.048, 0.354, -0.264]], 0.015, 0x1d120c, null, 14, 8, false, true),
    tubeCurve([[0.162, 0.342, -0.238], [0.115, 0.364, -0.258], [0.048, 0.354, -0.264]], 0.015, 0x1d120c, null, 14, 8, false, true),
    // Curved sculpted cartoon nose bridge & soft tip
    tubeCurve([[0, 0.265, -0.262], [0, 0.224, -0.292], [0, 0.200, -0.285]], 0.022, noseCol, null, 12, 10, false, true),
    P.sph(0.034, noseCol, { y: 0.206, z: -0.290, sx: 1.12, sy: 0.92, sz: 0.90 }, 16, 12),
    // Confident lively Subway Surfers grin: curved mouth cavity, crisp upper teeth arc & lower lip
    tubeCurve([[-0.072, 0.148, -0.250], [-0.032, 0.124, -0.268], [0.032, 0.124, -0.268], [0.072, 0.148, -0.250]], 0.013, 0x7a2b20, null, 16, 8, false, true),
    tubeCurve([[-0.056, 0.140, -0.258], [0, 0.126, -0.273], [0.056, 0.140, -0.258]], 0.012, 0xffffff, null, 14, 8, false, true),
    tubeCurve([[-0.044, 0.112, -0.260], [0, 0.106, -0.269], [0.044, 0.112, -0.260]], 0.0085, 0xb87650, null, 12, 6, false, true)
  ];
}

function buildRig(o) {
  const M = MAT.toon;
  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);
  const boardAnchor = new THREE.Group(); root.add(boardAnchor);
  const hips = new THREE.Group(); hips.position.y = o.hipY; body.add(hips);
  hips.add(new THREE.Mesh(merge(o.hipParts), M));
  const torso = new THREE.Group(); torso.position.y = 0.1; hips.add(torso);
  torso.add(new THREE.Mesh(merge(o.torsoParts), M));
  const head = new THREE.Group(); head.position.y = o.neckY; torso.add(head);
  head.add(new THREE.Mesh(merge(o.headParts), M));
  const arm = (side) => {
    const sh = new THREE.Group(); sh.position.set(side * o.shX, o.shY, 0); torso.add(sh);
    const upParts = [...sculptLimb(o.armR * 1.04, o.armR * 0.88, o.upLen, o.sleeve, 28, 0.11, 0.36)];
    if (o.armUpperExtra) upParts.push(...o.armUpperExtra(side));
    sh.add(new THREE.Mesh(merge(upParts), M));
    const el = new THREE.Group(); el.position.y = -o.upLen; sh.add(el);
    const loParts = [
      ...sculptLimb(o.armR * 0.89, o.armR * 0.72, o.loLen, o.lowerArm, 28, 0.10, 0.30),
      P.tor(o.armR * 0.80, o.armR * 0.18, 10, 26, TAU, o.cuff || o.lowerArm, { y: -o.loLen + 0.025, rx: Math.PI / 2 }),
      ...handParts(o.armR * 0.96, o.skin, side, -o.loLen - 0.015, o.glove)
    ];
    if (o.armLowerExtra) loParts.push(...o.armLowerExtra(side, -o.loLen));
    el.add(new THREE.Mesh(merge(loParts), M));
    return { sh, el };
  };
  const leg = (side) => {
    const hp = new THREE.Group(); hp.position.set(side * o.legX, -0.04, 0); hips.add(hp);
    const thParts = [...sculptLimb(o.legR * 1.05, o.legR * 0.89, o.thLen, o.pants, 30, 0.10, 0.35)];
    if (o.legUpperExtra) thParts.push(...o.legUpperExtra(side, -o.thLen));
    hp.add(new THREE.Mesh(merge(thParts), M));
    const kn = new THREE.Group(); kn.position.y = -o.thLen; hp.add(kn);
    const shParts = [...sculptLimb(o.legR * 0.90, o.legR * 0.74, o.shLen, o.pantsLow, 30, 0.13, 0.34)];
    if (o.legLowerExtra) shParts.push(...o.legLowerExtra(side, -o.shLen));
    kn.add(new THREE.Mesh(merge(shParts), M));
    // Dedicated ankle pivot at y = -o.shLen for natural foot push-off & flat hoverboard planting
    const an = new THREE.Group(); an.position.y = -o.shLen; kn.add(an);
    an.add(new THREE.Mesh(merge(o.foot(0, side)), M));
    return { hp, kn, an };
  };
  return { root, body, boardAnchor, hips, torso, head, aL: arm(-1), aR: arm(1), lL: leg(-1), lR: leg(1), o };
}

function setRunnerBoard(rig, boardMesh) {
  if (!rig || !rig.boardAnchor) return;
  while (rig.boardAnchor.children.length) rig.boardAnchor.remove(rig.boardAnchor.children[0]);
  if (boardMesh) {
    boardMesh.position.set(0, 0, 0);
    boardMesh.rotation.set(0, 0, 0);
    rig.boardAnchor.add(boardMesh);
  }
  rig.boardMesh = boardMesh || null;
}

function attachRunnerGear(rig) {
  // Sculpted Riyadh twin-thruster jetpack with contoured fuel tanks, fairings & glowing nozzles
  const jp = new THREE.Group();
  const tankPts = [[0, -0.34], [0.115, -0.31], [0.14, -0.18], [0.144, 0.16], [0.125, 0.29], [0.065, 0.35], [0, 0.365]];
  const nozzlePts = [[0.065, 0.0], [0.092, -0.05], [0.118, -0.16], [0.105, -0.18], [0.078, -0.15]];
  jp.add(new THREE.Mesh(merge([
    // Sculpted chassis spine & Riyadh emerald/gold crest plate
    P.rbox(0.24, 0.44, 0.15, 0.04, 0x242836, { y: 0.03, z: -0.04 }, 0.025, 3),
    P.rbox(0.17, 0.13, 0.05, 0.02, 0x008c45, { y: 0.14, z: 0.042 }, 0.012, 2),
    P.rbox(0.09, 0.042, 0.055, 0.01, 0xffd21f, { y: 0.14, z: 0.05 }, 0.008, 2),
    // Twin contoured thruster canisters
    sculptLathe(tankPts, 0xff7b1c, { x: -0.158 }, 32),
    sculptLathe(tankPts, 0xff7b1c, { x: 0.158 }, 32),
    // Crisp white & gold anodized racing rings + pressure caps
    ...[-0.158, 0.158].flatMap((tx) => [
      P.tor(0.144, 0.021, 10, 28, TAU, 0xffffff, { x: tx, y: 0.14, rx: Math.PI / 2 }),
      P.tor(0.144, 0.018, 10, 28, TAU, 0xffd21f, { x: tx, y: -0.12, rx: Math.PI / 2 }),
      P.cyl(0.045, 0.055, 0.04, 16, 0x9aa3b2, { x: tx, y: 0.37 }),
      sculptLathe(nozzlePts, 0x3b404e, { x: tx, y: -0.31 }, 24),
      P.tor(0.115, 0.019, 8, 24, TAU, 0xb2bccb, { x: tx, y: -0.47, rx: Math.PI / 2 })
    ]),
    // Cross-bridge manifold pipe connecting twin tanks
    P.cyl(0.034, 0.034, 0.30, 14, 0x60687a, { y: 0.22, z: 0.02, rz: Math.PI / 2 }),
    P.cyl(0.028, 0.028, 0.30, 14, 0x60687a, { y: -0.22, z: 0.02, rz: Math.PI / 2 })
  ]), MAT.toon));
  const flames = [];
  for (const fx of [-0.158, 0.158]) {
    const f = new THREE.Sprite(new THREE.SpriteMaterial({
      map: TEX.glow, color: 0xff8a1e, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    f.position.set(fx, -0.66, 0); f.scale.set(0.54, 1.0, 1); jp.add(f); flames.push(f);
  }
  jp.position.set(0, 0.34, 0.28); jp.visible = false; rig.torso.add(jp);
  rig.jetpack = jp; rig.flames = flames;
  // Super Sneakers spring coils attached to ankle so they stay glued to the sole during stride
  rig.springs = [];
  for (const L of [rig.lL, rig.lR]) {
    const s = new THREE.Mesh(merge([
      ...[0, 1, 2].map((k) => P.tor(0.112, 0.027, 12, 24, TAU, k === 1 ? 0xffd21f : 0x22c55e, { y: -0.14 - k * 0.055, rx: Math.PI / 2 })),
      P.rbox(0.24, 0.038, 0.36, 0.08, 0x16a34a, { y: -0.295, z: -0.055 }, 0.015, 2)
    ]), MAT.toon);
    s.visible = false; (L.an || L.kn).add(s); rig.springs.push(s);
  }
  const shd = new THREE.Mesh(GEO.shadow, MAT.shadow); shd.scale.set(1.25, 1, 1.45); shd.renderOrder = 1; rig.shadow = shd;
}

/* ---------- high-poly stylized footwear (sole bottom flush at y - 0.11 -> ground y = 0) ---------- */
function sandalFoot(y, cuffCol, soleCol, strapCol, buckleCol, skin) {
  const leatherLt = new THREE.Color(strapCol).lerp(new THREE.Color(0xf0c28b), 0.28).getHex();
  const soleShape = roundedRectShape(0.22, 0.42, 0.10);
  const footParts = [
    // Draped thobe trouser cuff above ankle
    sculptLathe([[0, -0.005], [0.098, -0.005], [0.108, 0.085], [0, 0.095]], cuffCol, { y: y + 0.012, sz: 0.88 }, 28),
    // Sculpted barefoot arch, heel & instep
    P.sph(0.082, skin, { y: y - 0.036, z: -0.055, sx: 0.98, sy: 0.56, sz: 1.78 }, 22, 16),
    P.sph(0.072, skin, { y: y - 0.044, z: 0.045, sx: 0.92, sy: 0.62, sz: 0.95 }, 16, 12),
    // 5 contoured individual toes (big toe slightly fuller)
    ...[[-0.046, 0.024, -0.198], [-0.020, 0.020, -0.208], [0.005, 0.019, -0.205], [0.028, 0.018, -0.196], [0.048, 0.016, -0.184]].map(([tx, tr, tz]) =>
      P.sph(tr, skin, { x: tx, y: y - 0.054, z: tz, sy: 0.82, sz: 1.15 }, 12, 10)
    ),
    // Contoured cushioned leather footbed + beveled dark stitched outsole
    P.extrude(soleShape, 0.036, 0.012, 0xf2ece0, { y: y - 0.076, z: -0.068, rx: Math.PI / 2 }, 3, 10),
    P.extrude(soleShape, 0.024, 0.008, soleCol, { y: y - 0.100, z: -0.068, rx: Math.PI / 2 }, 2, 10),
    // Layered traditional stitched Saudi leather straps (arched & beveled)
    P.tor(0.090, 0.024, 10, 24, Math.PI, strapCol, { y: y - 0.068, z: -0.122, sx: 1.12 }),
    P.tor(0.092, 0.010, 8, 24, Math.PI, leatherLt, { y: y - 0.064, z: -0.122, sx: 1.12 }),
    P.tor(0.090, 0.024, 10, 24, Math.PI, strapCol, { y: y - 0.066, z: -0.012, sx: 1.12 }),
    P.tor(0.092, 0.010, 8, 24, Math.PI, leatherLt, { y: y - 0.062, z: -0.012, sx: 1.12 }),
    // Center connecting leather bridge + metallic gold buckle clasp
    P.rbox(0.048, 0.022, 0.12, 0.012, strapCol, { y: y - 0.030, z: -0.068 }, 0.006, 2),
    P.rbox(0.056, 0.022, 0.046, 0.010, buckleCol, { y: y - 0.024, z: -0.122 }, 0.006, 2),
    P.box(0.024, 0.026, 0.018, strapCol, { y: y - 0.024, z: -0.122 })
  ];
  return footParts;
}

function sneakerFoot(y, upperCol, accentCol) {
  const upperDk = new THREE.Color(upperCol).multiplyScalar(0.75).getHex();
  const soleShape = roundedRectShape(0.25, 0.45, 0.115);
  const parts = [
    // Ribbed athletic crew sock peeking cleanly above high-top collar
    P.cyl(0.088, 0.092, 0.08, 22, 0xfcfbf6, { y: y + 0.06 }),
    P.tor(0.091, 0.012, 8, 22, TAU, accentCol, { y: y + 0.074, rx: Math.PI / 2 }),
    P.tor(0.091, 0.009, 8, 22, TAU, upperCol, { y: y + 0.052, rx: Math.PI / 2 }),
    // Sculpted padded high-top collar + rear heel pull loop
    P.tor(0.104, 0.034, 12, 26, TAU, 0xffffff, { y: y + 0.018, rx: Math.PI / 2 }),
    P.tor(0.095, 0.014, 8, 24, TAU, upperDk, { y: y + 0.036, rx: Math.PI / 2 }),
    P.tor(0.026, 0.009, 6, 14, Math.PI, accentCol, { y: y + 0.042, z: 0.112, ry: Math.PI / 2 }),
    // Chunky sculpted Subway Surfers upper vamp, padded tongue & heel counter
    sculptLathe([[0, -0.055], [0.112, -0.045], [0.106, 0.02], [0.098, 0.04], [0, 0.04]], upperCol, { y: y - 0.012 }, 26),
    P.sph(0.120, upperCol, { y: y - 0.038, z: -0.068, sx: 1.00, sy: 0.68, sz: 1.88 }, 24, 18),
    // Sculpted rounded rubber toe-cap (crisp white pop)
    P.sph(0.106, 0xfcfcf8, { y: y - 0.048, z: -0.192, sx: 1.02, sy: 0.54, sz: 1.06 }, 20, 14),
    // Heel stabilizer wrap + gold side badge
    P.sph(0.112, upperDk, { y: y - 0.042, z: 0.062, sx: 1.01, sy: 0.68, sz: 0.88 }, 18, 14),
    // Curved padded sneaker tongue
    P.rbox(0.098, 0.11, 0.034, 0.03, 0xffffff, { y: y + 0.028, z: -0.095, rx: -0.45 }, 0.012, 2),
    // Bold angled side chevron / speed stripe
    ...[-1, 1].flatMap((sx) => [
      P.rbox(0.020, 0.042, 0.175, 0.008, accentCol, { x: sx * 0.112, y: y - 0.046, z: -0.055, rx: -0.16 }, 0.006, 2),
      P.rbox(0.022, 0.018, 0.145, 0.005, 0xffd21f, { x: sx * 0.114, y: y - 0.032, z: -0.06, rx: -0.16 }, 0.004, 2)
    ]),
    // Sculpted criss-cross tube laces + tiny metallic eyelets
    ...[0, 1, 2, 3].flatMap((k) => {
      const ly = y + 0.018 - k * 0.022, lz = -0.106 - k * 0.024;
      return [
        tubeCurve([[-0.050, ly, lz], [0, ly + 0.012, lz - 0.012], [0.050, ly, lz]], 0.0095, 0xffffff, null, 10, 6, false, true),
        P.sph(0.009, 0xd4dbe6, { x: -0.056, y: ly, z: lz + 0.004 }, 6, 4),
        P.sph(0.009, 0xd4dbe6, { x: 0.056, y: ly, z: lz + 0.004 }, 6, 4)
      ];
    }),
    // Thick chunky vulcanized white midsole with racing foxing stripe
    P.extrude(soleShape, 0.046, 0.014, 0xfafaf8, { y: y - 0.078, z: -0.074, rx: Math.PI / 2 }, 3, 12),
    P.extrude(roundedRectShape(0.256, 0.456, 0.118), 0.010, 0.003, upperCol, { y: y - 0.068, z: -0.074, rx: Math.PI / 2 }, 2, 10),
    // Gripped dark rubber outsole + bright crimson/gold sole flash visible when sprinting!
    P.extrude(soleShape, 0.018, 0.006, 0x20232e, { y: y - 0.104, z: -0.074, rx: Math.PI / 2 }, 2, 10),
    P.rbox(0.16, 0.008, 0.24, 0.04, accentCol, { y: y - 0.110, z: -0.08 }, 0.002, 2)
  ];
  return parts;
}

/* ---------- headwear & tail builders ---------- */
function sculptDrapeCylinder(rt, rb, h, segR, segH, thetaStart, thetaLen, waveFreq, waveAmp, flareZ = 0) {
  const g = new THREE.CylinderGeometry(rt, rb, h, segR, segH, true, thetaStart, thetaLen);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const v = 0.5 - y / h; // 0 top .. 1 bottom
    const a = Math.atan2(x, z); // 0 at +Z back
    const edgeMask = smooth(clamp(1 - Math.abs(a) / (thetaLen * 0.52), 0, 1));
    const fold = 1 + Math.sin(a * waveFreq) * waveAmp * v * v * (0.35 + 0.65 * edgeMask);
    x *= fold; z *= fold;
    if (flareZ) z += flareZ * v * v * Math.cos(a * 0.5);
    pos.setXYZ(i, x, y, z);
  }
  pos.needsUpdate = true;
  g.computeVertexNormals();
  return g;
}

function sculptAgalCoil(R, tubeR, col, y, rx, twists = 18) {
  const g = new THREE.TorusGeometry(R, tubeR, 14, 56, TAU);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i), py = pos.getY(i), z = pos.getZ(i);
    const phi = Math.atan2(py, x);
    const cr = Math.hypot(x, py) - R;
    const psi = Math.atan2(z, cr);
    const braid = 1 + Math.sin(phi * twists + psi * 2) * 0.085;
    const nx = x - Math.cos(phi) * R, ny = py - Math.sin(phi) * R;
    pos.setXYZ(i, Math.cos(phi) * R + nx * braid, Math.sin(phi) * R + ny * braid, z * braid);
  }
  pos.needsUpdate = true;
  g.computeVertexNormals();
  return xf(tint(g, col), { y, rx });
}

function addHeadscarf(rig, clothMat, goldAgal) {
  // Sculpted cobra-fold crown dome raised cleanly above eyebrows (front edge y >= 0.41)
  const crown = new THREE.SphereGeometry(0.312, 48, 24, 0, TAU, 0, Math.PI * 0.40);
  const cPos = crown.attributes.position;
  for (let i = 0; i < cPos.count; i++) {
    let x = cPos.getX(i), y = cPos.getY(i), z = cPos.getZ(i);
    // Subtle crisp cobra front peak above forehead
    if (z < 0 && y < 0.22) {
      const front = clamp(-z / 0.31, 0, 1);
      const center = Math.exp(-Math.pow(x / 0.14, 2));
      y += 0.016 * front * center;
      z -= 0.014 * front * center;
    }
    cPos.setXYZ(i, x, y, z);
  }
  cPos.needsUpdate = true; crown.computeVertexNormals();

  // Flowing pleated side & back drape hugging jaw and flaring gracefully over shoulders
  const drape = sculptDrapeCylinder(0.308, 0.382, 0.56, 48, 8, -Math.PI * 0.58, Math.PI * 1.16, 7, 0.048, 0.04);
  const sh = merge([
    P.geo(crown, 0xffffff, { y: 0.320, rx: 0.14, sy: 1.02 }),
    // Crisp folded forehead cobra brim framing eyebrows cleanly
    P.geo(new THREE.TorusGeometry(0.298, 0.027, 12, 48, Math.PI * 1.24), 0xffffff, { y: 0.408, rx: Math.PI / 2 + 0.14, rz: -Math.PI * 0.12 + Math.PI }),
    P.geo(drape, 0xffffff, { y: 0.11 }),
    // Soft draped side lapels sweeping back along cheeks
    P.geo(new THREE.CylinderGeometry(0.322, 0.398, 0.20, 44, 3, true, -Math.PI * 0.66, Math.PI * 1.32), 0xffffff, { y: -0.22 })
  ]);
  rig.head.add(new THREE.Mesh(sh, clothMat));

  // Crisp woven white taqiyah skullcap trim peeking cleanly above eyebrows (zero eye overlap)
  rig.head.add(new THREE.Mesh(merge([
    P.tor(0.285, 0.014, 8, 36, Math.PI * 0.66, 0xffffff, { y: 0.386, z: -0.01, rx: Math.PI / 2 + 0.14, rz: Math.PI * 1.17 })
  ]), MAT.toon));

  // High-poly twisted double-coil black Agal + sculpted rear knot + curved braided cords & multi-strand tassels
  const agalBlk = 0x141419, tasselCol = goldAgal ? 0xe8ba2e : 0x17171d, knotCol = goldAgal ? 0xf2c840 : 0x1b1b22;
  const agalParts = [
    sculptAgalCoil(0.238, 0.036, agalBlk, 0.482, Math.PI / 2 + 0.10, 22),
    sculptAgalCoil(0.238, 0.036, agalBlk, 0.540, Math.PI / 2 + 0.10, 22),
    // Rear decorative braided binding knot
    P.rbox(0.088, 0.085, 0.044, 0.018, knotCol, { y: 0.495, z: 0.246, rx: 0.12 }, 0.010, 2),
    // Twin curved braided cords draping cleanly above daypack
    tubeCurve([[-0.034, 0.48, 0.252], [-0.056, 0.36, 0.275], [-0.048, 0.23, 0.282], [-0.042, 0.15, 0.276]], 0.0125, agalBlk, null, 18, 8, false, true),
    tubeCurve([[0.034, 0.48, 0.252], [0.056, 0.36, 0.275], [0.048, 0.23, 0.282], [0.042, 0.15, 0.276]], 0.0125, agalBlk, null, 18, 8, false, true),
    // Sculpted flared silk/gold tassels with binding rings
    ...[-0.042, 0.042].flatMap((tx) => [
      P.tor(0.018, 0.008, 8, 16, TAU, goldAgal ? 0xffe074 : 0x2c2c34, { x: tx, y: 0.155, z: 0.276, rx: Math.PI / 2 }),
      sculptLathe([[0, -0.055], [0.028, -0.048], [0.024, -0.01], [0.014, 0.02], [0, 0.02]], tasselCol, { x: tx, y: 0.135, z: 0.276 }, 16)
    ])
  ];
  if (goldAgal) {
    // Royal gold metallic thread bands wrapped crisply around the double black Agal
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * TAU;
      const cx = Math.cos(a) * 0.238, cz = Math.sin(a) * 0.238;
      const dy = -cz * Math.sin(0.10);
      agalParts.push(
        P.tor(0.040, 0.011, 8, 16, TAU, 0xf2c53d, { x: cx, y: 0.482 + dy, z: cz, ry: -a }),
        P.tor(0.040, 0.011, 8, 16, TAU, 0xf2c53d, { x: cx, y: 0.540 + dy, z: cz, ry: -a })
      );
    }
  }
  rig.head.add(new THREE.Mesh(merge(agalParts), MAT.toon));

  // Curved multi-segment animated shemagh/ghutra tails (natural fabric drape & billow)
  const tailGeoL = sculptClothPanel(0.24, 0.36, 4, 7, 0.026, 0.032, 0.88, 1.12);
  const tailGeoC = sculptClothPanel(0.34, 0.29, 5, 6, 0.032, 0.036, 0.90, 1.10);
  const tails = [];
  for (const cfg of [
    { geo: tailGeoL, x: -0.15, y: -0.25, z: 0.31, baseX: 0.38, amp: 0.22, phase: 0.0, side: -1 },
    { geo: tailGeoL, x: 0.15, y: -0.25, z: 0.31, baseX: 0.38, amp: 0.22, phase: 1.9, side: 1 },
    { geo: tailGeoC, x: 0, y: -0.29, z: 0.33, baseX: 0.44, amp: 0.18, phase: 0.9, side: 0 }
  ]) {
    const m = new THREE.Mesh(cfg.geo, clothMat);
    m.position.set(cfg.x, cfg.y, cfg.z);
    m.userData = { kind: 'shemagh', baseX: cfg.baseX, amp: cfg.amp, phase: cfg.phase, side: cfg.side };
    rig.head.add(m);
    tails.push(m);
  }
  return tails;
}

/* ---------- 3 selectable high-poly Riyadh runner outfits ---------- */
function makeRunnerThobe(CM) {
  const skin = 0xd29a6a, white = 0xfcfcf8, shade = 0xdbe2eb, seam = 0xc5cedc, sand = 0xd99b56, crim = 0xc82032, gold = 0xe8ba2e;
  const leather = 0x6c3f22, leatherDk = 0x4a2a16;
  const rig = buildRig({
    hipY: 1.0, pants: white, pantsLow: white, skin, sleeve: white, lowerArm: white, cuff: 0xf1f4f9,
    legX: 0.125, legR: 0.104, thLen: 0.43, shLen: 0.42,
    shX: 0.34, shY: 0.52, armR: 0.088, upLen: 0.29, loLen: 0.26, neckY: 0.62,
    foot: (y) => sandalFoot(y, white, 0x5c2f14, 0x945024, gold, skin),
    armLowerExtra: (side, y) => {
      const ex = [
        // Tailored double French cuff with gleaming gold/silver cufflink
        P.cyl(0.072, 0.076, 0.068, 24, 0xf2f5fa, { y: y + 0.04 }),
        P.tor(0.075, 0.008, 8, 24, TAU, seam, { y: y + 0.074, rx: Math.PI / 2 }),
        P.sph(0.015, gold, { x: side * 0.078, y: y + 0.036 }, 10, 8)
      ];
      // Sculpted luxury metallic wristwatch on left wrist
      if (side === -1) {
        ex.push(
          P.tor(0.076, 0.013, 8, 24, TAU, 0x20242e, { y: y + 0.064, rx: Math.PI / 2 }),
          P.cyl(0.039, 0.039, 0.018, 20, 0xdce4f0, { x: -0.077, y: y + 0.064, rz: Math.PI / 2 }),
          P.cyl(0.029, 0.029, 0.021, 20, 0x0f2a22, { x: -0.079, y: y + 0.064, rz: Math.PI / 2 }),
          P.sph(0.007, gold, { x: -0.089, y: y + 0.064, z: -0.012 }, 6, 4)
        );
      }
      return ex;
    },
    hipParts: [
      // Draped pleated high-poly white thobe skirt with subtle woven fold shading
      sculptLathe(
        [[0, 0.13], [0.278, 0.13], [0.298, 0.02], [0.332, -0.20], [0.368, -0.44], [0.396, -0.57], [0, -0.57]],
        white, { sz: 0.78 }, 48,
        {
          pleats: 10, pleatAmp: 0.032, pleatStart: 0.0, pleatEnd: 0.85,
          shade: (x, y, z, c) => {
            const a = Math.atan2(z, x);
            const foldSh = 1 - Math.max(0, -Math.sin(a * 10)) * 0.065 * clamp((-y + 0.05) / 0.6, 0, 1);
            const hemAO = 1 - smooth(clamp((-y - 0.35) / 0.25, 0, 1)) * 0.06;
            c.multiplyScalar(foldSh * hemAO);
          }
        }
      ),
      // Crisp tailored side seam piping & concealed thobe pocket slits
      ...[-1, 1].flatMap((sx) => [
        tubeCurve([[sx * 0.285, 0.08, 0], [sx * 0.335, -0.22, 0], [sx * 0.388, -0.55, 0]], 0.009, shade, null, 12, 8),
        P.rbox(0.018, 0.15, 0.026, 0.006, seam, { x: sx * 0.315, y: -0.10, z: -0.05, rz: -sx * 0.11 }, 0.004, 2)
      ]),
      // Stitched bottom hem band
      P.tor(0.376, 0.010, 8, 44, TAU, shade, { y: -0.545, rx: Math.PI / 2, sy: 0.78 })
    ],
    torsoParts: [
      // Contoured high-poly tailored white thobe torso with woven subtle shading
      sculptLathe(
        [[0, 0], [0.282, 0], [0.295, 0.14], [0.316, 0.32], [0.332, 0.46], [0.298, 0.57], [0.168, 0.66], [0.118, 0.73], [0, 0.73]],
        white, { sz: 0.73 }, 44,
        {
          shade: (x, y, z, c) => {
            const waistAO = 1 - Math.exp(-Math.pow((y - 0.12) / 0.14, 2)) * 0.045;
            c.multiplyScalar(waistAO);
          }
        }
      ),
      // Crisp beveled front placket + 4 pearlescent buttons with buttonholes
      P.rbox(0.052, 0.36, 0.022, 0.012, 0xf2f5fa, { y: 0.48, z: -0.232 }, 0.006, 2),
      P.box(0.056, 0.365, 0.012, shade, { y: 0.48, z: -0.228 }),
      ...[0.615, 0.538, 0.460, 0.382].map((by) => P.sph(0.0145, 0xd8dfe8, { y: by, z: -0.245, sz: 0.55 }, 12, 8)),
      // Crisp structured mandarin collar with twin collar studs & subtle inner shade
      sculptLathe([[0.112, 0], [0.124, 0], [0.126, 0.075], [0.114, 0.078], [0.106, 0.02]], white, { y: 0.698 }, 36),
      P.tor(0.124, 0.012, 8, 34, TAU, shade, { y: 0.772, rx: Math.PI / 2 }),
      P.sph(0.014, 0xc8d0dc, { x: -0.025, y: 0.734, z: -0.127 }, 10, 8),
      P.sph(0.014, 0xc8d0dc, { x: 0.025, y: 0.734, z: -0.127 }, 10, 8),
      // Tailored chest pocket with angled welt + gleaming gold pen clip
      P.rbox(0.128, 0.120, 0.020, 0.018, 0xf0f4fa, { x: -0.152, y: 0.44, z: -0.224 }, 0.005, 2),
      P.rbox(0.130, 0.022, 0.024, 0.006, shade, { x: -0.152, y: 0.498, z: -0.228 }, 0.004, 2),
      P.cyl(0.009, 0.008, 0.072, 12, gold, { x: -0.112, y: 0.514, z: -0.236 }),
      P.sph(0.011, 0xffe484, { x: -0.112, y: 0.550, z: -0.236 }, 8, 6),
      // Curved contoured leather daypack shoulder straps wrapping smoothly over shoulders
      ...[-1, 1].flatMap((sx) => [
        tubeCurve([
          [sx * 0.215, 0.16, 0.21],
          [sx * 0.215, 0.46, 0.19],
          [sx * 0.205, 0.61, 0.02],
          [sx * 0.205, 0.52, -0.19],
          [sx * 0.225, 0.26, -0.20],
          [sx * 0.245, 0.14, 0.04]
        ], 0.024, leather, null, 28, 10),
        P.rbox(0.056, 0.032, 0.024, 0.006, gold, { x: sx * 0.21, y: 0.36, z: -0.205 }, 0.004, 2)
      ])
    ],
    headParts: runnerFaceParts(skin)
  });

  // Sculpted Riyadh Desert Daypack (vibrant high-poly back silhouette; auto-hides during jetpack)
  const pack = new THREE.Group();
  pack.add(new THREE.Mesh(merge([
    // Rounded sculpted canvas pack body with lower leather boot
    P.rbox(0.37, 0.43, 0.20, 0.075, sand, { y: 0.34, z: 0.29 }, 0.032, 3),
    P.rbox(0.376, 0.11, 0.206, 0.055, leather, { y: 0.17, z: 0.29 }, 0.022, 3),
    // Domed crimson flap lid with contrast piping
    P.sph(0.185, crim, { y: 0.525, z: 0.285, sx: 1.04, sy: 0.54, sz: 0.62 }, 26, 16),
    P.tor(0.175, 0.012, 8, 28, Math.PI * 1.1, 0xf8e7c2, { y: 0.48, z: 0.30, rx: Math.PI / 2 - 0.18, sx: 1.04, sy: 0.62 }),
    // Beveled Sadu woven front utility pocket + zipper track + brass pull
    P.rbox(0.30, 0.18, 0.065, 0.03, 0xfbf7ee, { y: 0.28, z: 0.395 }, 0.016, 2),
    P.box(0.304, 0.046, 0.068, crim, { y: 0.312, z: 0.398 }),
    P.box(0.304, 0.022, 0.070, 0x1b1a1f, { y: 0.266, z: 0.399 }),
    P.box(0.27, 0.014, 0.022, gold, { y: 0.362, z: 0.422 }),
    P.rbox(0.024, 0.038, 0.016, 0.005, gold, { x: 0.09, y: 0.344, z: 0.432 }, 0.003, 2),
    // Dual stitched leather closure straps & gleaming brass buckles
    ...[-0.10, 0.10].flatMap((bx) => [
      P.rbox(0.044, 0.14, 0.034, 0.010, leatherDk, { x: bx, y: 0.44, z: 0.398 }, 0.006, 2),
      P.rbox(0.054, 0.036, 0.040, 0.008, gold, { x: bx, y: 0.405, z: 0.405 }, 0.005, 2),
      P.box(0.022, 0.018, 0.044, leatherDk, { x: bx, y: 0.405, z: 0.406 })
    ]),
    // Curved top leather carry handle
    tubeCurve([[-0.065, 0.56, 0.275], [-0.04, 0.625, 0.275], [0.04, 0.625, 0.275], [0.065, 0.56, 0.275]], 0.014, leatherDk, null, 16, 8),
    // Sculpted side pocket + turquoise insulated desert flask with metallic lid
    P.rbox(0.08, 0.14, 0.11, 0.025, 0xc38544, { x: 0.20, y: 0.25, z: 0.29 }, 0.010, 2),
    sculptLathe([[0, 0], [0.046, 0.01], [0.048, 0.14], [0.032, 0.175], [0.026, 0.195], [0, 0.195]], 0x19a8a0, { x: 0.215, y: 0.22, z: 0.29 }, 20),
    P.cyl(0.028, 0.030, 0.032, 16, 0x22252e, { x: 0.215, y: 0.422, z: 0.29 }),
    P.tor(0.020, 0.006, 6, 14, Math.PI, gold, { x: 0.215, y: 0.442, z: 0.29 })
  ]), MAT.toon));
  rig.torso.add(pack);
  rig.pack = pack;
  rig.tails = addHeadscarf(rig, CM.shemagh, false);
  return rig;
}

function makeRunnerStreet(CM) {
  const skin = 0xd29a6a, green = 0x008c45, greenDk = 0x006030, gold = 0xf0be26, goldHi = 0xffe27a, cream = 0xf6f3ea;
  const denim = 0x2c4568, denimDk = 0x1d2f49, denimLt = 0x41608a, crim = 0xd92032, blk = 0x181b24, hair = 0x1b1411;

  // Curved sculpted backwards snapback visor geometry
  const visorShape = new THREE.Shape();
  visorShape.moveTo(-0.245, 0);
  visorShape.bezierCurveTo(-0.255, 0.16, -0.17, 0.30, 0, 0.315);
  visorShape.bezierCurveTo(0.17, 0.30, 0.255, 0.16, 0.245, 0);
  visorShape.quadraticCurveTo(0, -0.06, -0.245, 0);

  const rig = buildRig({
    hipY: 1.0, pants: denim, pantsLow: denim, skin, sleeve: cream, lowerArm: cream, cuff: green,
    legX: 0.135, legR: 0.125, thLen: 0.43, shLen: 0.42,
    shX: 0.355, shY: 0.52, armR: 0.096, upLen: 0.29, loLen: 0.26, neckY: 0.62,
    foot: (y) => sneakerFoot(y, crim, green),
    armUpperExtra: (side) => [
      // Varsity raglan shoulder piping, emerald/gold athletic bands & sculpted emblem patch
      P.tor(0.102, 0.015, 8, 24, TAU, green, { y: -0.135, rx: Math.PI / 2 }),
      P.tor(0.098, 0.011, 8, 24, TAU, gold, { y: -0.175, rx: Math.PI / 2 }),
      P.rbox(0.026, 0.082, 0.082, 0.018, gold, { x: side * 0.094, y: -0.052 }, 0.008, 2),
      P.rbox(0.030, 0.048, 0.048, 0.010, green, { x: side * 0.096, y: -0.052 }, 0.005, 2)
    ],
    armLowerExtra: (side, y) => [
      // Plush ribbed varsity bomber knit cuff (emerald / gold / emerald)
      P.tor(0.082, 0.016, 8, 24, TAU, greenDk, { y: y + 0.028, rx: Math.PI / 2 }),
      P.tor(0.084, 0.013, 8, 24, TAU, gold, { y: y + 0.052, rx: Math.PI / 2 }),
      P.tor(0.084, 0.016, 8, 24, TAU, green, { y: y + 0.076, rx: Math.PI / 2 })
    ],
    legUpperExtra: (side, y) => [
      // Baggy 3D cargo denim pockets with beveled flaps, pleat seam & brass snap
      P.rbox(0.055, 0.18, 0.16, 0.020, denimDk, { x: side * 0.120, y: y + 0.18, z: 0.01 }, 0.012, 2),
      P.rbox(0.062, 0.052, 0.168, 0.014, denim, { x: side * 0.124, y: y + 0.255, z: 0.01 }, 0.010, 2),
      P.sph(0.014, gold, { x: side * 0.155, y: y + 0.240, z: 0.01 }, 8, 6),
      // Subtle knee seam highlight for Subway Surfers baggy denim look
      P.tor(0.118, 0.012, 8, 24, Math.PI * 0.85, denimLt, { y: y + 0.03, rx: Math.PI / 2, rz: Math.PI * 1.075 })
    ],
    legLowerExtra: (side, y) => [
      // Chunky turned-up double denim cuff stacked neatly above high-top sneakers
      P.tor(0.108, 0.030, 10, 28, TAU, denimDk, { y: y + 0.105, rx: Math.PI / 2 }),
      P.tor(0.112, 0.012, 8, 28, TAU, denimLt, { y: y + 0.082, rx: Math.PI / 2 })
    ],
    hipParts: [
      // Baggy sculpted denim pelvis with faded shading
      sculptLathe(
        [[0, 0.13], [0.305, 0.13], [0.324, 0.0], [0.304, -0.15], [0, -0.15]],
        denim, { sz: 0.83 }, 44,
        {
          shade: (x, y, z, c) => {
            if (y < -0.04) c.multiplyScalar(0.92);
          }
        }
      ),
      // Chunky streetwear woven belt + metallic gold frame buckle + belt loops + hanging crimson strap
      P.cyl(0.318, 0.318, 0.082, 42, blk, { y: 0.10, sz: 0.85 }),
      ...[-0.22, -0.09, 0.09, 0.22].map((lx) => P.rbox(0.026, 0.098, 0.035, 0.006, denimDk, { x: lx, y: 0.10, z: -0.255 }, 0.004, 2)),
      P.rbox(0.108, 0.078, 0.036, 0.016, gold, { y: 0.10, z: -0.272 }, 0.008, 2),
      P.rbox(0.058, 0.040, 0.042, 0.008, blk, { y: 0.10, z: -0.278 }, 0.004, 2),
      // Curved hanging crimson streetwear belt tail
      tubeCurve([[0.12, 0.09, -0.268], [0.155, -0.02, -0.275], [0.175, -0.14, -0.265]], 0.020, crim, null, 14, 8, false, true),
      // Beveled rear denim pockets with gold stitch arcs
      ...[-0.132, 0.132].flatMap((px) => [
        P.rbox(0.138, 0.142, 0.028, 0.022, denimDk, { x: px, y: -0.02, z: 0.248 }, 0.008, 2),
        tubeCurve([[px - 0.048, 0.012, 0.264], [px, -0.015, 0.266], [px + 0.048, 0.012, 0.264]], 0.007, gold, null, 10, 6)
      ])
    ],
    torsoParts: [
      // Sculpted athletic varsity/bomber jacket body with puffed chest & tapered waist
      sculptLathe(
        [[0, 0], [0.304, 0], [0.324, 0.14], [0.348, 0.34], [0.352, 0.48], [0.318, 0.59], [0.175, 0.68], [0.128, 0.73], [0, 0.73]],
        green, { sz: 0.77 }, 44,
        {
          shade: (x, y, z, c) => {
            const ao = 1 - Math.exp(-Math.pow((y - 0.06) / 0.10, 2)) * 0.09;
            c.multiplyScalar(ao);
          }
        }
      ),
      // Ribbed striped bomber waistband (emerald / gold / cream)
      P.cyl(0.316, 0.312, 0.082, 42, greenDk, { y: 0.036, sz: 0.78 }),
      P.tor(0.318, 0.014, 8, 42, TAU, gold, { y: 0.048, rx: Math.PI / 2, sy: 0.78 }),
      P.tor(0.318, 0.012, 8, 42, TAU, cream, { y: 0.016, rx: Math.PI / 2, sy: 0.78 }),
      // Plush ribbed varsity bomber collar
      P.tor(0.150, 0.035, 10, 32, TAU, greenDk, { y: 0.684, rx: Math.PI / 2 }),
      P.tor(0.154, 0.013, 8, 32, TAU, gold, { y: 0.700, rx: Math.PI / 2 }),
      // Layered crisp white graphic tee visible inside open bomber jacket
      P.rbox(0.188, 0.55, 0.062, 0.024, 0xffffff, { y: 0.345, z: -0.236 }, 0.014, 2),
      P.rbox(0.116, 0.116, 0.066, 0.018, gold, { y: 0.415, z: -0.242, rz: Math.PI / 4 }, 0.008, 2),
      P.rbox(0.068, 0.068, 0.070, 0.010, green, { y: 0.415, z: -0.245, rz: Math.PI / 4 }, 0.006, 2),
      P.rbox(0.128, 0.026, 0.066, 0.006, crim, { y: 0.292, z: -0.242 }, 0.005, 2),
      // Sculpted open bomber lapels with cream leather trim, metallic zipper teeth & snap studs
      ...[-1, 1].flatMap((sx) => [
        P.rbox(0.036, 0.55, 0.038, 0.010, cream, { x: sx * 0.106, y: 0.345, z: -0.248 }, 0.008, 2),
        P.box(0.012, 0.52, 0.020, 0xd4dbe6, { x: sx * 0.088, y: 0.345, z: -0.262 }),
        ...[0.52, 0.41, 0.30, 0.19].map((by) => P.sph(0.0145, goldHi, { x: sx * 0.108, y: by, z: -0.268 }, 10, 8)),
        // Angled cream-piped varsity pocket welts
        P.rbox(0.118, 0.028, 0.028, 0.008, cream, { x: sx * 0.215, y: 0.19, z: -0.228, rz: sx * 0.55 }, 0.006, 2)
      ]),
      // Bold multi-layer Riyadh back-of-jacket varsity crest (pops crisply during gameplay!)
      P.rbox(0.255, 0.255, 0.028, 0.035, gold, { y: 0.405, z: 0.260, rz: Math.PI / 4 }, 0.010, 2),
      P.rbox(0.185, 0.185, 0.032, 0.024, cream, { y: 0.405, z: 0.264, rz: Math.PI / 4 }, 0.008, 2),
      P.rbox(0.110, 0.110, 0.036, 0.016, green, { y: 0.405, z: 0.268, rz: Math.PI / 4 }, 0.006, 2),
      P.sph(0.028, goldHi, { y: 0.405, z: 0.284, sz: 0.5 }, 12, 8),
      P.rbox(0.34, 0.034, 0.026, 0.010, cream, { y: 0.185, z: 0.254 }, 0.006, 2),
      P.rbox(0.28, 0.016, 0.028, 0.006, gold, { y: 0.155, z: 0.254 }, 0.004, 2),
      // Curved crossbody sling bag strap wrapping snugly across chest & shoulder
      tubeCurve([
        [0.24, 0.12, 0.22],
        [0.24, 0.22, -0.22],
        [0.02, 0.40, -0.278],
        [-0.20, 0.62, -0.14],
        [-0.22, 0.56, 0.21]
      ], 0.025, blk, null, 28, 10),
      P.rbox(0.076, 0.056, 0.042, 0.012, gold, { x: -0.07, y: 0.46, z: -0.282, rz: -0.62 }, 0.008, 2)
    ],
    headParts: [
      ...runnerFaceParts(skin),
      // Stylized sculpted dark hair sitting snugly inside cap crown (zero crown poke-through, zero eye clipping!)
      P.sph(0.278, hair, { y: 0.278, z: 0.018, sy: 0.94 }, 32, 22),
      // Dynamic stylized wavy front hair tufts sweeping cleanly ABOVE eyebrows (y >= 0.39)
      P.sph(0.062, hair, { x: -0.122, y: 0.394, z: -0.232, sx: 1.32, sy: 0.54, rz: 0.22 }, 16, 12),
      P.sph(0.068, hair, { x: -0.018, y: 0.402, z: -0.246, sx: 1.48, sy: 0.56, rz: 0.10 }, 16, 12),
      P.sph(0.060, hair, { x: 0.105, y: 0.394, z: -0.236, sx: 1.32, sy: 0.54, rz: -0.18 }, 16, 12),
      // Tapered stylized sideburns framing ears cleanly
      P.sph(0.054, hair, { x: -0.256, y: 0.292, z: -0.088, sx: 0.72, sy: 1.42 }, 14, 10),
      P.sph(0.054, hair, { x: 0.256, y: 0.292, z: -0.088, sx: 0.72, sy: 1.42 }, 14, 10),
      // Sculpted 6-panel tilted backwards Subway Surfers crimson & emerald snapback cap
      P.geo(new THREE.SphereGeometry(0.320, 44, 22, 0, TAU, 0, Math.PI * 0.47), crim, { y: 0.346, rx: 0.18, sy: 0.97 }),
      // Subtle raised panel seam ribs across cap crown
      ...[-0.95, 0, 0.95].map((ry) => P.tor(0.321, 0.006, 6, 36, Math.PI * 0.88, 0xb21524, { y: 0.354, rx: 0.18, ry, rz: Math.PI * 0.06 })),
      // Structured emerald sweatband & gold accent trim
      P.tor(0.314, 0.025, 10, 42, TAU, green, { y: 0.372, rx: Math.PI / 2 + 0.18 }),
      P.tor(0.318, 0.008, 6, 42, TAU, gold, { y: 0.392, rx: Math.PI / 2 + 0.18 }),
      // Front sculpted Saudi Street crest patch on forehead panel
      P.rbox(0.120, 0.078, 0.030, 0.018, cream, { y: 0.502, z: -0.264, rx: -0.18 }, 0.008, 2),
      P.rbox(0.072, 0.044, 0.034, 0.010, gold, { y: 0.502, z: -0.270, rx: -0.18 }, 0.005, 2),
      P.sph(0.016, green, { y: 0.502, z: -0.288, sz: 0.5 }, 10, 8),
      // Top snapback button + metallic crown eyelets
      P.sph(0.033, gold, { y: 0.642, z: 0.062 }, 14, 10),
      ...[-0.14, 0.14].map((ex) => P.tor(0.014, 0.004, 6, 12, TAU, goldHi, { x: ex, y: 0.56, z: -0.16, rx: -0.55 })),
      // Sculpted curved backwards visor pointing cleanly to +Z with gold underside trim & top stitch
      P.extrude(visorShape, 0.028, 0.010, green, { y: 0.312, z: 0.24, rx: Math.PI / 2 + 0.22 }, 3, 14),
      P.extrude(visorShape, 0.010, 0.004, gold, { y: 0.296, z: 0.24, rx: Math.PI / 2 + 0.22, sx: 0.94, sy: 0.94 }, 2, 12),
      // Snapback rear plastic adjustment strap
      P.rbox(0.14, 0.032, 0.024, 0.008, blk, { y: 0.365, z: 0.308, rx: 0.18 }, 0.005, 2)
    ]
  });

  // Sculpted shemagh street neck bandana + curved fluttering tails
  const band = new THREE.Mesh(
    merge([
      P.geo(new THREE.TorusGeometry(0.158, 0.048, 12, 36, TAU), 0xffffff, { y: 0.675, rx: Math.PI / 2 }),
      P.geo(new THREE.ConeGeometry(0.148, 0.205, 6), 0xffffff, { y: 0.582, z: -0.165, rx: Math.PI, ry: Math.PI / 6, sz: 0.55 })
    ]),
    CM.shemagh
  );
  rig.torso.add(band);
  const bTailGeo = sculptClothPanel(0.115, 0.28, 3, 6, 0.018, 0.025, 0.78, 1.15);
  const tL = new THREE.Mesh(bTailGeo, CM.shemagh);
  tL.position.set(-0.072, 0.655, 0.195);
  tL.userData = { kind: 'bandana', baseX: 0.55, amp: 0.28, phase: 0.2, side: -1 };
  const tR = new THREE.Mesh(bTailGeo, CM.shemagh);
  tR.position.set(0.072, 0.655, 0.195);
  tR.userData = { kind: 'bandana', baseX: 0.55, amp: 0.28, phase: 2.3, side: 1 };
  rig.torso.add(tL, tR);
  rig.tails = [tL, tR];

  // Sleek sculpted Crossbody Street Sling Bag on back (auto-hides during jetpack)
  const pack = new THREE.Group();
  pack.add(new THREE.Mesh(merge([
    P.rbox(0.24, 0.37, 0.14, 0.055, blk, { x: 0.04, y: 0.31, z: 0.295, rz: -0.44 }, 0.022, 3),
    P.rbox(0.20, 0.026, 0.148, 0.008, gold, { x: 0.05, y: 0.365, z: 0.30, rz: -0.44 }, 0.005, 2),
    P.rbox(0.16, 0.14, 0.055, 0.025, 0x262c3a, { x: 0.08, y: 0.235, z: 0.365, rz: -0.44 }, 0.012, 2),
    P.rbox(0.048, 0.088, 0.024, 0.008, green, { x: 0.155, y: 0.195, z: 0.382, rz: -0.44 }, 0.005, 2),
    P.sph(0.016, goldHi, { x: 0.125, y: 0.31, z: 0.398 }, 8, 6)
  ]), MAT.toon));
  rig.torso.add(pack);
  rig.pack = pack;
  return rig;
}

function makeRunnerBisht(CM) {
  const skin = 0xd29a6a, ivory = 0xf8f0e2, ivorySh = 0xe0d4be, cloak = 0x1e1916, cloakHi = 0x2f2722;
  const gold = 0xebb928, goldHi = 0xffe480, goldDk = 0xb5810e;
  const rig = buildRig({
    hipY: 1.0, pants: ivory, pantsLow: ivory, skin, sleeve: cloak, lowerArm: ivory, cuff: gold,
    legX: 0.125, legR: 0.104, thLen: 0.43, shLen: 0.42,
    shX: 0.35, shY: 0.52, armR: 0.094, upLen: 0.29, loLen: 0.26, neckY: 0.62,
    foot: (y) => sandalFoot(y, ivory, 0x2b1910, 0x452818, gold, skin),
    armUpperExtra: (side) => [
      // Wide flowing sculpted Diriyah bisht draped upper-sleeve wing with multi-band gleaming gold zari trim
      sculptLathe(
        [[0.095, 0.02], [0.132, -0.05], [0.152, -0.15], [0.168, -0.25], [0.150, -0.29], [0.092, -0.29]],
        cloak, { y: 0.02 }, 32, { pleats: 6, pleatAmp: 0.04, pleatStart: 0, pleatEnd: 0.85 }
      ),
      P.tor(0.158, 0.018, 10, 28, TAU, gold, { y: -0.258, rx: Math.PI / 2 }),
      P.tor(0.160, 0.008, 8, 28, TAU, goldHi, { y: -0.240, rx: Math.PI / 2 }),
      P.tor(0.155, 0.007, 8, 28, TAU, goldDk, { y: -0.274, rx: Math.PI / 2 })
    ],
    armLowerExtra: (side, y) => [
      P.cyl(0.072, 0.076, 0.064, 24, ivory, { y: y + 0.038 }),
      P.tor(0.075, 0.010, 8, 24, TAU, gold, { y: y + 0.070, rx: Math.PI / 2 }),
      P.sph(0.016, goldHi, { x: side * 0.078, y: y + 0.036 }, 10, 8)
    ],
    hipParts: [
      // Pleated warm ivory inner thobe skirt
      sculptLathe(
        [[0, 0.13], [0.275, 0.13], [0.296, 0.02], [0.330, -0.20], [0.365, -0.44], [0.392, -0.57], [0, -0.57]],
        ivory, { sz: 0.78 }, 44, { pleats: 10, pleatAmp: 0.028, pleatStart: 0, pleatEnd: 0.85 }
      ),
      // Flowing sculpted open-front Diriyah bisht lower drape with organic fabric waves
      P.geo(sculptDrapeCylinder(0.326, 0.455, 0.72, 48, 8, -Math.PI * 0.68, Math.PI * 1.36, 8, 0.042, 0.05), cloak, { y: -0.22, sz: 0.85 }),
      // Multi-band gleaming gold zari vertical front-lapel borders down the open skirt
      ...[-1, 1].flatMap((sx) => [
        P.rbox(0.056, 0.71, 0.028, 0.008, gold, { x: sx * 0.205, y: -0.22, z: -0.258, rz: sx * 0.10 }, 0.006, 2),
        P.box(0.020, 0.71, 0.034, goldHi, { x: sx * 0.200, y: -0.22, z: -0.264, rz: sx * 0.10 }),
        P.box(0.010, 0.71, 0.032, goldDk, { x: sx * 0.224, y: -0.22, z: -0.260, rz: sx * 0.10 })
      ])
    ],
    torsoParts: [
      // Inner warm ivory tailored thobe torso
      sculptLathe(
        [[0, 0], [0.280, 0], [0.300, 0.20], [0.322, 0.44], [0.290, 0.56], [0.162, 0.65], [0.116, 0.72], [0, 0.72]],
        ivory, { sz: 0.72 }, 40
      ),
      P.rbox(0.046, 0.35, 0.018, 0.008, ivorySh, { y: 0.48, z: -0.230 }, 0.005, 2),
      ...[0.605, 0.525, 0.445, 0.365].map((by) => P.sph(0.015, gold, { y: by, z: -0.242 }, 10, 8)),
      sculptLathe([[0.110, 0], [0.122, 0], [0.124, 0.074], [0.112, 0.076]], ivory, { y: 0.695 }, 32),
      P.tor(0.124, 0.014, 8, 32, TAU, gold, { y: 0.768, rx: Math.PI / 2 }),
      // Sculpted draped deep charcoal-espresso Diriyah Bisht upper cloak shell (open in front!)
      P.geo(sculptDrapeCylinder(0.360, 0.340, 0.62, 48, 6, -Math.PI * 0.68, Math.PI * 1.36, 8, 0.025, 0.02), cloak, { y: 0.31, sz: 0.83 }),
      // Curved draped ceremonial shoulder cape dome
      P.geo(new THREE.SphereGeometry(0.368, 40, 18, -Math.PI * 0.18, Math.PI * 1.36, 0, Math.PI * 0.48), cloakHi, { y: 0.535, sy: 0.43, sz: 0.82 }),
      // Rich wide multi-band gleaming gold zari front lapels
      ...[-1, 1].flatMap((sx) => [
        P.rbox(0.064, 0.63, 0.036, 0.010, gold, { x: sx * 0.158, y: 0.33, z: -0.248, rz: -sx * 0.04 }, 0.007, 2),
        P.box(0.022, 0.63, 0.042, goldHi, { x: sx * 0.154, y: 0.33, z: -0.254, rz: -sx * 0.04 }),
        P.box(0.010, 0.63, 0.040, goldDk, { x: sx * 0.180, y: 0.33, z: -0.250, rz: -sx * 0.04 })
      ]),
      // Sculpted gold zari horseshoe collar + braided royal chest clasp cord & hanging tassels
      P.tor(0.178, 0.028, 10, 36, Math.PI * 1.5, gold, { y: 0.658, rx: Math.PI / 2, rz: Math.PI * 0.75 }),
      P.tor(0.184, 0.010, 8, 36, Math.PI * 1.5, goldHi, { y: 0.672, rx: Math.PI / 2, rz: Math.PI * 0.75 }),
      tubeCurve([[-0.11, 0.578, -0.256], [0, 0.556, -0.264], [0.11, 0.578, -0.256]], 0.011, goldHi, null, 14, 8, false, true),
      ...[-0.105, 0.105].flatMap((tx) => [
        P.sph(0.022, gold, { x: tx, y: 0.576, z: -0.258 }, 10, 8),
        sculptLathe([[0, -0.05], [0.020, -0.045], [0.012, 0], [0, 0]], goldHi, { x: tx, y: 0.556, z: -0.260 }, 12)
      ]),
      // Ornate Diriyah gold zari chevron yoke & diamond crest across back shoulders (dramatic gameplay back view!)
      P.rbox(0.52, 0.062, 0.032, 0.012, gold, { y: 0.562, z: 0.262 }, 0.008, 2),
      P.box(0.48, 0.022, 0.038, goldHi, { y: 0.562, z: 0.268 }),
      P.rbox(0.34, 0.050, 0.030, 0.010, gold, { x: -0.115, y: 0.448, z: 0.270, rz: -0.62 }, 0.006, 2),
      P.rbox(0.34, 0.050, 0.030, 0.010, gold, { x: 0.115, y: 0.448, z: 0.270, rz: 0.62 }, 0.006, 2),
      P.rbox(0.115, 0.115, 0.034, 0.018, gold, { y: 0.355, z: 0.274, rz: Math.PI / 4 }, 0.008, 2),
      P.rbox(0.068, 0.068, 0.038, 0.010, goldHi, { y: 0.355, z: 0.278, rz: Math.PI / 4 }, 0.005, 2)
    ],
    headParts: runnerFaceParts(skin)
  });

  // Crisp snowy-white Ghutra + royal gold-banded Agal
  const ghutraTails = addHeadscarf(rig, CM.ghutra, true);

  // Flowing multi-segment sculpted curved Bisht ceremonial cloak tails with gold zari trim
  const cGeoC = sculptClothPanel(0.58, 0.90, 6, 9, 0.052, 0.048, 0.88, 1.14);
  const cGeoS = sculptClothPanel(0.30, 0.84, 4, 8, 0.038, 0.042, 0.85, 1.15);
  const cloakTails = [];
  for (const cfg of [
    { geo: cGeoC, x: 0, y: 0.36, z: 0.298, ry: 0, baseX: 0.26, amp: 0.20, phase: 0.4, side: 0 },
    { geo: cGeoS, x: -0.265, y: 0.34, z: 0.232, ry: -0.46, baseX: 0.24, amp: 0.24, phase: 1.5, side: -1 },
    { geo: cGeoS, x: 0.265, y: 0.34, z: 0.232, ry: 0.46, baseX: 0.24, amp: 0.24, phase: 2.9, side: 1 }
  ]) {
    const m = new THREE.Mesh(cfg.geo, CM.bishtTail);
    m.position.set(cfg.x, cfg.y, cfg.z);
    m.rotation.y = cfg.ry;
    m.userData = { kind: 'bisht', baseX: cfg.baseX, amp: cfg.amp, phase: cfg.phase, side: cfg.side, baseY: cfg.ry };
    rig.torso.add(m);
    cloakTails.push(m);
  }
  rig.tails = [...ghutraTails, ...cloakTails];
  return rig;
}

function makeRunner(outfitId = 'thobe') {
  const CM = charMats();
  const id = outfitId === 'street' || outfitId === 'bisht' ? outfitId : 'thobe';
  const rig = id === 'street' ? makeRunnerStreet(CM) : id === 'bisht' ? makeRunnerBisht(CM) : makeRunnerThobe(CM);
  rig.outfitId = id;
  attachRunnerGear(rig);
  rig.body.scale.setScalar(1.14);
  return rig;
}

function makeGuard() {
  // High-poly Saudi Police Officer: sculpted strong-jaw face, glossy aviator sunglasses, peaked cap with crest,
  // tailored olive-navy jacket, gold epaulettes w/ stars, chest shield badge, coiled radio mic, utility belt & combat boots
  const CM = charMats();
  const skin = 0xb98055, shirt = 0x5c6e4a, shirtDk = 0x435235, shirtLt = 0x6f825b, pants = 0x2a352b;
  const capCol = 0x243127, em = 0x0e7c3e, gold = 0xebb928, goldHi = 0xffe482, blk = 0x151820, metal = 0xb8c2d0;

  // Curved peaked cap visor shape (extruded + angled forward toward -Z)
  const capVisorShape = new THREE.Shape();
  capVisorShape.moveTo(-0.24, 0);
  capVisorShape.bezierCurveTo(-0.25, 0.14, -0.15, 0.26, 0, 0.275);
  capVisorShape.bezierCurveTo(0.15, 0.26, 0.25, 0.14, 0.24, 0);
  capVisorShape.quadraticCurveTo(0, -0.05, -0.24, 0);

  // Teardrop aviator sunglass lens shape
  const lensShape = (side) => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.048);
    s.bezierCurveTo(side * 0.068, 0.052, side * 0.095, 0.015, side * 0.082, -0.036);
    s.bezierCurveTo(side * 0.064, -0.072, side * 0.012, -0.072, -side * 0.025, -0.046);
    s.bezierCurveTo(-side * 0.062, -0.020, -side * 0.058, 0.042, 0, 0.048);
    return s;
  };

  // Helical coiled radio mic wire from shoulder mic down left side to hip radio
  const coilPts = [];
  for (let i = 0; i <= 26; i++) {
    const u = i / 26;
    const a = u * TAU * 6.5;
    const cx = lerp(-0.265, -0.335, u) + Math.cos(a) * 0.014;
    const cy = lerp(0.535, 0.06, u);
    const cz = lerp(-0.205, 0.06, smooth(u)) + Math.sin(a) * 0.014;
    coilPts.push([cx, cy, cz]);
  }

  const bootSole = roundedRectShape(0.25, 0.45, 0.10);

  const rig = buildRig({
    hipY: 1.0, pants, pantsLow: pants, skin, sleeve: shirt, lowerArm: shirt, cuff: shirtDk,
    legX: 0.155, legR: 0.126, thLen: 0.43, shLen: 0.42,
    shX: 0.43, shY: 0.54, armR: 0.106, upLen: 0.31, loLen: 0.29, neckY: 0.65,
    armUpperExtra: (side) => [
      // Sculpted Saudi police emerald-and-gold sleeve shield patch + metallic rank chevrons
      P.rbox(0.028, 0.104, 0.088, 0.022, em, { x: side * 0.106, y: -0.072 }, 0.008, 2),
      P.rbox(0.032, 0.062, 0.054, 0.012, gold, { x: side * 0.109, y: -0.072 }, 0.005, 2),
      P.rbox(0.028, 0.018, 0.076, 0.005, gold, { x: side * 0.104, y: -0.155 }, 0.004, 2),
      P.rbox(0.028, 0.018, 0.076, 0.005, gold, { x: side * 0.104, y: -0.182 }, 0.004, 2)
    ],
    armLowerExtra: (side, y) => [
      // Tailored police uniform buttoned cuff
      P.cyl(0.084, 0.088, 0.068, 24, shirtDk, { y: y + 0.04 }),
      P.sph(0.013, gold, { x: side * 0.088, y: y + 0.038 }, 8, 6)
    ],
    legLowerExtra: (side, y) => [
      // Bloused trouser hem tucked crisply into combat boot collar
      P.tor(0.118, 0.026, 10, 26, TAU, 0x222c23, { y: y + 0.118, rx: Math.PI / 2 })
    ],
    foot: (y) => [
      // High-poly laced tactical combat boots (sole bottom flush at y - 0.11 -> ground y = 0)
      sculptLathe([[0, 0.0], [0.120, 0.0], [0.126, 0.05], [0.132, 0.115], [0, 0.122]], blk, { y: y - 0.01 }, 28),
      P.tor(0.128, 0.022, 10, 26, TAU, 0x262a36, { y: y + 0.098, rx: Math.PI / 2 }),
      P.sph(0.124, blk, { y: y - 0.040, z: -0.078, sx: 1.00, sy: 0.68, sz: 1.84 }, 24, 16),
      // Reinforced sculpted glossy toe-cap & ankle heel counter
      P.sph(0.102, 0x222734, { y: y - 0.048, z: -0.200, sx: 0.96, sy: 0.56, sz: 0.96 }, 20, 14),
      P.sph(0.112, 0x1c202b, { y: y - 0.042, z: 0.065, sx: 0.98, sy: 0.66, sz: 0.85 }, 16, 12),
      // Sculpted combat laces & metallic speed-hooks
      ...[0, 1, 2, 3].flatMap((k) => {
        const ly = y + 0.045 - k * 0.024, lz = -0.104 - k * 0.022;
        return [
          tubeCurve([[-0.050, ly, lz], [0, ly + 0.010, lz - 0.012], [0.050, ly, lz]], 0.0085, 0x3b404e, null, 10, 6, false, true),
          P.sph(0.008, metal, { x: -0.056, y: ly, z: lz + 0.004 }, 6, 4),
          P.sph(0.008, metal, { x: 0.056, y: ly, z: lz + 0.004 }, 6, 4)
        ];
      }),
      // Chunky lugged tactical rubber outsole with raised heel block
      P.extrude(bootSole, 0.036, 0.010, 0x0b0c10, { y: y - 0.092, z: -0.074, rx: Math.PI / 2 }, 2, 10),
      P.rbox(0.22, 0.020, 0.14, 0.03, 0x07080a, { y: y - 0.100, z: 0.065 }, 0.004, 2)
    ],
    hipParts: [
      sculptLathe([[0, 0.13], [0.342, 0.13], [0.358, 0.0], [0.318, -0.14], [0, -0.14]], pants, { sz: 0.83 }, 44),
      // Heavy black leather duty belt with stitched edge, belt keepers & gleaming gold buckle
      P.cyl(0.358, 0.358, 0.108, 44, blk, { y: 0.12, sz: 0.85 }),
      ...[-0.24, -0.11, 0.11, 0.24].map((kx) => P.rbox(0.030, 0.118, 0.036, 0.006, 0x252a36, { x: kx, y: 0.12, z: -0.295 }, 0.004, 2)),
      P.rbox(0.132, 0.094, 0.038, 0.016, gold, { y: 0.12, z: -0.308 }, 0.008, 2),
      P.rbox(0.074, 0.050, 0.044, 0.008, blk, { y: 0.12, z: -0.314 }, 0.004, 2),
      P.rbox(0.026, 0.064, 0.046, 0.006, goldHi, { x: -0.01, y: 0.12, z: -0.316 }, 0.004, 2),
      // Right hip contoured tactical holster + thumb-break flap & brass snap
      P.rbox(0.142, 0.26, 0.172, 0.035, blk, { x: 0.348, y: -0.03, z: 0.03 }, 0.014, 2),
      P.rbox(0.154, 0.072, 0.184, 0.020, 0x252936, { x: 0.348, y: 0.088, z: 0.03 }, 0.010, 2),
      P.sph(0.017, gold, { x: 0.422, y: 0.072, z: 0.03 }, 10, 8),
      // Left hip tactical radio transceiver with knobs & tall whip antenna + rear utility pouches
      P.rbox(0.112, 0.165, 0.102, 0.022, blk, { x: -0.328, y: 0.06, z: 0.08 }, 0.010, 2),
      P.cyl(0.018, 0.018, 0.026, 12, 0x3b404e, { x: -0.315, y: 0.155, z: 0.055 }),
      P.cyl(0.007, 0.011, 0.27, 10, 0x252936, { x: -0.345, y: 0.27, z: 0.09, rz: 0.08 }),
      P.rbox(0.128, 0.118, 0.082, 0.022, blk, { x: 0.135, y: 0.06, z: 0.295 }, 0.010, 2),
      P.rbox(0.118, 0.108, 0.076, 0.020, 0x232734, { x: -0.145, y: 0.06, z: 0.295 }, 0.010, 2),
      P.sph(0.014, gold, { x: 0.135, y: 0.075, z: 0.338 }, 8, 6),
      P.sph(0.014, gold, { x: -0.145, y: 0.075, z: 0.338 }, 8, 6)
    ],
    torsoParts: [
      // Broad authoritative tailored police uniform torso with barrel chest & waist taper
      sculptLathe(
        [[0, 0], [0.342, 0], [0.382, 0.18], [0.394, 0.34], [0.386, 0.49], [0.342, 0.60], [0.175, 0.69], [0.128, 0.75], [0, 0.75]],
        shirt, { sz: 0.80 }, 44,
        {
          shade: (x, y, z, c) => {
            const ao = 1 - Math.exp(-Math.pow((y - 0.06) / 0.10, 2)) * 0.08;
            c.multiplyScalar(ao);
          }
        }
      ),
      P.sph(0.315, shirt, { y: 0.17, z: -0.10, sz: 0.86 }, 30, 22),
      // Crisp shirt front placket, dark tactical tie with Windsor knot, gold tie bar & 5 brass buttons
      P.rbox(0.048, 0.53, 0.024, 0.008, shirtDk, { y: 0.36, z: -0.304 }, 0.005, 2),
      P.rbox(0.072, 0.39, 0.030, 0.012, 0x1a1f28, { y: 0.455, z: -0.310 }, 0.006, 2),
      P.sph(0.042, 0x151922, { y: 0.652, z: -0.258, sx: 1.15, sy: 0.85, sz: 0.72 }, 14, 10),
      P.rbox(0.078, 0.022, 0.036, 0.006, goldHi, { y: 0.41, z: -0.316 }, 0.004, 2),
      ...[0.57, 0.475, 0.375, 0.275, 0.175].map((by) => P.sph(0.016, gold, { y: by, z: -0.320, sz: 0.6 }, 10, 8)),
      // Twin pleated buttoned chest pockets with scalloped flaps
      ...[-1, 1].flatMap((sx) => [
        P.rbox(0.160, 0.140, 0.030, 0.018, shirtDk, { x: sx * 0.178, y: 0.428, z: -0.286 }, 0.008, 2),
        P.box(0.024, 0.125, 0.034, shirtLt, { x: sx * 0.178, y: 0.422, z: -0.289 }),
        P.rbox(0.168, 0.056, 0.036, 0.012, shirt, { x: sx * 0.178, y: 0.495, z: -0.294 }, 0.008, 2),
        P.sph(0.0145, gold, { x: sx * 0.178, y: 0.484, z: -0.314 }, 8, 6)
      ]),
      // Detailed Saudi Police sculpted gold shield badge (left chest) & nameplate (right chest)
      P.cyl(0.060, 0.054, 0.026, 8, gold, { x: -0.178, y: 0.588, z: -0.296, rx: Math.PI / 2 }),
      P.tor(0.054, 0.010, 8, 20, TAU, goldHi, { x: -0.178, y: 0.588, z: -0.308 }),
      P.sph(0.030, em, { x: -0.178, y: 0.588, z: -0.310, sz: 0.45 }, 12, 10),
      P.rbox(0.142, 0.042, 0.024, 0.008, blk, { x: 0.182, y: 0.568, z: -0.296 }, 0.005, 2),
      P.rbox(0.106, 0.015, 0.028, 0.004, goldHi, { x: 0.182, y: 0.568, z: -0.301 }, 0.003, 2),
      // Gold-trimmed emerald shoulder epaulettes with dual metallic rank stars & button
      ...[-1, 1].flatMap((sx) => [
        P.rbox(0.136, 0.046, 0.238, 0.016, em, { x: sx * 0.318, y: 0.642 }, 0.008, 2),
        P.rbox(0.144, 0.015, 0.246, 0.008, gold, { x: sx * 0.318, y: 0.662 }, 0.005, 2),
        P.sph(0.015, goldHi, { x: sx * 0.265, y: 0.674, z: 0 }, 8, 6),
        P.cyl(0.024, 0.024, 0.014, 5, goldHi, { x: sx * 0.328, y: 0.676, z: -0.052 }),
        P.cyl(0.024, 0.024, 0.014, 5, goldHi, { x: sx * 0.328, y: 0.676, z: 0.048 })
      ]),
      // Structured crisp folded uniform collar lapels
      P.rbox(0.105, 0.088, 0.034, 0.012, shirtLt, { x: -0.086, y: 0.692, z: -0.175, rx: -0.45, ry: 0.42, rz: -0.32 }, 0.006, 2),
      P.rbox(0.105, 0.088, 0.034, 0.012, shirtLt, { x: 0.086, y: 0.692, z: -0.175, rx: -0.45, ry: -0.42, rz: 0.32 }, 0.006, 2),
      P.tor(0.138, 0.038, 12, 32, TAU, shirt, { y: 0.728, rx: Math.PI / 2 }),
      // Shoulder tactical speaker-mic + coiled helical cable running to hip radio
      P.rbox(0.078, 0.140, 0.058, 0.018, blk, { x: -0.268, y: 0.606, z: -0.214 }, 0.010, 2),
      P.rbox(0.046, 0.068, 0.064, 0.008, 0x3b4150, { x: -0.268, y: 0.614, z: -0.218 }, 0.005, 2),
      P.sph(0.010, 0xef4444, { x: -0.244, y: 0.654, z: -0.244 }, 8, 6),
      P.cyl(0.007, 0.008, 0.115, 8, blk, { x: -0.246, y: 0.725, z: -0.214 }),
      tubeCurve(coilPts, 0.010, blk, null, 64, 6),
      // High-visibility emerald/gold back uniform yoke bar
      P.rbox(0.38, 0.066, 0.026, 0.012, em, { y: 0.50, z: 0.286 }, 0.006, 2),
      P.rbox(0.31, 0.024, 0.030, 0.006, gold, { y: 0.50, z: 0.292 }, 0.004, 2)
    ],
    headParts: [
      // Strong authoritative sculpted officer head (square jaw, curved brows, thick handlebar mustache, trimmed beard)
      sculptLathe([[0.116, -0.04], [0.104, 0.04], [0.112, 0.12]], skin, { y: 0 }, 24),
      sculptedHeadBase(skin, { rad: 0.292, y: 0.245, sy: 1.03, chinTaper: 0.08, jawSquare: 0.65, cheekFull: 0.010, blush: false }),
      ...earParts(skin, 0.286, 0.236, 1.02),
      // Expressive thick furrowed curved eyebrows
      tubeCurve([[-0.175, 0.354, -0.246], [-0.105, 0.346, -0.272], [-0.038, 0.326, -0.280]], 0.0185, 0x16100d, null, 14, 8, false, true),
      tubeCurve([[0.175, 0.354, -0.246], [0.105, 0.346, -0.272], [0.038, 0.326, -0.280]], 0.0185, 0x16100d, null, 14, 8, false, true),
      // Sculpted nose bridge & strong tip
      tubeCurve([[0, 0.268, -0.268], [0, 0.222, -0.300], [0, 0.194, -0.292]], 0.025, 0xa86f46, null, 12, 10, false, true),
      P.sph(0.042, 0xa86f46, { y: 0.198, z: -0.298, sx: 1.15, sy: 0.94 }, 16, 12),
      // Bold sculpted Saudi chevron-handlebar mustache + neatly trimmed beard & determined mouth
      tubeCurve([[-0.125, 0.126, -0.258], [-0.062, 0.156, -0.288], [0, 0.158, -0.294], [0.062, 0.156, -0.288], [0.125, 0.126, -0.258]], 0.026, 0x16100d, null, 20, 10, false, true),
      P.sph(0.215, 0x18120f, { y: 0.072, z: -0.108, sx: 1.02, sy: 0.56, sz: 0.88 }, 28, 18),
      tubeCurve([[-0.055, 0.106, -0.268], [0, 0.102, -0.278], [0.055, 0.106, -0.268]], 0.011, 0x6e3a28, null, 12, 6, false, true),
      // Detailed Peaked Saudi Police Cap (olive-navy saucer crown, emerald band, gold chinstrap & coat-of-arms crest)
      sculptLathe(
        [[0.286, 0.365], [0.298, 0.435], [0.358, 0.535], [0.342, 0.585], [0.22, 0.605], [0, 0.590]],
        capCol, { rx: -0.09 }, 44
      ),
      P.cyl(0.304, 0.304, 0.056, 42, em, { y: 0.398 }),
      P.tor(0.306, 0.008, 8, 42, TAU, gold, { y: 0.425, rx: Math.PI / 2 }),
      // Gleaming gold cord chinstrap across front + side buttons
      P.tor(0.296, 0.016, 10, 32, Math.PI, gold, { y: 0.408, z: -0.02, rx: Math.PI / 2, rz: Math.PI }),
      P.sph(0.023, goldHi, { x: -0.298, y: 0.408, z: -0.02 }, 10, 8),
      P.sph(0.023, goldHi, { x: 0.298, y: 0.408, z: -0.02 }, 10, 8),
      // Sculpted metallic Saudi coat-of-arms cap crest (gold wreath + emerald shield + crossed swords accent)
      P.cyl(0.074, 0.070, 0.024, 20, gold, { y: 0.506, z: -0.320, rx: Math.PI / 2 - 0.18 }),
      P.tor(0.068, 0.012, 8, 22, TAU, goldHi, { y: 0.506, z: -0.330, rx: -0.18 }),
      P.sph(0.036, em, { y: 0.506, z: -0.334, sz: 0.45 }, 14, 10),
      P.rbox(0.056, 0.012, 0.014, 0.003, goldHi, { y: 0.495, z: -0.346, rz: 0.45 }, 0.002, 2),
      P.rbox(0.056, 0.012, 0.014, 0.003, goldHi, { y: 0.495, z: -0.346, rz: -0.45 }, 0.002, 2),
      P.sph(0.018, goldHi, { y: 0.546, z: -0.336 }, 10, 8)
    ]
  });

  // Glossy specular overlay mesh on head: aviator sunglasses (teardrop lenses, metal bridge/temples) + glossy black cap visor
  const glossParts = [
    // Curved aviator teardrop dark lenses with metallic frames
    P.extrude(lensShape(-1), 0.016, 0.005, 0x0e1828, { x: -0.106, y: 0.264, z: -0.278, ry: 0.16 }, 2, 10),
    P.extrude(lensShape(1), 0.016, 0.005, 0x0e1828, { x: 0.106, y: 0.264, z: -0.278, ry: -0.16 }, 2, 10),
    // Crisp sky-blue diagonal specular reflection glints across lenses
    P.rbox(0.052, 0.014, 0.008, 0.004, 0x99d6ff, { x: -0.122, y: 0.286, z: -0.292, ry: 0.16, rz: 0.52 }, 0.002, 2),
    P.rbox(0.052, 0.014, 0.008, 0.004, 0x99d6ff, { x: 0.090, y: 0.286, z: -0.292, ry: -0.16, rz: 0.52 }, 0.002, 2),
    // Sleek metallic aviator double brow-bar, nose bridge & thin curved temple arms wrapping over ears
    tubeCurve([[-0.215, 0.304, -0.246], [0, 0.312, -0.290], [0.215, 0.304, -0.246]], 0.010, metal, null, 18, 8, false, true),
    tubeCurve([[-0.036, 0.286, -0.286], [0, 0.292, -0.292], [0.036, 0.286, -0.286]], 0.009, metal, null, 10, 6),
    tubeCurve([[-0.205, 0.292, -0.252], [-0.284, 0.286, -0.14], [-0.288, 0.278, 0.02], [-0.272, 0.228, 0.068]], 0.009, metal, null, 18, 6, false, true),
    tubeCurve([[0.205, 0.292, -0.252], [0.284, 0.286, -0.14], [0.288, 0.278, 0.02], [0.272, 0.228, 0.068]], 0.009, metal, null, 18, 6, false, true),
    // Glossy angled black peaked cap visor pointing cleanly forward to -Z
    P.extrude(capVisorShape, 0.024, 0.008, 0x101218, { y: 0.392, z: -0.205, rx: -Math.PI / 2 - 0.20 }, 3, 14)
  ];
  rig.head.add(new THREE.Mesh(merge(glossParts), CM.gloss));

  const sh = new THREE.Mesh(GEO.shadow, MAT.shadow); sh.scale.set(1.6, 1, 1.8); sh.renderOrder = 1; rig.shadow = sh;
  rig.isGuard = true;
  rig.body.scale.setScalar(1.08);
  return rig;
}

/* ---------- high-poly sculpted raptor feather geometry ---------- */
function featherGeo(w, len, thick, baseCol, tipCol, opts = {}) {
  const g = new THREE.BoxGeometry(w, thick, len, 2, 1, 6);
  const pos = g.attributes.position;
  const camber = opts.camber == null ? 0.018 : opts.camber;
  const curl = opts.curl || 0;
  const bandCol = opts.bandCol != null ? new THREE.Color(opts.bandCol) : null;
  const underCol = opts.underCol != null ? new THREE.Color(opts.underCol) : null;
  const tipC = new THREE.Color(tipCol != null ? tipCol : baseCol);
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i) + len * 0.5;
    const v = clamp(z / len, 0, 1); // 0 quill base .. 1 tip
    const u = x / Math.max(0.001, w * 0.5); // -1 .. +1
    // Graceful organic feather width contour (narrow quill -> full vane -> tapered sculpted tip)
    const wScale = v < 0.22 ? lerp(0.45, 1.0, smooth(v / 0.22)) : lerp(1.0, 0.10, Math.pow((v - 0.22) / 0.78, 1.65));
    x *= wScale;
    // Airfoil cross-section thickness tapering cleanly to quill edges and feather tip
    const tScale = (1 - 0.65 * u * u) * lerp(1.0, 0.22, v);
    y = y * tScale + Math.sin(v * Math.PI) * camber + Math.pow(v, 2.3) * curl;
    pos.setXYZ(i, x, y, z);
  }
  pos.needsUpdate = true;
  g.computeVertexNormals();
  const out = tint(g, baseCol);
  shadeVerts(out, (x, y, z, c) => {
    const v = clamp(z / len, 0, 1);
    if (underCol && y < 0) c.lerp(underCol, 0.55);
    if (bandCol && v > 0.64 && v < 0.86) c.lerp(bandCol, 0.85);
    if (v > 0.86) c.lerp(tipC, smooth((v - 0.86) / 0.14));
  });
  return out;
}

/* High-Poly Royal Arabian Falcon: sculpted aerodynamic raptor, feathered ruff, hooked amber beak,
   articulated multi-layered primary & secondary wing feathers, 11-feather fanned tail & fluid flight flex */
function makeFalcon() {
  const CM = charMats();
  const g = new THREE.Group();
  const brown = 0x84522c, dark = 0x432613, russet = 0xa36838, cream = 0xf7ebd2;
  const gold = 0xf5ba1a, amber = 0xd98a12, beakTip = 0x1e212a, jessRed = 0xbe1d2c, tan = 0x995e30;

  // Sculpted hooked golden-amber upper raptor beak + lower mandible
  const upperBeak = tubeCurve([
    [0, 0.132, -0.705], [0, 0.122, -0.775], [0, 0.092, -0.832], [0, 0.042, -0.858]
  ], 0.036, gold, null, 16, 12, false, false);
  // Taper beak radius cleanly along its curve toward sharp hooked dark tip
  const ubPos = upperBeak.attributes.position;
  for (let i = 0; i < ubPos.count; i++) {
    let x = ubPos.getX(i), y = ubPos.getY(i), z = ubPos.getZ(i);
    const f = clamp((-z - 0.70) / 0.16, 0, 1);
    x *= lerp(1.15, 0.22, f);
    ubPos.setXYZ(i, x, y, z);
  }
  ubPos.needsUpdate = true; upperBeak.computeVertexNormals();
  shadeVerts(upperBeak, (x, y, z, c) => {
    const f = clamp((-z - 0.76) / 0.10, 0, 1);
    if (f > 0) c.lerp(new THREE.Color(beakTip), smooth(f));
  });

  const body = [
    // High-poly aerodynamic sculpted raptor torso with puffed chest plumage & dorsal ridge
    sculptLathe(
      [[0, -0.74], [0.12, -0.62], [0.22, -0.44], [0.30, -0.20], [0.33, 0.04], [0.26, 0.28], [0.15, 0.45], [0, 0.52]],
      brown, { rx: -Math.PI / 2, sx: 1.02, sy: 0.90 }, 40,
      {
        shade: (x, y, z, c) => {
          // Dorsal dark mantle on top, warm cream puffed breast on underside
          if (z > 0.06) c.lerp(new THREE.Color(dark), clamp((z - 0.06) / 0.24, 0, 0.65));
          if (z < -0.04) c.lerp(new THREE.Color(cream), clamp((-z - 0.04) / 0.22, 0, 0.85));
        }
      }
    ),
    // Layered puffed cream chest plumage & sculpted dorsal mantle saddle
    P.sph(0.258, cream, { y: -0.075, z: -0.14, sx: 0.96, sy: 0.80, sz: 1.24 }, 28, 20),
    P.sph(0.252, dark, { y: 0.105, z: 0.02, sx: 0.96, sy: 0.60, sz: 1.38 }, 26, 18),
    // Sculpted feathered neck ruff (ring of overlapping tapered neck feathers)
    ...Array.from({ length: 12 }, (_, k) => {
      const a = (k / 12) * TAU;
      const fx = Math.cos(a) * 0.175, fy = 0.09 + Math.sin(a) * 0.155;
      return xf(featherGeo(0.088, 0.19, 0.026, Math.sin(a) > 0 ? dark : cream, russet, { camber: 0.015 }), {
        x: fx, y: fy, z: -0.45, rx: -0.12 - Math.sin(a) * 0.18, ry: Math.cos(a) * 0.22, rz: a - Math.PI / 2
      });
    }),
    // Sculpted aerodynamic Peregrine/Saker raptor head with dark crown hood & cream cheeks
    P.sph(0.215, brown, { y: 0.135, z: -0.545, sx: 0.96, sy: 0.92, sz: 1.12 }, 32, 24),
    P.sph(0.188, dark, { y: 0.195, z: -0.530, sx: 0.95, sy: 0.64, sz: 1.06 }, 26, 18),
    P.sph(0.172, cream, { y: 0.062, z: -0.612, sx: 0.94, sy: 0.86 }, 24, 18),
    // Dramatic curved dark Peregrine malar cheek stripes
    ...[-1, 1].flatMap((sx) => [
      tubeCurve([[sx * 0.125, 0.148, -0.662], [sx * 0.145, 0.092, -0.645], [sx * 0.135, 0.028, -0.620]], 0.020, dark, null, 12, 8, false, true),
      // Fierce sculpted overhanging raptor brow ridge
      tubeCurve([[sx * 0.092, 0.228, -0.708], [sx * 0.138, 0.236, -0.654], [sx * 0.142, 0.218, -0.588]], 0.018, dark, null, 12, 8, false, true),
      // Intense golden-ringed raptor eye with amber iris & twin catchlights
      P.tor(0.056, 0.014, 10, 20, TAU, gold, { x: sx * 0.126, y: 0.178, z: -0.646, ry: Math.PI / 2 }),
      P.sph(0.052, amber, { x: sx * 0.120, y: 0.178, z: -0.646 }, 16, 14),
      P.sph(0.038, 0x0b090b, { x: sx * 0.128, y: 0.178, z: -0.656 }, 14, 12),
      P.sph(0.015, 0xffffff, { x: sx * 0.142, y: 0.196, z: -0.680 }, 8, 6),
      P.sph(0.008, 0xffffff, { x: sx * 0.138, y: 0.165, z: -0.678 }, 6, 4)
    ]),
    // Sculpted golden fleshy cere (with tiny nostrils), hooked amber beak & lower mandible
    P.sph(0.062, gold, { y: 0.132, z: -0.715, sx: 1.05, sy: 0.88, sz: 0.92 }, 18, 14),
    P.sph(0.010, dark, { x: -0.028, y: 0.145, z: -0.748 }, 6, 4),
    P.sph(0.010, dark, { x: 0.028, y: 0.145, z: -0.748 }, 6, 4),
    upperBeak,
    P.cone(0.024, 0.085, 12, beakTip, { y: 0.024, z: -0.864, rx: -Math.PI / 2 - 1.25 }),
    P.cone(0.036, 0.095, 12, amber, { y: 0.066, z: -0.755, rx: -Math.PI / 2 - 0.18 }),
    // Sculpted feathered thighs ("trousers"), golden scaled tarsi & curved obsidian grappling talons
    ...[-1, 1].flatMap((sx) => [
      sculptLathe([[0, 0], [0.062, -0.02], [0.088, -0.09], [0.068, -0.17], [0.032, -0.20]], cream, { x: sx * 0.098, y: -0.08, z: 0.0, rx: 0.25 }, 18),
      P.cyl(0.026, 0.022, 0.14, 12, gold, { x: sx * 0.098, y: -0.27, z: 0.065, rx: 0.65 }),
      P.tor(0.032, 0.011, 8, 14, TAU, jessRed, { x: sx * 0.098, y: -0.285, z: 0.08, rx: Math.PI / 2 }),
      P.sph(0.015, gold, { x: sx * 0.124, y: -0.285, z: 0.085 }, 8, 6), // tiny brass falconry bell!
      // 3 forward curved grappling talons + 1 rear hallux talon
      ...[-0.026, 0, 0.026].map((tx) =>
        tubeCurve([[sx * 0.098 + tx, -0.315, 0.11], [sx * 0.098 + tx * 1.2, -0.345, 0.075], [sx * 0.098 + tx * 1.3, -0.365, 0.105]], 0.0085, beakTip, null, 8, 6, false, true)
      ),
      tubeCurve([[sx * 0.098, -0.315, 0.125], [sx * 0.098, -0.345, 0.165], [sx * 0.098, -0.360, 0.145]], 0.009, beakTip, null, 8, 6, false, true)
    ])
  ];

  // Layered chevron raptor breast speckles across puffed chest
  for (let row = 0; row < 4; row++) {
    for (let col = -2; col <= 2; col++) {
      body.push(P.sph(0.021, dark, {
        x: col * 0.066 + (row % 2) * 0.012,
        y: -0.115 - row * 0.034,
        z: -0.26 + row * 0.115,
        sx: 1.25, sy: 0.65, sz: 0.42
      }, 8, 6));
    }
  }
  const bodyMesh = new THREE.Mesh(merge(body), MAT.toon);
  g.add(bodyMesh);

  // Flowing royal Arabian crimson/tan leather jesses group (animated gently in airstream)
  const jessesGroup = new THREE.Group();
  jessesGroup.position.set(0, -0.285, 0.09);
  jessesGroup.add(new THREE.Mesh(merge([
    tubeCurve([[-0.098, 0, 0], [-0.112, -0.015, 0.14], [-0.105, -0.005, 0.30], [-0.120, -0.020, 0.42]], 0.0095, jessRed, null, 14, 6, false, true),
    tubeCurve([[0.098, 0, 0], [0.112, -0.018, 0.14], [0.102, -0.006, 0.30], [0.118, -0.022, 0.42]], 0.0095, tan, null, 14, 6, false, true)
  ]), MAT.toon));
  g.add(jessesGroup);

  // Layered 11-feather arched fanned raptor tail (banded russet/brown + dark subterminal band + cream tips)
  const tailGroup = new THREE.Group();
  tailGroup.position.set(0, 0.01, 0.42);
  const tailParts = [];
  for (let i = 0; i < 11; i++) {
    const u = (i - 5) / 5; // -1 .. +1
    const a = u * 0.56;
    const len = 0.68 - Math.abs(u) * 0.11;
    const f = featherGeo(0.112, len, 0.024, i % 2 ? brown : russet, cream, {
      camber: 0.016, curl: -0.015, bandCol: dark, underCol: 0xdec8a4
    });
    xf(f, { rx: 0.05, ry: a, rz: -u * 0.08 });
    xf(f, { y: (1 - u * u) * 0.018 + (i % 2) * 0.003, z: -0.02 });
    tailParts.push(f);
  }
  // Upper tail covert feathers smoothly blending tail base into rump
  for (let i = 0; i < 5; i++) {
    const u = (i - 2) / 2;
    const cf = featherGeo(0.095, 0.24, 0.024, dark, russet, { camber: 0.012 });
    xf(cf, { rx: 0.10, ry: u * 0.28 });
    xf(cf, { y: 0.036, z: -0.04 });
    tailParts.push(cf);
  }
  tailGroup.add(new THREE.Mesh(merge(tailParts), MAT.toon));
  g.add(tailGroup);

  // Articulated multi-layered wings (preserves userData wL, wR, wL2, wR2 for 07-player.js flapping!)
  const wing = (side) => {
    const inner = new THREE.Group(); inner.position.set(side * 0.19, 0.105, -0.10); g.add(inner);
    const ip = [
      // Sculpted cambered airfoil inner wing arm + streamlined dark leading-edge patagium
      P.sph(0.28, brown, { x: side * 0.31, y: 0.012, z: -0.01, sx: 1.22, sy: 0.18, sz: 0.88 }, 24, 14),
      P.sph(0.26, cream, { x: side * 0.31, y: -0.026, z: 0.01, sx: 1.18, sy: 0.12, sz: 0.80 }, 20, 12),
      tubeCurve([
        [0, 0.01, -0.20], [side * 0.22, 0.025, -0.22], [side * 0.44, 0.022, -0.21], [side * 0.64, 0.01, -0.19]
      ], 0.036, dark, null, 18, 10, false, true)
    ];
    // Upper lesser & greater covert feather rows overlapping smoothly along wing back
    for (let k = 0; k < 6; k++) {
      const cov = featherGeo(0.118, 0.34, 0.024, k % 2 ? dark : brown, russet, { camber: 0.020 });
      xf(cov, { x: side * (0.08 + k * 0.105), y: 0.024 + (k % 2) * 0.004, z: -0.06, rx: 0.06, ry: side * 0.06 });
      ip.push(cov);
    }
    // 7 overlapping sculpted tapered secondary flight feathers forming scalloped trailing edge
    for (let k = 0; k < 7; k++) {
      const sf = featherGeo(0.112, 0.56 - k * 0.015, 0.022, k % 2 ? russet : brown, cream, {
        camber: 0.022, curl: -0.018, bandCol: dark, underCol: cream
      });
      xf(sf, { x: side * (0.04 + k * 0.095), y: -0.012 + k * 0.004, z: 0.06, rx: 0.04, ry: side * (0.04 + k * 0.025) });
      ip.push(sf);
    }
    inner.add(new THREE.Mesh(merge(ip), MAT.toon));

    // Articulated outer hand wing (carpal wrist + alula + 8 fanned sculpted primary flight feathers!)
    const outer = new THREE.Group(); outer.position.set(side * 0.62, 0.01, -0.02); inner.add(outer);
    const op = [
      P.sph(0.24, russet, { x: side * 0.24, y: 0.008, z: -0.02, sx: 1.12, sy: 0.14, sz: 0.76 }, 20, 12),
      tubeCurve([
        [0, 0.01, -0.17], [side * 0.22, 0.014, -0.16], [side * 0.46, 0.008, -0.12]
      ], 0.026, dark, null, 14, 8, false, true),
      // Authentic raised Alula (thumb feather) at carpal wrist
      xf(featherGeo(0.062, 0.22, 0.018, dark, russet, { camber: 0.012, curl: 0.02 }), {
        x: side * 0.06, y: 0.026, z: -0.18, ry: side * 1.15, rx: -0.12
      })
    ];
    // Outer primary coverts
    for (let k = 0; k < 4; k++) {
      const pc = featherGeo(0.095, 0.32 - k * 0.02, 0.020, dark, brown, { camber: 0.016 });
      xf(pc, { x: side * (0.08 + k * 0.09), y: 0.018, z: -0.09, ry: side * (0.28 + k * 0.14) });
      op.push(pc);
    }
    // 8 long, gracefully splayed, overlapping sculpted falcon primary wingtip feathers with aero tip curl!
    for (let k = 0; k < 8; k++) {
      const flen = 0.72 - Math.abs(k - 3.2) * 0.045;
      const pf = featherGeo(0.094 - k * 0.003, flen, 0.020, k % 2 ? dark : 0x5c371c, 0x2a180c, {
        camber: 0.020, curl: 0.032 + k * 0.006, bandCol: 0x26160b, underCol: 0xe6d3b2
      });
      xf(pf, { ry: side * (0.22 + k * 0.155), rx: 0.02 - k * 0.008 });
      xf(pf, { x: side * (0.14 + k * 0.056), y: -0.008 + k * 0.004, z: -0.02 - k * 0.016 });
      op.push(pf);
    }
    outer.add(new THREE.Mesh(merge(op), MAT.toon));
    return { inner, outer };
  };

  const L = wing(-1), R = wing(1);
  g.userData.wL = L.inner; g.userData.wR = R.inner; g.userData.wL2 = L.outer; g.userData.wR2 = R.outer;
  g.userData.tail = tailGroup; g.userData.jesses = jessesGroup;

  // Fluid secondary aero-elastic wing pronation, sweep & tail stabilization layered cleanly onto 07-player.js flap!
  bodyMesh.onBeforeRender = () => {
    const fl = L.inner.rotation.z;
    const fl2 = L.outer.rotation.z;
    // Pitch wing leading edge downward on downstroke for authentic falcon power stroke & feather on upstroke
    const twist = fl * 0.24;
    L.inner.rotation.x = -0.05 + twist;
    R.inner.rotation.x = -0.05 + twist;
    L.outer.rotation.x = fl2 * 0.30;
    R.outer.rotation.x = fl2 * 0.30;
    // Dynamic subtle wing sweep-back on downstroke
    const sweep = 0.06 - fl * 0.16;
    L.outer.rotation.y = sweep;
    R.outer.rotation.y = -sweep;
    // Counter-pitch fanned tail for aerodynamic lift balance + gentle jess flutter
    tailGroup.rotation.x = 0.04 - fl * 0.18;
    jessesGroup.rotation.x = 0.06 + fl * 0.22;
    jessesGroup.rotation.y = fl2 * 0.14;
  };
  return g;
}

function poseRig(r, phase, mode, t, k = 1) {
  const s = Math.sin(phase), c = Math.cos(phase);
  const s2 = Math.sin(phase - 0.36);
  const set = (o, x, y, z) => { o.rotation.set(x || 0, y || 0, z || 0); };
  const setAnkle = (leg, x, y, z) => { if (leg && leg.an) leg.an.rotation.set(x || 0, y || 0, z || 0); };
  const pl = (typeof PL !== 'undefined' && typeof RIG !== 'undefined' && r === RIG) ? PL : null;
  const lean = pl ? clamp(pl.lean || 0, -0.45, 0.45) : 0;

  r.body.position.set(0, 0, 0);
  r.body.rotation.set(0, 0, 0);
  r.hips.rotation.set(0, 0, 0);
  r.hips.scale.set(1, 1, 1);
  setAnkle(r.lL, 0, 0, 0);
  setAnkle(r.lR, 0, 0, 0);
  if (r.boardAnchor && mode !== 'hover') {
    r.boardAnchor.position.set(0, 0, 0);
    r.boardAnchor.rotation.set(0, 0, 0);
  }
  if (r.pack) r.pack.visible = !(r.jetpack && r.jetpack.visible);

  if (mode === 'run') {
    const bounce = Math.abs(c);
    if (r.isGuard) {
      // Heavy, aggressive pounding chase sprint & forward-reaching arms for the Saudi Police Officer
      set(r.lL.hp, s * 1.02 * k + 0.08, 0, -0.09);
      set(r.lR.hp, -s * 1.02 * k + 0.08, 0, 0.09);
      set(r.lL.kn, -Math.max(0, -c) * 1.48 * k - 0.22);
      set(r.lR.kn, -Math.max(0, c) * 1.48 * k - 0.22);
      setAnkle(r.lL, s > 0 ? 0.22 * s : 0.48 * s);
      setAnkle(r.lR, -s > 0 ? -0.22 * s : -0.48 * s);
      // Reaching, powerful pumping chase arms biased forward toward the runner
      set(r.aL.sh, 0.34 - s * 1.18 * k, -s * 0.16, -0.24 - Math.max(0, s) * 0.12);
      set(r.aR.sh, 0.34 + s * 1.18 * k, -s * 0.16, 0.24 + Math.max(0, -s) * 0.12);
      set(r.aL.el, 1.08 + Math.max(0, -s) * 0.45);
      set(r.aR.el, 1.08 + Math.max(0, s) * 0.45);
      r.hips.position.y = r.o.hipY - 0.03 + bounce * 0.095;
      r.hips.scale.set(1 + (1 - bounce) * 0.035, 1 - (1 - bounce) * 0.035, 1);
      set(r.hips, -0.04, -s * 0.16, s * 0.07);
      // Determined forward lunge into the chase (negative rx tilts torso forward toward -Z)
      set(r.torso, -0.32 - Math.abs(s) * 0.06, s * 0.28, -s * 0.10);
      set(r.head, 0.28 - bounce * 0.04, -s * 0.12, s * 0.05);
    } else {
      // Energetic, bouncy Subway Surfers sprint cycle with pelvis/chest counter-rotation, shoulder roll & crisp ankle push-off
      set(r.lL.hp, s * 1.12 * k + 0.06, 0, -0.04);
      set(r.lR.hp, -s * 1.12 * k + 0.06, 0, 0.04);
      set(r.lL.kn, -Math.max(0, -c) * 1.72 * k - Math.max(0, s2) * 0.28 - 0.12);
      set(r.lR.kn, -Math.max(0, c) * 1.72 * k - Math.max(0, -s2) * 0.28 - 0.12);
      // Crisp ankle push-off (plantarflex on rear drive, dorsiflex on forward knee lift)
      setAnkle(r.lL, s > 0 ? 0.28 * s : 0.62 * s);
      setAnkle(r.lR, -s > 0 ? -0.28 * s : -0.62 * s);
      // Snappy athletic elbow drive with subtle inward cross-body arm swing
      set(r.aL.sh, -s * 1.24 * k + 0.08, -Math.max(0, -s) * 0.18, -0.18 - Math.max(0, s) * 0.12);
      set(r.aR.sh, s * 1.24 * k + 0.08, Math.max(0, s) * 0.18, 0.18 + Math.max(0, -s) * 0.12);
      set(r.aL.el, 1.42 + Math.max(0, -s) * 0.44);
      set(r.aR.el, 1.42 + Math.max(0, s) * 0.44);
      // Springy vertical stride arc + subtle squash-and-stretch elasticity
      r.hips.position.y = r.o.hipY - 0.015 + bounce * 0.125;
      const st = (bounce - 0.5) * 0.05;
      r.hips.scale.set(1 - st * 0.5, 1 + st, 1 - st * 0.5);
      // Pelvis & chest counter-rotation + athletic forward sprint lean (negative rx -> lean toward -Z)
      set(r.hips, -0.04, -s * 0.16, s * 0.055);
      set(r.torso, -0.24 - Math.abs(s) * 0.05, s * 0.24, -s * 0.075);
      // Stabilized expressive head bob keeping eyes locked forward down the corridor
      set(r.head, 0.20 - bounce * 0.05, -s * 0.09, s * 0.04);
    }
  } else if (mode === 'hover') {
    // Stylish Subway Surfers sideways hoverboard stance:
    // Both soles planted 100% FLAT & FLUSH on the 0.58m x 1.54m deck, plus stylish mid-air hover grab!
    const bob = Math.sin(t * 7.2) * 0.042;
    const carve = Math.sin(t * 3.4) * 0.72 - lean * 2.1;
    const air = pl && !pl.grounded ? smooth(clamp((pl.y - pl.groundY) / 1.4, 0, 1)) : 0;

    r.body.position.set(0, 0.18 + bob + air * 0.08, 0);
    r.body.rotation.set(-0.04 - air * 0.10, 1.30 - air * 0.16, clamp(carve * 0.08, -0.22, 0.22));
    if (r.boardAnchor) {
      r.boardAnchor.position.set(0, 0.14 + bob, 0);
      r.boardAnchor.rotation.set(Math.sin(t * 5.0) * 0.04 + air * 0.14, 0, clamp(carve * 0.11, -0.26, 0.26));
    }
    r.hips.position.y = r.o.hipY - 0.11 - air * 0.09;
    set(r.hips, -0.04 - air * 0.08, 0, 0);

    // Fore-and-aft bent-knee surf stance with flat counter-angled ankles kissing the deck!
    const hipBend = 0.44 + air * 0.34;
    const kneeBend = -0.88 - air * 0.62;
    set(r.lL.hp, hipBend, 0, -0.26); set(r.lL.kn, kneeBend); setAnkle(r.lL, -hipBend - kneeBend, 0, 0.26);
    set(r.lR.hp, hipBend, 0, 0.26); set(r.lR.kn, kneeBend); setAnkle(r.lR, -hipBend - kneeBend, 0, -0.26);

    // Counter-rotated chest leaning into the carve; reaches down for a stylish Indy board grab in mid-air!
    set(r.torso, -0.18 - air * 0.34, -0.38 - air * 0.12, -clamp(carve * 0.07, -0.18, 0.18));
    if (air > 0.05) {
      // Mid-air stylish hoverboard rail grab (right hand reaches toward deck rail, left arm whips high!)
      set(r.aL.sh, lerp(0.24 + carve * 0.12, 1.55, air), 0, lerp(-1.26, -1.58, air));
      set(r.aL.el, lerp(0.26, 0.48, air));
      set(r.aR.sh, lerp(-0.18 - carve * 0.12, 1.12, air), 0, lerp(1.26, 0.26, air));
      set(r.aR.el, lerp(0.26, 0.38, air));
    } else {
      set(r.aL.sh, 0.24 + carve * 0.12, 0, -1.28 + carve * 0.12); set(r.aL.el, 0.26);
      set(r.aR.sh, -0.18 - carve * 0.12, 0, 1.28 + carve * 0.12); set(r.aR.el, 0.26);
    }
    set(r.head, 0.14 + air * 0.22, -0.84 + air * 0.14, -clamp(carve * 0.05, -0.14, 0.14));
  } else if (mode === 'jump') {
    // Expressive Subway Surfers jump: dynamic rise launch stretch -> mid-air tuck -> landing anticipation
    const vy = pl ? pl.vy : 4.0;
    const rise = smooth(clamp((vy + 5) / 14, 0, 1)); // 1 rising fast .. 0 falling
    const stretch = clamp(vy * 0.006, -0.04, 0.075);
    r.hips.scale.set(1 - stretch * 0.55, 1 + stretch, 1 - stretch * 0.55);

    set(r.lL.hp, lerp(0.92, 1.44, rise), 0, -0.09);
    set(r.lR.hp, lerp(0.32, -0.42, rise), 0, 0.09);
    set(r.lL.kn, lerp(-1.35, -1.92, rise));
    set(r.lR.kn, lerp(-0.98, -0.52, rise));
    setAnkle(r.lL, lerp(0.18, -0.48, rise));
    setAnkle(r.lR, lerp(0.14, -0.58, rise));
    // Heroic upward vault arm on rise, wide landing-balance arms on descent
    set(r.aL.sh, lerp(1.35, 2.68, rise), 0, lerp(-0.82, -0.36, rise));
    set(r.aR.sh, lerp(0.45, -0.68, rise), 0, lerp(0.88, 0.62, rise));
    set(r.aL.el, lerp(0.55, 0.28, rise));
    set(r.aR.el, lerp(0.65, 1.08, rise));
    r.hips.position.y = r.o.hipY + 0.05 + rise * 0.03;
    set(r.hips, -0.06 * rise, 0.08 * rise, 0);
    set(r.torso, -0.16 - (1 - rise) * 0.12, 0.14 * rise, -0.05);
    set(r.head, 0.14 + (1 - rise) * 0.06, -0.10 * rise, 0);
  } else if (mode === 'roll') {
    // Dynamic forward-curled Subway Surfers somersault / low tuck
    set(r.lL.hp, 2.08, 0, -0.08); set(r.lR.hp, 2.08, 0, 0.08);
    set(r.lL.kn, -2.44); set(r.lR.kn, -2.44);
    setAnkle(r.lL, -0.55); setAnkle(r.lR, -0.55);
    set(r.aL.sh, 1.68, 0, -0.22); set(r.aR.sh, 1.68, 0, 0.22);
    set(r.aL.el, 1.76); set(r.aR.el, 1.76);
    // Forward curl into tight ball (negative rx curls torso & head forward into knees!)
    set(r.torso, -0.88); set(r.head, -0.42);
    r.hips.scale.set(1.06, 0.92, 1.06);
    r.body.position.y = 0.52; r.hips.position.y = 0.02;
    r.body.rotation.x = -t * TAU * 1.68;
  } else if (mode === 'fly') {
    // Superhero jetpack banking flight with streaming legs & dynamic air balance
    const fl = Math.sin(t * 10.5), fl2 = Math.cos(t * 7.2);
    const bank = clamp(-lean * 1.1 + Math.sin(t * 3.2) * 0.08, -0.38, 0.38);
    r.body.rotation.set(0, 0, bank);
    set(r.lL.hp, -0.28 + fl * 0.12, 0, -0.08); set(r.lR.hp, -0.40 - fl * 0.12, 0, 0.08);
    set(r.lL.kn, -0.26 - Math.max(0, fl) * 0.16); set(r.lR.kn, -0.34 - Math.max(0, -fl) * 0.16);
    setAnkle(r.lL, -0.62); setAnkle(r.lR, -0.62);
    // Swept aerodynamic superhero balance arms
    set(r.aL.sh, -0.35 + fl2 * 0.08, 0, -0.82 + fl * 0.08);
    set(r.aR.sh, -0.35 - fl2 * 0.08, 0, 0.82 - fl * 0.08);
    set(r.aL.el, 0.42); set(r.aR.el, 0.42);
    r.hips.position.y = r.o.hipY + fl * 0.045;
    // Proud forward jetpack flight lean (negative rx -> tilted forward into the wind!)
    set(r.torso, -0.48, -bank * 0.25, -bank * 0.2);
    set(r.head, 0.44, bank * 0.2, -bank * 0.15);
  } else if (mode === 'stumble') {
    // Dramatic off-balance recovery flail
    const j = Math.sin(t * 22), j2 = Math.cos(t * 16);
    set(r.lL.hp, 0.68 * j); set(r.lR.hp, -0.58 * j);
    set(r.lL.kn, -0.92); set(r.lR.kn, -0.78);
    setAnkle(r.lL, 0.25 * j); setAnkle(r.lR, -0.25 * j);
    set(r.aL.sh, -0.85 + j * 0.55, 0, -1.18 + j2 * 0.2);
    set(r.aR.sh, 0.78 - j * 0.55, 0, 1.18 - j2 * 0.2);
    set(r.aL.el, 0.58); set(r.aR.el, 0.58);
    r.hips.position.y = r.o.hipY - 0.09;
    set(r.torso, 0.28 + j2 * 0.12, j * 0.28, j * 0.24);
    set(r.head, -0.18, -j * 0.34, -j * 0.14);
  } else if (mode === 'fall' || mode === 'caught') {
    // Dramatic startled tumble / caught animation
    const w = Math.sin(t * 15) * 0.22;
    set(r.lL.hp, -0.35 + w, 0, -0.12); set(r.lR.hp, 0.42 - w, 0, 0.12);
    set(r.lL.kn, -0.42 - Math.abs(w) * 0.5); set(r.lR.kn, -0.78);
    setAnkle(r.lL, -0.35); setAnkle(r.lR, 0.25);
    set(r.aL.sh, 2.35 + w, 0, -0.68); set(r.aR.sh, 2.15 - w, 0, 0.68);
    set(r.aL.el, 0.35 + Math.abs(w)); set(r.aR.el, 0.35 + Math.abs(w));
    r.hips.position.y = r.o.hipY;
    set(r.torso, 0.36, w * 0.7, w * 0.3);
    set(r.head, -0.26, -w * 0.6);
  } else if (mode === 'dance') {
    // Charismatic, lively Subway Surfers title showcase groove
    const b = Math.sin(t * 6.2), b2 = Math.sin(t * 3.1), b4 = Math.abs(Math.sin(t * 3.1));
    const pop = Math.abs(b);
    set(r.lL.hp, 0.12 + Math.max(0, b) * 0.38, 0, -0.09);
    set(r.lR.hp, 0.12 + Math.max(0, -b) * 0.38, 0, 0.09);
    set(r.lL.kn, -Math.max(0, b) * 0.66 - 0.10);
    set(r.lR.kn, -Math.max(0, -b) * 0.66 - 0.10);
    setAnkle(r.lL, Math.max(0, b) * 0.36 - 0.04, 0, 0.06);
    setAnkle(r.lR, Math.max(0, -b) * 0.36 - 0.04, 0, -0.06);
    set(r.aL.sh, 0.36 + b * 0.48, 0.14 * b2, -0.46 - b2 * 0.32);
    set(r.aR.sh, 0.46 - b * 0.48, 0.14 * b2, 0.46 - b2 * 0.32);
    set(r.aL.el, 1.18 + b4 * 0.28); set(r.aR.el, 1.28 - b4 * 0.22);
    r.hips.position.y = r.o.hipY - 0.02 + pop * 0.072;
    r.hips.scale.set(1 + (1 - pop) * 0.028, 1 - (1 - pop) * 0.028, 1 + (1 - pop) * 0.028);
    set(r.hips, -0.02, b2 * 0.18, b * 0.06);
    set(r.torso, -0.05 + b * 0.04, b2 * 0.24, -b * 0.07);
    set(r.head, 0.05 + Math.sin(t * 6.2) * 0.06, -b2 * 0.18, -b * 0.08);
  } else {
    // Expressive idle ready-stance (authoritative chest-out stance for police officer)
    const b = Math.sin(t * 2.5);
    set(r.lL.hp, 0.06, 0, r.isGuard ? -0.09 : -0.05);
    set(r.lR.hp, -0.04, 0, r.isGuard ? 0.09 : 0.05);
    set(r.lL.kn, -0.10); set(r.lR.kn, -0.10);
    setAnkle(r.lL, 0.04); setAnkle(r.lR, 0.04);
    set(r.aL.sh, 0.10, 0, (r.isGuard ? -0.24 : -0.16) - b * 0.04);
    set(r.aR.sh, 0.10, 0, (r.isGuard ? 0.24 : 0.16) + b * 0.04);
    set(r.aL.el, r.isGuard ? 0.48 : 0.36); set(r.aR.el, r.isGuard ? 0.48 : 0.36);
    r.hips.position.y = r.o.hipY + b * 0.020;
    set(r.torso, (r.isGuard ? 0.04 : -0.03) + b * 0.02);
    set(r.head, 0.02, Math.sin(t * 0.9) * 0.26, Math.sin(t * 1.25) * 0.04);
  }
}

function flapTails(r, t, speed) {
  if (!r.tails || !r.tails.length) return;
  const sp = clamp(speed / 24, 0, 1.35);
  for (let i = 0; i < r.tails.length; i++) {
    const m = r.tails[i];
    const u = m.userData || {};
    const kind = u.kind || 'shemagh';
    const ph = u.phase || i * 1.3;
    const side = u.side || 0;
    const baseY = u.baseY || 0;
    if (kind === 'bisht') {
      // Grand flowing multi-harmonic Diriyah bisht cloak billow (negative rx streams backward toward +Z)
      const lift = (u.baseX || 0.26) + sp * 0.64;
      const wave = Math.sin(t * (9.2 + sp * 4.8) + ph) * (0.11 + sp * 0.14) + Math.sin(t * 17.5 + ph * 1.7) * 0.035 * sp;
      const sway = Math.sin(t * 6.2 + ph) * (0.06 + sp * 0.09) + side * (0.07 + sp * 0.13);
      m.rotation.set(-lift + wave, baseY + side * sp * 0.15 + Math.cos(t * 7.5 + ph) * 0.05, sway);
    } else if (kind === 'bandana') {
      // Quick snappy street bandana airstream flutter
      const lift = (u.baseX || 0.52) + sp * 0.72;
      const wave = Math.sin(t * (18.5 + sp * 6.5) + ph) * (0.17 + sp * 0.15) + Math.sin(t * 29 + ph) * 0.04 * sp;
      const sway = Math.sin(t * 13.5 + ph) * 0.16 + side * (0.14 + sp * 0.10);
      m.rotation.set(-lift + wave, Math.sin(t * 11 + ph) * 0.10, sway);
    } else {
      // Classic shemagh / white ghutra curved tails streaming fluidly behind head
      const lift = (u.baseX || 0.38) + sp * 0.68;
      const wave = Math.sin(t * (14.5 + sp * 5.2) + ph) * (0.13 + sp * 0.14) + Math.sin(t * 24 + ph * 1.4) * 0.035 * sp;
      const sway = Math.sin(t * 10.2 + ph) * 0.12 + side * (0.08 + sp * 0.09);
      m.rotation.set(-lift + wave, Math.cos(t * 9.0 + ph) * 0.06, sway);
    }
  }
}
