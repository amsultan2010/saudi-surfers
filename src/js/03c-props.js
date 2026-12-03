/* ---------- tight Riyadh Metro rail corridor: tracks, catenary, signals, street life, close-up Najdi/modern buildings ---------- */
const SEG = 60, NSEG = 15;
const PX = 4.4, MX = 4.8, RX = 8.6, SX = 8.6; // track edge, curb edge, sidewalk edge, building front line
function planeXZ(w, l, cx, cy, cz, uRep, vRep) {
  const g = new THREE.PlaneGeometry(w, l); g.rotateX(-Math.PI / 2);
  const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * uRep, uv.getY(i) * vRep);
  g.translate(cx, cy, cz); return g;
}
function uvConst(g, u, v) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, u, v); return g; }

/* date palm: ringed trunk with frond-base stubs, pinnate fronds (rachis + leaflets), hanging date bunches */
function palmTrunk(x, z, h, y0, lean = 0) {
  const pts = [], n = 26;
  for (let i = 0; i <= n; i++) { const t = i / n; pts.push(new THREE.Vector2((0.26 - t * 0.07) * (i % 2 ? 0.94 : 1.1) + (t < 0.06 ? 0.1 * (1 - t / 0.06) : 0), t * h)); }
  const g = new THREE.LatheGeometry(pts, 10);
  xf(g, { rz: lean }); xf(g, { x, y: y0, z });
  const top = new THREE.Vector3(x - Math.sin(lean) * h, y0 + Math.cos(lean) * h, z);
  const parts = [tint(g, 0x865936), P.sph(0.3, 0x704c2d, { x: top.x, y: top.y, z: top.z }, 12, 10)];
  for (let i = 0; i < 10; i++) {
    const a = i * 0.63 + h, yy = top.y - 0.3 - (i % 3) * 0.16;
    parts.push(P.cone(0.08, 0.38, 6, 0x7a5230, { x: top.x + Math.cos(a) * 0.23, y: yy, z: top.z + Math.sin(a) * 0.23, rx: Math.sin(a) * 2.4, rz: -Math.cos(a) * 2.4 }));
  }
  return { parts, top };
}
const _pc = [new THREE.Color(0x228b3b), new THREE.Color(0x52c75a), new THREE.Color(0x36a547), new THREE.Color(0x7ee068)];
function frondGeo(len, wid, droop, seed) {
  const pos = [], col = [];
  const P3 = (t) => new THREE.Vector3(0, -droop * t * t * len, t * len);
  const push = (a, b, c, ca, cb, cc) => { pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z); col.push(ca.r, ca.g, ca.b, cb.r, cb.g, cb.b, cc.r, cc.g, cc.b); };
  const NS = 14;
  for (let i = 0; i < NS; i++) {
    const t0 = i / NS, t1 = (i + 1) / NS, w0 = 0.032 * (1 - t0), w1 = 0.032 * (1 - t1);
    const a = P3(t0), b = P3(t1);
    push(new THREE.Vector3(-w0, a.y + 0.01, a.z), new THREE.Vector3(w0, a.y + 0.01, a.z), new THREE.Vector3(w1, b.y + 0.01, b.z), _pc[0], _pc[0], _pc[0]);
    push(new THREE.Vector3(-w0, a.y + 0.01, a.z), new THREE.Vector3(w1, b.y + 0.01, b.z), new THREE.Vector3(-w1, b.y + 0.01, b.z), _pc[0], _pc[0], _pc[0]);
  }
  const NL = 16;
  for (let i = 1; i < NL; i++) {
    const t = i / NL, base = P3(t), L = wid * Math.sin(Math.PI * Math.min(1, t * 1.1)) * (1 - t * 0.3) + 0.1;
    const tip = (i + seed) % 2 ? _pc[3] : _pc[1];
    for (const sd of [-1, 1]) {
      const dir = new THREE.Vector3(sd * 0.85, 0.32, 0.45).normalize();
      const end = base.clone().addScaledVector(dir, L); end.y -= L * 0.25 * t;
      const side = new THREE.Vector3(0, 0, 0.05);
      push(base.clone().sub(side), base.clone().add(side), end, _pc[2], _pc[2], tip);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2));
  g.computeVertexNormals();
  return g;
}
function palmCrown(top, s = 1, seed = 0) {
  const parts = [], n = 14;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + seed;
    const ring = i % 3;
    const fr = frondGeo(2.85 * s * (ring === 0 ? 0.8 : 1), 0.88 * s, ring === 0 ? 0.08 : ring === 1 ? 0.24 : 0.4, i);
    xf(fr, { rx: ring === 0 ? -0.9 : ring === 1 ? -0.35 : 0.05 });
    xf(fr, { ry: a });
    xf(fr, { x: top.x, y: top.y + 0.05, z: top.z });
    parts.push(fr);
  }
  return parts;
}
function dateBunches(top, seed) {
  const parts = [];
  for (let b = 0; b < 3; b++) {
    const a = b * 2.1 + seed, cx = top.x + Math.cos(a) * 0.38, cz = top.z + Math.sin(a) * 0.38;
    parts.push(P.cyl(0.02, 0.03, 0.55, 6, 0xdfa635, { x: cx, y: top.y - 0.32, z: cz, rz: Math.cos(a) * 0.5, rx: -Math.sin(a) * 0.5 }));
    for (let k = 0; k < 8; k++) parts.push(P.sph(0.072, k % 3 ? 0xf29c1c : 0xc96814, { x: cx + Math.cos(k * 2.4) * 0.11, y: top.y - 0.5 - (k % 4) * 0.07, z: cz + Math.sin(k * 2.4) * 0.11, sy: 1.35 }, 5, 3));
  }
  return parts;
}
function palm(x, z, h, y0, lean, seed, solid, leaves, s = 1) {
  const t = palmTrunk(x, z, h, y0, lean);
  solid.push(...t.parts, ...dateBunches(t.top, seed)); leaves.push(...palmCrown(t.top, s, seed));
}
function bougainvillea(x, z, y0, r) {
  const p = [];
  for (let i = 0; i < 5; i++) { const a = i * 1.26; p.push(P.sph(r * (0.6 + (i % 2) * 0.2), i % 2 ? 0x389c3b : 0x268230, { x: x + Math.cos(a) * r * 0.48, y: y0 + r * 0.52, z: z + Math.sin(a) * r * 0.48, sy: 0.8 }, 8, 6)); }
  for (let i = 0; i < 12; i++) { const a = i * 2.39, rr = r * (0.68 + (i % 4) * 0.1); p.push(P.sph(r * 0.18, i % 3 ? 0xe8268c : 0xff6ec0, { x: x + Math.cos(a) * rr, y: y0 + r * (0.48 + (i % 5) * 0.12), z: z + Math.sin(a) * rr }, 5, 4)); }
  return p;
}
function shrub(x, z, y0, r, col) { return [P.sph(r, col, { x, y: y0 + r * 0.6, z, sy: 0.75 }, 10, 8), P.sph(r * 0.7, col === 0x3f9a3a ? 0x58b84a : 0x3f9a3a, { x: x + r * 0.5, y: y0 + r * 0.5, z: z + r * 0.3, sy: 0.75 }, 8, 6)]; }

