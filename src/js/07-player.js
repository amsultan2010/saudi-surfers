/* ---------- runner physics, collisions, power-ups, hoverboard, guard, camera ---------- */
const PHY = { G: 50, JUMP: Math.sqrt(2 * 50 * 2.3), SNEAK: Math.sqrt(2 * 50 * 5.0), ROLL_T: 0.62, LAT: 23, HW: 0.32, JET_Y: 8.3 };
const DUR = { magnet: 12, sneakers: 12, jetpack: 9, x2: 15, hover: 20 };
const HOVER_CD = 5;
const FALLBACK_OUTFITS = [
  { id: 'thobe', name: 'Classic Thobe', ar: 'ثوب وشماغ', accent: '#c82032' },
  { id: 'street', name: 'Riyadh Street', ar: 'ستايل الرياض', accent: '#008c45' },
  { id: 'bisht', name: 'Diriyah Bisht', ar: 'بشت الدرعية', accent: '#d4a017' }
];
const FALLBACK_BOARDS = [
  { id: 'sadu', name: 'Sadu Weaver', ar: 'سدو', accent: '#d62828' },
  { id: 'falcon', name: 'Royal Falcon', ar: 'صقر', accent: '#008c45' },
  { id: 'metro', name: 'Riyadh Metro', ar: 'مترو', accent: '#0ea5e9' }
];
function getOutfits() { return typeof OUTFITS !== 'undefined' ? OUTFITS : FALLBACK_OUTFITS; }
function getHoverboards() { return typeof HOVERBOARDS !== 'undefined' ? HOVERBOARDS : FALLBACK_BOARDS; }
const WARDROBE = { outfit: LS.get('outfit', 'thobe'), board: LS.get('board', 'sadu') };
const PL = {};
let RIG, GUARD, FALCON, BOARD_MESH;

function emitFX(x, y, z, color, count = 10, kind = 'burst') {
  if (typeof spawnParticles === 'function') spawnParticles(x, y, z, color, count, kind);
}
function hoverAccentHex() {
  const b = getHoverboards().find((x) => x.id === WARDROBE.board) || getHoverboards()[0];
  return new THREE.Color((b && b.accent) || '#0ea5e9').getHex();
}
function makeFallbackHoverboard(boardId) {
  const g = new THREE.Group();
  const cols = { sadu: [0xd62828, 0xf6efe4, 0xffd21f], falcon: [0x008c45, 0xf8d24a, 0x16213f], metro: [0x0ea5e9, 0xeef6ff, 0x1d4ed8] };
  const [main, trim, glow] = cols[boardId] || cols.sadu;
  const deck = merge([
    P.box(0.56, 0.075, 1.32, main, { y: 0.04 }),
    P.cyl(0.28, 0.28, 0.075, 16, main, { y: 0.04, z: -0.66, sz: 0.72 }),
    P.cyl(0.28, 0.28, 0.075, 16, main, { y: 0.04, z: 0.66, sz: 0.72 }),
    P.box(0.42, 0.02, 1.12, trim, { y: 0.082 }),
    P.box(0.46, 0.03, 0.16, glow, { y: 0.086, z: -0.35 }),
    P.box(0.46, 0.03, 0.16, glow, { y: 0.086, z: 0.35 }),
    P.cyl(0.14, 0.11, 0.05, 14, glow, { y: -0.015, z: -0.45 }),
    P.cyl(0.14, 0.11, 0.05, 14, glow, { y: -0.015, z: 0.45 })
  ]);
  g.add(new THREE.Mesh(deck, MAT.toon));
  return g;
}
function buildBoardMesh(boardId) {
  const m = typeof makeHoverboard === 'function' ? makeHoverboard(boardId) : makeFallbackHoverboard(boardId);
  castAll(m, false);
  return m;
}
function mountBoardOnRig(rig, boardId) {
  if (!rig) return;
  const mesh = buildBoardMesh(boardId);
  if (typeof setRunnerBoard === 'function') {
    setRunnerBoard(rig, mesh);
  } else {
    if (!rig.boardAnchor) {
      rig.boardAnchor = new THREE.Group();
      rig.root.add(rig.boardAnchor);
    }
    while (rig.boardAnchor.children.length) rig.boardAnchor.remove(rig.boardAnchor.children[0]);
    rig.boardAnchor.add(mesh);
  }
  BOARD_MESH = mesh;
  if (rig.boardAnchor) rig.boardAnchor.visible = false;
}
function setRunnerOutfit(outfitId) {
  const list = getOutfits();
  const item = list.find((o) => o.id === outfitId) || list[0];
  WARDROBE.outfit = item.id;
  LS.set('outfit', item.id);
  const pos = RIG ? RIG.root.position.clone() : null;
  const rot = RIG ? RIG.root.rotation.clone() : null;
  if (RIG && RIG.root) scene.remove(RIG.root);
  RIG = makeRunner(item.id);
  scene.add(RIG.root);
  castAll(RIG.root, false);
  mountBoardOnRig(RIG, WARDROBE.board);
  if (pos) RIG.root.position.copy(pos);
  if (rot) RIG.root.rotation.copy(rot);
  PL.outfitPop = 0.25;
  PL.boardPreviewT = 0;
  const col = new THREE.Color(item.accent || '#ffd21f').getHex();
  if (PL.s != null) {
    emitFX(PL.x || 0, (PL.y || 0) + 1.1, -(PL.s || 0), col, 14, 'burst');
    spark(PL.x || 0, (PL.y || 0) + 1.1, -(PL.s || 0), col);
  }
}
function setHoverboardType(boardId, preview = true) {
  const list = getHoverboards();
  const item = list.find((b) => b.id === boardId) || list[0];
  WARDROBE.board = item.id;
  LS.set('board', item.id);
  if (RIG) mountBoardOnRig(RIG, item.id);
  if (preview) {
    PL.boardPreviewT = 3.2;
    PL.boardPop = 0.28;
    const col = new THREE.Color(item.accent || '#0ea5e9').getHex();
    if (PL.s != null) {
      emitFX(PL.x || 0, (PL.y || 0) + 0.45, -(PL.s || 0), col, 16, 'hover');
      spark(PL.x || 0, (PL.y || 0) + 0.55, -(PL.s || 0), col);
    }
  }
}

