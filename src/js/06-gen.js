/* ---------- obstacles, coins, pickups and the pattern generator ---------- */
const OBJ = { trains: [], ramps: [], barriers: [], pickups: [] };
const POOL = { cars: {}, ramps: [], low: [], high: [], pickups: {} };
const LX = (l) => (l - 1) * DIM.LANE;
const trainLen = (n) => n * DIM.CAR_L + (n - 1) * DIM.CAR_GAP;

function acquireCar(line) {
  const p = POOL.cars[line] || (POOL.cars[line] = []);
  const c = p.pop() || (() => { const m = makeCar(line); castAll(m); scene.add(m); return m; })();
  c.visible = true; return c;
}
function releaseCar(line, c) { c.visible = false; POOL.cars[line].push(c); }
function acquire(list, make) { const m = list.pop() || (() => { const x = make(); castAll(x); scene.add(x); return x; })(); m.visible = true; return m; }

/* coins: one instanced mesh */
const COINS = { mesh: null, cap: 700, list: [], free: [], spin: 0 };
const _cm = new THREE.Matrix4(), _cq = new THREE.Quaternion(), _cp = new THREE.Vector3(), _cs = new THREE.Vector3(1, 1, 1), _up = new THREE.Vector3(0, 1, 0);
function initCoins() {
  COINS.mesh = new THREE.InstancedMesh(GEO.coin, MAT.coin, COINS.cap);
  COINS.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  COINS.mesh.frustumCulled = false; COINS.mesh.castShadow = true;
  scene.add(COINS.mesh);
  for (let i = 0; i < COINS.cap; i++) COINS.list.push({ i, alive: false, x: 0, y: 0, s: 0, pull: false });
  clearCoins();
}
function clearCoins() {
  COINS.free = [];
  for (const c of COINS.list) { c.alive = false; COINS.free.push(c); }
  COINS.mesh.count = 0;
}
function addCoin(x, y, s) {
  const c = COINS.free.pop(); if (!c) return;
  c.alive = true; c.x = x; c.y = y; c.s = s; c.pull = false;
}

/* sparkles when coins are collected */
const SPARK = [];
function initSparks() {
  for (let i = 0; i < 14; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: TEX.glow, color: 0xffe066, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    sp.visible = false; scene.add(sp); SPARK.push({ sp, t: 1 });
  }
}
function spark(x, y, z, col) {
  const k = SPARK.find((p) => p.t >= 1) || SPARK[0];
  k.t = 0; k.sp.position.set(x, y, z); k.sp.visible = true; k.sp.material.color.set(col || 0xffe066);
}
function updateSparks(dt) {
  for (const k of SPARK) { if (k.t >= 1) continue; k.t += dt * 3.2; const s = 0.5 + k.t * 2.2; k.sp.scale.set(s, s, 1); k.sp.material.opacity = 1 - k.t; if (k.t >= 1) k.sp.visible = false; }
}

/* object spawners */
function pickTrainLine(allowFreight = true, preferFreight = false) {
  if (allowFreight && typeof FREIGHT_START !== 'undefined' && (preferFreight || chance(0.38))) {
    return FREIGHT_START + randi(0, 2);
  }
  return pick(LINES).id;
}
function addTrain(lane, s, nCars, opts = {}) {
  const line = opts.line != null ? opts.line : pickTrainLine(opts.freight !== false && !opts.v, !!opts.preferFreight);
  const len = trainLen(nCars);
  const cars = [];
  for (let i = 0; i < nCars; i++) cars.push(acquireCar(line));
  const t = { lane, s, len, cars, line, v: opts.v || 0, horn: false };
  placeTrain(t);
  OBJ.trains.push(t);
  if (opts.ramp) {
    const r = acquire(POOL.ramps, makeRamp);
    r.position.set(LX(lane), 0, -(s - DIM.RAMP_L));
    OBJ.ramps.push({ lane, s: s - DIM.RAMP_L, mesh: r });
  }
  return t;
}
function placeTrain(t) {
  for (let i = 0; i < t.cars.length; i++) t.cars[i].position.set(LX(t.lane), 0, -(t.s + i * (DIM.CAR_L + DIM.CAR_GAP)));
}
function addBarrier(lane, s, type) {
  const m = acquire(type === 'low' ? POOL.low : POOL.high, () => makeBarrier(type));
  m.position.set(LX(lane), 0, -s);
  OBJ.barriers.push({ lane, s, type, mesh: m });
}
function addPickup(lane, s, y, type) {
  const p = POOL.pickups[type] || (POOL.pickups[type] = []);
  const m = acquire(p, () => makePickupMesh(type));
  m.position.set(LX(lane), y, -s);
  OBJ.pickups.push({ lane, s, y, type, mesh: m, taken: false });
}
function coinLine(lane, s0, n, step, y = 1.0) { for (let i = 0; i < n; i++) addCoin(LX(lane), y, s0 + i * step); }
function coinArc(lane, sc, base, peak, step = 2.1) {
  for (let i = -3; i <= 3; i++) { const u = i / 3.4; addCoin(LX(lane), base + 0.9 + peak * (1 - u * u), sc + i * step); }
}
function coinRamp(lane, sRampStart, roofLen) {
  // smooth rising arc up the ramp onto the train roof
  for (let i = 0; i < 4; i++) {
    const u = (i + 0.5) / 4;
    addCoin(LX(lane), 0.95 + DIM.ROOF * u + Math.sin(u * Math.PI) * 0.25, sRampStart + u * DIM.RAMP_L);
  }
  const nRoof = Math.max(2, Math.floor((roofLen - 1.5) / 3.0));
  coinLine(lane, sRampStart + DIM.RAMP_L + 1.5, nRoof, 3.0, DIM.ROOF + 1.0);
}
function coinDuckLine(lane, sBarrier) {
  coinLine(lane, sBarrier - 6, 5, 3, 0.65);
}
function coinLaneArc(fromLane, toLane, s0, len, y = DIM.ROOF + 1.0, hop = 0.7) {
  const n = Math.max(5, Math.min(8, Math.round(len / 2.2)));
  const x0 = LX(fromLane), x1 = LX(toLane);
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1);
    const su = smooth(u);
    addCoin(lerp(x0, x1, su), y + Math.sin(u * Math.PI) * hop, s0 + u * len);
  }
}