/* ---------- trackside & sidewalk street-life props ---------- */
function bougainvilleaPlanter(x, z, y0, solid) {
  solid.push(
    P.box(1.18, 0.56, 1.56, 0xe8d3b2, { x, y: y0 + 0.28, z }),
    P.box(1.28, 0.12, 1.66, 0xd4ae7b, { x, y: y0 + 0.56, z }),
    P.box(1.02, 0.08, 1.4, 0x6b472b, { x, y: y0 + 0.57, z })
  );
  solid.push(...bougainvillea(x, z, y0 + 0.54, 0.56));
}
function drainGrate(x, z, solid) {
  solid.push(
    P.box(0.52, 0.04, 1.16, 0x2c323c, { x, y: 0.03, z }),
    P.box(0.38, 0.05, 1.0, 0x181c22, { x, y: 0.035, z })
  );
  for (let k = -2; k <= 2; k++) solid.push(P.box(0.38, 0.055, 0.07, 0x687280, { x, y: 0.04, z: z + k * 0.2 }));
}
function electricBox(x, z, y0, side, solid, glow) {
  const f = -side;
  solid.push(
    P.box(0.84, 0.16, 1.12, 0x9aa0a8, { x, y: y0 + 0.08, z }),
    P.box(0.72, 1.32, 0.96, 0xbec5cf, { x, y: y0 + 0.82, z }),
    P.box(0.8, 0.12, 1.04, 0x87909e, { x, y: y0 + 1.52, z, rz: f * 0.08 }),
    P.box(0.05, 0.26, 0.26, 0xffcc1a, { x: x + f * 0.37, y: y0 + 1.14, z: z + 0.18 }),
    P.box(0.06, 0.1, 0.1, 0x1e222b, { x: x + f * 0.38, y: y0 + 1.14, z: z + 0.18 }),
    P.cyl(0.04, 0.04, 0.95, 8, 0x5c6470, { x: x - f * 0.22, y: y0 + 0.55, z: z - 0.54 })
  );
  for (let k = 0; k < 4; k++) solid.push(P.box(0.04, 0.05, 0.58, 0x626b78, { x: x + f * 0.37, y: y0 + 0.42 + k * 0.12, z }));
  glow.push(
    P.sph(0.045, 0x22f06a, { x: x + f * 0.38, y: y0 + 1.28, z: z - 0.2 }, 6, 5),
    P.sph(0.04, 0xffaa1a, { x: x + f * 0.38, y: y0 + 1.12, z: z - 0.2 }, 6, 5)
  );
}
function railSignal(x, z, y0, aspect, solid, glow) {
  // Subway Surfers style glowing red/green railway traffic signal facing oncoming runner (+z)
  solid.push(
    P.box(0.46, 0.32, 0.46, 0x9aa2ad, { x, y: y0 + 0.16, z }),
    P.cyl(0.085, 0.11, 0.35, 10, 0x3b414d, { x, y: y0 + 0.48, z })
  );
  for (let k = 0; k < 7; k++) {
    solid.push(P.cyl(0.075, 0.075, 0.52, 10, k % 2 ? 0xf2f4f7 : 0x222630, { x, y: y0 + 0.85 + k * 0.52, z }));
  }
  const hy = y0 + 4.35;
  // backing plate + dark signal housing + open top-hood visors (never enclosing the lenses)
  solid.push(
    P.box(0.6, 1.34, 0.06, 0xf2f5f8, { x, y: hy, z: z - 0.16 }),
    P.box(0.48, 1.2, 0.34, 0x1d212a, { x, y: hy, z }),
    P.box(0.16, 0.08, 0.36, 0x3a404d, { x, y: hy + 0.64, z })
  );
  for (const dy of [0.28, -0.28]) {
    // open curved hood above each lens + dark bezel ring around the socket
    solid.push(
      P.box(0.38, 0.055, 0.28, 0x14171f, { x, y: hy + dy + 0.18, z: z + 0.24, rx: 0.16 }),
      P.box(0.05, 0.16, 0.22, 0x14171f, { x: x - 0.18, y: hy + dy + 0.1, z: z + 0.22 }),
      P.box(0.05, 0.16, 0.22, 0x14171f, { x: x + 0.18, y: hy + dy + 0.1, z: z + 0.22 }),
      P.tor(0.165, 0.028, 6, 16, TAU, 0x2c313d, { x, y: hy + dy, z: z + 0.18 })
    );
  }
  // bright glowing red (top) & emerald green (bottom) lenses proud in front (+z) + rear repeaters (-z)
  const rCol = aspect === 0 ? 0xff2222 : 0xff3b2f;
  const gCol = aspect === 0 ? 0x18ff6a : 0x22ff78;
  glow.push(
    P.sph(0.155, rCol, { x, y: hy + 0.28, z: z + 0.23, sz: 0.65 }, 12, 10),
    P.sph(0.06, 0xffd0c8, { x: x - 0.04, y: hy + 0.32, z: z + 0.32, sz: 0.5 }, 8, 6),
    P.sph(0.155, gCol, { x, y: hy - 0.28, z: z + 0.23, sz: 0.65 }, 12, 10),
    P.sph(0.06, 0xd4ffe6, { x: x - 0.04, y: hy - 0.24, z: z + 0.32, sz: 0.5 }, 8, 6),
    P.sph(0.1, rCol, { x, y: hy + 0.28, z: z - 0.22, sz: 0.6 }, 8, 6),
    P.sph(0.1, gCol, { x, y: hy - 0.28, z: z - 0.22, sz: 0.6 }, 8, 6)
  );
}
function heritageLamp(x, z, y0, side, solid, glow) {
  const f = -side;
  const iron = 0x262e3a, gold = 0xdba33a;
  solid.push(
    P.cyl(0.18, 0.26, 0.55, 10, iron, { x, y: y0 + 0.28, z }),
    P.cyl(0.07, 0.1, 4.7, 10, iron, { x, y: y0 + 2.85, z }),
    P.cyl(0.12, 0.12, 0.14, 10, gold, { x, y: y0 + 1.15, z }),
    P.cyl(0.11, 0.11, 0.12, 10, gold, { x, y: y0 + 5.15, z }),
    // curved decorative arm reaching slightly toward sidewalk/track
    P.box(0.85, 0.08, 0.08, iron, { x: x + f * 0.4, y: y0 + 5.2, z, rz: f * 0.14 }),
    P.tor(0.28, 0.03, 6, 12, Math.PI, gold, { x: x + f * 0.24, y: y0 + 4.92, z, rz: f > 0 ? 0 : Math.PI }),
    // lantern cap & base
    P.cone(0.24, 0.26, 6, iron, { x: x + f * 0.78, y: y0 + 5.18, z }),
    P.cyl(0.14, 0.1, 0.1, 6, iron, { x: x + f * 0.78, y: y0 + 4.64, z })
  );
  glow.push(P.cyl(0.15, 0.12, 0.36, 6, 0xfff0a6, { x: x + f * 0.78, y: y0 + 4.88, z }));
}
function catenaryPortal(z, solid, glow) {
  const steel = 0x3b4454, steelLt = 0x5c677a, gold = 0xd6a042, yBeam = 8.15, yTop = 8.82;
  for (const s of [-1, 1]) {
    const px = s * 5.05;
    solid.push(
      P.box(0.54, 0.72, 0.54, 0xc9beac, { x: px, y: 0.72, z }),
      P.box(0.22, 8.2, 0.24, steel, { x: px, y: 5.1, z }),
      P.box(0.3, 0.14, 0.3, gold, { x: px, y: 1.5, z }),
      P.box(0.3, 0.14, 0.3, gold, { x: px, y: yBeam - 0.18, z }),
      P.cone(0.18, 0.32, 4, gold, { x: px, y: 9.35, z, ry: Math.PI / 4 }),
      // diagonal corner knee brace (clear of trains)
      P.box(0.1, 1.35, 0.1, steelLt, { x: px - s * 0.42, y: yBeam - 0.48, z, rz: s * 0.78 })
    );
  }
  // overhead twin lattice truss beams spanning x = -5.15..+5.15
  solid.push(
    P.box(10.4, 0.16, 0.18, steel, { x: 0, y: yBeam, z }),
    P.box(10.4, 0.18, 0.2, steelLt, { x: 0, y: yTop, z })
  );
  for (let i = -3; i <= 3; i++) {
    const x = i * 1.45;
    solid.push(
      P.box(0.08, yTop - yBeam, 0.08, steelLt, { x, y: (yBeam + yTop) / 2, z }),
      P.box(0.07, 0.92, 0.07, steel, { x: x + 0.72, y: (yBeam + yTop) / 2, z, rz: i % 2 ? 0.95 : -0.95 })
    );
  }
  // ceramic insulators + contact-wire hangers over each playable lane
  for (const lx of [-2.6, 0, 2.6]) {
    solid.push(
      P.cyl(0.06, 0.06, 0.44, 8, 0xd8e0e8, { x: lx, y: yBeam - 0.24, z }),
      P.box(0.24, 0.06, 0.1, steel, { x: lx, y: 7.74, z })
    );
  }
  // small warm beacon on outer truss corners
  for (const s of [-1, 1]) glow.push(P.sph(0.06, 0xffe49c, { x: s * 4.85, y: yBeam - 0.16, z: z + 0.14 }, 6, 4));
}
function cafeSet(x, z, y0, seed, solid) {
  const cols = [0x0b9a68, 0xe04235, 0x1d78c8, 0xe88a1a];
  const col = cols[seed % cols.length];
  // round marble table + pedestal + brass dallah pot
  solid.push(
    P.cyl(0.28, 0.34, 0.06, 10, 0x2e343d, { x, y: y0 + 0.03, z }),
    P.cyl(0.05, 0.06, 0.74, 8, 0x2e343d, { x, y: y0 + 0.4, z }),
    P.cyl(0.52, 0.52, 0.06, 12, 0xf7efe0, { x, y: y0 + 0.78, z }),
    P.cyl(0.05, 0.08, 0.22, 8, 0xe2a82e, { x: x + 0.12, y: y0 + 0.92, z: z + 0.05 })
  );
  // two bistro chairs
  for (const dz of [-0.66, 0.66]) {
    solid.push(
      P.box(0.42, 0.06, 0.42, 0x8f562e, { x, y: y0 + 0.46, z: z + dz }),
      P.box(0.42, 0.46, 0.06, 0x8f562e, { x, y: y0 + 0.72, z: z + dz + Math.sign(dz) * 0.18 }),
      P.cyl(0.04, 0.04, 0.46, 6, 0x2e343d, { x: x - 0.15, y: y0 + 0.23, z: z + dz - 0.14 }),
      P.cyl(0.04, 0.04, 0.46, 6, 0x2e343d, { x: x + 0.15, y: y0 + 0.23, z: z + dz + 0.14 })
    );
  }
  // striped café umbrella
  solid.push(P.cyl(0.04, 0.04, 2.35, 8, 0xb88246, { x, y: y0 + 1.2, z }));
  const segs = 8;
  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * TAU;
    solid.push(P.cone(0.58, 0.5, 3, i % 2 ? 0xfff8eb : col, { x: x + Math.cos(a) * 0.56, y: y0 + 2.32, z: z + Math.sin(a) * 0.56, ry: -a, rx: 0.28 }));
  }
  solid.push(P.cone(1.18, 0.46, 8, col, { x, y: y0 + 2.48, z }));
}
function qahwaCart(x, z, y0, side, solid, glow) {
  const f = -side;
  const wood = 0x9b5a2e, darkW = 0x69391b, gold = 0xebb02e;
  // wheeled wooden cart body
  solid.push(
    P.box(1.15, 0.88, 2.0, wood, { x, y: y0 + 0.72, z }),
    P.box(1.26, 0.1, 2.12, 0xf2e4cc, { x, y: y0 + 1.18, z }),
    P.box(1.18, 0.14, 2.02, 0xc8262e, { x, y: y0 + 0.94, z }),
    // spoked wooden wheels
    P.tor(0.32, 0.05, 6, 14, TAU, darkW, { x: x + f * 0.62, y: y0 + 0.34, z: z - 0.58, ry: Math.PI / 2 }),
    P.tor(0.32, 0.05, 6, 14, TAU, darkW, { x: x + f * 0.62, y: y0 + 0.34, z: z + 0.58, ry: Math.PI / 2 }),
    // golden dallah + tea samovar on counter
    P.cyl(0.08, 0.13, 0.38, 10, gold, { x: x + f * 0.15, y: y0 + 1.42, z: z - 0.35 }),
    P.cone(0.09, 0.16, 10, gold, { x: x + f * 0.15, y: y0 + 1.68, z: z - 0.35 }),
    P.cyl(0.14, 0.16, 0.46, 10, 0xd4d9e0, { x: x + f * 0.1, y: y0 + 1.46, z: z + 0.35 }),
    // 4 canopy posts + striped Najdi roof
    ...[-0.92, 0.92].flatMap((dz) => [-0.52, 0.52].map((dx) => P.cyl(0.03, 0.03, 1.35, 6, gold, { x: x + dx, y: y0 + 1.85, z: z + dz })))
  );
  for (let i = 0; i < 6; i++) {
    solid.push(P.box(1.48, 0.12, 0.38, i % 2 ? 0xfff6e5 : 0xd42c2c, { x, y: y0 + 2.55, z: z - 0.95 + i * 0.38, rz: f * 0.12 }));
  }
  glow.push(P.sph(0.1, 0xffe896, { x: x + f * 0.45, y: y0 + 2.34, z }, 8, 6));
}
function dateCrates(x, z, y0, seed, solid) {
  const crate = (cx, cy, cz, ry, fillCol) => {
    solid.push(
      P.box(0.76, 0.46, 0.62, 0xb87b42, { x: cx, y: cy + 0.23, z: cz, ry }),
      P.box(0.8, 0.07, 0.66, 0x8f582a, { x: cx, y: cy + 0.44, z: cz, ry }),
      P.box(0.8, 0.07, 0.66, 0x8f582a, { x: cx, y: cy + 0.06, z: cz, ry }),
      P.sph(0.28, fillCol, { x: cx, y: cy + 0.44, z: cz, sy: 0.45, sz: 0.85, ry }, 8, 5)
    );
  };
  crate(x, y0, z - 0.35, 0.08, 0x6b3214);
  crate(x + 0.06, y0, z + 0.36, -0.14, 0x8a4518);
  crate(x - 0.04, y0 + 0.46, z, 0.22, seed % 2 ? 0xe59c1e : 0xc4312b);
  // woven spice sack
  solid.push(
    P.cyl(0.24, 0.3, 0.56, 10, 0xd8be94, { x: x - 0.15, y: y0 + 0.28, z: z + 0.96 }),
    P.sph(0.22, seed % 2 ? 0xf0b21a : 0xd63628, { x: x - 0.15, y: y0 + 0.56, z: z + 0.96, sy: 0.55 }, 8, 5)
  );
}
function bicycle(x, z, y0, side, col, solid) {
  // stylized sidewalk bicycle inspired by Subway Surfers Screenshot 1
  const lean = side * 0.18;
  const wheel = (dz) => [
    P.tor(0.32, 0.04, 6, 14, TAU, 0x22252e, { x, y: y0 + 0.34, z: z + dz, ry: Math.PI / 2, rx: lean }),
    P.cyl(0.05, 0.05, 0.1, 8, 0xc8cfd8, { x, y: y0 + 0.34, z: z + dz, rz: Math.PI / 2 })
  ];
  solid.push(
    ...wheel(-0.56), ...wheel(0.56),
    P.box(0.05, 0.06, 0.96, col, { x, y: y0 + 0.68, z, rx: -0.08 }),
    P.box(0.05, 0.58, 0.06, col, { x, y: y0 + 0.58, z: z - 0.22, rx: 0.28 }),
    P.box(0.05, 0.64, 0.06, col, { x, y: y0 + 0.62, z: z + 0.46, rx: -0.26 }),
    P.box(0.46, 0.05, 0.05, 0x2a2f38, { x, y: y0 + 0.94, z: z + 0.38 }),
    P.box(0.14, 0.06, 0.24, 0x6b3e22, { x, y: y0 + 0.88, z: z - 0.28 })
  );
}
function palmPit(x, z, y0, solid) {
  solid.push(
    P.cyl(0.88, 0.94, 0.18, 8, 0xd8c6a8, { x, y: y0 + 0.09, z }),
    P.cyl(0.72, 0.72, 0.14, 8, 0x735234, { x, y: y0 + 0.12, z })
  );
}

