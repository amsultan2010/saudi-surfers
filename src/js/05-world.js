/* ---------- scene, daylight lighting, Riyadh rail corridor, skyline & pooled 3D particles ---------- */
let renderer, scene, camera, hemi, sunLight, sky;
const WORLD = { shops: [], segs: [], via: [], viaTrains: [], side: [], towers: [], gantries: [], bridges: [], cars: [], marks: [], titleSkyline: [] };
const ENV = { t: 0, night: 0, sunDir: new THREE.Vector3(-0.56, 0.72, 0.41).normalize() };
const SKY = { top: '#1f8cff', mid: '#59baff', hor: '#ffe2b3', fog: '#f4dec0' };
const castAll = (o, rec = true) => o.traverse((m) => { if (m.isMesh && m.material !== MAT.emissiveVC) { m.castShadow = true; if (rec) m.receiveShadow = true; } });

const _sunUp = new THREE.Vector3(0, 0, -1), _sunX = new THREE.Vector3(), _sunY = new THREE.Vector3(), _sunT = new THREE.Vector3();
function updateSunShadow(ps, isTitle) {
  if (!sunLight) return;
  const sc = sunLight.shadow.camera;
  const sm = sunLight.shadow.mapSize.x || 2048;
  const L = ENV.sunDir;
  _sunX.crossVectors(_sunUp, L).normalize();
  _sunY.crossVectors(L, _sunX).normalize();
  const texelW = (sc.right - sc.left) / sm;
  const texelH = (sc.top - sc.bottom) / sm;
  // Title screen faces +Z (toward Souq Archway & Metro Bridge); gameplay runs down -Z
  const runT = (typeof PL !== 'undefined' && PL && PL.runT) ? PL.runT : 0;
  const ahead = isTitle ? lerp(-42, 58, clamp(runT / 0.6, 0, 1)) : 58;
  _sunT.set(0, 0, -ps - ahead);
  // Snap target in light space to integer shadow-map texels so shadows stay 100% locked to the world
  const u = Math.round(_sunT.dot(_sunX) / texelW) * texelW;
  const v = Math.round(_sunT.dot(_sunY) / texelH) * texelH;
  const w = _sunT.dot(L);
  _sunT.set(0, 0, 0).addScaledVector(_sunX, u).addScaledVector(_sunY, v).addScaledVector(L, w);
  sunLight.target.position.copy(_sunT);
  sunLight.position.copy(_sunT).addScaledVector(L, 160);
  sunLight.target.updateMatrixWorld();
}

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

  // Vibrant Subway Surfers daylight lighting: warm golden sun against cool sky-blue hemisphere shadows
  hemi = new THREE.HemisphereLight(0x7cc4ff, 0xe69d5c, 0.54); scene.add(hemi);
  const fill = new THREE.DirectionalLight(0x9ed6ff, 0.14); fill.position.set(0.78, 0.42, 0.32); scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffe0a8, 0.14); rim.position.set(0.2, 0.55, -1); scene.add(rim);
  sunLight = new THREE.DirectionalLight(0xfff0d1, 0.82);
  sunLight.castShadow = true;
  const sc = sunLight.shadow.camera;
  sc.up.set(0, 0, -1); // align shadow frustum height along -Z rail corridor for full corridor coverage + sharp X resolution
  sc.left = -36; sc.right = 36; sc.top = 92; sc.bottom = -92; sc.near = 1; sc.far = 360;
  sc.updateProjectionMatrix();
  const sm = matchMedia('(pointer: coarse)').matches ? 1536 : 2048;
  sunLight.shadow.mapSize.set(sm, sm);
  sunLight.shadow.bias = -0.00045;
  sunLight.shadow.normalBias = 0.035;
  scene.add(sunLight); scene.add(sunLight.target);
  updateSunShadow(0, true);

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
  updateSunShadow(s0, true);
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