function initActors() {
  const validOutfit = (getOutfits().find((o) => o.id === WARDROBE.outfit) || getOutfits()[0]).id;
  const validBoard = (getHoverboards().find((b) => b.id === WARDROBE.board) || getHoverboards()[0]).id;
  WARDROBE.outfit = validOutfit;
  WARDROBE.board = validBoard;
  RIG = makeRunner(validOutfit); scene.add(RIG.root); castAll(RIG.root, false);
  mountBoardOnRig(RIG, validBoard);
  GUARD = makeGuard(); scene.add(GUARD.root); castAll(GUARD.root, false);
  FALCON = makeFalcon(); FALCON.scale.setScalar(0.9); scene.add(FALCON); castAll(FALCON, false);
}
function resetPlayer(s0) {
  Object.assign(PL, {
    s: s0, prevS: s0, x: 0, prevX: 0, y: 0, vy: 0, lane: 1, prevLane: 1, grounded: true, groundY: 0, support: 0,
    rolling: 0, jumpBuf: 0, rollBuf: 0, speed: 0, phase: 0, alive: true, deadT: 0, stumbleT: 0, invulnT: 0,
    pw: { magnet: 0, sneakers: 0, jetpack: 0, x2: 0, hover: 0 }, hoverCd: 0, hoverTrailT: 0,
    coins: 0, score: 0, dist: 0, baseMult: 1,
    runT: 0, what: '', gDist: 2.2, gX: 0, camX: 0, camY: 0, camBank: 0, camRoof: 0, shake: 0, cause: '',
    jetCoinS: 0, jetLane: 1, lean: 0, landT: 0, faceY: 0, boardPreviewT: 0, outfitPop: 0, boardPop: 0
  });
}
function mult() { return PL.baseMult * (PL.pw.x2 > 0 ? 2 : 1); }