function buildSegmentGeos() {
  // 3 playable tracks centered at x = -2.6, 0, +2.6 (matching DIM.LANE = 2.6)
  GEO.segTrack = planeXZ(8.8, SEG, 0, 0.02, -SEG / 2, 1, SEG / 10);
  // paved Riyadh sidewalk & building courtyard apron flanking both sides tightly
  const sw = 18.0;
  GEO.segWalk = merge([
    planeXZ(sw, SEG, PX + 0.15 + sw / 2, 0.36, -SEG / 2, sw / 4, SEG / 4),
    planeXZ(sw, SEG, -PX - 0.15 - sw / 2, 0.36, -SEG / 2, sw / 4, SEG / 4)
  ]);
  // kept defined for backward compatibility
  GEO.segRoad = planeXZ(0.1, 0.1, 0, -2, 0, 1, 1);
  GEO.segMedian = planeXZ(0.1, 0.1, 0, -2, 0, 1, 1);

  const mk = (variant) => {
    const solid = [], leaves = [], glow = [];
    // 3D raised twin steel rails & timber sleepers on all 3 tracks
    for (const lx of [-2.6, 0, 2.6]) {
      for (const r of [-0.72, 0.72]) {
        solid.push(
          P.box(0.12, 0.16, SEG, 0x56606e, { x: lx + r, y: 0.1, z: -SEG / 2 }),
          P.box(0.15, 0.055, SEG, 0xeef4fa, { x: lx + r, y: 0.2, z: -SEG / 2 })
        );
      }
      for (let k = 0; k < 30; k++) {
        const sz = -(k + 0.5) * 2.0;
        solid.push(P.box(2.18, 0.08, 0.24, k % 2 ? 0x6f4328 : 0x7c4c2f, { x: lx, y: 0.045, z: sz }));
      }
      // continuous overhead catenary contact wire + messenger wire
      solid.push(
        P.box(0.045, 0.045, SEG, 0x222834, { x: lx, y: 7.72, z: -SEG / 2 }),
        P.box(0.035, 0.035, SEG, 0x36404f, { x: lx, y: 8.35, z: -SEG / 2 })
      );
      for (const dz of [-30, -59.5]) solid.push(P.box(0.028, 0.63, 0.028, 0x3b4454, { x: lx, y: 8.03, z: dz }));
    }

    // overhead steel & Najdi catenary portals spanning all 3 tracks (clear of train roof + runner jump!)
    catenaryPortal(-15, solid, glow);
    catenaryPortal(-45, solid, glow);

    for (const s of [-1, 1]) {
      // tight concrete platform edges / curbs with tactile safety coping & undercut shadow lip
      solid.push(
        P.box(0.32, 0.36, SEG, 0xe4dac7, { x: s * (PX + 0.16), y: 0.18, z: -SEG / 2 }),
        P.box(0.16, 0.07, SEG, 0xffc824, { x: s * (PX + 0.06), y: 0.36, z: -SEG / 2 }),
        P.box(0.12, 0.12, SEG, 0x8d8272, { x: s * (PX + 0.02), y: 0.06, z: -SEG / 2 })
      );
      // drainage grates along the trackside gutter
      for (const gz of [-8, -24, -40, -56]) drainGrate(s * 4.15, gz, solid);

      // trackside electrical / signaling relay cabinet
      if ((s < 0 && variant !== 2) || (s > 0 && variant !== 0)) {
        electricBox(s * 5.05, variant === 1 ? -22 : -52, 0.36, s, solid, glow);
      }

      // glowing red/green railway traffic signal posts right beside tracks (Screenshot 1!)
      const sigSide = variant % 2 === 0 ? 1 : -1;
      if (s === sigSide) railSignal(s * 4.68, variant === 2 ? -36 : -26, 0.36, variant % 2, solid, glow);
      if (variant === 1 && s === -sigSide) railSignal(s * 4.68, -54, 0.36, 1, solid, glow);

      // ornate Riyadh heritage streetlamps lining both sidewalks
      heritageLamp(s * 5.55, -7, 0.36, s, solid, glow);
      heritageLamp(s * 5.55, -37, 0.36, s, solid, glow);

      // lush date palms in stone tree pits (positioned nicely along the promenade)
      const pz = s > 0 ? (variant === 0 ? -28 : variant === 1 ? -19 : -32) : (variant === 0 ? -52 : variant === 1 ? -48 : -20);
      palmPit(s * 6.45, pz, 0.36, solid);
      palm(s * 6.45, pz, 5.6 + ((variant * 3 + (s > 0 ? 1 : 0)) % 3) * 0.55, 0.44, -s * 0.05, variant * 1.9 + s, solid, leaves, 0.88);

      // bougainvillea planters
      bougainvilleaPlanter(s * 5.8, variant === 1 ? -11 : -42, 0.36, solid);

      // rich Riyadh sidewalk street life: café tables/umbrellas, tea/qahwa carts, date crates, bicycles
      if (variant === 0) {
        cafeSet(s * 7.05, s > 0 ? -12 : -33, 0.36, s > 0 ? 0 : 1, solid);
        dateCrates(s * 7.75, s > 0 ? -49 : -18, 0.36, s > 0 ? 1 : 2, solid);
        bicycle(s * 6.3, s > 0 ? -40 : -9, 0.36, s, s > 0 ? 0xe0322b : 0x169e8c, solid);
      } else if (variant === 1) {
        if (s > 0) qahwaCart(s * 6.95, -33, 0.36, s, solid, glow);
        else cafeSet(s * 7.05, -24, 0.36, 2, solid);
        dateCrates(s * 7.75, -5, 0.36, 3, solid);
        bicycle(s * 6.25, -43, 0.36, s, 0xf2a616, solid);
      } else {
        if (s < 0) qahwaCart(s * 6.95, -49, 0.36, s, solid, glow);
        else cafeSet(s * 7.05, -48, 0.36, 3, solid);
        bougainvilleaPlanter(s * 5.8, -19, 0.36, solid);
        dateCrates(s * 7.75, -27, 0.36, 0, solid);
        bicycle(s * 6.3, -11, 0.36, s, 0x267ce0, solid);
      }
    }
    return { solid: merge(solid), leaves: merge(leaves), glow: merge(glow) };
  };
  const v0 = mk(0), v1 = mk(1), v2 = mk(2);
  GEO.segVC = [v0.solid, v1.solid, v2.solid];
  GEO.segLeaves = [v0.leaves, v1.leaves, v2.leaves];
  GEO.segGlow = [v0.glow, v1.glow, v2.glow];
  GEO.viaduct = planeXZ(0.1, 0.1, 0, -2, 0, 1, 1);
}
function buildEnvMaterials() {
  MAT.track = new THREE.MeshToonMaterial({ map: TEX.track, gradientMap: TOON_GRAD });
  MAT.road = new THREE.MeshToonMaterial({ map: TEX.asphalt, gradientMap: TOON_GRAD });
  MAT.median = new THREE.MeshToonMaterial({ map: TEX.median, gradientMap: TOON_GRAD });
  MAT.paver = new THREE.MeshToonMaterial({ map: TEX.paver, gradientMap: TOON_GRAD });
  TEX.sand.repeat.set(160, 160);
  MAT.sand = new THREE.MeshToonMaterial({ map: TEX.sand, gradientMap: TOON_GRAD });
  MAT.leaves = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: TOON_GRAD, side: THREE.DoubleSide });
  MAT.emissiveVC = new THREE.MeshBasicMaterial({ vertexColors: true });
  MAT.darkTrim = new THREE.MeshToonMaterial({ color: 0x262c36, gradientMap: TOON_GRAD });
  MAT.facade = {};
  for (const k of ['fGlassBlue', 'fGlassTeal', 'fGlassDark', 'fGlassBronze', 'fGlassSilver', 'fGlassSky']) MAT.facade[k] = new THREE.MeshLambertMaterial({ map: TEX[k] });
  MAT.roof = new THREE.MeshLambertMaterial({ color: 0xf2d2a6 });
  MAT.towerVC = new THREE.MeshLambertMaterial({ vertexColors: true });
}