function clearObjects() {
  for (const t of OBJ.trains) for (const c of t.cars) releaseCar(t.line, c);
  for (const r of OBJ.ramps) { r.mesh.visible = false; POOL.ramps.push(r.mesh); }
  for (const b of OBJ.barriers) { b.mesh.visible = false; (b.type === 'low' ? POOL.low : POOL.high).push(b.mesh); }
  for (const p of OBJ.pickups) { p.mesh.visible = false; POOL.pickups[p.type].push(p.mesh); }
  OBJ.trains = []; OBJ.ramps = []; OBJ.barriers = []; OBJ.pickups = [];
  clearCoins();
}
function cullObjects(ps) {
  const lim = ps - 25;
  OBJ.trains = OBJ.trains.filter((t) => { if (t.s + t.len < lim) { for (const c of t.cars) releaseCar(t.line, c); return false; } return true; });
  OBJ.ramps = OBJ.ramps.filter((r) => { if (r.s + DIM.RAMP_L < lim) { r.mesh.visible = false; POOL.ramps.push(r.mesh); return false; } return true; });
  OBJ.barriers = OBJ.barriers.filter((b) => { if (b.s < lim) { b.mesh.visible = false; (b.type === 'low' ? POOL.low : POOL.high).push(b.mesh); return false; } return true; });
  OBJ.pickups = OBJ.pickups.filter((p) => { if (p.s < lim || p.taken) { p.mesh.visible = false; POOL.pickups[p.type].push(p.mesh); return false; } return true; });
}