/* hoverboard activation + crash shield */
function activateHoverboard() {
  if (!PL.alive || PL.pw.hover > 0 || PL.hoverCd > 0 || PL.pw.jetpack > 0) return false;
  PL.pw.hover = DUR.hover;
  PL.rolling = 0;
  PL.boardPop = 0.25;
  PL.shake = Math.max(PL.shake, 0.14);
  SFX.boardOn();
  const col = hoverAccentHex();
  emitFX(PL.x, PL.y + 0.35, -PL.s, col, 18, 'hover');
  spark(PL.x, PL.y + 0.5, -PL.s, col);
  if (typeof hudFlash === 'function') hudFlash('HOVERBOARD!');
  return true;
}
function clearObstaclesAhead(range = 26) {
  OBJ.trains = OBJ.trains.filter((t) => {
    if (t.s <= PL.s + range && t.s + t.len >= PL.s - 2) {
      emitFX(LX(t.lane), DIM.ROOF * 0.5, -Math.max(t.s, PL.s + 2), 0x38bdf8, 12, 'shield');
      for (const c of t.cars) releaseCar(t.line, c);
      return false;
    }
    return true;
  });
  OBJ.ramps = OBJ.ramps.filter((r) => {
    if (r.s <= PL.s + range && r.s + DIM.RAMP_L >= PL.s - 2) {
      r.mesh.visible = false; POOL.ramps.push(r.mesh);
      return false;
    }
    return true;
  });
  OBJ.barriers = OBJ.barriers.filter((b) => {
    if (b.s >= PL.s - 3 && b.s <= PL.s + range) {
      emitFX(LX(b.lane), 1.1, -b.s, 0xffd21f, 10, 'shield');
      b.mesh.visible = false; (b.type === 'low' ? POOL.low : POOL.high).push(b.mesh);
      return false;
    }
    return true;
  });
}
function triggerHoverShield() {
  PL.pw.hover = 0;
  PL.hoverCd = HOVER_CD;
  PL.invulnT = 1.2;
  PL.stumbleT = 0;
  PL.rolling = 0;
  PL.shake = 0.65;
  clearObstaclesAhead(26);
  if (PL.y > 0.05) { PL.grounded = false; PL.vy = Math.max(PL.vy, 5); }
  SFX.boardBreak();
  if (window.buzz) buzz([60, 30, 80]);
  emitFX(PL.x, PL.y + 0.9, -PL.s, 0x38bdf8, 28, 'shield');
  emitFX(PL.x, PL.y + 0.9, -PL.s, 0xffd21f, 16, 'burst');
  spark(PL.x, PL.y + 1.0, -PL.s, 0x5ce1ff);
  if (typeof hudFlash === 'function') hudFlash('SHIELD SAVED!');
}

/* actions */
function act(a) {
  if (!PL.alive) return;
  if (a === 'left' || a === 'right') {
    const nl = PL.lane + (a === 'left' ? -1 : 1);
    if (nl < 0 || nl > 2) { if (PL.pw.jetpack <= 0) { PL.shake = 0.22; PL.lean = (nl < 0 ? 0.25 : -0.25); SFX.land(); } return; }
    PL.prevLane = PL.lane; PL.lane = nl; SFX.whoosh();
  } else if (a === 'up') {
    if (PL.pw.jetpack > 0) return;
    if (PL.grounded) doJump(); else PL.jumpBuf = 0.16;
  } else if (a === 'down') {
    if (PL.pw.jetpack > 0) return;
    if (!PL.grounded) { PL.vy = Math.min(PL.vy, -34); PL.rollBuf = 0.35; SFX.roll(); }
    else { PL.rolling = PHY.ROLL_T; SFX.roll(); emitFX(PL.x, PL.y + 0.15, -PL.s, 0xe8d0ad, 8, 'dust'); }
  }
}
function doJump() {
  PL.vy = PL.pw.sneakers > 0 ? PHY.SNEAK : PHY.JUMP; PL.grounded = false; PL.rolling = 0; PL.jumpBuf = 0;
  if (PL.pw.sneakers > 0) SFX.spring(); else SFX.jump();
  emitFX(PL.x, PL.y + 0.08, -PL.s, PL.pw.sneakers > 0 ? 0x5fd23f : 0xf2dfc4, 8, 'dust');
}
function stumble(why) {
  if (PL.invulnT > 0) return;
  if (PL.pw.hover > 0) { PL.shake = Math.max(PL.shake, 0.22); SFX.land(); return; }
  if (PL.stumbleT > 0) { caught(); return; }
  PL.stumbleT = 3.4; PL.shake = Math.max(PL.shake, 0.35); SFX.stumble(); SFX.whistle(); if (window.buzz) buzz(60);
}
function caught() { die('caught'); }
function crash(why) {
  if (PL.invulnT > 0) return;
  if (PL.pw.hover > 0) { triggerHoverShield(); return; }
  PL.what = why;
  die('crash');
}
function die(cause) {
  if (!PL.alive) return;
  PL.alive = false; PL.cause = cause; PL.deadT = 0; PL.shake = 0.7; PL.rolling = 0;
  if (cause === 'crash') { PL.speed = 0; PL.s -= 0.5; }
  if (cause === 'crash') SFX.crash(); else SFX.stumble();
  if (window.buzz) buzz([80, 40, 120]);
  SFX.whistle();
}