/* ---------- close-up Riyadh corridor buildings (front facade at local x = -w/2) ---------- */
function bladeSignTex(ar, en, bg) {
  return canvasTex(256, 128, (g, W, H) => {
    g.fillStyle = bg; roundRect(g, 4, 4, W - 8, H - 8, 16); g.fill();
    g.strokeStyle = '#fff5d6'; g.lineWidth = 6; roundRect(g, 10, 10, W - 20, H - 20, 12); g.stroke();
    textBlock(g, ar, W * 0.5, H * 0.38, `46px ${AR_FONT}`, '#ffffff');
    textBlock(g, en.toUpperCase(), W * 0.5, H * 0.76, `24px ${EN_FONT}`, '#ffe066');
  }, false);
}
function makeStreetBuilding(design) {
  const { w, h, d, pal, shop, style, seed = 0 } = design;
  const g = new THREE.Group();
  const tex = facadeTexture(d, h, pal, shop, style);
  const mat = new THREE.MeshToonMaterial({ map: tex, gradientMap: TOON_GRAD, vertexColors: true });
  const box = new THREE.BoxGeometry(w, h, d);
  const ART = (u1) => [0, u1, 0.125, 1], PATCH = [0.05, 0.3, 0.02, 0.1];
  remapUV(box, [ART(1), ART(1), PATCH, PATCH, ART(Math.min(1, w / d)), ART(Math.min(1, w / d))]);
  box.translate(0, h / 2, 0);
  g.add(new THREE.Mesh(tint(box, 0xffffff), mat));

  const det = [], glow = [];
  const fx = -w / 2; // track-facing facade
  const wallHex = new THREE.Color(pal.wall).getHex();
  const trimHex = new THREE.Color(pal.trim).getHex();
  const darkHex = new THREE.Color(pal.dark).getHex();
  const wood = 0x6e3f20, woodLt = 0x9b5c30, iron = 0x262c36;

  // plinth base & exterior stone entrance steps (like Screenshot 1)
  det.push(P.box(0.28, 0.55, d + 0.16, trimHex, { x: fx - 0.1, y: 0.28 }));
  const stepZ = seed % 2 ? d * 0.18 : -d * 0.18;
  for (let k = 0; k < 3; k++) {
    det.push(P.box(0.88 - k * 0.22, 0.18, 2.2, 0xe6d6bc, { x: fx - 0.44 + k * 0.11, y: 0.09 + k * 0.18, z: stepZ }));
  }
  det.push(P.box(0.08, 0.9, 0.08, iron, { x: fx - 0.82, y: 0.48, z: stepZ - 1.05 }), P.box(0.08, 0.9, 0.08, iron, { x: fx - 0.82, y: 0.48, z: stepZ + 1.05 }));

  // Najdi triangular crenellated parapet (shurfat) + cornice + wooden marazim spouts
  det.push(P.box(0.45, 0.38, d + 0.32, trimHex, { x: fx + 0.1, y: h + 0.12 }));
  det.push(P.box(w + 0.24, 0.34, 0.4, trimHex, { x: 0, y: h + 0.1, z: d / 2 }), P.box(w + 0.24, 0.34, 0.4, trimHex, { x: 0, y: h + 0.1, z: -d / 2 }));
  const nShurf = Math.max(4, Math.round(d / 1.35));
  for (let i = 0; i < nShurf; i++) {
    det.push(P.cone(0.44, 0.92, 4, darkHex, { x: fx + 0.18, y: h + 0.68, z: -d / 2 + (i + 0.5) * d / nShurf, ry: Math.PI / 4 }));
  }
  for (const sz of [-d * 0.32, d * 0.32]) det.push(P.box(0.75, 0.12, 0.14, wood, { x: fx - 0.3, y: h - 0.22, z: sz }));

  // colorful striped shop awning with scalloped valance & iron struts
  const aw = Math.min(d * 0.68, 9.2), na = 8;
  const awCol = [0x0b9e4f, 0xe53935, 0x1d6fd1, 0xff8f00, 0x00897b][seed % 5];
  for (let i = 0; i < na; i++) {
    const az = -aw / 2 + (i + 0.5) * aw / na, segW = aw / na;
    const b = new THREE.BoxGeometry(1.42, 0.09, segW);
    xf(b, { rz: -0.38 }); xf(b, { x: fx - 0.64, y: 4.35, z: az });
    det.push(tint(b, i % 2 ? 0xfffaf0 : awCol));
    det.push(P.box(0.08, 0.24, segW * 0.96, i % 2 ? 0xfffaf0 : awCol, { x: fx - 1.3, y: 3.98, z: az }));
  }
  for (const sz of [-aw / 2 + 0.2, aw / 2 - 0.2]) {
    det.push(P.box(1.15, 0.06, 0.06, iron, { x: fx - 0.58, y: 3.65, z: sz, rz: 0.45 }));
  }

  // 3D wooden mashrabiya balcony bay on upper floor
  if (h >= 8.2) {
    const bz = seed % 2 ? -d * 0.2 : d * 0.2;
    const bw = Math.min(3.6, d * 0.3), by = 6.2;
    det.push(
      P.box(0.72, 2.05, bw, wood, { x: fx - 0.34, y: by, z: bz }),
      P.box(0.84, 0.16, bw + 0.24, woodLt, { x: fx - 0.38, y: by - 1.05, z: bz }),
      P.box(0.92, 0.18, bw + 0.3, darkHex, { x: fx - 0.4, y: by + 1.08, z: bz, rz: -0.18 })
    );
    for (let k = -2; k <= 2; k++) {
      det.push(P.box(0.08, 1.7, 0.1, woodLt, { x: fx - 0.71, y: by, z: bz + k * (bw * 0.19) }));
    }
    for (const cz of [-bw * 0.36, bw * 0.36]) {
      det.push(P.box(0.55, 0.26, 0.18, wood, { x: fx - 0.26, y: by - 1.24, z: bz + cz, rz: 0.35 }));
    }
    // second upper window frame with shutters
    const wz = -bz;
    det.push(
      P.box(0.14, 2.0, 1.55, 0xfff8eb, { x: fx - 0.06, y: by, z: wz }),
      P.box(0.18, 1.72, 1.22, 0x2f74c2, { x: fx - 0.07, y: by, z: wz }),
      P.box(0.1, 1.72, 0.44, awCol, { x: fx - 0.1, y: by, z: wz - 0.92, ry: 0.25 }),
      P.box(0.1, 1.72, 0.44, awCol, { x: fx - 0.1, y: by, z: wz + 0.92, ry: -0.25 }),
      P.box(0.26, 0.12, 1.75, trimHex, { x: fx - 0.12, y: by - 1.0, z: wz })
    );
  }

  // warm glowing wall lanterns flanking storefront
  for (const lz of [-aw * 0.42, aw * 0.42]) {
    det.push(
      P.box(0.36, 0.06, 0.06, iron, { x: fx - 0.18, y: 3.35, z: lz }),
      P.cone(0.15, 0.16, 6, iron, { x: fx - 0.32, y: 3.32, z: lz })
    );
    glow.push(P.cyl(0.1, 0.08, 0.24, 6, 0xffee99, { x: fx - 0.32, y: 3.12, z: lz }));
  }

  // rooftop details (visible when riding on train roofs!)
  det.push(
    P.box(1.6, 1.0, 1.2, 0xd8cfc0, { x: 0.4, y: h + 0.5, z: -d * 0.22 }),
    P.box(0.1, 0.72, 0.72, 0x3b424d, { x: -0.42, y: h + 0.5, z: -d * 0.22 }),
    P.box(2.8, 0.14, 3.2, woodLt, { x: 0.8, y: h + 2.05, z: d * 0.2 }),
    P.box(0.14, 2.0, 0.14, wood, { x: -0.5, y: h + 1.0, z: d * 0.2 - 1.4 }),
    P.box(0.14, 2.0, 0.14, wood, { x: -0.5, y: h + 1.0, z: d * 0.2 + 1.4 }),
    P.box(0.14, 2.0, 0.14, wood, { x: 2.1, y: h + 1.0, z: d * 0.2 - 1.4 }),
    P.box(0.14, 2.0, 0.14, wood, { x: 2.1, y: h + 1.0, z: d * 0.2 + 1.4 })
  );

  // 3D cantilevered bilingual shop blade sign jutting out into the sidewalk
  const signZ = d * 0.34 * (seed % 2 ? 1 : -1);
  det.push(
    P.box(1.38, 0.07, 0.07, iron, { x: fx - 0.68, y: 5.42, z: signZ }),
    P.box(0.9, 0.06, 0.06, iron, { x: fx - 0.42, y: 5.72, z: signZ, rz: -0.55 })
  );
  const bCol = SIGN_COLS[seed % SIGN_COLS.length];
  const bladeMat = new THREE.MeshToonMaterial({ map: bladeSignTex(shop[0], shop[1], bCol), gradientMap: TOON_GRAD });
  const blade = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.64, 0.08), [MAT.darkTrim, MAT.darkTrim, MAT.darkTrim, MAT.darkTrim, bladeMat, bladeMat]);
  blade.position.set(fx - 0.74, 5.04, signZ);
  g.add(blade);

  g.add(new THREE.Mesh(merge(det), MAT.toon));
  if (glow.length) g.add(new THREE.Mesh(merge(glow), MAT.emissiveVC));
  g.userData = { len: d, w };
  return g;
}