/* ---------- generator ---------- */
const GEN = { cursor: 0, reserved: [0, 0, 0], rows: 0, lastPow: 0 };
function genReset(s0) {
  clearObjects();
  GEN.cursor = s0 + 70; GEN.reserved = [0, 0, 0]; GEN.rows = 0; GEN.lastPow = s0 + 150;
  coinLine(1, s0 + 22, 10, 3);
}
function lanesFree(s) { return [0, 1, 2].filter((l) => GEN.reserved[l] <= s); }
function genUpdate(ps, speed, runT) {
  const d = clamp((speed - 18) / 15, 0, 1);
  while (GEN.cursor < ps + 320) {
    const s0 = GEN.cursor;
    const len = emitRow(s0, ps, speed, d, runT);
    const gap = Math.max(17, speed * lerp(1.45, 0.98, d)) * rand(0.9, 1.15);
    GEN.cursor = s0 + len + gap;
    GEN.rows++;
  }
}
function emitRow(s0, ps, speed, d, runT) {
  const free = lanesFree(s0);
  const early = GEN.rows < 3;
  const w = [
    ['coins', early ? 2 : 0.55], ['barriers', 2.1], ['trains', early ? 1 : 2.8], ['run', early ? 0 : 1.9],
    ['yard', early || free.length < 3 ? 0 : 1.7 + d * 0.6],
    ['moving', GEN.rows < 6 || free.length < 3 ? 0 : 0.8 + d * 1.6], ['combo', early ? 0 : 1.8 + d]
  ];
  let tot = 0; for (const x of w) tot += x[1];
  let r = Math.random() * tot, kind = 'coins';
  for (const x of w) { r -= x[1]; if (r <= 0) { kind = x[0]; break; } }
  let len = 8;
  const usedLanes = new Set();
  if (kind === 'coins') {
    const l = pick(free);
    if (free.length >= 2 && chance(0.45)) {
      const l2 = pick(free.filter((x) => x !== l));
      coinLaneArc(l, l2, s0, 20, 1.0, 0);
      len = 22;
    } else {
      coinLine(l, s0, 8, 3); len = 24;
    }
    usedLanes.add(-1);
  } else if (kind === 'barriers') {
    const n = d > 0.5 ? randi(2, 3) : randi(1, 3);
    const lanes = shuffle(free).slice(0, n);
    let extraLen = 0;
    for (const l of lanes) {
      const tp = chance(0.5) ? 'low' : 'high';
      addBarrier(l, s0, tp); usedLanes.add(l);
      if (chance(0.6)) {
        if (tp === 'low') coinArc(l, s0, 0, 1.5);
        else coinDuckLine(l, s0);
      }
      // occasional jump-then-duck rhythm combo on a single lane
      if (!early && n <= 2 && extraLen === 0 && chance(0.28)) {
        const tp2 = tp === 'low' ? 'high' : 'low';
        const s2 = s0 + 16;
        addBarrier(l, s2, tp2);
        if (tp2 === 'low') coinArc(l, s2, 0, 1.5); else coinDuckLine(l, s2);
        extraLen = 16;
      }
    }
    const rest = free.filter((l) => !lanes.includes(l));
    if (rest.length) coinLine(pick(rest), s0 - 9, 6, 3);
    len = 6 + extraLen;
  } else if (kind === 'trains' || kind === 'combo') {
    const n = Math.min(free.length, kind === 'combo' ? 3 : randi(1, 2) + (chance(0.25 + d * 0.3) ? 1 : 0));
    const lanes = shuffle(free).slice(0, n);
    let maxEnd = 0;
    const rampLane = n === 3 || chance(0.5) ? pick(lanes) : -1;
    const spawned = [];
    for (const l of lanes) {
      const cars = randi(1, 3), off = l === rampLane ? 0 : rand(0, 10), ramp = l === rampLane;
      const st = s0 + off + (ramp ? DIM.RAMP_L : 0);
      const t = addTrain(l, st, cars, { ramp }); usedLanes.add(l);
      spawned.push({ l, t, ramp });
      if (ramp) coinRamp(l, st - DIM.RAMP_L, t.len);
      maxEnd = Math.max(maxEnd, st + t.len - s0);
    }
    // invite a roof-to-roof lane switch when an adjacent train overlaps the ramped train
    if (rampLane !== -1) {
      const base = spawned.find((x) => x.l === rampLane);
      const adj = spawned.find((x) => Math.abs(x.l - rampLane) === 1 && x.t.s + x.t.len > base.t.s + 10);
      if (adj && chance(0.55)) {
        const sCross = Math.max(base.t.s + 3, adj.t.s + 2);
        const sEnd = Math.min(base.t.s + base.t.len, adj.t.s + adj.t.len) - 2;
        if (sEnd - sCross >= 10) coinLaneArc(rampLane, adj.l, sCross, Math.min(14, sEnd - sCross), DIM.ROOF + 1.0, 0.75);
      }
    }
    const rest = free.filter((l) => !lanes.includes(l));
    if (rest.length) {
      const l = rest[0];
      if (kind === 'combo' && maxEnd > 24) {
        const bs = s0 + rand(10, maxEnd - 8);
        const tp = chance(0.5) ? 'low' : 'high';
        addBarrier(l, bs, tp); usedLanes.add(l);
        if (tp === 'low') coinArc(l, bs, 0, 1.5); else coinDuckLine(l, bs);
      } else coinLine(l, s0, Math.max(4, Math.floor(maxEnd / 3)), 3);
    }
    len = Math.max(10, maxEnd);
  } else if (kind === 'yard') {
    // classic 3-track Subway Surfers rail yard mixing Riyadh Metro trains + open-top freight cars
    const lRamp = pick(free);
    const others = free.filter((x) => x !== lRamp);
    const lMid = others.find((x) => Math.abs(x - lRamp) === 1) ?? others[0];
    const lFar = others.find((x) => x !== lMid);
    const st1 = s0 + DIM.RAMP_L;
    const t1 = addTrain(lRamp, st1, randi(1, 2), { ramp: true, preferFreight: chance(0.5) });
    usedLanes.add(lRamp);
    coinRamp(lRamp, s0, t1.len);
    let end = st1 + t1.len;
    // adjacent freight car staggered forward so runner can hop sideways onto its roof
    const st2 = st1 + rand(5, 11);
    const t2 = addTrain(lMid, st2, randi(2, 3), { preferFreight: true });
    usedLanes.add(lMid);
    end = Math.max(end, st2 + t2.len);
    const crossStart = Math.max(st1 + 2, st2 + 1);
    const crossLen = Math.min(12, Math.max(8, t1.s + t1.len - crossStart));
    if (crossStart + crossLen < st2 + t2.len) {
      coinLaneArc(lRamp, lMid, crossStart, crossLen, DIM.ROOF + 1.0, 0.85);
      const rem = st2 + t2.len - (crossStart + crossLen + 2);
      if (rem > 5) coinLine(lMid, crossStart + crossLen + 2, Math.floor(rem / 3), 3, DIM.ROOF + 1.0);
    }
    if (lFar != null) {
      if (chance(0.65)) {
        const st3 = s0 + rand(8, 18);
        const t3 = addTrain(lFar, st3, randi(1, 3), { freight: true });
        usedLanes.add(lFar);
        end = Math.max(end, st3 + t3.len);
      } else {
        const bs = s0 + rand(12, 24);
        const tp = chance(0.5) ? 'low' : 'high';
        addBarrier(lFar, bs, tp); usedLanes.add(lFar);
        if (tp === 'low') coinArc(lFar, bs, 0, 1.5); else coinDuckLine(lFar, bs);
      }
    }
    len = end - s0;
  } else if (kind === 'run') {
    // roof run: ramp, then a chain of trains with hop gaps + sweeping coin arcs across gaps
    const l = pick(free);
    const s = s0 + DIM.RAMP_L, k = randi(2, 3);
    const first = addTrain(l, s, randi(2, 3), { ramp: true }); usedLanes.add(l);
    let end = first.s + first.len;
    coinRamp(l, s0, first.len - 2);
    for (let i = 1; i < k; i++) {
      const gap = rand(2.6, 3.6);
      const st = end + gap;
      const t = addTrain(l, st, randi(1, 3), { preferFreight: i === 1 && chance(0.55) });
      coinArc(l, end + gap * 0.5, DIM.ROOF, 1.45, 1.75);
      if (t.len > 14) coinLine(l, st + 6, Math.floor((t.len - 8) / 3.2), 3.2, DIM.ROOF + 1.0);
      end = st + t.len;
    }
    for (const o of free.filter((x) => x !== l)) {
      if (chance(0.72)) {
        const st = s0 + rand(6, 16);
        const t = addTrain(o, st, randi(2, 4));
        usedLanes.add(o);
        end = Math.max(end, st + t.len);
      }
    }
    len = end - s0;
  } else if (kind === 'moving') {
    const l = pick(free);
    const cars = randi(2, 3), vt = rand(9, 14) * (0.85 + d * 0.35);
    const ahead = s0 - ps;
    const sFront = ps + ahead * (1 + vt / Math.max(speed, 10));
    const t = addTrain(l, sFront, cars, { v: vt, freight: false });
    GEN.reserved[l] = sFront + t.len + 12; usedLanes.add(l);
    const others = free.filter((x) => x !== l);
    const safe = pick(others);
    coinLine(safe, s0 - 6, 6, 3);
    const other = others.find((x) => x !== safe);
    if (other != null && chance(0.6)) {
      if (chance(0.5)) addTrain(other, s0 + rand(-4, 6), randi(1, 2));
      else {
        const tp = chance(0.5) ? 'low' : 'high';
        addBarrier(other, s0, tp);
        if (tp === 'low') coinArc(other, s0, 0, 1.5); else coinDuckLine(other, s0);
      }
      usedLanes.add(other);
    }
    len = 10 + t.len * 0.75;
  }
  // power-ups in a lane left clear in this row
  if (s0 > GEN.lastPow && chance(0.22)) {
    const clear = free.filter((l) => !usedLanes.has(l));
    if (clear.length) {
      const types = [['magnet', 3], ['sneakers', 2], ['jetpack', 1.6], ['x2', 2]];
      let tw = 0; for (const x of types) tw += x[1];
      let q = Math.random() * tw, tp = 'magnet'; for (const x of types) { q -= x[1]; if (q <= 0) { tp = x[0]; break; } }
      addPickup(pick(clear), s0 + len * 0.5, 1.3, tp); GEN.lastPow = s0 + 240;
    }
  }
  return len;
}
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