/* support height under the runner: train roofs and ramps */
function supportAt(s, x) {
  let sup = 0;
  for (const t of OBJ.trains) {
    if (Math.abs(x - LX(t.lane)) < 1.3 && s >= t.s - 0.15 && s <= t.s + t.len + 0.15) sup = Math.max(sup, DIM.ROOF);
  }
  for (const r of OBJ.ramps) {
    if (Math.abs(x - LX(r.lane)) < 1.3 && s >= r.s && s <= r.s + DIM.RAMP_L) sup = Math.max(sup, DIM.ROOF * (s - r.s) / DIM.RAMP_L);
  }
  return sup;
}
function onRampAt(s, x) { for (const r of OBJ.ramps) if (Math.abs(x - LX(r.lane)) < 1.3 && s >= r.s - 0.5 && s <= r.s + DIM.RAMP_L) return true; return false; }

function updatePlayer(dt) {
  const P_ = PL;
  if (!P_.alive) {
    P_.deadT += dt; P_.speed = damp(P_.speed, 0, 6, dt); P_.s += P_.speed * dt;
    if (!P_.grounded) { P_.vy -= PHY.G * dt; P_.y += P_.vy * dt; if (P_.y <= P_.support) { P_.y = P_.support; P_.grounded = true; } }
    P_.gDist = damp(P_.gDist, 1.2, 3, dt);
    return;
  }
  P_.runT += dt;
  const target = (TOUCH ? 16.5 + 13 * (1 - Math.exp(-P_.runT / 140)) : 18 + 15 * (1 - Math.exp(-P_.runT / 110)));
  P_.speed = damp(P_.speed, target, 2.5, dt);
  P_.prevS = P_.s; P_.prevX = P_.x;
  P_.s += P_.speed * dt;
  P_.dist = P_.s;
  P_.score += P_.speed * dt * mult();
  // moving trains
  for (const t of OBJ.trains) {
    t.prevS = t.s;
    if (t.v) { t.s -= t.v * dt; placeTrain(t); if (!t.horn && t.s - P_.s < 150 && t.s > P_.s) { t.horn = true; SFX.horn(); } }
  }
  // lateral
  P_.x = moveTo(P_.x, LX(P_.lane), PHY.LAT * dt);
  // timers
  for (const k in P_.pw) if (P_.pw[k] > 0) { P_.pw[k] -= dt; if (P_.pw[k] <= 0) { P_.pw[k] = 0; powerEnded(k); } }
  if (P_.hoverCd > 0) P_.hoverCd = Math.max(0, P_.hoverCd - dt);
  if (P_.stumbleT > 0) P_.stumbleT -= dt;
  if (P_.invulnT > 0) P_.invulnT -= dt;
  if (P_.rolling > 0) P_.rolling -= dt;
  if (P_.jumpBuf > 0) P_.jumpBuf -= dt;
  if (P_.rollBuf > 0) P_.rollBuf -= dt;
  if (P_.pw.hover > 0 && P_.pw.jetpack <= 0) {
    P_.hoverTrailT -= dt;
    if (P_.hoverTrailT <= 0) {
      P_.hoverTrailT = 0.045;
      emitFX(P_.x, P_.y + 0.14, -(P_.s - 0.65), hoverAccentHex(), 2, 'hover');
    }
  }
  // vertical
  const sup = supportAt(P_.s, P_.x);
  P_.support = sup;
  if (P_.pw.jetpack > 0) {
    P_.y = damp(P_.y, PHY.JET_Y, 3.5, dt); P_.vy = 0; P_.grounded = false; P_.groundY = P_.y;
    jetCoins();
  } else {
    if (P_.grounded) {
      if (sup >= P_.y - 0.05 && sup <= P_.y + 0.7) P_.y = sup;
      else if (sup > P_.y + 0.7 && onRampAt(P_.s, P_.x)) P_.y = sup;
      else if (sup < P_.y - 0.05) { P_.grounded = false; P_.vy = 0; }
    }
    if (!P_.grounded) {
      P_.vy -= PHY.G * dt; P_.y += P_.vy * dt;
      if (P_.vy <= 0 && P_.y <= sup) {
        P_.y = sup; P_.vy = 0; P_.grounded = true; P_.groundY = sup; P_.landT = 0.18; SFX.land();
        emitFX(P_.x, sup + 0.08, -P_.s, 0xf2dfc4, 9, 'dust');
        if (P_.rollBuf > 0) { P_.rolling = PHY.ROLL_T; P_.rollBuf = 0; emitFX(P_.x, sup + 0.15, -P_.s, 0xe8d0ad, 8, 'dust'); }
        if (P_.jumpBuf > 0) doJump();
      }
    } else P_.groundY = P_.y;
  }
  collide();
  pickups();
  coinsUpdate(dt);
  // guard chase distance
  const want = P_.runT < 2.6 ? 2.4 : P_.stumbleT > 0 ? 1.75 : 40;
  P_.gDist = damp(P_.gDist, want, want > 10 ? 0.6 : 7, dt);
}
function collide() {
  const P_ = PL, h = P_.rolling > 0 ? 0.9 : 1.75;
  if (P_.pw.jetpack > 0) return;
  const s0 = P_.prevS - 0.3, s1 = P_.s + 0.3;
  for (const t of OBJ.trains) {
    const lx = LX(t.lane);
    if (Math.abs(P_.x - lx) >= 1.25 + PHY.HW) continue;
    if (!(s1 > t.s && P_.s - 0.3 < t.s + t.len)) continue;
    if (P_.y >= DIM.ROOF - 0.05) continue;
    if (P_.invulnT > 0) { P_.y = DIM.ROOF; P_.vy = 0; P_.grounded = true; continue; }
    const wasX = Math.abs(P_.prevX - lx) < 1.25 + PHY.HW;
    const wasFront = P_.prevS + 0.3 <= (t.prevS != null ? t.prevS : t.s) + 0.05;
    if (!wasX && !wasFront) { P_.lane = P_.prevLane; P_.x = P_.prevX; stumble('side'); return; }
    if (!wasX) { P_.lane = P_.prevLane; P_.x = P_.prevX; stumble('side'); return; }
    if (P_.y >= DIM.ROOF - 0.9) { P_.y = DIM.ROOF; P_.vy = 0; P_.grounded = true; P_.groundY = DIM.ROOF; continue; }
    crash('train'); return;
  }
  for (const b of OBJ.barriers) {
    const lx = LX(b.lane);
    if (Math.abs(P_.x - lx) >= 1.15 + PHY.HW) continue;
    if (!(s1 > b.s - 0.25 && s0 < b.s + 0.25)) continue;
    const hit = b.type === 'low' ? P_.y < 1.05 : (P_.y + h > 1.25 && P_.y < 3.1);
    if (!hit) continue;
    if (P_.invulnT > 0) continue;
    const wasX = Math.abs(P_.prevX - lx) < 1.15 + PHY.HW;
    if (!wasX) { P_.lane = P_.prevLane; P_.x = P_.prevX; stumble('side'); return; }
    crash('barrier'); return;
  }
}
function pickups() {
  const P_ = PL;
  for (const p of OBJ.pickups) {
    if (p.taken) continue;
    if (Math.abs(P_.x - LX(p.lane)) > 1.1) continue;
    if (!(P_.s + 1.0 > p.s && P_.prevS - 1.0 < p.s)) continue;
    if (Math.abs(P_.y + 0.9 - p.y) > 2.2) continue;
    p.taken = true; p.mesh.visible = false;
    {
      PL.pw[p.type] = DUR[p.type];
      if (p.type === 'jetpack') { PL.jetCoinS = PL.s + 8; PL.jetLane = PL.lane; PL.rolling = 0; SFX.jetStart(); }
    }
    SFX.power();
    spark(LX(p.lane), p.y, -p.s, 0xffffff);
    emitFX(LX(p.lane), p.y, -p.s, 0xffffff, 14, 'burst');
  }
}
function powerEnded(k) {
  if (k === 'jetpack') { PL.invulnT = 2.0; PL.grounded = false; PL.vy = 0; SFX.jetStop(); }
  if (k === 'hover') { PL.hoverCd = HOVER_CD; }
}
function jetCoins() {
  // trail of sky coins while flying
  while (PL.jetCoinS < PL.s + 90 && PL.pw.jetpack > 1.2) {
    if (chance(0.06)) PL.jetLane = clamp(PL.jetLane + (chance(0.5) ? -1 : 1), 0, 2);
    addCoin(LX(PL.jetLane), PHY.JET_Y + 0.9, PL.jetCoinS);
    PL.jetCoinS += 2.6;
  }
}
const _tmpV = new THREE.Vector3();
function coinsUpdate(dt) {
  const P_ = PL, mag = P_.pw.magnet > 0;
  COINS.spin += dt * 4;
  _cq.setFromAxisAngle(_up, COINS.spin);
  const py = P_.y + 0.95;
  let n = 0;
  for (const c of COINS.list) {
    if (!c.alive) continue;
    const ds = c.s - P_.s;
    if (ds < -12) { kill(c); continue; }
    if (mag && ds < 22 && ds > -2 && Math.abs(c.x - P_.x) < 10) c.pull = true;
    if (c.pull) {
      c.x = damp(c.x, P_.x, 12, dt); c.y = damp(c.y, py, 12, dt); c.s = damp(c.s, P_.s + 0.3, 12, dt);
    }
    const dx = Math.abs(c.x - P_.x), dy = Math.abs(c.y - py);
    const hitS = c.s > P_.prevS - 0.7 && c.s < P_.s + 0.8;
    if (dx < 0.95 && dy < 1.35 && hitS) {
      P_.coins++; P_.score += 5 * mult(); SFX.coin(); spark(c.x, c.y, -c.s); emitFX(c.x, c.y, -c.s, 0xffd21f, 5, 'coin'); kill(c); continue;
    }
    if (ds < 230) {
      _cp.set(c.x, c.y, -c.s); _cm.compose(_cp, _cq, _cs); COINS.mesh.setMatrixAt(n++, _cm);
    }
  }
  COINS.mesh.count = n; COINS.mesh.instanceMatrix.needsUpdate = true;
}
function kill(c) { c.alive = false; COINS.free.push(c); }
function refreshCoinMatrices() {
  _cq.setFromAxisAngle(_up, COINS.spin); let n = 0;
  for (const c of COINS.list) { if (!c.alive || c.s - PL.s > 230) continue; _cp.set(c.x, c.y, -c.s); _cm.compose(_cp, _cq, _cs); COINS.mesh.setMatrixAt(n++, _cm); }
  COINS.mesh.count = n; COINS.mesh.instanceMatrix.needsUpdate = true;
}