const MODERN_SHOPS = [
  ['كافيه الرياض', 'RIYADH CAFE', '#0d8a6a'],
  ['محمصة نجد', 'NAJD ROASTERY', '#c95c24'],
  ['تمور ملكية', 'ROYAL DATES', '#8c3b1e'],
  ['عطور العود', 'OUD BOUTIQUE', '#1c4f8a'],
  ['مكتبة العليا', 'OLAYA BOOKS', '#6b3fa0'],
  ['سوق الفن', 'ART SOUQ', '#0b7a8c']
];
function modernSignTex(ar, en, accent) {
  return canvasTex(512, 192, (g, W, H) => {
    g.fillStyle = '#1b2230'; roundRect(g, 4, 4, W - 8, H - 8, 16); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.22)'; g.lineWidth = 4; roundRect(g, 10, 10, W - 20, H - 20, 12); g.stroke();
    g.fillStyle = accent; g.fillRect(16, H - 20, W - 32, 9);
    textBlock(g, ar, W * 0.5, H * 0.36, `62px ${AR_FONT}`, '#ffffff');
    textBlock(g, en, W * 0.5, H * 0.72, `34px ${EN_FONT}`, '#ffe066');
  }, false);
}
function makeModernShop(seed) {
  // contemporary Salmani limestone + turquoise glass Riyadh boutique (low-mid height 8.5..12m)
  const w = rand(9.6, 11.2), h = rand(8.6, 12.0), d = rand(12.0, 15.8);
  const [ar, en, accent] = MODERN_SHOPS[seed % MODERN_SHOPS.length];
  const stone = [0xf5ead6, 0xefe1c6, 0xf2e4cc][seed % 3];
  const trim = 0xd4b68c, bronze = 0x8f6638, dark = 0x242c38, glass = 0x2b85c6, glassHi = 0x73c4f5;
  const fx = -w / 2;
  const solid = [], glow = [];

  // main Salmani limestone shell
  solid.push(
    P.box(w, h, d, stone, { y: h / 2 }),
    P.box(w + 0.35, 0.42, d + 0.35, trim, { y: h + 0.16 }),
    P.box(0.45, 0.8, d + 0.3, stone, { x: fx + 0.16, y: h + 0.65 })
  );
  // vertical Salmani limestone ribs along upper floor
  const nRibs = Math.max(5, Math.round(d / 1.4));
  for (let i = 0; i < nRibs; i++) {
    const rz = -d / 2 + 0.8 + i * (d - 1.6) / (nRibs - 1);
    solid.push(P.box(0.32, h - 4.8, 0.24, trim, { x: fx - 0.1, y: 4.8 + (h - 4.8) / 2, z: rz }));
  }
  // ground floor recessed glass storefront + warm interior glow + bronze mullions
  const gw = d * 0.82;
  solid.push(
    P.box(0.24, 3.8, gw, glass, { x: fx - 0.04, y: 2.0 }),
    P.box(0.26, 0.6, gw * 0.9, glassHi, { x: fx - 0.06, y: 3.1, rz: 0 }),
    P.box(0.3, 0.18, gw + 0.3, dark, { x: fx - 0.08, y: 3.92 })
  );
  for (let k = -2; k <= 2; k++) solid.push(P.box(0.28, 3.8, 0.12, dark, { x: fx - 0.07, y: 2.0, z: k * (gw / 4.2) }));
  glow.push(P.box(0.12, 0.22, gw * 0.86, 0xffe8a3, { x: fx - 0.14, y: 3.72 }));

  // upper floor recessed glass ribbon + bronze perforated mashrabiya screen
  solid.push(P.box(0.22, 2.6, gw * 0.88, glass, { x: fx - 0.03, y: 6.5 }));
  for (let k = -3; k <= 3; k++) {
    solid.push(P.box(0.16, 2.55, 0.1, bronze, { x: fx - 0.22, y: 6.5, z: k * (gw * 0.12) }));
  }
  solid.push(P.box(0.34, 0.14, gw * 0.92, bronze, { x: fx - 0.18, y: 5.15 }), P.box(0.34, 0.14, gw * 0.92, bronze, { x: fx - 0.18, y: 7.85 }));

  // sleek cantilevered dark-bronze canopy over entrance
  solid.push(P.box(1.45, 0.22, gw + 0.5, dark, { x: fx - 0.72, y: 4.18 }), P.box(1.5, 0.08, gw + 0.56, bronze, { x: fx - 0.72, y: 4.3 }));

  // potted olive planters flanking entrance
  for (const pz of [-gw * 0.44, gw * 0.44]) {
    solid.push(
      P.box(0.62, 0.58, 0.62, trim, { x: fx - 0.52, y: 0.29, z: pz }),
      P.sph(0.42, 0x3b9a42, { x: fx - 0.52, y: 0.88, z: pz, sy: 1.25 }, 8, 6)
    );
  }

  const g = new THREE.Group();
  g.add(new THREE.Mesh(merge(solid), MAT.toon));
  g.add(new THREE.Mesh(merge(glow), MAT.emissiveVC));
  // crisp bilingual modern fascia sign on the canopy
  const signMat = new THREE.MeshToonMaterial({ map: modernSignTex(ar, en, accent), gradientMap: TOON_GRAD });
  const signMesh = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.38, Math.min(4.4, gw * 0.58)), [signMat, signMat, MAT.darkTrim, MAT.darkTrim, MAT.darkTrim, MAT.darkTrim]);
  signMesh.position.set(fx - 1.38, 4.95, 0);
  g.add(signMesh);
  g.userData = { len: d, w };
  return g;
}