function updateWorld(dt, ps, behind = 14) {
  const cs = ps - behind;
  const showTitleSky = behind > 100;
  if (WORLD.titleMark) WORLD.titleMark.visible = showTitleSky;
  for (const tm of WORLD.titleSkyline) tm.visible = showTitleSky;

  WORLD.ground.position.set(0, -0.03, -ps);
  const far = (typeof TOUCH !== 'undefined' && TOUCH) ? 460 : 620;
  for (const r of WORLD.segs) { if (r.s + SEG < cs) { r.s += NSEG * SEG; r.g.position.z = -r.s; } r.g.visible = r.s - ps < far; }

  for (const b of WORLD.bridges) if (b.s + b.len < cs - 5 && WS.nextBridge < ps + 560) {
    b.s = WS.nextBridge; b.g.position.z = -b.s; b.g.visible = true; WS.nextBridge += rand(290, 400);
  }
  for (const g of WORLD.gantries) if (g.s + g.len < cs - 5 && WS.nextGantry < ps + 540) {
    if (WORLD.bridges.some((b) => b.g.visible && Math.abs(b.s - WS.nextGantry) < 42)) WS.nextGantry += 55;
    g.s = WS.nextGantry; g.g.position.z = -g.s; g.g.visible = true; WS.nextGantry += rand(175, 245);
  }

  for (const side of [-1, 1]) {
    for (const r of WORLD.shops) {
      if (r.s > -1e8 && r.s + r.len > cs) continue;
      let s = WS.nextShop[side];
      // keep flanking shopfronts clean around arched overpass bridge piers
      for (const b of WORLD.bridges) if (b.s > -1e8 && s + r.len > b.s - 2 && s < b.s + b.len + 2) s = b.s + b.len + 2;
      if (s > ps + 480) break;
      r.s = s; r.g.visible = true;
      r.g.position.set(side * (SX + r.w / 2), 0.36, -(s + r.len / 2));
      r.g.rotation.y = side > 0 ? 0 : Math.PI;
      const q = Math.random();
      WS.nextShop[side] = s + r.len + (q < 0.78 ? rand(0.35, 2.4) : rand(4.5, 8.5));
      break;
    }
    for (const r of WORLD.side) {
      if (r.s > -1e8 && r.s + r.len > cs) continue;
      let s = WS.next[side];
      const blk = blockedFar(side, s + r.len / 2, 12); if (blk) s = blk;
      if (s > ps + 560) break;
      r.s = s; r.side = side; r.g.visible = true;
      const x = side * (25 + r.w + rand(0, 10));
      r.g.position.set(x, 0.05, -(s + r.len / 2));
      r.g.rotation.y = r.kind === 'billboard' ? -side * 0.45 : side > 0 ? 0 : Math.PI;
      WS.next[side] = s + r.len + rand(6, 22);
      break;
    }
    for (const t of WORLD.towers) {
      if (t.side !== side || t.s + t.len > cs) continue;
      let s = WS.nextT[side];
      const blk = blockedFar(side, s, 18); if (blk) s = blk;
      if (s > ps + 1050) continue;
      t.s = s; t.g.visible = true;
      t.g.position.set(side * rand(72, 210), 0, -(s + t.len / 2));
      WS.nextT[side] = s + t.len * 0.65 + rand(22, 60);
    }
  }

  for (const m of WORLD.marks) {
    if (!m.g.visible) continue;
    if (!m.announced && ps > m.s - 150) { m.announced = true; WS.landmarksPassed++; if (window.onLandmark) onLandmark(m.info); }
    if (m.s < ps - 320) { m.g.visible = false; m.s = -1e9; }
  }
  if (WORLD.kafdStation.visible && WORLD.kafdS < ps - 150) WORLD.kafdStation.visible = false;
  if (WS.nextMark < ps + 1500) placeNextMark();

  updateParticles(dt);

  sky.position.copy(camera.position);
  for (const c of WORLD.clouds) c.c.position.set(camera.position.x + c.x, c.y, camera.position.z - c.d);
  updateSunShadow(ps, showTitleSky);
}
function nextMarkInfo(ps) {
  let best = null;
  for (const m of WORLD.marks) if (m.g.visible && !m.announced && (!best || m.s < best.s)) best = m;
  return best;
}
