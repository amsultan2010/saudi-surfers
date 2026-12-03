/* ---------- scene, daylight lighting, Riyadh rail corridor, skyline & pooled 3D particles ---------- */
let renderer, scene, camera, hemi, sunLight, sky;
const WORLD = { shops: [], segs: [], via: [], viaTrains: [], side: [], towers: [], gantries: [], bridges: [], cars: [], marks: [], titleSkyline: [] };
const ENV = { t: 0, night: 0, sunDir: new THREE.Vector3(-0.56, 0.72, 0.41).normalize() };
const SKY = { top: '#1878e8', mid: '#56b4fa', hor: '#f5dcb8', fog: '#ecd7ba' };
const castAll = (o, rec = true) => o.traverse((m) => { if (m.isMesh && m.material !== MAT.emissiveVC) { m.castShadow = true; if (rec) m.receiveShadow = true; } });

function initRenderer(container) {
  renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setSize(container.clientWidth || innerWidth, container.clientHeight || innerHeight);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);
  scene = new THREE.Scene();
  // Crisp Riyadh daylight: clear across the entire visible corridor, gentle horizon blend beyond 380m
  scene.fog = new THREE.Fog(SKY.fog, 380, 1320);
  renderer.setClearColor(SKY.fog);
  camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.3, 3400);

  // Vibrant Subway Surfers daylight lighting: crisp toon shading contrast without blowing out whites
  hemi = new THREE.HemisphereLight(0x90d0ff, 0xe8b07a, 0.56); scene.add(hemi);
  const fill = new THREE.DirectionalLight(0xbce4ff, 0.16); fill.position.set(0.75, 0.45, 0.35); scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffe4b8, 0.14); rim.position.set(0.2, 0.55, -1); scene.add(rim);
  sunLight = new THREE.DirectionalLight(0xfff0d0, 0.72);
  sunLight.castShadow = true;
  const sc = sunLight.shadow.camera; sc.left = -22; sc.right = 22; sc.top = 38; sc.bottom = -18; sc.near = 1; sc.far = 190;
  const sm = matchMedia('(pointer: coarse)').matches ? 1024 : 2048; sunLight.shadow.mapSize.set(sm, sm); sunLight.shadow.bias = -0.0005; sunLight.shadow.normalBias = 0.025;
  scene.add(sunLight); scene.add(sunLight.target);

  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: {
      top: { value: new THREE.Color(SKY.top) },
      mid: { value: new THREE.Color(SKY.mid) },
      hor: { value: new THREE.Color(SKY.hor) },
      sunDir: { value: ENV.sunDir }
    },
    vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform vec3 top; uniform vec3 mid; uniform vec3 hor; uniform vec3 sunDir; varying vec3 vP;
      void main(){
        float y = clamp(vP.y, 0.0, 1.0);
        vec3 c = mix(hor, mid, smoothstep(0.0, 0.22, y));
        c = mix(c, top, smoothstep(0.18, 0.72, y));
        float d = max(dot(normalize(vP), normalize(sunDir)), 0.0);
        c += vec3(1.0, 0.94, 0.78) * (pow(d, 700.0) * 1.15 + pow(d, 10.0) * 0.16);
        gl_FragColor = vec4(c, 1.0);
      }`
  });
  sky = new THREE.Mesh(new THREE.SphereGeometry(2800, 48, 24), skyMat); sky.renderOrder = -1; scene.add(sky);

  const cloudTex = canvasTex(256, 128, (g) => {
    for (let i = 0; i < 9; i++) {
      const x = 40 + i * 22 + Math.random() * 10, y = 70 + Math.sin(i) * 12, r = 26 + Math.random() * 20;
      const gr = g.createRadialGradient(x, y, 2, x, y, r);
      gr.addColorStop(0, 'rgba(255,253,248,1)'); gr.addColorStop(0.7, 'rgba(255,250,242,.88)'); gr.addColorStop(1, 'rgba(255,246,236,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    }
  }, false);
  WORLD.clouds = [];
  for (let i = 0; i < 9; i++) {
    const c = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex, transparent: true, fog: false, depthWrite: false, opacity: 0.78 }));
    c.scale.set(rand(220, 400), rand(75, 120), 1); scene.add(c);
    WORLD.clouds.push({ c, x: rand(-1200, 1200), y: rand(340, 660), d: rand(1600, 2300) });
  }
  MAT.sand.fog = true; TEX.sand.repeat.set(260, 260);
  WORLD.ground = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000).rotateX(-Math.PI / 2), MAT.sand);
  WORLD.ground.position.y = -0.03; WORLD.ground.receiveShadow = true; scene.add(WORLD.ground);
}
function applyDay() { /* vibrant Riyadh daylight */ }

/* ---------- fast pooled 3D particle system ---------- */
const PART = { mesh: null, cap: 240, list: [], cursor: 0 };
const _pm = new THREE.Matrix4(), _pq = new THREE.Quaternion(), _pe = new THREE.Euler();
const _pp = new THREE.Vector3(), _ps = new THREE.Vector3(), _pc3 = new THREE.Color();

function initParticles() {
  const geo = new THREE.OctahedronGeometry(0.14, 0);
  const mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  PART.mesh = new THREE.InstancedMesh(geo, mat, PART.cap);
  PART.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  PART.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(PART.cap * 3), 3);
  PART.mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
  PART.mesh.frustumCulled = false;
  _pc3.setHex(0xffffff);
  for (let i = 0; i < PART.cap; i++) {
    PART.mesh.setColorAt(i, _pc3);
    PART.list.push({ alive: false, t: 0, life: 0.5, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, g: 0, drag: 1, s0: 1, s1: 0, rx: 0, ry: 0, vr: 0, col: 0xffffff });
  }
  PART.mesh.instanceColor.needsUpdate = true;
  PART.mesh.count = 0;
  scene.add(PART.mesh);
}
function clearParticles() {
  for (const p of PART.list) p.alive = false;
  if (PART.mesh) { PART.mesh.count = 0; PART.mesh.instanceMatrix.needsUpdate = true; }
}
function spawnParticles(x, y, z, color, count = 10, kind = 'burst') {
  if (!PART.mesh) return;
  const n = Math.max(1, Math.min(count | 0, 64));
  const defCol = kind === 'coin' ? 0xffd83b : kind === 'dust' ? 0xf0d4a8 : kind === 'hover' ? 0x38bdf8 : kind === 'shield' ? 0x38bdf8 : 0xffe066;
  const baseCol = color != null ? new THREE.Color(color).getHex() : defCol;

  for (let i = 0; i < n; i++) {
    const p = PART.list[PART.cursor];
    PART.cursor = (PART.cursor + 1) % PART.cap;
    p.alive = true; p.t = 0;
    p.x = x; p.y = y; p.z = z;
    p.rx = Math.random() * TAU; p.ry = Math.random() * TAU;
    p.vr = rand(4, 11) * (Math.random() < 0.5 ? -1 : 1);

    if (kind === 'coin') {
      const a = (i / n) * TAU + rand(-0.35, 0.35), sp = rand(2.4, 5.6);
      p.vx = Math.cos(a) * sp; p.vy = rand(2.8, 6.2); p.vz = Math.sin(a) * sp;
      p.g = -14; p.drag = 0.96; p.life = rand(0.34, 0.56);
      p.s0 = rand(0.85, 1.45); p.s1 = 0.05;
      p.col = i % 3 === 0 ? 0xfff8cc : baseCol;
    } else if (kind === 'dust') {
      const a = rand(0, TAU), sp = rand(1.4, 4.2);
      p.x += rand(-0.28, 0.28); p.y += rand(0.02, 0.16); p.z += rand(-0.22, 0.22);
      p.vx = Math.cos(a) * sp; p.vy = rand(0.9, 2.8); p.vz = Math.sin(a) * sp * 0.7 + rand(0.5, 2.2);
      p.g = -3.2; p.drag = 0.9; p.life = rand(0.28, 0.5);
      p.s0 = rand(0.95, 1.85); p.s1 = 0.1;
      p.col = i % 2 ? baseCol : 0xf9ebd2;
    } else if (kind === 'hover') {
      p.x += rand(-0.32, 0.32); p.y += rand(-0.04, 0.14); p.z += rand(0.1, 0.55);
      p.vx = rand(-0.9, 0.9); p.vy = rand(0.1, 0.9); p.vz = rand(3.5, 7.5);
      p.g = -0.8; p.drag = 0.94; p.life = rand(0.2, 0.38);
      p.s0 = rand(0.65, 1.15); p.s1 = 0.05;
      p.col = i % 3 === 0 ? 0xffffff : baseCol;
    } else if (kind === 'shield') {
      const ring = i < n * 0.6;
      const a = ring ? (i / Math.max(1, Math.floor(n * 0.6))) * TAU : rand(0, TAU);
      const sp = ring ? rand(11, 17) : rand(6, 13);
      p.vx = Math.cos(a) * sp;
      p.vy = ring ? rand(0.6, 2.4) : rand(3.5, 10.5);
      p.vz = Math.sin(a) * sp;
      p.g = ring ? -4 : -14; p.drag = 0.93; p.life = rand(0.45, 0.8);
      p.s0 = ring ? rand(1.5, 2.3) : rand(1.1, 1.9); p.s1 = 0.08;
      p.col = i % 3 === 0 ? 0xffffff : i % 3 === 1 ? baseCol : 0xffe066;
    } else {
      const a = rand(0, TAU), sp = rand(2.5, 6.8);
      p.vx = Math.cos(a) * sp; p.vy = rand(2.5, 7.0); p.vz = Math.sin(a) * sp;
      p.g = -16; p.drag = 0.96; p.life = rand(0.36, 0.66);
      p.s0 = rand(0.9, 1.6); p.s1 = 0.05;
      p.col = i % 4 === 0 ? 0xffffff : baseCol;
    }
  }
}
function updateParticles(dt) {
  if (!PART.mesh) return;
  let n = 0;
  const dragPow = dt > 0 ? dt * 60 : 0;
  for (const p of PART.list) {
    if (!p.alive) continue;
    p.t += dt;
    if (p.t >= p.life) { p.alive = false; continue; }
    if (dt > 0) {
      const dr = Math.pow(p.drag, dragPow);
      p.vx *= dr; p.vz *= dr;
      p.vy += p.g * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (p.y < 0.06) { p.y = 0.06; p.vy *= -0.25; }
      p.rx += p.vr * dt; p.ry += p.vr * 0.7 * dt;
    }
    const u = p.t / p.life;
    const sc = lerp(p.s0, p.s1, u * u);
    _pp.set(p.x, p.y, p.z);
    _pe.set(p.rx, p.ry, 0);
    _pq.setFromEuler(_pe);
    _ps.set(sc, sc, sc);
    _pm.compose(_pp, _pq, _ps);
    PART.mesh.setMatrixAt(n, _pm);
    _pc3.setHex(p.col);
    PART.mesh.setColorAt(n, _pc3);
    n++;
  }
  PART.mesh.count = n;
  PART.mesh.instanceMatrix.needsUpdate = true;
  if (PART.mesh.instanceColor) PART.mesh.instanceColor.needsUpdate = true;
}

/* ---------- world construction ---------- */
function disableFog(obj) {
  obj.traverse((o) => { if (o.material) for (const m of [].concat(o.material)) m.fog = false; });
}

function buildWorld() {
  for (let i = 0; i < NSEG; i++) {
    const g = new THREE.Group();
    const tr = new THREE.Mesh(GEO.segTrack, MAT.track); tr.receiveShadow = true;
    const wk = new THREE.Mesh(GEO.segWalk, MAT.paver); wk.receiveShadow = true;
    const vIdx = i % GEO.segVC.length;
    const vc = new THREE.Mesh(GEO.segVC[vIdx], MAT.toon); vc.castShadow = vc.receiveShadow = true;
    const lv = new THREE.Mesh(GEO.segLeaves[vIdx], MAT.leaves); lv.castShadow = true;
    const gl = new THREE.Mesh(GEO.segGlow[vIdx], MAT.emissiveVC);
    g.add(tr, wk, vc, lv, gl);
    scene.add(g); WORLD.segs.push({ g, s: 0 });
  }

  // close-up flanking Riyadh buildings lining both corridor sidewalks (Najdi shops, modern boutiques, neighborhood mosques)
  const prototypes = [];
  for (const d of lowDesigns()) prototypes.push({ g: makeStreetBuilding(d), len: d.d, w: d.w });
  for (let i = 0; i < 6; i++) { const m = makeModernShop(i); prototypes.push({ g: m, len: m.userData.len, w: m.userData.w }); }
  for (let i = 0; i < 3; i++) { const m = makeCorridorMosque(i); prototypes.push({ g: m, len: m.userData.len, w: m.userData.w }); }
  const totalShops = 92;
  for (let i = 0; i < totalShops; i++) {
    const p = prototypes[i % prototypes.length];
    const obj = i < prototypes.length ? p.g : p.g.clone();
    castAll(obj);
    obj.visible = false;
    scene.add(obj);
    WORLD.shops.push({ g: obj, s: -1e9, len: p.len, w: p.w });
  }
  shuffleInPlace(WORLD.shops);

  // backing Riyadh city fabric behind the corridor row (fills side alleys without blocking skyscrapers)
  const addSide = (g, kind, w) => { g.visible = false; castAll(g); scene.add(g); WORLD.side.push({ g, s: -1e9, len: g.userData.len || 20, w, kind }); };
  for (let i = 0; i < 16; i++) { const b = makeBackingBlock(i); addSide(b, 'block', b.userData.w * 0.5); }
  for (let i = 0; i < 6; i++) addSide(makeVilla(i), 'villa', 10);
  for (let i = 0; i < 4; i++) addSide(makeBillboard(i), 'billboard', 7);
  shuffleInPlace(WORLD.side);

  // distant mid-rise Riyadh office towers framing the iconic landmarks
  const keys = ['fGlassBlue', 'fGlassTeal', 'fGlassSky', 'fGlassSilver', 'fGlassBronze', 'fGlassDark'];
  for (let i = 0; i < 28; i++) {
    const w = rand(18, 30), d = rand(18, 30), h = rand(42, 96);
    const t = makeTower(w, h, d, keys[i % keys.length], pick(['crown', 'slant', 'plain'])); t.visible = false; scene.add(t);
    WORLD.towers.push({ g: t, s: -1e9, len: d, side: i % 2 ? 1 : -1 });
  }

  // overhead Najdi/Diriyah Souq Archways & Riyadh Metro Arched Overpass Bridges
  for (let i = 0; i < 5; i++) { const g = makeGantry(i); g.visible = false; castAll(g); scene.add(g); WORLD.gantries.push({ g, s: -1e9, len: g.userData.len || 2.4 }); }
  for (let i = 0; i < 3; i++) { const g = makeBridge(i); g.visible = false; castAll(g); scene.add(g); WORLD.bridges.push({ g, s: -1e9, len: g.userData.len }); }

  // hero Riyadh skyscrapers (fog disabled so every tower stays razor-sharp against the azure sky)
  for (const fn of LANDMARK_BUILDERS) {
    const g = fn(); g.visible = false; disableFog(g); scene.add(g);
    WORLD.marks.push({ g, s: -1e9, info: g.userData, announced: false });
  }
  // dramatic Riyadh skyline behind the runner on the Title Screen
  WORLD.titleMark = lmKingdom(); WORLD.titleMark.position.set(-56, DIM.STREET, 380); WORLD.titleMark.rotation.y = Math.PI + 0.25; disableFog(WORLD.titleMark); scene.add(WORLD.titleMark);
  const tFais = lmFaisaliah(); tFais.position.set(58, DIM.STREET, 465); tFais.rotation.y = Math.PI - 0.2; disableFog(tFais); scene.add(tFais);
  const tMajd = lmMajdoul(); tMajd.position.set(-108, DIM.STREET, 570); tMajd.rotation.y = Math.PI + 0.35; disableFog(tMajd); scene.add(tMajd);
  WORLD.titleSkyline = [tFais, tMajd];

  WORLD.kafdStation = lmKAFDStation(); WORLD.kafdStation.visible = false; disableFog(WORLD.kafdStation); scene.add(WORLD.kafdStation);
  initParticles();
}
function shuffleInPlace(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } }

const WS = { nextShop: { '-1': 0, '1': 0 }, next: { '-1': 0, '1': 0 }, nextT: { '-1': 0, '1': 0 }, nextGantry: 0, nextBridge: 0, markIdx: 0, nextMark: 0, landmarksPassed: 0 };
function resetWorld(s0) {
  WORLD.segs.forEach((r, i) => { r.s = s0 - 240 + i * SEG; r.g.position.z = -r.s; });
  WS.next['-1'] = WS.next['1'] = s0 - 230;
  WS.nextShop['-1'] = WS.nextShop['1'] = s0 - 220;
  WS.nextT['-1'] = WS.nextT['1'] = s0 - 140;
  for (const arr of [WORLD.shops, WORLD.side, WORLD.towers, WORLD.gantries, WORLD.bridges]) for (const r of arr) { r.s = -1e9; r.g.visible = false; }

  // frame the Title Screen behind s0 with a Souq Archway & Metro Bridge, then schedule next ones ahead
  if (WORLD.gantries[0]) { WORLD.gantries[0].s = s0 - 40; WORLD.gantries[0].g.position.z = -(s0 - 40); WORLD.gantries[0].g.visible = true; }
  if (WORLD.bridges[0]) { WORLD.bridges[0].s = s0 - 115; WORLD.bridges[0].g.position.z = -(s0 - 115); WORLD.bridges[0].g.visible = true; }
  WS.nextGantry = s0 + 95;
  WS.nextBridge = s0 + 215;

  // keep 2–4 famous Riyadh skyscrapers always towering visibly above the corridor rooftops
  WS.markIdx = 0; WS.nextMark = s0 + 340; WS.landmarksPassed = 0;
  for (const m of WORLD.marks) { m.s = -1e9; m.g.visible = false; }
  WORLD.kafdStation.visible = false; WORLD.kafdS = -1e9;
  placeNextMark(); placeNextMark(); placeNextMark(); placeNextMark();
  clearParticles();
  for (let i = 0; i < 65; i++) updateWorld(0, s0, 260);
}
function placeNextMark() {
  const m = WORLD.marks[WS.markIdx % WORLD.marks.length];
  WS.markIdx++;
  m.s = WS.nextMark; m.announced = false;
  const side = Math.sign(m.info.x);
  m.g.position.set(m.info.x, DIM.STREET, -m.s);
  m.g.rotation.y = m.info.near ? 0 : side > 0 ? -0.28 : 0.28;
  m.g.visible = true;
  if (m.info.short === 'KAFD') {
    WORLD.kafdS = m.s - 55;
    WORLD.kafdStation.position.set(WORLD.kafdStation.userData.x, DIM.STREET, -WORLD.kafdS);
    WORLD.kafdStation.visible = true;
  }
  WS.nextMark += m.info.near ? 280 : 340;
}
function blockedFar(side, s, pad = 0) {
  for (const m of WORLD.marks) {
    if (!m.g.visible || Math.sign(m.info.x) !== side) continue;
    const big = (m.info.short === 'KAFD' ? 185 : m.info.short === 'Kingdom Centre' ? 105 : 85) + pad;
    if (Math.abs(s - m.s) < big) return m.s + big;
  }
  if (side > 0 && Math.abs(s - WORLD.kafdS) < 68) return WORLD.kafdS + 68;
  return 0;
}
function spawnCar(c, ps, initial) {
  const lanes = [MX + 1.8, MX + 5.45, MX + 9.1];
  c.x = c.side * pick(lanes);
  if (c.side > 0) { c.v = rand(15, 25); c.s = ps + (initial ? rand(-10, 500) : rand(250, 600)); c.m.rotation.y = 0; }
  else { c.v = -rand(20, 30); c.s = ps + (initial ? rand(40, 800) : rand(500, 950)); c.m.rotation.y = Math.PI; }
  c.m.geometry = pick(AUTO_GEOS);
}
function updateWorld(dt, ps, behind = 14) {
  const cs = ps - behind;
  if (WORLD.titleMark) WORLD.titleMark.visible = behind > 100;
  WORLD.ground.position.set(0, -0.03, -ps);
  const far = (typeof TOUCH !== 'undefined' && TOUCH) ? 560 : 1e9;
  for (const r of WORLD.segs) { if (r.s + SEG < cs) { r.s += NSEG * SEG; r.g.position.z = -r.s; } r.g.visible = r.s - ps < far; }
  for (const r of WORLD.via) if (r.s + SEG < cs) { r.s += NSEG * SEG; r.g.position.z = -r.s; }
  for (const t of WORLD.viaTrains) {
    t.s += t.v * dt;
    if (t.v > 0 && (t.s < cs - 80 || t.s > ps + 900)) t.s = t.s < cs - 80 ? ps + rand(500, 800) : cs - 70;
    if (t.v < 0 && t.s < cs - 80) t.s = ps + rand(600, 1000);
    t.g.position.z = t.v > 0 ? -t.s - t.len : -t.s;
  }
  for (const b of WORLD.bridges) if (b.s + b.len < cs - 5 && WS.nextBridge < ps + 800) {
    b.s = WS.nextBridge; b.g.position.z = -b.s; b.g.visible = true; WS.nextBridge += rand(520, 760);
  }
  for (const side of [-1, 1]) {
    for (const r of WORLD.shops) {
      if (r.s > -1e8 && r.s + r.len > cs) continue;
      let s = WS.nextShop[side];
      for (const b of WORLD.bridges) if (b.s > -1e8 && s + r.len > b.s - 4 && s < b.s + b.len + 4) s = b.s + b.len + 4;
      if (s > ps + 760) break;
      r.s = s; r.g.visible = true;
      const base = side < 0 ? 31.6 : SX + 1.4;
      r.g.position.set(side * (base + r.w / 2), 0.05, -(s + r.len / 2));
      const q = Math.random();
      WS.nextShop[side] = s + r.len + (q < 0.7 ? rand(0.4, 3) : q < 0.9 ? rand(5, 10) : rand(25, 45));
      break;
    }
    for (const r of WORLD.side) {
      if (r.s > -1e8 && r.s + r.len > cs) continue;
      let s = WS.next[side];
      const blk = blockedFar(side, s + r.len / 2, 10); if (blk) s = blk;
      if (s > ps + 820) break;
      r.s = s; r.side = side; r.g.visible = true;
      const base = side < 0 ? 52 : 46;
      const x = side * (base + r.w + rand(0, 14));
      r.g.position.set(x, 0, -(s + r.len / 2));
      r.g.rotation.y = r.kind === 'billboard' ? -side * 0.45 : side > 0 ? 0 : Math.PI;
      WS.next[side] = s + r.len + rand(18, 55);
      break;
    }
    for (const t of WORLD.towers) {
      if (t.side !== side || t.s + t.len > cs) continue;
      let s = WS.nextT[side];
      const blk = blockedFar(side, s); if (blk) s = blk;
      if (s > ps + 1150) continue;
      t.s = s; t.g.visible = true;
      t.g.position.set(side * rand(70, 230), 0, -(s + t.len / 2));
      WS.nextT[side] = s + t.len * 0.6 + rand(15, 55);
    }
  }
  for (const g of WORLD.gantries) if (g.s < cs - 5 && WS.nextGantry < ps + 700) {
    if (WORLD.bridges.some((b) => Math.abs(b.s - WS.nextGantry) < 40)) WS.nextGantry += 60;
    g.s = WS.nextGantry; g.g.position.z = -g.s; g.g.visible = true; WS.nextGantry += rand(260, 400);
  }
  for (const c of WORLD.cars) {
    c.s += c.v * dt;
    if (c.side > 0 && (c.s < cs - 20 || c.s > ps + 750)) { if (c.s > ps + 750) { c.s = cs - 15; c.v = rand(24, 30); } else spawnCar(c, ps, false); }
    if (c.side < 0 && c.s < cs - 20) spawnCar(c, ps, false);
    c.m.position.set(c.x, 0.05, -c.s);
  }
  for (const m of WORLD.marks) {
    if (!m.g.visible) continue;
    if (!m.announced && ps > m.s - 150) { m.announced = true; WS.landmarksPassed++; if (window.onLandmark) onLandmark(m.info); }
    if (m.s < ps - 300) { m.g.visible = false; m.s = -1e9; }
  }
  if (WORLD.kafdStation.visible && WORLD.kafdS < ps - 150) WORLD.kafdStation.visible = false;
  if (WS.nextMark < ps + 1400) placeNextMark();
  sky.position.copy(camera.position);
  for (const c of WORLD.clouds) c.c.position.set(camera.position.x + c.x, c.y, camera.position.z - c.d);
  const fx = PL && PL.x || 0, fz = -(ps + 12);
  sunLight.target.position.set(fx * 0.5, 0, fz);
  sunLight.position.set(fx * 0.5 - ENV.sunDir.x * -100, ENV.sunDir.y * 100, fz - ENV.sunDir.z * -100);
}
function nextMarkInfo(ps) {
  let best = null;
  for (const m of WORLD.marks) if (m.g.visible && !m.announced && (!best || m.s < best.s)) best = m;
  return best;
}