function makeCorridorMosque(seed) {
  // compact neighborhood Riyadh mosque right along the corridor (hall 7.4m, dome 12.6m, minaret at rear)
  const w = 11.4, d = 17.5, fx = -w / 2;
  const wall = 0xf5ebd7, trim = 0xd19f62, dome = seed % 2 ? 0x2ba894 : 0xf4f0e6, gold = 0xe8b22c;
  const solid = [], glow = [];
  solid.push(P.box(w, 7.2, d, wall, { y: 3.6 }), P.box(w + 0.4, 0.45, d + 0.4, trim, { y: 7.35 }));
  // Najdi shurfat crenellations along roof
  const ns = 12;
  for (let i = 0; i < ns; i++) {
    const zz = -d / 2 + (i + 0.5) * d / ns;
    solid.push(P.cone(0.36, 0.76, 4, trim, { x: fx + 0.16, y: 7.9, z: zz, ry: Math.PI / 4 }));
  }
  // pointed arched Najdi arcade along the sidewalk facade
  for (let i = -2; i <= 2; i++) {
    const az = i * 3.1;
    solid.push(
      P.box(0.28, 3.3, 1.7, 0x4b3b2e, { x: fx - 0.04, y: 2.1, z: az }),
      P.cyl(0.85, 0.85, 0.28, 12, 0x4b3b2e, { x: fx - 0.04, y: 3.75, z: az, rz: Math.PI / 2 }),
      P.box(0.32, 3.4, 0.26, trim, { x: fx - 0.12, y: 2.15, z: az - 0.98 })
    );
  }
  // arched wooden entrance portal + warm hanging lantern
  solid.push(P.box(0.65, 4.6, 3.0, trim, { x: fx - 0.24, y: 2.3 }), P.box(0.7, 3.4, 1.9, 0x6b3e20, { x: fx - 0.28, y: 1.7 }));
  glow.push(P.sph(0.18, 0xffee99, { x: fx - 0.75, y: 3.9 }, 8, 6));
  // scalloped dome + golden crescent finial
  solid.push(
    P.cyl(4.0, 4.2, 1.8, 24, wall, { x: 0.4, y: 8.1 }),
    P.geo(new THREE.SphereGeometry(4.1, 24, 14, 0, TAU, 0, Math.PI / 2), dome, { x: 0.4, y: 8.9, sy: 1.1 }),
    P.cyl(0.12, 0.16, 1.1, 8, gold, { x: 0.4, y: 13.8 }),
    P.tor(0.34, 0.08, 6, 14, Math.PI * 1.4, gold, { x: 0.4, y: 14.6, rz: 0.9 })
  );
  // slender Najdi square-to-octagonal minaret positioned at rear corner so skyscrapers shine above
  const mx = 3.2, mz = -d / 2 + 2.4;
  solid.push(
    P.box(2.4, 9.5, 2.4, wall, { x: mx, y: 4.75, z: mz }),
    P.box(2.8, 0.45, 2.8, trim, { x: mx, y: 9.6, z: mz }),
    P.cyl(0.95, 1.1, 7.2, 8, wall, { x: mx, y: 13.3, z: mz }),
    P.cyl(1.45, 1.15, 0.75, 8, trim, { x: mx, y: 17.0, z: mz }),
    P.cyl(0.85, 0.85, 2.2, 8, wall, { x: mx, y: 18.4, z: mz }),
    P.cone(0.96, 2.2, 8, dome, { x: mx, y: 20.5, z: mz }),
    P.tor(0.24, 0.06, 6, 12, Math.PI * 1.4, gold, { x: mx, y: 22.0, z: mz, rz: 0.9 })
  );
  const g = new THREE.Group();
  g.add(new THREE.Mesh(merge(solid), MAT.toon), new THREE.Mesh(merge(glow), MAT.emissiveVC));
  g.userData = { len: d, w };
  return g;
}

function lowDesigns() {
  const out = [], styles = ['mash', 'arch', 'shut'];
  for (let i = 0; i < 14; i++) {
    out.push({
      w: rand(9.4, 11.0), h: rand(7.6, 12.2), d: rand(11.5, 16.2),
      pal: WALLS[(i * 3) % WALLS.length], shop: SHOPS[i % SHOPS.length], style: styles[(i * 2) % 3], seed: i
    });
  }
  return out;
}
function streetDesigns() {
  const out = [], styles = ['mash', 'arch', 'shut'];
  for (let i = 0; i < 8; i++) {
    out.push({
      w: rand(10.0, 12.5), h: rand(8.6, 12.6), d: rand(12.5, 17.5),
      pal: WALLS[i % WALLS.length], shop: SHOPS[(i * 3) % SHOPS.length], style: styles[i % 3], seed: i + 10
    });
  }
  return out;
}

/* backing urban Riyadh blocks behind the corridor row (fills side-alley depth without blocking skyscrapers) */
function makeBackingBlock(seed) {
  const w = rand(12, 18), h = rand(11, 17.5), d = rand(16, 24);
  const pal = WALLS[seed % WALLS.length];
  const wallHex = new THREE.Color(pal.wall).getHex();
  const trimHex = new THREE.Color(pal.trim).getHex();
  const parts = [
    P.box(w, h, d, wallHex, { y: h / 2 }),
    P.box(w + 0.4, 0.45, d + 0.4, trimHex, { y: h + 0.15 })
  ];
  const floors = Math.floor(h / 3.4);
  for (let f = 1; f <= floors; f++) {
    const wy = f * 3.1;
    parts.push(P.box(w + 0.14, 1.1, d * 0.78, 0x3b6896, { y: wy }));
  }
  const g = new THREE.Group();
  g.add(new THREE.Mesh(merge(parts), MAT.toon));
  g.userData = { len: d, w };
  return g;
}