/* visuals for the actors and camera */
function updateActors(dt, t, mode) {
  const P_ = PL, R = RIG;
  const z = -P_.s;
  R.root.position.set(P_.x, P_.y, z);
  P_.lean = damp(P_.lean, (LX(P_.lane) - P_.x) * 0.16, 12, dt);
  if (P_.outfitPop > 0) P_.outfitPop = Math.max(0, P_.outfitPop - dt);
  if (P_.boardPop > 0) P_.boardPop = Math.max(0, P_.boardPop - dt);
  let pose = 'idle';
  const hoverActive = P_.alive && P_.pw.hover > 0 && P_.pw.jetpack <= 0;
  if (mode === 'title') {
    if (P_.boardPreviewT > 0) {
      P_.boardPreviewT = Math.max(0, P_.boardPreviewT - dt);
      P_.faceY = damp(P_.faceY, 0.32, 5, dt);
      pose = 'hover';
    } else {
      P_.faceY = damp(P_.faceY, 0.25, 3, dt);
      pose = 'dance';
    }
  } else {
    P_.faceY = damp(P_.faceY, 0, 8, dt);
    if (!P_.alive) pose = 'fall';
    else if (P_.pw.jetpack > 0 || (P_.invulnT > 1.6 && !P_.grounded)) pose = 'fly';
    else if (P_.rolling > 0) pose = 'roll';
    else if (hoverActive) pose = 'hover';
    else if (!P_.grounded) pose = 'jump';
    else pose = 'run';
  }
  const titleLift = mode === 'title' && pose === 'hover' ? 0.34 : 0;
  R.root.position.set(P_.x, P_.y + titleLift, z);
  P_.phase += dt * (P_.speed * 0.5 + 2);
  poseRig(R, P_.phase, pose, pose === 'roll' ? 1 - P_.rolling / PHY.ROLL_T : t, 1);
  R.root.rotation.set(0, P_.faceY, -P_.lean);
  if (!P_.alive) { R.body.rotation.x = Math.min(P_.deadT * 3, 1.25); R.body.position.y = 0.1; }
  if (P_.landT > 0) { P_.landT -= dt; R.hips.position.y -= P_.landT * 0.5; }
  const baseScale = R._baseScale || (R._baseScale = R.body.scale.x || 1.15);
  R.body.scale.setScalar(P_.outfitPop > 0 ? baseScale * (1 + Math.sin((P_.outfitPop / 0.25) * Math.PI) * 0.14) : baseScale);
  // hoverboard attachment + carving animation
  if (R.boardAnchor && BOARD_MESH) {
    const popS = P_.boardPop > 0 ? 1 + Math.sin((P_.boardPop / 0.28) * Math.PI) * 0.22 : 1;
    BOARD_MESH.scale.setScalar(popS);
    if (pose !== 'hover') R.boardAnchor.position.set(0, 0, 0);
    if (mode === 'title') {
      R.boardAnchor.visible = true;
      if (pose === 'hover') {
        BOARD_MESH.position.set(0, 0, 0);
        BOARD_MESH.rotation.set(0.06, Math.sin(t * 2.8) * 0.14, Math.sin(t * 2.4) * 0.1);
      } else {
        BOARD_MESH.position.set(0.95, 1.14 + Math.sin(t * 3.1) * 0.08, -0.1);
        BOARD_MESH.rotation.set(-0.3, 0.45 + Math.sin(t * 1.4) * 0.2, 1.12);
      }
    } else if (hoverActive) {
      R.boardAnchor.visible = true;
      BOARD_MESH.position.set(0, 0, 0);
      const pitch = P_.grounded ? 0 : clamp(P_.vy * 0.025, -0.22, 0.32);
      BOARD_MESH.rotation.set(pitch, -P_.lean * 0.55, -P_.lean * 0.85);
    } else {
      R.boardAnchor.visible = false;
    }
  }
  flapTails(R, t, P_.speed);
  if (R.jetpack) R.jetpack.visible = P_.pw.jetpack > 0;
  if (R.flames) for (const f of R.flames) { const k = 0.8 + Math.random() * 0.5; f.scale.set(0.45 * k, 0.95 * k, 1); }
  if (R.springs) for (const s of R.springs) s.visible = P_.pw.sneakers > 0;
  // blink when invulnerable
  R.root.visible = !(P_.invulnT > 0 && P_.alive && Math.floor(t * 14) % 2 === 0);
  // guard + falcon
  const g = GUARD;
  P_.gX = damp(P_.gX, P_.x + (P_.lane === 2 ? -0.55 : 0.55), 5, dt);
  const gs = P_.s - P_.gDist;
  const gVisible = mode !== 'title' && P_.gDist < 4.2;
  g.root.visible = gVisible; FALCON.visible = gVisible;
  if (gVisible) {
    const gy = supportAt(gs, P_.gX);
    g.root.position.set(P_.gX, gy, -gs); g.root.rotation.set(0, 0, 0);
    poseRig(g, P_.phase * 0.95 + 1.3, P_.alive || P_.gDist > 1.4 ? 'run' : 'idle', t, 1.1);
    if (!P_.alive && P_.gDist < 1.6) { g.aL.sh.rotation.x = -1.6; g.aR.sh.rotation.x = -1.6; }
    FALCON.position.set(P_.gX + 2.4 * Math.sign(Math.sin(t * 0.4) + 0.001) + Math.sin(t * 1.3) * 0.6, gy + 3.1 + Math.sin(t * 2.1) * 0.3, -(gs + 1.2));
    const fl = Math.sin(t * 13) * 0.6, fl2 = Math.sin(t * 13 - 0.7) * 0.5; FALCON.userData.wL.rotation.z = fl; FALCON.userData.wR.rotation.z = -fl; FALCON.userData.wL2.rotation.z = fl2; FALCON.userData.wR2.rotation.z = -fl2;
    FALCON.rotation.set(0.1, 0, Math.sin(t * 1.3) * 0.2);
  }
}
function updateCamera(dt, mode, t) {
  const P_ = PL;
  const asp = camera.aspect, port = asp < 1;
  const baseFov = port ? 62 : 54;
  if (mode === 'title') {
    // hero view in front of the runner + hoverboard, framing the Riyadh corridor and skyscrapers cleanly above the wardrobe dock
    const tx = port ? 0.55 : 1.4, ty = port ? 2.25 : 2.05, tz = -(P_.s + (port ? 7.4 : 7.0));
    camera.position.set(damp(camera.position.x, tx, 3, dt), damp(camera.position.y, ty, 3, dt), damp(camera.position.z, tz, 3, dt));
    camera.lookAt(port ? 0.08 : -0.4, port ? 0.55 : 0.65, -(P_.s - 30));
    camera.fov = damp(camera.fov, port ? 62 : 53, 3, dt);
    P_.camBank = damp(P_.camBank, 0, 6, dt);
  } else {
    P_.camX = damp(P_.camX, P_.x * 0.92, 9, dt);
    const onRoof = P_.groundY > 1.5 ? 1 : 0;
    P_.camRoof = damp(P_.camRoof, onRoof, 4.5, dt);
    const refY = P_.pw.jetpack > 0 ? P_.y - 1.3 : P_.groundY + Math.max(0, P_.y - P_.groundY) * 0.32;
    P_.camY = damp(P_.camY, refY, 5.2, dt);
    const back = (port ? 8.1 : 7.9) + P_.camRoof * 0.65 + (P_.pw.hover > 0 ? 0.35 : 0);
    const up = (port ? 5.35 : 5.15) + P_.camRoof * 0.55;
    let cx = P_.camX, cy = P_.camY + up, cz = -(P_.s - back);
    if (P_.shake > 0) { P_.shake = Math.max(0, P_.shake - dt); const a = P_.shake * 0.5; cx += (Math.random() - 0.5) * a; cy += (Math.random() - 0.5) * a; }
    if (mode === 'intro') {
      // swing from the front of the runner round to behind him
      const k = smooth(clamp(G.introT / 0.9, 0, 1));
      const ang = Math.PI * (1 - k);
      const r = lerp(port ? 7.4 : 7.0, back, k);
      camera.position.set(cx + Math.sin(ang) * r * 0.35, lerp(2.25, cy, k), -(P_.s + Math.cos(ang) * -r));
    } else camera.position.set(cx, cy, cz);
    camera.lookAt(P_.camX, P_.camY + 1.15 + P_.camRoof * 0.35, -(P_.s + 14.5));
    P_.camBank = damp(P_.camBank, -P_.lean * 0.14, 10, dt);
    if (Math.abs(P_.camBank) > 0.0005) camera.rotateZ(P_.camBank);
    const fovBoost = (P_.pw.jetpack > 0 ? 6 : 0) + (P_.pw.hover > 0 ? 3.5 : 0) + Math.max(0, P_.speed - 18) * 0.14;
    camera.fov = damp(camera.fov, baseFov + fovBoost, 3.2, dt);
  }
  camera.updateProjectionMatrix();
}
