/* ---------- gameplay models: Riyadh Metro cars, freight railcars, ramps, barriers, coins, pickups, hoverboards ---------- */
const MAT = {};
const DIM = { LANE: 2.6, CAR_L: 13, CAR_GAP: 0.5, TRAIN_W: 2.5, ROOF: 3.4, RAMP_L: 7.5, PLAT: 0.45, STREET: 0.45 };
const FREIGHT_COUNT = FREIGHT_STYLES.length;
const HOVERBOARDS = [
  { id: 'sadu',   name: 'Sadu Weaver',  ar: 'سدو',  accent: '#d62828' },
  { id: 'falcon', name: 'Royal Falcon', ar: 'صقر',  accent: '#008c45' },
  { id: 'metro',  name: 'Riyadh Metro', ar: 'مترو', accent: '#0ea5e9' }
];

function buildBaseMaterials() {
  MAT.toon = toonVC();
  MAT.lamb = lambVC();
  MAT.train = {};
  for (const L of LINES) MAT.train[L.id] = new THREE.MeshToonMaterial({ map: TEX.train[L.id], gradientMap: TOON_GRAD });
  MAT.freight = {};
  for (const F of FREIGHT_STYLES) MAT.freight[F.id] = new THREE.MeshToonMaterial({ map: TEX.freight[F.id], gradientMap: TOON_GRAD });
  MAT.crate = new THREE.MeshToonMaterial({ map: TEX.crate, gradientMap: TOON_GRAD });
  MAT.rampDeck = new THREE.MeshToonMaterial({ map: TEX.rampDeck, gradientMap: TOON_GRAD });
  MAT.board = {};
  for (const B of HOVERBOARDS) MAT.board[B.id] = new THREE.MeshToonMaterial({ map: TEX.board[B.id], gradientMap: TOON_GRAD });
  MAT.coin = new THREE.MeshToonMaterial({ map: TEX.coin, gradientMap: TOON_GRAD, emissive: 0x8a4800, emissiveIntensity: 0.22 });
  MAT.lowBoard = new THREE.MeshToonMaterial({ map: TEX.lowBoard, gradientMap: TOON_GRAD });
  MAT.stripeYK = new THREE.MeshToonMaterial({ map: TEX.stripeYK, gradientMap: TOON_GRAD });
  MAT.duck = new THREE.MeshToonMaterial({ map: TEX.duckSign, gradientMap: TOON_GRAD });
  TEX.shemagh.repeat.set(3, 3);
  MAT.shemagh = new THREE.MeshToonMaterial({ map: TEX.shemagh, gradientMap: TOON_GRAD, side: THREE.DoubleSide });
  MAT.shadow = new THREE.MeshBasicMaterial({ map: TEX.shadow, transparent: true, depthWrite: false });
  MAT.glow = new THREE.SpriteMaterial({ map: TEX.glow, color: 0xffd36b, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  MAT.headlight = new THREE.MeshBasicMaterial({ color: 0xf0faff });
  MAT.taillight = new THREE.MeshBasicMaterial({ color: 0xff2b2b });
  MAT.beacon = new THREE.MeshBasicMaterial({ color: 0xffdc4d });
  MAT.glowAmber = new THREE.SpriteMaterial({ map: TEX.glow, color: 0xffaa2b, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  MAT.glowGreen = new THREE.SpriteMaterial({ map: TEX.glow, color: 0x38e57d, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  MAT.glowCyan = new THREE.SpriteMaterial({ map: TEX.glow, color: 0x38bdf8, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
}

function remapUV(g, faces) {
  const uv = g.attributes.uv;
  for (let f = 0; f < 6; f++) {
    const [u0, u1, v0, v1] = faces[f];
    for (let k = 0; k < 4; k++) {
      const i = f * 4 + k;
      uv.setXY(i, u0 + uv.getX(i) * (u1 - u0), v0 + uv.getY(i) * (v1 - v0));
    }
  }
  uv.needsUpdate = true;
  return g;
}

const GEO = {};

function roofDome(w, len, h, col, y, z) {
  const g = new THREE.CylinderGeometry(w / 2, w / 2, len, 16, 1, false, Math.PI / 2, Math.PI);
  g.rotateX(Math.PI / 2); g.scale(1, h / (w / 2), 1); g.translate(0, y, z);
  return tint(g, col);
}

/* ---------- Shared wheel bogie & underframe builder (used by both Metro and Freight cars) ---------- */
function pushBogies(u, L, springCol = 0xff9a1f, heavy = false) {
  // Tuck underframe cleanly inside nose skirt so aerodynamic front chin floats cleanly above rails (Photos 1 & 3!)
  u.push(P.box(1.94, 0.38, heavy ? L - 0.9 : L - 1.85, 0x1b202b, { y: 0.30, z: -L / 2 }));
  for (const zb of [-2.15, -L + 2.15]) {
    u.push(P.box(2.18, 0.30, 2.55, 0x383d4a, { y: 0.42, z: zb }));
    if (heavy) {
      u.push(P.box(2.32, 0.14, 2.75, 0x252933, { y: 0.44, z: zb }));
    }
    for (const x of [-0.98, 0.98]) {
      for (const dz of [-0.55, 0.55]) u.push(P.cyl(0.085, 0.085, 0.28, 10, springCol, { x, y: 0.54, z: zb + dz }));
    }
    for (const dz of [-0.78, 0.78]) {
      u.push(P.cyl(0.32, 0.32, 2.30, 20, 0x1e212a, { y: 0.32, z: zb + dz, rz: Math.PI / 2 }));
      for (const x of [-1.16, 1.16]) {
        u.push(
          P.cyl(0.21, 0.21, 0.05, 18, 0xc3cbd6, { x, y: 0.32, z: zb + dz, rz: Math.PI / 2 }),
          P.cyl(0.07, 0.07, 0.07, 10, 0x4b5160, { x: x * 1.02, y: 0.32, z: zb + dz, rz: Math.PI / 2 })
        );
      }
    }
  }
}

/* ---------- Authentic Riyadh Metro sculpted aerodynamic body & nose helpers ---------- */
function metroWidthScale(ny) {
  let s = 1.0;
  // Subtle lower aerodynamic skirt tuck
  if (ny < 0.14) {
    const t = (0.14 - ny) / 0.14;
    s -= 0.045 * t * t;
  }
  // Smooth curved upper shoulders rounding into sleek Riyadh Metro roofline
  if (ny > 0.72) {
    const t = (ny - 0.72) / 0.28;
    s -= 0.145 * Math.pow(t, 2.0);
  }
  return s;
}

function metroNoseRake(ny) {
  // Raked curved bullet nose profile (ny=0 bottom skirt, ny=1 roof brow)
  // Stays within +0.16 at lower bumper chin and rakes back to -0.50 at curved roof brow
  if (ny <= 0.16) {
    const t = (0.16 - ny) / 0.16;
    return 0.16 - 0.10 * Math.pow(t, 1.8);
  }
  const t = (ny - 0.16) / 0.84;
  return 0.16 - 0.50 * t - 0.16 * t * t * t;
}

function metroNosePoint(nx, ny, f, L, y0, top, zPush = 0) {
  const H = top - y0;
  const endTaper = 1 - 0.085 * (0.28 + 0.72 * ny);
  const x = nx * (DIM.TRAIN_W * 0.5) * metroWidthScale(ny) * endTaper;
  let y = y0 + ny * H;
  if (ny > 0.85) y += 0.03 * (1 - nx * nx) * ((ny - 0.85) / 0.15);
  const bulge = 0.055 * (1 - nx * nx) - 0.055;
  const zOff = metroNoseRake(ny) + bulge + zPush;
  const z = f > 0 ? zOff : -L - zOff;
  return { x, y, z };
}

function metroOrientedBar(a, b, w, thick, col) {
  const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
  const len = Math.hypot(dx, dy, dz);
  const g = tint(new THREE.BoxGeometry(w, len, thick), col);
  const dir = new THREE.Vector3(dx, dy, dz).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  const m = new THREE.Matrix4().compose(
    new THREE.Vector3((a.x + b.x) * 0.5, (a.y + b.y) * 0.5, (a.z + b.z) * 0.5),
    q,
    new THREE.Vector3(1, 1, 1)
  );
  g.applyMatrix4(m);
  return g;
}

function metroBodyGeo(L, y0, top) {
  const W = DIM.TRAIN_W, H = top - y0;
  const SIDE = [0, 1, 0.5, 1], FRONT = [0, 0.25, 0, 0.5], ROOF = [0.25, 0.375, 0, 0.5];
  const g = new THREE.BoxGeometry(W, H, L, 16, 14, 24);
  const pos = g.attributes.position, nor = g.attributes.normal, uv = g.attributes.uv;
  const endZone = 1.25;

  for (let i = 0; i < pos.count; i++) {
    // Remap face UVs cleanly using original axis normals before sculpting
    const ax = Math.abs(nor.getX(i)), ay = Math.abs(nor.getY(i));
    const face = ax > 0.5 ? SIDE : ay > 0.5 ? ROOF : FRONT;
    const [u0, u1, v0, v1] = face;
    uv.setXY(i, u0 + uv.getX(i) * (u1 - u0), v0 + uv.getY(i) * (v1 - v0));

    // Sculpt aerodynamic cross-section + raked curved front/rear bullet nose
    const x0 = pos.getX(i), yRaw = pos.getY(i), z0 = pos.getZ(i);
    const nx = clamp(x0 / (W * 0.5), -1, 1);
    const ny = clamp((yRaw + H * 0.5) / H, 0, 1);
    const sgnZ = z0 >= 0 ? 1 : -1;
    const distFromEnd = L * 0.5 - Math.abs(z0);
    const endT = clamp(1 - distFromEnd / endZone, 0, 1);
    const e = smooth(endT);

    // Width profile + subtle nose planform taper
    const endTaper = 1 - 0.085 * e * (0.28 + 0.72 * ny);
    const x = x0 * metroWidthScale(ny) * endTaper;

    // Subtle roof crown camber strictly <= DIM.ROOF (3.40)
    let y = y0 + ny * H;
    if (ny > 0.85) y += 0.03 * (1 - nx * nx) * ((ny - 0.85) / 0.15);

    // Raked & convex curved nose Z displacement
    const bulge = 0.055 * (1 - nx * nx) - 0.055;
    const zShift = e * (metroNoseRake(ny) + bulge);
    const z = z0 + sgnZ * zShift - L * 0.5;

    pos.setXYZ(i, x, y, z);
  }
  uv.needsUpdate = true;
  pos.needsUpdate = true;
  g.computeVertexNormals();
  return g;
}

/* ---------- Authentic Riyadh Metro 3D car details (sculpted nose cheeks, coupler bay, wipers, flush roof HVAC) ---------- */
function carDetailGeo(L, y0, top, lc, ld) {
  const u = [];
  pushBogies(u, L, lc, false);

  // Dark recessed underbody side fairing skirts & metallic flush door step sills (staying within |x| <= 1.24)
  for (const s of [-1, 1]) {
    u.push(P.box(0.05, 0.14, L - 1.4, 0x161b26, { x: s * 1.20, y: y0 + 0.04, z: -L / 2 }));
    for (const dz of [-L * 0.255, -L * 0.745]) {
      u.push(P.box(0.08, 0.045, 1.72, 0xc8d4e3, { x: s * 1.21, y: y0 + 0.01, z: dz }));
    }
  }

  // Sculpted low-profile aerodynamic roof HVAC fairings & trim rails (strictly y <= 3.38 <= DIM.ROOF!)
  u.push(
    P.box(0.06, 0.04, L - 1.5, 0x0e1420, { x: -0.96, y: top - 0.01, z: -L / 2 }),
    P.box(0.06, 0.04, L - 1.5, 0x0e1420, { x: 0.96, y: top - 0.01, z: -L / 2 }),
    P.box(0.04, 0.035, L - 1.6, lc, { x: -0.78, y: top + 0.01, z: -L / 2 }),
    P.box(0.04, 0.035, L - 1.6, lc, { x: 0.78, y: top + 0.01, z: -L / 2 })
  );
  for (const zc of [-L * 0.28, -L * 0.72]) {
    u.push(
      P.rbox(1.18, 0.08, 2.20, 0.035, 0x2a3345, { y: top + 0.01, z: zc }),
      P.box(0.96, 0.03, 1.92, 0x181f2d, { y: top + 0.042, z: zc })
    );
    for (let g = 0; g < 5; g++) {
      u.push(P.box(0.88, 0.018, 0.08, 0x728099, { y: top + 0.055, z: zc - 0.64 + g * 0.32 }));
    }
  }

  // Front & rear sculpted Riyadh Metro nose hardware: swept white cheeks, recessed coupler bay, detailed coupler, U-collar chin accent, wiper
  for (const f of [1, -1]) {
    // 1. Sculpted swept pearl-white lower bumper cheeks flaring smoothly around the recessed central coupler bay (Photos 2 & 3!)
    for (const s of [-1, 1]) {
      const cA = metroNosePoint(s * 0.84, 0.25, f, L, y0, top, 0.012);
      const cB = metroNosePoint(s * 0.56, 0.095, f, L, y0, top, 0.042);
      u.push(metroOrientedBar(cA, cB, 0.22, 0.095, 0xf8fbff));
      // Smooth sculpted cheek flare cowl staying cleanly within body contour (|x| <= 1.20)
      const pCheek = metroNosePoint(s * 0.71, 0.145, f, L, y0, top, 0.028);
      u.push(P.rbox(0.42, 0.34, 0.12, 0.06, 0xf2f7fc, {
        x: pCheek.x, y: pCheek.y, z: pCheek.z,
        ry: -f * s * 0.28, rx: f * 0.10
      }));
    }
    // Sleek white chin spoiler lip wrapping cleanly under the recessed coupler bay (Photo 3!)
    const pChin = metroNosePoint(0, 0.032, f, L, y0, top, 0.045);
    u.push(P.rbox(1.36, 0.095, 0.15, 0.04, 0xf8fbff, { x: 0, y: pChin.y, z: pChin.z }));

    // 2. Recessed dark matte central coupler bay & detailed Scharfenberg automatic coupler assembly
    const pBay = metroNosePoint(0, 0.145, f, L, y0, top, -0.02);
    u.push(
      P.rbox(0.92, 0.34, 0.09, 0.035, 0x0f131c, { x: 0, y: pBay.y, z: pBay.z }),
      // Coupler drawbar shaft & mounting collar
      P.cyl(0.07, 0.085, 0.22, 12, 0x222836, { x: 0, y: pBay.y - 0.02, z: pBay.z + f * 0.09, rx: Math.PI / 2 }),
      // Sculpted automatic coupler head + metallic lock ring + twin side air-line connectors
      P.rbox(0.28, 0.18, 0.11, 0.03, 0x353e50, { x: 0, y: pBay.y - 0.02, z: pBay.z + f * 0.18 }),
      P.cyl(0.055, 0.055, 0.04, 14, 0x9aa6ba, { x: 0, y: pBay.y - 0.02, z: pBay.z + f * 0.24, rx: Math.PI / 2 }),
      P.cyl(0.035, 0.035, 0.10, 10, 0x475166, { x: -0.24, y: pBay.y - 0.03, z: pBay.z + f * 0.09, rx: Math.PI / 2 }),
      P.cyl(0.035, 0.035, 0.10, 10, 0x475166, { x: 0.24, y: pBay.y - 0.03, z: pBay.z + f * 0.09, rx: Math.PI / 2 })
    );

    // 3. Subtle 3D sculpted line-color U-collar lower V-bezel edge for crisp 3D depth catchlights
    const uApex = metroNosePoint(0, 0.255, f, L, y0, top, 0.016);
    for (const s of [-1, 1]) {
      const uMid = metroNosePoint(s * 0.56, 0.325, f, L, y0, top, 0.014);
      const uUp = metroNosePoint(s * 0.86, 0.56, f, L, y0, top, 0.012);
      u.push(
        metroOrientedBar(uApex, uMid, 0.095, 0.042, lc),
        metroOrientedBar(uMid, uUp, 0.085, 0.038, lc)
      );
      // Dark beveled headlight housing frame hugging the inner shield edge
      const hBot = metroNosePoint(s * 0.51, 0.425, f, L, y0, top, 0.014);
      const hTop = metroNosePoint(s * 0.625, 0.635, f, L, y0, top, 0.014);
      u.push(metroOrientedBar(hBot, hTop, 0.115, 0.036, 0x0d121d));
    }

    // 4. Sleek single diagonal windshield wiper parked cleanly left of center emblem (Photo 1!)
    const wBase = metroNosePoint(-0.14, 0.355, f, L, y0, top, 0.025);
    const wTip = metroNosePoint(-0.44, 0.665, f, L, y0, top, 0.025);
    u.push(
      metroOrientedBar(wBase, wTip, 0.025, 0.020, 0x10151f),
      P.cyl(0.028, 0.028, 0.035, 10, 0x202736, { x: wBase.x, y: wBase.y, z: wBase.z, rx: Math.PI / 2 })
    );
  }

  // Ribbed dark rubber concertina gangway connecting coupled cars across DIM.CAR_GAP (0.5m)
  for (let k = 0; k < 5; k++) {
    u.push(P.box(1.70 - (k % 2) * 0.10, 2.22, 0.075, k % 2 ? 0x1a1f2b : 0x333b4d, { y: 1.72, z: -L - 0.06 - k * 0.08 }));
  }
  return merge(u);
}

function metroLightsGeo(L, y0, top, f) {
  const parts = [];
  // Iconic slanted teardrop LED light bars tucked inside the angled black windshield shield!
  for (const s of [-1, 1]) {
    const hBot = metroNosePoint(s * 0.515, 0.435, f, L, y0, top, 0.030);
    const hTop = metroNosePoint(s * 0.615, 0.625, f, L, y0, top, 0.030);
    parts.push(metroOrientedBar(hBot, hTop, 0.068, 0.028, 0xffffff));
  }
  // Upper white glowing destination LED accent bracket (\_____/) on front nose (Photo 1!)
  if (f > 0) {
    const dUL = metroNosePoint(-0.56, 0.82, f, L, y0, top, 0.026);
    const dL  = metroNosePoint(-0.46, 0.775, f, L, y0, top, 0.028);
    const dM  = metroNosePoint(0,     0.775, f, L, y0, top, 0.028);
    const dR  = metroNosePoint(0.46,  0.775, f, L, y0, top, 0.028);
    const dUR = metroNosePoint(0.56,  0.82, f, L, y0, top, 0.026);
    parts.push(
      metroOrientedBar(dUL, dL, 0.024, 0.020, 0xffffff),
      metroOrientedBar(dL,  dM, 0.026, 0.020, 0xffffff),
      metroOrientedBar(dM,  dR, 0.026, 0.020, 0xffffff),
      metroOrientedBar(dR, dUR, 0.024, 0.020, 0xffffff)
    );
  }
  return merge(parts);
}

/* ---------- NEW Open-top Freight / Cargo railcar builder (IDs 7, 8, 9) ---------- */
function freightShellGeo(L, y0, top) {
  const W = DIM.TRAIN_W, wallT = 0.18, h = top - y0;
  const SIDE = [0, 1, 0.5, 1], FRONT = [0, 0.25, 0, 0.5], TOP = [0.25, 0.375, 0, 0.5];
  const parts = [];
  // Left & right corrugated walls
  for (const sx of [-1, 1]) {
    const wall = new THREE.BoxGeometry(wallT, h, L - 0.08);
    remapUV(wall, [SIDE, SIDE, TOP, TOP, FRONT, FRONT]);
    wall.translate(sx * (W / 2 - wallT / 2), y0 + h / 2, -L / 2);
    parts.push(wall);
  }
  // Front & rear corrugated end walls
  for (const sz of [-0.10, -L + 0.10]) {
    const endW = new THREE.BoxGeometry(W - wallT * 1.9, h, 0.20);
    remapUV(endW, [FRONT, FRONT, TOP, TOP, FRONT, FRONT]);
    endW.translate(0, y0 + h / 2, sz);
    parts.push(endW);
  }
  // Recessed inner cargo floor bed (visible if glimpsed through gaps)
  const floor = new THREE.BoxGeometry(W - wallT * 2, 0.24, L - 0.4);
  remapUV(floor, [TOP, TOP, TOP, TOP, TOP, TOP]);
  floor.translate(0, top - 0.55, -L / 2);
  parts.push(floor);
  return merge(parts);
}

function freightDetailGeo(L, y0, top, F) {
  const u = [];
  const cMain = new THREE.Color(F.c).getHex();
  const cDark = new THREE.Color(F.dk).getHex();
  const cRim = new THREE.Color(F.rim).getHex();
  const W = DIM.TRAIN_W, h = top - y0;

  pushBogies(u, L, 0xd48b28, true);

  // Heavy top steel rim flange capping all 4 open-top gondola walls (y = top + 0.04)
  for (const sx of [-1, 1]) {
    u.push(P.box(0.24, 0.12, L + 0.04, cRim, { x: sx * (W / 2 - 0.08), y: top + 0.04, z: -L / 2 }));
    u.push(P.box(0.08, 0.16, L - 0.08, cDark, { x: sx * (W / 2 + 0.01), y: y0 + 0.12, z: -L / 2 }));
  }
  for (const sz of [-0.08, -L + 0.08]) {
    u.push(P.box(W + 0.06, 0.12, 0.24, cRim, { y: top + 0.04, z: sz }));
  }

  // Sculpted 3D exterior corrugated vertical structural I-beam ribs along both sides
  const ribCount = 8;
  for (let i = 0; i <= ribCount; i++) {
    const rz = -0.35 - (i / ribCount) * (L - 0.70);
    for (const sx of [-1, 1]) {
      u.push(P.box(0.07, h + 0.04, 0.14, cDark, { x: sx * (W / 2 + 0.02), y: y0 + h / 2, z: rz }));
    }
  }

  // Front & rear steel buffers, couplers, corner gussets, and climbing ladders
  for (const z of [0, -L]) {
    const f = z === 0 ? 1 : -1;
    // Heavy end bumper beam + twin round iron buffers + central coupler
    u.push(
      P.box(2.44, 0.24, 0.18, 0x262933, { y: 0.56, z: z + f * 0.06 }),
      P.cyl(0.09, 0.10, 0.34, 10, 0x2f3440, { y: 0.54, z: z + f * 0.22, rx: Math.PI / 2 }),
      P.box(0.32, 0.20, 0.14, 0x454c5c, { y: 0.54, z: z + f * 0.38 })
    );
    for (const bx of [-0.88, 0.88]) {
      u.push(
        P.cyl(0.09, 0.11, 0.22, 12, 0x343946, { x: bx, y: 0.62, z: z + f * 0.14, rx: Math.PI / 2 }),
        P.cyl(0.16, 0.16, 0.05, 14, 0x4f5666, { x: bx, y: 0.62, z: z + f * 0.25, rx: Math.PI / 2 })
      );
    }
    // Steel climbing ladder on right side of each end wall
    const lx = f * 0.76, lz = z + f * 0.12;
    for (const dx of [-0.18, 0.18]) u.push(P.cyl(0.025, 0.025, h + 0.18, 8, 0x2b303c, { x: lx + dx, y: y0 + h / 2 + 0.06, z: lz }));
    for (let r = 0; r < 6; r++) {
      u.push(P.cyl(0.02, 0.02, 0.38, 8, 0x9aa3b2, { x: lx, y: y0 + 0.34 + r * 0.44, z: lz, rz: Math.PI / 2 }));
    }
  }

  // Stylized 3D recessed cargo fill rising flush to ~3.26-3.36 for natural roof-running!
  if (F.cargo === 'gravel') {
    // Faceted basalt/coal/stone mound filling the terracotta hopper (Screenshot 1!)
    const cols = [0x2a2d36, 0x3a3f4b, 0x4c5261, 0x22252d, 0x5c6270];
    // Continuous base mound
    u.push(P.box(2.08, 0.62, L - 0.55, 0x313540, { y: top - 0.32, z: -L / 2 }));
    u.push(P.box(1.56, 0.22, L - 1.1, 0x3b404d, { y: top - 0.04, z: -L / 2 }));
    // Sculpted faceted rock/coal boulders along the mound crest
    for (let i = 0; i < 24; i++) {
      const t = (i + 0.5) / 24;
      const cz = -0.65 - t * (L - 1.3);
      const cx = Math.sin(i * 2.3) * 0.46;
      const rw = 0.56 + (i % 3) * 0.16, rh = 0.26 + (i % 2) * 0.10, rd = 0.68 + ((i * 7) % 3) * 0.16;
      u.push(P.box(rw, rh, rd, cols[i % cols.length], {
        x: cx, y: top - 0.08 + (i % 3) * 0.045, z: cz,
        rx: ((i % 5) - 2) * 0.08, ry: (i * 0.6) % 1.2, rz: ((i % 3) - 1) * 0.10
      }));
    }
  } else if (F.cargo === 'crates') {
    // Timber bed frame & tie-down crossbars (actual textured wooden crates are added as a second mesh with MAT.crate!)
    u.push(P.box(2.08, 0.26, L - 0.5, 0x7d4c1f, { y: top - 0.62, z: -L / 2 }));
    for (const cz of [-2.4, -6.5, -10.6]) {
      u.push(P.box(2.22, 0.06, 0.14, 0x262a34, { y: top + 0.06, z: cz }));
    }
  } else {
    // Plump stacked burlap coffee & cardamom sacks + crimson-gold Sadu woven tie-down straps
    const sackCols = [0xdcc08c, 0xc9a063, 0xe5cc9c, 0xbe9052, 0xe0aa46];
    u.push(P.box(2.08, 0.32, L - 0.5, 0x8b5a2b, { y: top - 0.48, z: -L / 2 }));
    for (let row = 0; row < 8; row++) {
      const cz = -1.0 - row * 1.56;
      for (const sx of [-0.52, 0.52]) {
        const col = sackCols[(row * 2 + (sx > 0 ? 1 : 0)) % sackCols.length];
        u.push(P.cap(0.36, 1.38, col, {
          x: sx, y: top - 0.16 + ((row + (sx > 0 ? 1 : 0)) % 2) * 0.05, z: cz,
          rx: Math.PI / 2, rz: (row % 2 ? 0.06 : -0.06), sy: 0.72
        }, 10));
      }
      // Top center sack bridging the seam
      u.push(P.cap(0.34, 1.34, sackCols[(row + 2) % sackCols.length], {
        x: (row % 2 ? 0.06 : -0.06), y: top + 0.01, z: cz,
        rx: Math.PI / 2, rz: (row % 2 ? -0.04 : 0.04), sy: 0.62
      }, 10));
    }
    // Vibrant Sadu crimson-gold cargo straps holding the sacks down
    for (const cz of [-2.5, -6.5, -10.5]) {
      u.push(
        P.box(2.24, 0.05, 0.24, 0xc81d25, { y: top + 0.09, z: cz }),
        P.box(2.26, 0.055, 0.08, 0xf5b82e, { y: top + 0.095, z: cz })
      );
    }
  }
  return merge(u);
}

function freightCratesGeo(L, top) {
  const parts = [];
  // Two neat rows of chunky Riyadh date crates sitting flush at y = top + 0.04
  for (let i = 0; i < 6; i++) {
    const cz = -1.25 - i * 2.1;
    for (const sx of [-0.52, 0.52]) {
      const b = new THREE.BoxGeometry(0.96, 0.88, 1.92);
      xf(b, { x: sx, y: top - 0.36 + ((i + (sx > 0 ? 1 : 0)) % 2) * 0.04, z: cz, ry: ((i % 3) - 1) * 0.025 });
      parts.push(b);
    }
  }
  return merge(parts);
}

/* ---------- Hoverboard tapered deck geometry with planar top UVs ---------- */
function hoverboardDeckGeo(len = 1.54, width = 0.58, thick = 0.075) {
  const s = new THREE.Shape();
  const hw = width / 2, hl = len / 2;
  // Tapered nose (+y in 2D shape -> mapped to -Z forward), sporty rounded tail (-y -> +Z)
  s.moveTo(0, hl);
  s.bezierCurveTo(hw * 0.72, hl, hw, hl * 0.62, hw, hl * 0.14);
  s.lineTo(hw * 0.94, -hl * 0.56);
  s.bezierCurveTo(hw * 0.88, -hl * 0.92, hw * 0.45, -hl, 0, -hl);
  s.bezierCurveTo(-hw * 0.45, -hl, -hw * 0.88, -hl * 0.92, -hw * 0.94, -hl * 0.56);
  s.lineTo(-hw, hl * 0.14);
  s.bezierCurveTo(-hw, hl * 0.62, -hw * 0.72, hl, 0, hl);

  const g = new THREE.ExtrudeGeometry(s, {
    depth: thick * 0.55,
    bevelEnabled: true,
    bevelThickness: thick * 0.22,
    bevelSize: 0.024,
    bevelSegments: 2,
    curveSegments: 14
  });
  // Rotate so shape lies flat in XZ plane (nose at -Z, tail at +Z, top at y = +0.08)
  g.rotateX(-Math.PI / 2);
  g.translate(0, 0.02, 0);
  // Planar top-down UVs so TEX.board[id] maps cleanly across the entire deck
  const pos = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    uv.setXY(i, clamp((x + hw) / width, 0.01, 0.99), clamp(1 - (z + hl) / len, 0.01, 0.99));
  }
  uv.needsUpdate = true;
  g.computeVertexNormals();
  return g;
}

function hoverboardTrimGeo(boardId) {
  const u = [];
  if (boardId === 'sadu') {
    // Burnished gold nose/tail bumpers, side accent rails & dark obsidian thruster pods
    u.push(
      P.rbox(0.46, 0.06, 0.10, 0.03, 0xf5b82e, { y: 0.045, z: -0.74 }),
      P.rbox(0.42, 0.06, 0.10, 0.03, 0xf5b82e, { y: 0.045, z: 0.74 }),
      P.box(0.05, 0.05, 1.10, 0xd62828, { x: -0.295, y: 0.045 }),
      P.box(0.05, 0.05, 1.10, 0xd62828, { x: 0.295, y: 0.045 }),
      // Foot grip pads
      P.box(0.34, 0.016, 0.24, 0x1e1b24, { y: 0.082, z: -0.26 }),
      P.box(0.34, 0.016, 0.24, 0x1e1b24, { y: 0.082, z: 0.28 })
    );
  } else if (boardId === 'falcon') {
    // Swept-back metallic gold falcon tail winglets + nose crest beak + emerald-gold hull rails
    const wingR = new THREE.Shape();
    wingR.moveTo(0, 0); wingR.lineTo(0.24, -0.14); wingR.lineTo(0.18, -0.26); wingR.lineTo(-0.04, -0.08); wingR.closePath();
    const wingL = new THREE.Shape();
    wingL.moveTo(0, 0); wingL.lineTo(-0.04, -0.08); wingL.lineTo(-0.18, -0.26); wingL.lineTo(-0.24, -0.14); wingL.closePath();
    u.push(
      P.extrude(wingR, 0.035, 0.008, 0xf5c542, { x: 0.25, y: 0.055, z: 0.36, rx: -Math.PI / 2, rz: 0.14 }),
      P.extrude(wingL, 0.035, 0.008, 0xf5c542, { x: -0.25, y: 0.055, z: 0.36, rx: -Math.PI / 2, rz: -0.14 }),
      P.cone(0.09, 0.22, 4, 0xf5c542, { y: 0.05, z: -0.80, rx: -Math.PI / 2, rz: Math.PI / 4 }),
      P.box(0.045, 0.05, 1.08, 0xf5c542, { x: -0.295, y: 0.045 }),
      P.box(0.045, 0.05, 1.08, 0xf5c542, { x: 0.295, y: 0.045 })
    );
  } else {
    // Riyadh Metro: aerodynamic side intake nacelles + cyan light rails + carbon stabilizer fin
    u.push(
      P.cap(0.055, 0.92, 0x1b2436, { x: -0.30, y: 0.04, z: 0.06, rx: Math.PI / 2 }, 10),
      P.cap(0.055, 0.92, 0x1b2436, { x: 0.30, y: 0.04, z: 0.06, rx: Math.PI / 2 }, 10),
      P.box(0.035, 0.025, 1.08, 0x38bdf8, { x: -0.32, y: 0.055 }),
      P.box(0.035, 0.025, 1.08, 0x38bdf8, { x: 0.32, y: 0.055 }),
      P.rbox(0.46, 0.055, 0.14, 0.025, 0x0ea5e9, { y: 0.04, z: -0.74 }),
      P.box(0.05, 0.12, 0.32, 0x0ea5e9, { y: -0.02, z: 0.56 })
    );
  }
  // Underside twin hover thruster pods (shared across all 3 boards)
  for (const tz of [-0.40, 0.40]) {
    u.push(
      P.cyl(0.16, 0.12, 0.09, 16, 0x222736, { y: -0.03, z: tz }),
      P.tor(0.135, 0.022, 8, 18, TAU, 0xc8d2e0, { y: -0.065, z: tz, rx: Math.PI / 2 })
    );
  }
  return merge(u);
}

/* ---------- Shared geometry builder ---------- */
function buildSharedGeos() {
  const L = DIM.CAR_L, y0 = 0.50, top = 3.32;

  // Sculpted aerodynamic Riyadh Metro car body + per-line 3D nose/roof details + slanted LED lights
  GEO.carBody = metroBodyGeo(L, y0, top);

  GEO.carUnder = {};
  for (const LN of LINES) {
    GEO.carUnder[LN.id] = carDetailGeo(L, y0, top, new THREE.Color(LN.c).getHex(), new THREE.Color(LN.dk).getHex());
  }
  // Glowing slanted teardrop front LED headlights (+Z) & rear LED tail strips (-Z)
  GEO.carLightsF = metroLightsGeo(L, y0, top, 1);
  GEO.carLightsR = metroLightsGeo(L, y0, top, -1);

  // Open-top freight railcar geometries (IDs 7, 8, 9 — same DIM.CAR_L x DIM.TRAIN_W x DIM.ROOF footprint)
  const fTop = 3.28;
  GEO.freightShell = freightShellGeo(L, 0.56, fTop);
  GEO.freightUnder = {};
  for (const F of FREIGHT_STYLES) GEO.freightUnder[F.id] = freightDetailGeo(L, 0.56, fTop, F);
  GEO.freightCrates = freightCratesGeo(L, fTop);

  // Loading Ramp: textured chevron plank deck + heavy yellow/black riveted rails + braced trestle frame
  const ang = Math.atan2(DIM.ROOF, DIM.RAMP_L), hyp = Math.hypot(DIM.ROOF, DIM.RAMP_L);
  const deck = new THREE.BoxGeometry(2.26, 0.18, hyp);
  deck.rotateX(ang); deck.translate(0, DIM.ROOF / 2 - 0.05, -DIM.RAMP_L / 2);
  GEO.rampDeck = deck;
  GEO.ramp = merge([
    // Side hazard guard rails
    P.box(0.18, 0.42, hyp + 0.08, 0xffc81f, { x: -1.21, y: DIM.ROOF / 2 + 0.06, z: -DIM.RAMP_L / 2, rx: ang }),
    P.box(0.18, 0.42, hyp + 0.08, 0xffc81f, { x: 1.21, y: DIM.ROOF / 2 + 0.06, z: -DIM.RAMP_L / 2, rx: ang }),
    P.box(0.20, 0.10, hyp + 0.06, 0x262a36, { x: -1.21, y: DIM.ROOF / 2 + 0.25, z: -DIM.RAMP_L / 2, rx: ang }),
    P.box(0.20, 0.10, hyp + 0.06, 0x262a36, { x: 1.21, y: DIM.ROOF / 2 + 0.25, z: -DIM.RAMP_L / 2, rx: ang }),
    // Raised anti-slip grip cleats across ramp
    ...[0.16, 0.32, 0.48, 0.64, 0.80, 0.92].map((t) => P.box(2.26, 0.055, 0.18, 0x5c3a1d, { y: DIM.ROOF * t + 0.055, z: -DIM.RAMP_L * t, rx: ang })),
    // Steel ground entry wedge lip
    P.box(2.42, 0.08, 0.36, 0x3a404f, { y: 0.04, z: -0.10 }),
    // Sturdy timber/iron support posts & cross braces
    P.box(0.24, DIM.ROOF * 0.48, 0.24, 0x5c3c22, { x: -1.04, y: DIM.ROOF * 0.24, z: -DIM.RAMP_L * 0.5 }),
    P.box(0.24, DIM.ROOF * 0.48, 0.24, 0x5c3c22, { x: 1.04, y: DIM.ROOF * 0.24, z: -DIM.RAMP_L * 0.5 }),
    P.box(2.16, 0.16, 0.16, 0x454c5c, { y: DIM.ROOF * 0.24, z: -DIM.RAMP_L * 0.5 }),
    P.box(0.24, DIM.ROOF - 0.1, 0.24, 0x5c3c22, { x: -1.04, y: (DIM.ROOF - 0.1) / 2, z: -DIM.RAMP_L + 0.22 }),
    P.box(0.24, DIM.ROOF - 0.1, 0.24, 0x5c3c22, { x: 1.04, y: (DIM.ROOF - 0.1) / 2, z: -DIM.RAMP_L + 0.22 }),
    P.box(2.16, 0.18, 0.18, 0x454c5c, { y: DIM.ROOF * 0.52, z: -DIM.RAMP_L + 0.22 }),
    P.box(2.16, 0.18, 0.18, 0x454c5c, { y: 0.45, z: -DIM.RAMP_L + 0.22 })
  ]);

  // Low Barrier (striped sawhorse barricade + glowing amber beacons + flanking Riyadh cargo crates)
  const legs = [];
  for (const x of [-1.02, 1.02]) {
    for (const dz of [0.16, -0.16]) legs.push(P.cyl(0.06, 0.075, 1.06, 12, 0x3b404e, { x, y: 0.50, z: dz, rx: dz > 0 ? -0.22 : 0.22 }));
    legs.push(
      P.rbox(0.22, 0.12, 0.86, 0.04, 0x262a34, { x, y: 0.06 }),
      P.cyl(0.16, 0.18, 0.16, 20, 0x262a34, { x: x * 0.94, y: 1.12, rx: Math.PI / 2 }),
      P.tor(0.15, 0.025, 8, 20, TAU, 0xb8c2d0, { x: x * 0.94, y: 1.12, z: 0.08 })
    );
  }
  GEO.lowFrame = merge(legs);
  GEO.lowBeacons = merge([
    P.cyl(0.115, 0.115, 0.19, 18, 0xffffff, { x: -0.96, y: 1.12, rx: Math.PI / 2 }),
    P.cyl(0.115, 0.115, 0.19, 18, 0xffffff, { x: 0.96, y: 1.12, rx: Math.PI / 2 })
  ]);
  GEO.lowBoard = new THREE.BoxGeometry(2.45, 0.62, 0.16); GEO.lowBoard.translate(0, 0.72, 0);
  // Small wooden Riyadh cargo crates flanking the low barrier feet (within 2.45m width & 0.55m height)
  GEO.lowCrates = merge([
    xf(new THREE.BoxGeometry(0.46, 0.44, 0.46), { x: -0.96, y: 0.22, z: 0.02, ry: 0.14 }),
    xf(new THREE.BoxGeometry(0.42, 0.40, 0.42), { x: 0.98, y: 0.20, z: -0.02, ry: -0.18 })
  ]);
  GEO.crateBox = new THREE.BoxGeometry(1, 1, 1);

  // High Barrier (duck-under overhead Riyadh clearance gate)
  const hf = [];
  for (const x of [-1.22, 1.22]) {
    for (let k = 0; k < 6; k++) hf.push(P.cyl(0.115, 0.115, 0.50, 16, k % 2 ? 0xffffff : 0xf02b28, { x, y: 0.25 + 0.50 * k + 0.06 }));
    hf.push(
      P.cyl(0.32, 0.38, 0.18, 20, 0x353a46, { x, y: 0.09 }),
      P.cyl(0.14, 0.14, 0.10, 16, 0x262a34, { x, y: 3.12 }),
      P.cyl(0.22, 0.22, 0.05, 16, 0x262a34, { x, y: 3.46 }),
      // Diagonal top steel gusset braces
      P.box(0.10, 0.52, 0.10, 0x353a46, { x: x - Math.sign(x) * 0.22, y: 2.86, rz: Math.sign(x) * 0.72 })
    );
  }
  hf.push(
    P.box(2.38, 1.12, 0.08, 0x252a36, { y: 1.90, z: -0.04 }),
    P.box(0.10, 0.10, 0.28, 0x262a34, { x: -1.0, y: 1.90, z: -0.02 }),
    P.box(0.10, 0.10, 0.28, 0x262a34, { x: 1.0, y: 1.90, z: -0.02 })
  );
  GEO.highFrame = merge(hf);
  GEO.highLamps = merge([
    P.sph(0.18, 0xffffff, { x: -1.22, y: 3.28 }, 14, 12),
    P.sph(0.18, 0xffffff, { x: 1.22, y: 3.28 }, 14, 12)
  ]);
  GEO.highSign = new THREE.BoxGeometry(2.30, 1.06, 0.14); GEO.highSign.translate(0, 1.90, 0);
  GEO.highBar = new THREE.BoxGeometry(2.74, 0.38, 0.22); GEO.highBar.translate(0, 2.66, 0);

  // Gleaming chunky 3D gold coin (single merged BufferGeometry for InstancedMesh!)
  // Thick beveled rim + recessed faces + proud embossed 3D star silhouette on both faces
  const coinFace = new THREE.CylinderGeometry(0.45, 0.45, 0.14, 32, 1);
  const cuv = coinFace.attributes.uv, nSide = 33 * 2;
  for (let i = 0; i < nSide; i++) cuv.setXY(i, 0.02, 0.5);
  coinFace.rotateX(Math.PI / 2);
  const rim = new THREE.TorusGeometry(0.455, 0.068, 10, 32);
  const ruv = rim.attributes.uv; for (let i = 0; i < ruv.count; i++) ruv.setXY(i, 0.02, 0.5);
  const innerRimF = new THREE.TorusGeometry(0.35, 0.022, 6, 24); innerRimF.translate(0, 0, 0.068);
  const irfUV = innerRimF.attributes.uv; for (let i = 0; i < irfUV.count; i++) irfUV.setXY(i, 0.5, 0.12);
  const innerRimB = new THREE.TorusGeometry(0.35, 0.022, 6, 24); innerRimB.translate(0, 0, -0.068);
  const irbUV = innerRimB.attributes.uv; for (let i = 0; i < irbUV.count; i++) irbUV.setXY(i, 0.5, 0.12);
  GEO.coin = merge([coinFace, rim, innerRimF, innerRimB]);

  GEO.shadow = new THREE.PlaneGeometry(1, 1); GEO.shadow.rotateX(-Math.PI / 2);

  // Hoverboard shared deck & per-board trim geometries
  GEO.boardDeck = hoverboardDeckGeo(1.54, 0.58, 0.075);
  GEO.boardTrim = {};
  for (const B of HOVERBOARDS) GEO.boardTrim[B.id] = hoverboardTrimGeo(B.id);
  GEO.thrusterCore = merge([
    P.cyl(0.09, 0.07, 0.04, 14, 0xffffff, { y: -0.075, z: -0.40 }),
    P.cyl(0.09, 0.07, 0.04, 14, 0xffffff, { y: -0.075, z: 0.40 })
  ]);
}

/* ---------- Model factory functions ---------- */
function makeCar(lineId) {
  const g = new THREE.Group();
  // Open-top freight / cargo railcars (IDs 7, 8, 9)
  if (lineId >= FREIGHT_START && MAT.freight[lineId]) {
    g.add(new THREE.Mesh(GEO.freightShell, MAT.freight[lineId]));
    g.add(new THREE.Mesh(GEO.freightUnder[lineId], MAT.toon));
    if (lineId === FREIGHT_START + 1) g.add(new THREE.Mesh(GEO.freightCrates, MAT.crate));
    return g;
  }
  // Riyadh Metro trains (IDs 1..6, safe fallback to 1 if invalid)
  const id = MAT.train[lineId] ? lineId : 1;
  g.add(new THREE.Mesh(GEO.carBody, MAT.train[id]));
  g.add(new THREE.Mesh(GEO.carUnder[id], MAT.toon));
  g.add(new THREE.Mesh(GEO.carLightsF, MAT.headlight));
  g.add(new THREE.Mesh(GEO.carLightsR, MAT.taillight));
  return g;
}

function makeRamp() {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(GEO.rampDeck, MAT.rampDeck));
  g.add(new THREE.Mesh(GEO.ramp, MAT.toon));
  return g;
}

function makeCrate(w = 1.0, h = 1.0, d = 1.0) {
  const m = new THREE.Mesh(GEO.crateBox, MAT.crate);
  m.scale.set(w, h, d);
  m.position.y = h / 2;
  return m;
}

function makeBarrier(type) {
  const g = new THREE.Group();
  if (type === 'low') {
    g.add(new THREE.Mesh(GEO.lowFrame, MAT.toon));
    g.add(new THREE.Mesh(GEO.lowBeacons, MAT.beacon));
    g.add(new THREE.Mesh(GEO.lowBoard, MAT.lowBoard));
    g.add(new THREE.Mesh(GEO.lowCrates, MAT.crate));
  } else if (type === 'crate') {
    g.add(makeCrate(2.1, 1.0, 0.95));
  } else {
    g.add(new THREE.Mesh(GEO.highFrame, MAT.toon));
    g.add(new THREE.Mesh(GEO.highLamps, MAT.taillight));
    g.add(new THREE.Mesh(GEO.highSign, MAT.duck));
    g.add(new THREE.Mesh(GEO.highBar, MAT.stripeYK));
  }
  return g;
}

/* ---------- NEW Hoverboards ---------- */
function makeHoverboard(boardId = 'sadu') {
  const id = MAT.board[boardId] ? boardId : 'sadu';
  const g = new THREE.Group();
  g.add(new THREE.Mesh(GEO.boardDeck, MAT.board[id]));
  g.add(new THREE.Mesh(GEO.boardTrim[id], MAT.toon));

  // Glowing underside thruster cores + soft additive hover glow halos
  const coreCol = id === 'falcon' ? 0x52ff9a : id === 'metro' ? 0x67e8f9 : 0xffd25a;
  const glowMat = id === 'falcon' ? MAT.glowGreen : id === 'metro' ? MAT.glowCyan : MAT.glowAmber;
  const coreMat = new THREE.MeshBasicMaterial({ color: coreCol });
  g.add(new THREE.Mesh(GEO.thrusterCore, coreMat));

  const thrusters = [];
  for (const tz of [-0.40, 0.40]) {
    const sp = new THREE.Sprite(glowMat);
    sp.scale.set(0.68, 0.68, 1);
    sp.position.set(0, -0.14, tz);
    g.add(sp);
    thrusters.push(sp);
  }
  g.userData.boardId = id;
  g.userData.thrusters = thrusters;
  return g;
}

/* ---------- Upgraded glowing 3D power-ups ---------- */
const _PICKUP_TEX = {};
function x2BadgeTex() {
  if (!_PICKUP_TEX.x2) {
    _PICKUP_TEX.x2 = canvasTex(256, 256, (c) => {
      const gr = c.createRadialGradient(104, 92, 12, 128, 128, 124);
      gr.addColorStop(0, '#c678ff'); gr.addColorStop(0.55, '#8c3bd6'); gr.addColorStop(1, '#4f1b8c');
      c.fillStyle = gr; c.beginPath(); c.arc(128, 128, 120, 0, TAU); c.fill();
      c.lineWidth = 14; c.strokeStyle = '#ffdf42'; c.stroke();
      textBlock(c, '2X', 128, 134, `bold 118px ${EN_FONT}`, '#ffe359', 'center', '#261042', 16);
    }, false);
  }
  return _PICKUP_TEX.x2;
}

function makePickupMesh(type) {
  const g = new THREE.Group();
  const inner = new THREE.Group();
  g.add(inner);

  if (type === 'magnet') {
    const parts = [
      P.tor(0.42, 0.15, 10, 20, Math.PI, 0xf02b28, { rz: Math.PI }),
      P.rbox(0.30, 0.34, 0.30, 0.05, 0xf02b28, { x: -0.42, y: 0.14 }),
      P.rbox(0.30, 0.34, 0.30, 0.05, 0xf02b28, { x: 0.42, y: 0.14 }),
      P.rbox(0.32, 0.20, 0.32, 0.04, 0xeef3f8, { x: -0.42, y: 0.38 }),
      P.rbox(0.32, 0.20, 0.32, 0.04, 0xeef3f8, { x: 0.42, y: 0.38 }),
      P.box(0.33, 0.05, 0.33, 0x262b38, { x: -0.42, y: 0.27 }),
      P.box(0.33, 0.05, 0.33, 0x262b38, { x: 0.42, y: 0.27 })
    ];
    inner.add(new THREE.Mesh(merge(parts), MAT.toon));
    const arc = new THREE.Mesh(P.tor(0.38, 0.025, 6, 20, Math.PI * 0.85, 0x67e8f9, { y: 0.44, rz: 0.24 }), new THREE.MeshBasicMaterial({ color: 0x67e8f9 }));
    inner.add(arc);
  } else if (type === 'sneakers') {
    const parts = [
      // Chunky white sculpted sole + heel wedge
      P.rbox(0.44, 0.16, 0.90, 0.06, 0xffffff, { y: -0.18 }),
      P.box(0.46, 0.05, 0.92, 0xffd21f, { y: -0.24 }),
      // Saudi emerald high-top upper + toe box
      P.rbox(0.42, 0.36, 0.56, 0.07, 0x16a34a, { y: 0.06, z: 0.12 }),
      P.rbox(0.41, 0.24, 0.38, 0.07, 0x16a34a, { y: -0.02, z: -0.24 }),
      // White laces & golden collar + wing accents
      P.box(0.28, 0.04, 0.07, 0xffffff, { y: 0.16, z: -0.12 }),
      P.box(0.28, 0.04, 0.07, 0xffffff, { y: 0.22, z: -0.02 }),
      P.rbox(0.45, 0.09, 0.30, 0.03, 0xffd21f, { y: 0.24, z: 0.20 }),
      P.box(0.04, 0.16, 0.26, 0xffd21f, { x: -0.23, y: 0.12, z: 0.24, rx: 0.35 }),
      P.box(0.04, 0.16, 0.26, 0xffd21f, { x: 0.23, y: 0.12, z: 0.24, rx: 0.35 }),
      // Coiled chrome bounce springs underneath
      P.tor(0.16, 0.045, 8, 16, TAU, 0xd4dce6, { y: -0.34, rx: Math.PI / 2 }),
      P.tor(0.16, 0.045, 8, 16, TAU, 0xd4dce6, { y: -0.45, rx: Math.PI / 2 }),
      P.cyl(0.18, 0.18, 0.04, 14, 0x3b4252, { y: -0.52 })
    ];
    inner.add(new THREE.Mesh(merge(parts), MAT.toon));
  } else if (type === 'jetpack') {
    const parts = [
      P.cap(0.21, 1.06, 0xff8c14, { x: -0.23, y: 0.06 }, 14),
      P.cap(0.21, 1.06, 0xff8c14, { x: 0.23, y: 0.06 }, 14),
      P.cyl(0.225, 0.225, 0.10, 14, 0xffd21f, { x: -0.23, y: 0.24 }),
      P.cyl(0.225, 0.225, 0.10, 14, 0xffd21f, { x: 0.23, y: 0.24 }),
      P.cyl(0.225, 0.225, 0.10, 14, 0x262b38, { x: -0.23, y: -0.18 }),
      P.cyl(0.225, 0.225, 0.10, 14, 0x262b38, { x: 0.23, y: -0.18 }),
      P.cone(0.16, 0.26, 12, 0x454c5c, { x: -0.23, y: -0.52, rx: Math.PI }),
      P.cone(0.16, 0.26, 12, 0x454c5c, { x: 0.23, y: -0.52, rx: Math.PI }),
      P.rbox(0.56, 0.56, 0.16, 0.05, 0xc8d2e0, { y: 0.06, z: 0.14 }),
      P.cyl(0.10, 0.10, 0.05, 14, 0xffffff, { y: 0.14, z: 0.22, rx: Math.PI / 2 })
    ];
    inner.add(new THREE.Mesh(merge(parts), MAT.toon));
    const flames = merge([
      P.cone(0.11, 0.30, 10, 0xffffff, { x: -0.23, y: -0.74, rx: Math.PI }),
      P.cone(0.11, 0.30, 10, 0xffffff, { x: 0.23, y: -0.74, rx: Math.PI })
    ]);
    inner.add(new THREE.Mesh(flames, new THREE.MeshBasicMaterial({ color: 0x7dd3fc })));
  } else if (type === 'board') {
    const mini = makeHoverboard('sadu');
    mini.scale.setScalar(0.65);
    mini.rotation.set(0.35, 0.4, 0.25);
    inner.add(mini);
  } else {
    // Sculpted 3D gleaming 2X star medallion (rotates in 3D!)
    const disc = new THREE.CylinderGeometry(0.54, 0.54, 0.16, 28, 1);
    disc.rotateX(Math.PI / 2);
    const matX2 = new THREE.MeshToonMaterial({ map: x2BadgeTex(), gradientMap: TOON_GRAD, emissive: 0x3b126e, emissiveIntensity: 0.45 });
    inner.add(new THREE.Mesh(disc, matX2));
    inner.add(new THREE.Mesh(merge([
      P.tor(0.55, 0.075, 10, 28, TAU, 0xffd21f),
      P.cone(0.12, 0.22, 4, 0xffdf42, { y: 0.68, ry: Math.PI / 4 })
    ]), MAT.toon));
  }

  const halo = new THREE.Sprite(type === 'jetpack' ? MAT.glowCyan : MAT.glow);
  halo.scale.set(2.7, 2.7, 1);
  halo.position.z = 0.25;
  g.add(halo);
  g.userData.inner = inner;
  return g;
}