/* roadside pieces kept intact for backward compatibility & secondary city layer */
function makeVilla(seed) {
  const solid = [], leaves = [];
  const wall = [0xf1dfc0, 0xf6e9d2, 0xe9d0a8][seed % 3], trim = [0xc98e52, 0xb07c4c, 0xd09a5c][seed % 3];
  const W = 20, D = 22, wh = 2.8;
  for (const [x, z, w, d] of [[0, -D / 2, W, 0.4], [0, D / 2, W, 0.4], [-W / 2, 0, 0.4, D], [W / 2, 0, 0.4, D]]) {
    solid.push(P.box(w, wh, d, wall, { x, y: wh / 2, z }));
  }
  solid.push(P.box(13, 7, 11, wall, { x: 1, y: 3.5, z: -1 }), P.box(13.4, 0.5, 11.4, trim, { x: 1, y: 7.1, z: -1 }), P.box(7, 3.4, 7, wall, { x: 3, y: 8.9, z: -2 }));
  palm(-7, -7, 6.8, 0, 0.06, seed, solid, leaves); palm(7, 7, 6.2, 0, -0.05, seed + 2, solid, leaves);
  solid.push(...shrub(-7, 7, 0, 0.95, 0x3f9a3a));
  const g = new THREE.Group();
  g.add(new THREE.Mesh(merge(solid), MAT.toon), new THREE.Mesh(merge(leaves), MAT.leaves));
  g.userData.len = D;
  return g;
}
function makeMosque(seed) { return makeCorridorMosque(seed); }
const BILLBOARDS = [['أهلاً بكم في الرياض', 'Welcome to Riyadh', '#0b8a4a'], ['قهوة سعودية', 'Saudi coffee · fresh dates', '#c96a1e'], ['الرياض تقرأ', 'Riyadh reads · book fair', '#1d6fd1'], ['الدرعية', 'Visit Diriyah', '#8a4b2a']];
function makeBillboard(i) {
  const [ar, en, col] = BILLBOARDS[i % BILLBOARDS.length];
  const tex = canvasTex(1024, 384, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, col); gr.addColorStop(1, '#16213f');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,255,255,.1)'; for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(W * 0.85, H * 0.5, 40 + k * 40, 0, TAU); g.fill(); }
    textBlock(g, ar, W * 0.45, H * 0.4, `130px ${AR_FONT}`, '#ffffff');
    textBlock(g, en.toUpperCase(), W * 0.45, H * 0.78, `54px ${EN_FONT}`, '#ffd21f');
  }, false);
  const g = new THREE.Group();
  g.add(new THREE.Mesh(merge([P.cyl(0.35, 0.45, 9, 14, 0x7d858f, { x: -3.5, y: 4.5 }), P.cyl(0.35, 0.45, 9, 14, 0x7d858f, { x: 3.5, y: 4.5 }), P.box(13, 5, 0.4, 0x3d4652, { y: 10.5, z: 0.25 })]), MAT.toon));
  const b = new THREE.Mesh(new THREE.PlaneGeometry(12.6, 4.7), new THREE.MeshToonMaterial({ map: tex, gradientMap: TOON_GRAD }));
  b.position.set(0, 10.5, 0.02); g.add(b);
  g.userData.len = 10; g.userData.billboard = true;
  return g;
}
let AUTO_GEOS = [];
function buildAutoGeos() { AUTO_GEOS = []; }

/* ---------- overhead themed Najdi/Diriyah Souq Archways (bottom clearance = 7.85m >= 7.2m) ---------- */
const SOUQ_ARCH_NAMES = [
  ['سوق الرياض', 'RIYADH SOUQ', '#9c3621'],
  ['الدرعية التاريخية', 'DIRIYAH GATE', '#8a4c24'],
  ['محطة العليا', 'OLAYA STATION', '#0c7c59'],
  ['سوق الزل', 'SOUQ AL ZAL', '#b5541a'],
  ['طريق الملك فهد', 'KING FAHD RD', '#1464a0'],
  ['بوليفارد الرياض', 'RIYADH BLVD', '#7a338a']
];
function souqArchTex(ar, en, bg) {
  return canvasTex(1024, 256, (g, W, H) => {
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    // warm timber frame & Sadu diamond border strips
    g.fillStyle = '#5c2e14'; g.fillRect(0, 0, W, 18); g.fillRect(0, H - 18, W, 18);
    g.fillStyle = '#f2c14e';
    for (let x = 16; x < W - 16; x += 40) {
      g.beginPath(); g.moveTo(x, 9); g.lineTo(x + 12, 3); g.lineTo(x + 24, 9); g.lineTo(x + 12, 15); g.fill();
      g.beginPath(); g.moveTo(x, H - 9); g.lineTo(x + 12, H - 15); g.lineTo(x + 24, H - 9); g.lineTo(x + 12, H - 3); g.fill();
    }
    g.strokeStyle = '#ffdf85'; g.lineWidth = 6; roundRect(g, 22, 26, W - 44, H - 52, 16); g.stroke();
    textBlock(g, ar, W * 0.5, H * 0.39, `88px ${AR_FONT}`, '#fff9e6', 'center', '#3b1808', 6);
    textBlock(g, en, W * 0.5, H * 0.75, `48px ${EN_FONT}`, '#ffd54f', 'center', '#3b1808', 5);
  }, false);
}
function makeGantry(signIdx) {
  // Ornate Najdi/Diriyah wooden & mudbrick Souq Archway inspired by Screenshot 2 (SALOON arch)
  const g = new THREE.Group();
  const [ar, en, bg] = SOUQ_ARCH_NAMES[signIdx % SOUQ_ARCH_NAMES.length];
  const mud = 0xe8c494, mudDk = 0xc48b52, wood = 0x6b3a1c, woodLt = 0x99582c, gold = 0xe6ad32, iron = 0x242a34;
  const clearY = 7.85; // >= 7.2m: clears train roof (3.4) + jump (2.3) + runner (1.75)
  const parts = [], glow = [];

  for (const s of [-1, 1]) {
    const px = s * 5.45;
    // sculpted Najdi mudbrick gateway tower pier on sidewalk
    parts.push(
      P.box(1.75, 0.7, 2.25, mudDk, { x: px, y: 0.7 }),
      P.box(1.52, 9.8, 1.92, mud, { x: px, y: 5.5 }),
      P.box(1.72, 0.32, 2.12, mudDk, { x: px, y: 10.4 }),
      // wooden horizontal tie-beam accents
      P.box(1.68, 0.22, 2.08, wood, { x: px, y: 4.0 }),
      P.box(1.68, 0.22, 2.08, wood, { x: px, y: clearY }),
      // decorative recessed triangular farjat cutouts
      P.cone(0.32, 0.44, 3, 0x5c361c, { x: px, y: 5.6, z: 0.92 }),
      P.cone(0.32, 0.44, 3, 0x5c361c, { x: px, y: 6.4, z: 0.92 }),
      // wooden diagonal knee brace supporting lintel
      P.box(0.24, 1.65, 0.28, wood, { x: px - s * 0.78, y: clearY - 0.56, rz: s * 0.72 }),
      // hanging brass lantern suspended from scrolled bracket on inner pier face (at x = ±4.45, clear of trains at ±3.85!)
      P.box(0.82, 0.08, 0.08, iron, { x: px - s * 0.92, y: 6.65 }),
      P.cyl(0.03, 0.03, 0.52, 6, iron, { x: px - s * 1.12, y: 6.38 }),
      P.cone(0.22, 0.24, 6, gold, { x: px - s * 1.12, y: 6.12 }),
      P.cyl(0.14, 0.1, 0.1, 6, gold, { x: px - s * 1.12, y: 5.66 })
    );
    glow.push(P.cyl(0.16, 0.13, 0.34, 6, 0xfff09e, { x: px - s * 1.12, y: 5.88 }));
    // stepped shurfat merlons crowning each pier
    for (const dx of [-0.46, 0, 0.46]) {
      for (const dz of [-0.62, 0.62]) {
        parts.push(P.cone(0.26, 0.62, 4, mudDk, { x: px + dx, y: 10.85, z: dz, ry: Math.PI / 4 }));
      }
    }
  }
  // main overhead wooden & mudbrick fascia lintel spanning x = -5.5..+5.5
  parts.push(
    P.box(11.6, 0.32, 1.55, wood, { y: clearY + 0.16 }),
    P.box(11.4, 1.65, 1.15, mudDk, { y: clearY + 1.12 }),
    P.box(11.8, 0.34, 1.55, woodLt, { y: clearY + 2.08 }),
    // hanging timber beam ends sticking through fascia
    ...[-4.2, -2.8, -1.4, 0, 1.4, 2.8, 4.2].map((bx) => P.box(0.2, 0.24, 1.9, wood, { x: bx, y: clearY + 0.16 }))
  );
  // triangular Najdi crenellations crowning the archway top
  for (let i = -5; i <= 5; i++) {
    parts.push(P.cone(0.38, 0.78, 4, mud, { x: i * 0.96, y: clearY + 2.6, ry: Math.PI / 4 }));
  }

  g.add(new THREE.Mesh(merge(parts), MAT.toon));
  g.add(new THREE.Mesh(merge(glow), MAT.emissiveVC));
  // bold bilingual archway sign on BOTH +z and -z faces
  const sMat = new THREE.MeshToonMaterial({ map: souqArchTex(ar, en, bg), gradientMap: TOON_GRAD });
  const signF = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 1.85), sMat);
  signF.position.set(0, clearY + 1.12, 0.62);
  const signB = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 1.85), sMat);
  signB.rotation.y = Math.PI;
  signB.position.set(0, clearY + 1.12, -0.62);
  g.add(signF, signB);
  g.userData.len = 2.4;
  return g;
}

/* ---------- Riyadh Metro arched stone/modern overpass bridge (inspired by Screenshot 1!) ---------- */
const BRIDGE_NAMES = [
  ['محطة العليا', 'Olaya Metro Overpass'],
  ['طريق العروبة', 'Al Urubah Bridge'],
  ['طريق التحلية', 'Tahlia St Overpass'],
  ['طريق الملك عبدالله', 'King Abdullah Bridge']
];
function makeBridge(i) {
  const g = new THREE.Group();
  const [ar, en] = BRIDGE_NAMES[i % BRIDGE_NAMES.length];
  const D = 10.5;
  const W = 46; // bridges tightly between flanking corridor buildings & beyond
  const yDeck = 8.9, yTop = 10.35;
  const archSpan = 4.95, ySpring = 5.7, yCrown = 8.45; // over outer track x=±2.6, arch soffit y = 7.98m >= 7.2m!

  // sculpted 3D arched portal spandrel extruded across bridge depth D
  const sh = new THREE.Shape();
  sh.moveTo(-archSpan - 1.5, 0);
  sh.lineTo(-archSpan, 0);
  sh.lineTo(-archSpan, ySpring);
  const N = 24;
  for (let k = 0; k <= N; k++) {
    const ang = Math.PI - (k / N) * Math.PI;
    sh.lineTo(Math.cos(ang) * archSpan, ySpring + Math.sin(ang) * (yCrown - ySpring));
  }
  sh.lineTo(archSpan, 0);
  sh.lineTo(archSpan + 1.5, 0);
  sh.lineTo(archSpan + 1.5, yDeck);
  sh.lineTo(-archSpan - 1.5, yDeck);
  sh.closePath();
  const archGeo = new THREE.ExtrudeGeometry(sh, { depth: D, bevelEnabled: false, curveSegments: 8 });
  archGeo.translate(0, 0, -D);

  const parts = [tint(archGeo, 0xe8d9be)];
  // decorative arch voussoir stone ring on front & back faces
  const ringPts = 18;
  for (const rz of [0.1, -D - 0.1]) {
    for (let k = 0; k < ringPts; k++) {
      const a = Math.PI - ((k + 0.5) / ringPts) * Math.PI;
      const vx = Math.cos(a) * (archSpan + 0.22), vy = ySpring + Math.sin(a) * (yCrown - ySpring + 0.22);
      parts.push(P.box(0.75, 0.42, 0.28, k % 2 ? 0xd2b382 : 0xf4ead8, { x: vx, y: vy, z: rz, rz: a - Math.PI / 2 }));
    }
  }
  // bridge side wings extending over corridor buildings + Riyadh Metro blue accent trim + stone parapet
  for (const s of [-1, 1]) {
    const wingW = (W / 2) - (archSpan + 1.5);
    const wx = s * (archSpan + 1.5 + wingW / 2);
    parts.push(
      P.box(wingW, yTop - yDeck + 0.8, D, 0xe8d9be, { x: wx, y: yDeck + (yTop - yDeck) / 2 - 0.3, z: -D / 2 }),
      P.box(1.9, 0.7, D + 0.5, 0xcab696, { x: s * (archSpan + 0.75), y: 0.7, z: -D / 2 }),
      P.box(1.9, 0.45, D + 0.5, 0xd4b68c, { x: s * (archSpan + 0.75), y: ySpring, z: -D / 2 }),
      P.cyl(0.95, 1.1, yDeck, 14, 0xdcd0bb, { x: s * 15.5, y: yDeck / 2, z: -D / 2 })
    );
  }
  // upper bridge deck parapets + Riyadh Metro blue stripe + ornamental bridge lamps
  parts.push(
    P.box(W, 0.28, D + 0.5, 0x1d9bf0, { y: yDeck + 0.08, z: -D / 2 }),
    P.box(W, 1.15, 0.42, 0xdcc7a4, { y: yTop + 0.52, z: -0.22 }),
    P.box(W, 1.15, 0.42, 0xdcc7a4, { y: yTop + 0.52, z: -D + 0.22 }),
    P.box(W, 0.22, 0.56, 0xf4ead8, { y: yTop + 1.16, z: -0.22 }),
    P.box(W, 0.22, 0.56, 0xf4ead8, { y: yTop + 1.16, z: -D + 0.22 })
  );
  const glow = [];
  for (const lx of [-5.8, 5.8]) {
    parts.push(P.cyl(0.08, 0.1, 2.4, 8, 0x262e3a, { x: lx, y: yTop + 2.3, z: -0.22 }));
    glow.push(P.sph(0.2, 0xfff0a6, { x: lx, y: yTop + 3.55, z: -0.22 }, 8, 6));
  }
  g.add(new THREE.Mesh(merge(parts), MAT.toon));
  g.add(new THREE.Mesh(merge(glow), MAT.emissiveVC));

  // main bridge deck slab (un-stretched stone) + centered crisp bilingual plaque over the 3 tracks
  const face = new THREE.MeshToonMaterial({ map: bridgeTex(ar, en), gradientMap: TOON_GRAD });
  const plain = new THREE.MeshToonMaterial({ color: 0xe6d6bd, gradientMap: TOON_GRAD });
  const under = new THREE.MeshToonMaterial({ color: 0x9b8e7c, gradientMap: TOON_GRAD });
  const deck = new THREE.Mesh(new THREE.BoxGeometry(W, yTop - yDeck, D), [plain, plain, plain, under, plain, plain]);
  deck.position.set(0, (yDeck + yTop) / 2, -D / 2);
  g.add(deck);
  const plaqueGeo = new THREE.PlaneGeometry(11.6, 1.85);
  const plaqueF = new THREE.Mesh(plaqueGeo, face);
  plaqueF.position.set(0, (yDeck + yTop) / 2 + 0.22, 0.14);
  const plaqueB = new THREE.Mesh(plaqueGeo, face);
  plaqueB.rotation.y = Math.PI;
  plaqueB.position.set(0, (yDeck + yTop) / 2 + 0.22, -D - 0.14);
  g.add(plaqueF, plaqueB);

  // cool shadow cast onto track bed beneath the arched overpass
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(10.2, D + 3), new THREE.MeshBasicMaterial({ color: 0x1e2234, transparent: true, opacity: 0.22, depthWrite: false }));
  shade.rotation.x = -Math.PI / 2; shade.position.set(0, 0.08, -D / 2); shade.renderOrder = 1;
  g.add(shade);

  g.userData.len = D;
  return g;
}

/* background tower */
function makeTower(w, h, d, key, style) {
  const g = new THREE.Group();
  const m = new THREE.Mesh(boxScaledUV(w, h, d, 16, 14), MAT.facade[key]); m.position.y = h / 2; g.add(m);
  const parts = [];
  if (style === 'crown') parts.push(P.box(w * 0.7, h * 0.06, d * 0.7, 0xdde6f0, { y: h + h * 0.03 }), P.cyl(0.3, 0.5, h * 0.18, 8, 0xffffff, { y: h + h * 0.14 }));
  else if (style === 'slant') { const s = new THREE.BoxGeometry(w, h * 0.12, d); xf(s, { y: h + h * 0.03, rz: 0.24 }); parts.push(tint(s, 0xbfe3ff)); }
  else parts.push(P.box(w * 0.4, 3, d * 0.4, 0xf2e6d2, { y: h + 1.5 }));
  g.add(new THREE.Mesh(merge(parts), MAT.towerVC));
  return g;
}
