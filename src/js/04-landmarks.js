/* ---------- Riyadh landmarks along the metro skyline (skyscrapers at 0.66 scale) ---------- */
const LSC = 0.66;
const LM_TEX = {};
const LM_MAT = {};

function lmTex(key, w, h, draw, repeat = true) {
  if (!LM_TEX[key]) LM_TEX[key] = canvasTex(w, h, draw, repeat);
  return LM_TEX[key];
}
function lmArchMat() {
  if (!LM_MAT.arch) {
    LM_MAT.arch = new THREE.MeshLambertMaterial({
      vertexColors: true,
      fog: false,
      emissive: 0x26344a,
      emissiveIntensity: 0.22
    });
  }
  return LM_MAT.arch;
}
function lmMetalMat(key, color, opts = {}) {
  if (!LM_MAT[key]) {
    LM_MAT[key] = new THREE.MeshPhongMaterial(Object.assign({
      color,
      shininess: 85,
      specular: 0xe6f2ff,
      emissive: color,
      emissiveIntensity: 0.16,
      fog: false
    }, opts));
  }
  return LM_MAT[key];
}
function lmGlassMat(key, tex, opts = {}) {
  if (!LM_MAT[key]) {
    LM_MAT[key] = new THREE.MeshPhongMaterial(Object.assign({
      map: tex,
      shininess: 92,
      specular: 0xd8f0ff,
      emissive: 0x1a385c,
      emissiveIntensity: 0.24,
      fog: false
    }, opts));
  }
  return LM_MAT[key];
}
function lmAccentMat(color) {
  const k = 'acc_' + color;
  if (!LM_MAT[k]) LM_MAT[k] = new THREE.MeshBasicMaterial({ color, fog: false });
  return LM_MAT[k];
}
function strutBetween(p0, p1, rTop, rBot, segs, col) {
  const len = p0.distanceTo(p1);
  const geo = new THREE.CylinderGeometry(rTop, rBot, len, segs);
  const dir = p1.clone().sub(p0).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  geo.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(q));
  const mid = p0.clone().add(p1).multiplyScalar(0.5);
  geo.translate(mid.x, mid.y, mid.z);
  return tint(geo, col);
}

function facadeTexMat(key, repX, repY, nightK = 0.9) {
  const t = TEX[key].clone(); t.needsUpdate = true; t.repeat.set(repX, repY);
  const n = TEX[key + 'N'].clone(); n.needsUpdate = true; n.repeat.set(repX * 0.5, repY * 0.5);
  return nightGlow(new THREE.MeshLambertMaterial({
    map: t,
    emissive: 0x1b3454,
    emissiveMap: n,
    emissiveIntensity: 0.22,
    fog: false
  }), nightK);
}
function glowMat(color, k = 1) {
  return lmAccentMat(color);
}
function flatGeo(g) { g = g.index ? g.toNonIndexed() : g; g.computeVertexNormals(); return g; }

/* ---------- crisp local procedural landmark facade textures ---------- */
function getKingdomTex() {
  return lmTex('kingdom', 512, 1024, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0.0, '#eef7ff');
    gr.addColorStop(0.18, '#a8d8f8');
    gr.addColorStop(0.42, '#62afe6');
    gr.addColorStop(0.60, '#cbe5f7');
    gr.addColorStop(0.80, '#4d92cc');
    gr.addColorStop(1.0, '#2e5d8f');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // curved cylindrical highlight down center, deeper cobalt at flanks
    const gx = g.createLinearGradient(0, 0, W, 0);
    gx.addColorStop(0, 'rgba(18,44,82,0.42)');
    gx.addColorStop(0.28, 'rgba(255,255,255,0.08)');
    gx.addColorStop(0.50, 'rgba(255,255,255,0.42)');
    gx.addColorStop(0.72, 'rgba(255,255,255,0.08)');
    gx.addColorStop(1, 'rgba(18,44,82,0.42)');
    g.fillStyle = gx; g.fillRect(0, 0, W, H);
    // stylized Subway Surfers diagonal sunlit sky reflection ribbons
    g.fillStyle = 'rgba(255,252,240,0.28)';
    for (const y0 of [H * 0.14, H * 0.50, H * 0.78]) {
      g.beginPath(); g.moveTo(0, y0 + 120); g.lineTo(W, y0 - 80); g.lineTo(W, y0 - 10); g.lineTo(0, y0 + 190); g.closePath(); g.fill();
    }
    // crisp floor-by-floor spandrel & vision-glass banding
    for (let y = 0; y < H; y += 10) {
      g.fillStyle = 'rgba(18,46,84,0.34)'; g.fillRect(0, y, W, 3);
      g.fillStyle = 'rgba(240,250,255,0.42)'; g.fillRect(0, y + 3, W, 1.5);
    }
    // crisp vertical aluminum curtain-wall mullions
    for (let x = 0; x < W; x += 12) {
      g.fillStyle = x % 48 === 0 ? 'rgba(235,248,255,0.55)' : 'rgba(220,240,255,0.26)';
      g.fillRect(x, 0, x % 48 === 0 ? 2 : 1, H);
    }
    // twin mechanical floor louver bands (real Kingdom Centre sky-lobby bands)
    for (const my of [H * 0.35, H * 0.65]) {
      g.fillStyle = '#254266'; g.fillRect(0, my - 10, W, 20);
      g.fillStyle = '#d4ecff'; g.fillRect(0, my - 11, W, 2); g.fillRect(0, my + 10, W, 2);
      g.fillStyle = 'rgba(130,210,255,0.35)';
      for (let ly = my - 7; ly < my + 9; ly += 4) g.fillRect(0, ly, W, 1.5);
    }
  });
}

function getFaisaliahTex() {
  return lmTex('faisaliah', 1024, 1024, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, '#f2eee4'); gr.addColorStop(0.55, '#dcd6c8'); gr.addColorStop(1, '#c0b8a6');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // alternating azure vision glass and bright silver-champagne sun-shade louvers
    for (let y = 0; y < H; y += 12) {
      g.fillStyle = '#4776a6'; g.fillRect(0, y, W, 5);
      g.fillStyle = 'rgba(190,232,255,0.38)'; g.fillRect(0, y, W, 2);
      g.fillStyle = '#f5f1e6'; g.fillRect(0, y + 5, W, 4);
      g.fillStyle = '#b9b2a2'; g.fillRect(0, y + 9, W, 3);
    }
    // vertical mullions + crisp sunlit sky diagonal gleam
    g.fillStyle = 'rgba(255,252,240,0.22)';
    g.beginPath(); g.moveTo(0, H * 0.45); g.lineTo(W, H * 0.05); g.lineTo(W, H * 0.22); g.lineTo(0, H * 0.62); g.closePath(); g.fill();
    const fw = W / 4;
    for (let f = 0; f < 4; f++) {
      const x0 = f * fw;
      // subtle vertical glass mullions inside each face
      g.fillStyle = 'rgba(255,255,255,0.26)';
      for (let m = 1; m < 8; m++) g.fillRect(x0 + m * fw / 8, 0, 2, H);
      // iconic architectural X/A-frame structural bracing across 6 mega-tiers
      g.strokeStyle = '#fbf8f1'; g.lineWidth = 10; g.lineJoin = 'round';
      for (let k = 0; k < 6; k++) {
        const y0 = H - (k + 1) * H / 6, y1 = H - k * H / 6;
        g.beginPath(); g.moveTo(x0 + 8, y1); g.lineTo(x0 + fw / 2, y0); g.lineTo(x0 + fw - 8, y1); g.stroke();
        g.beginPath(); g.moveTo(x0 + fw / 2, y0); g.lineTo(x0 + fw / 2, y1); g.stroke();
        // horizontal mega-tier transfer beam
        g.fillStyle = '#f8f4ea'; g.fillRect(x0, y0 - 4, fw, 8);
        g.fillStyle = 'rgba(60,70,85,0.28)'; g.fillRect(x0, y0 + 4, fw, 3);
      }
      // strong ivory corner columns framing each face
      g.fillStyle = '#faf7f0'; g.fillRect(x0, 0, 12, H); g.fillRect(x0 + fw - 12, 0, 12, H);
    }
  });
}

function getMajdoulTex() {
  return lmTex('majdoul', 512, 1024, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, W, 0);
    gr.addColorStop(0.0, '#1f6da8');
    gr.addColorStop(0.28, '#4db5ea');
    gr.addColorStop(0.50, '#a8e6ff');
    gr.addColorStop(0.72, '#3ea4dc');
    gr.addColorStop(1.0, '#1a5c94');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // crisp diagonal sunlight facets
    g.fillStyle = 'rgba(255,255,255,0.28)';
    for (let y = -120; y < H; y += 220) {
      g.beginPath(); g.moveTo(0, y + 90); g.lineTo(W, y); g.lineTo(W, y + 52); g.lineTo(0, y + 142); g.closePath(); g.fill();
    }
    // crisp white metallic floor-slab spandrels & turquoise glazing strips
    for (let y = 0; y < H; y += 24) {
      g.fillStyle = '#0e355c'; g.fillRect(0, y, W, 4);
      g.fillStyle = '#f2f9ff'; g.fillRect(0, y + 18, W, 6);
      g.fillStyle = '#8cc8e8'; g.fillRect(0, y + 16, W, 2);
    }
    // vertical reflective window mullions
    for (let x = 0; x < W; x += 16) {
      g.fillStyle = x % 64 === 0 ? 'rgba(245,252,255,0.65)' : 'rgba(210,240,255,0.32)';
      g.fillRect(x, 0, x % 64 === 0 ? 3 : 1.5, H);
    }
  });
}

function getPIFTex() {
  return lmTex('pif', 512, 1024, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, W, 0);
    gr.addColorStop(0.0, '#1b3860');
    gr.addColorStop(0.35, '#3b73a8');
    gr.addColorStop(0.50, '#7cc0ee');
    gr.addColorStop(0.65, '#3b73a8');
    gr.addColorStop(1.0, '#1b3860');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // sunlit crystalline highlight
    g.fillStyle = 'rgba(255,244,210,0.22)';
    g.beginPath(); g.moveTo(0, H * 0.35); g.lineTo(W, H * 0.08); g.lineTo(W, H * 0.25); g.lineTo(0, H * 0.52); g.closePath(); g.fill();
    // floor-by-floor glazing lines
    for (let y = 0; y < H; y += 10) {
      g.fillStyle = 'rgba(14,32,58,0.42)'; g.fillRect(0, y, W, 2.5);
      g.fillStyle = 'rgba(205,236,255,0.22)'; g.fillRect(0, y + 3, W, 1);
    }
    // bold KAFD PIF diamond exoskeletal tracery (outer + inner nested faceted ribs)
    const dh = H / 5;
    for (let k = 0; k < 5; k++) {
      const y0 = k * dh;
      // subtle triangular facet shading
      g.fillStyle = 'rgba(255,255,255,0.12)';
      g.beginPath(); g.moveTo(W / 2, y0); g.lineTo(W, y0 + dh / 2); g.lineTo(W / 2, y0 + dh / 2); g.closePath(); g.fill();
      g.fillStyle = 'rgba(10,24,48,0.18)';
      g.beginPath(); g.moveTo(0, y0 + dh / 2); g.lineTo(W / 2, y0 + dh); g.lineTo(W / 2, y0 + dh / 2); g.closePath(); g.fill();
      // crisp silver-white exoskeleton diamond ribs
      g.strokeStyle = '#eaf4ff'; g.lineWidth = 8;
      g.beginPath(); g.moveTo(W / 2, y0); g.lineTo(W, y0 + dh / 2); g.lineTo(W / 2, y0 + dh); g.lineTo(0, y0 + dh / 2); g.closePath(); g.stroke();
      // horizontal chord & secondary diagonal mullions
      g.strokeStyle = 'rgba(215,235,250,0.65)'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(0, y0 + dh / 2); g.lineTo(W, y0 + dh / 2); g.stroke();
      g.beginPath(); g.moveTo(W * 0.25, y0 + dh * 0.25); g.lineTo(W * 0.75, y0 + dh * 0.75); g.stroke();
      g.beginPath(); g.moveTo(W * 0.75, y0 + dh * 0.25); g.lineTo(W * 0.25, y0 + dh * 0.75); g.stroke();
    }
  });
}

function getKafdFacetTex(key, base, hi, rib) {
  return lmTex(key, 512, 512, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, W, H);
    gr.addColorStop(0, hi); gr.addColorStop(0.5, base); gr.addColorStop(1, hi);
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    const s = 64;
    for (let y = 0; y < H; y += s) {
      for (let x = 0; x < W; x += s) {
        g.fillStyle = ((x / s + y / s) % 2 === 0) ? 'rgba(255,255,255,0.16)' : 'rgba(10,28,55,0.16)';
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + s, y); g.lineTo(x + s / 2, y + s); g.closePath(); g.fill();
      }
    }
    for (let y = 0; y < H; y += 16) { g.fillStyle = 'rgba(15,35,60,0.22)'; g.fillRect(0, y, W, 2); }
    g.strokeStyle = rib; g.lineWidth = 4;
    for (let i = -W; i < W * 2; i += s) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i + H * 0.5, H); g.stroke();
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i - H * 0.5, H); g.stroke();
    }
    for (let y = 0; y <= H; y += s) { g.fillStyle = rib; g.fillRect(0, y - 2, W, 4); }
  });
}

function getKafdLatticeTex() {
  return lmTex('kafdLattice', 512, 512, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, W, H);
    gr.addColorStop(0, '#3a6f9e'); gr.addColorStop(0.5, '#68a9db'); gr.addColorStop(1, '#2d5982');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // Riyadh geometric Salmani sun-screen lattice
    const s = 64;
    for (let y = 0; y < H; y += s) {
      for (let x = 0; x < W; x += s) {
        const off = ((y / s) % 2) * (s / 2);
        g.fillStyle = 'rgba(20,38,62,0.32)';
        g.fillRect((x + off + 4) % W, y + 4, 42, 12);
        g.fillStyle = '#f8f4eb';
        g.fillRect((x + off) % W, y, 42, 11);
        g.fillRect((x + off) % W, y, 11, 52);
        g.fillStyle = '#e5dac7';
        g.fillRect((x + off + 18) % W, y + 24, 30, 12);
      }
    }
  });
}

function getLibraryTex() {
  return lmTex('library', 512, 512, (g, W, H) => {
    // deep sapphire glass interior with warm golden gallery glow
    const gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, '#2a5684'); gr.addColorStop(0.6, '#396f9c'); gr.addColorStop(1, '#6f5f42');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 32) { g.fillStyle = 'rgba(255,222,150,0.22)'; g.fillRect(0, y + 18, W, 10); }
    // iconic King Fahd National Library crisp white diamond tensile sails
    const s = 128;
    for (let r = -1; r <= 4; r++) {
      for (let c = -1; c <= 4; c++) {
        const cx = c * s + (r % 2 ? s / 2 : 0), cy = r * (s / 2);
        // subtle shadow behind sail
        g.fillStyle = 'rgba(12,26,44,0.35)';
        g.beginPath(); g.moveTo(cx, cy - 42); g.lineTo(cx + 50, cy + 4); g.lineTo(cx, cy + 50); g.lineTo(cx - 50, cy + 4); g.closePath(); g.fill();
        // upper sunlit half of diamond sail
        g.fillStyle = '#ffffff';
        g.beginPath(); g.moveTo(cx, cy - 46); g.lineTo(cx + 48, cy); g.lineTo(cx - 48, cy); g.closePath(); g.fill();
        // lower warm-cream half of diamond sail
        g.fillStyle = '#ece6da';
        g.beginPath(); g.moveTo(cx - 48, cy); g.lineTo(cx + 48, cy); g.lineTo(cx, cy + 46); g.closePath(); g.fill();
        // tensile cable tie-back node
        g.fillStyle = '#b9c6d4'; g.beginPath(); g.arc(cx, cy, 4.5, 0, TAU); g.fill();
      }
    }
  });
}

function getMOITex() {
  return lmTex('moi', 512, 512, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, W, H);
    gr.addColorStop(0, '#ffe3a3'); gr.addColorStop(0.45, '#c98e46'); gr.addColorStop(0.85, '#8c5a26'); gr.addColorStop(1, '#e6b86e');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // crisp diagonal sunlit amber reflection
    g.fillStyle = 'rgba(255,248,220,0.28)';
    g.beginPath(); g.moveTo(0, H * 0.6); g.lineTo(W * 0.7, 0); g.lineTo(W, 0); g.lineTo(W * 0.2, H); g.closePath(); g.fill();
    // strong limestone/sandstone horizontal floor spandrels
    for (let y = 0; y < H; y += 42) {
      g.fillStyle = '#f2e6cf'; g.fillRect(0, y, W, 11);
      g.fillStyle = 'rgba(70,40,15,0.35)'; g.fillRect(0, y + 11, W, 4);
    }
    // fluted vertical architectural mullions
    for (let x = 0; x < W; x += 24) {
      g.fillStyle = '#ecdcc0'; g.fillRect(x, 0, 4, H);
      g.fillStyle = 'rgba(65,38,14,0.24)'; g.fillRect(x + 4, 0, 2, H);
    }
  });
}

function getRafalTex() {
  return lmTex('rafal', 512, 1024, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, W, H);
    gr.addColorStop(0.0, '#7fd0ff');
    gr.addColorStop(0.35, '#2b79c6');
    gr.addColorStop(0.68, '#5eb3f0');
    gr.addColorStop(1.0, '#1d4f8c');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,250,235,0.26)';
    for (const y0 of [H * 0.12, H * 0.56]) {
      g.beginPath(); g.moveTo(0, y0 + 140); g.lineTo(W, y0 - 60); g.lineTo(W, y0 + 18); g.lineTo(0, y0 + 218); g.closePath(); g.fill();
    }
    // crisp floor-slab spandrels
    for (let y = 0; y < H; y += 14) {
      g.fillStyle = 'rgba(12,32,64,0.38)'; g.fillRect(0, y, W, 3);
      g.fillStyle = 'rgba(232,246,255,0.45)'; g.fillRect(0, y + 3, W, 2);
    }
    // signature Burj Rafal crisp silver vertical sun-shade fins
    for (let x = 0; x < W; x += 20) {
      g.fillStyle = '#eef6ff'; g.fillRect(x, 0, 4, H);
      g.fillStyle = 'rgba(15,35,70,0.32)'; g.fillRect(x + 4, 0, 2, H);
    }
  });
}

function lmKingdom() {
  const g = new THREE.Group();
  const H = 302, W = 32, top = 25.5, inn = 21.0, h0 = 0.675 * H, DEP = 16;
  const outer = (t) => W - (W - top) * Math.pow(t, 1.22);
  const archY = (x) => h0 + (H - h0) * Math.pow(Math.abs(x / inn), 2.15);
  const lens = (x) => 0.36 + 0.64 * Math.sqrt(Math.max(0, 1 - (x / (W + 0.8)) * (x / (W + 0.8))));

  // Main elliptical-plan tapered tower with true sweeping inverted parabolic crown cut
  const N = 64, sh = new THREE.Shape();
  sh.moveTo(-W, 0); sh.lineTo(W, 0);
  for (let i = 1; i <= N; i++) sh.lineTo(outer(i / N), H * i / N);
  for (let i = N - 1; i >= -N + 1; i--) { const x = inn * i / N; sh.lineTo(x, archY(x)); }
  for (let i = N; i >= 1; i--) sh.lineTo(-outer(i / N), H * i / N);
  let geo = new THREE.ExtrudeGeometry(sh, { depth: DEP * 2, bevelEnabled: false, curveSegments: 4, steps: 1 });
  geo.translate(0, 0, -DEP);
  if (geo.index) geo = geo.toNonIndexed();
  const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i);
    p.setZ(i, p.getZ(i) * lens(x));
    uv.setXY(i, (x + W) / (2 * W), y / H);
  }
  geo.computeVertexNormals();
  // Smooth curved front & back elliptical normals analytically
  const nr = geo.attributes.normal, eps = 0.01;
  for (let i = 0; i < nr.count; i++) {
    if (Math.abs(nr.getZ(i)) < 0.6) continue;
    const x = p.getX(i), sg = Math.sign(p.getZ(i)) || 1;
    const dz = sg * DEP * (lens(x + eps) - lens(x - eps)) / (2 * eps);
    const v = new THREE.Vector3(-dz, 0, sg).normalize();
    nr.setXYZ(i, v.x, v.y, v.z);
  }
  const glassMat = lmGlassMat('kingdomGlass', getKingdomTex(), { shininess: 105, specular: 0xe6f7ff, emissive: 0x1e4472, emissiveIntensity: 0.28 });
  g.add(new THREE.Mesh(geo, glassMat));

  // Luminous cyan/turquoise parabolic contour ribs + outer flank fins + Sky Bridge
  const metalParts = [];
  const glowParts = [];
  for (const sg of [-1, 1]) {
    const rimPts = [], ledPts = [];
    for (let i = -28; i <= 28; i++) {
      const x = inn * i / 28, y = archY(x), z = sg * (DEP * lens(x) + 0.35);
      rimPts.push(new THREE.Vector3(x, y, z));
      ledPts.push(new THREE.Vector3(x * 0.985, y + 0.3, z + sg * 0.45));
    }
    metalParts.push(tint(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rimPts), 64, 1.05, 8, false), 0xeaf4ff));
    glowParts.push(tint(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ledPts), 64, 0.72, 8, false), 0x3beeff));
  }
  // Outer tapered vertical aluminum spine ribs on both flanks + illuminated horn tips
  for (const sx of [-1, 1]) {
    const edgePts = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24, y = 20 + (H - 20) * t;
      edgePts.push(new THREE.Vector3(sx * (outer(y / H) + 0.45), y, 0));
    }
    metalParts.push(tint(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edgePts), 32, 1.1, 8, false), 0xf2f7fc));
    // Twin horn crest caps
    const topX = sx * ((top + inn) * 0.5);
    metalParts.push(P.box(top - inn + 1.4, 2.2, DEP * lens(topX) * 2.05, 0xf2f7fc, { x: topX, y: H + 0.8 }));
    glowParts.push(P.box(top - inn + 1.8, 1.1, DEP * lens(topX) * 2.15, 0x5ef2ff, { x: topX, y: H + 2.1 }));
  }

  // Twin recessed 3D mechanical floor sky-lobby bands wrapping the curved profile
  for (const fy of [0.35 * H, 0.65 * H]) {
    const wBand = outer(fy / H) + 0.45;
    for (let i = 0; i < 20; i++) {
      const t0 = -1 + (i / 20) * 2, t1 = -1 + ((i + 1) / 20) * 2;
      const x0 = t0 * wBand, x1 = t1 * wBand, xm = (x0 + x1) * 0.5;
      const dx = x1 - x0;
      for (const sg of [-1, 1]) {
        const z0 = sg * (DEP * lens(x0) + 0.35), z1 = sg * (DEP * lens(x1) + 0.35);
        const zm = (z0 + z1) * 0.5, ang = -Math.atan2(z1 - z0, dx), segL = Math.hypot(dx, z1 - z0) + 0.2;
        metalParts.push(P.box(segL, 3.6, 0.7, 0x264160, { x: xm, y: fy, z: zm, ry: ang }));
        metalParts.push(P.box(segL, 0.75, 0.95, 0xdff0ff, { x: xm, y: fy + 2.0, z: zm, ry: ang }));
        metalParts.push(P.box(segL, 0.75, 0.95, 0xdff0ff, { x: xm, y: fy - 2.0, z: zm, ry: ang }));
      }
    }
  }

  // Detailed enclosed glass Sky Bridge spanning the parabolic crown opening
  const by = 0.905 * H;
  const bx = inn * Math.pow((by - h0) / (H - h0), 1 / 2.15);
  const span = bx * 2 + 5.5;
  // Curved arched truss deck & roof canopy
  metalParts.push(
    P.box(span, 1.3, 13.4, 0xe8f2fc, { y: by - 3.0 }),
    P.box(span * 0.92, 1.1, 11.0, 0x8ea7c2, { y: by - 4.1 }),
    P.box(span + 1.2, 1.3, 14.0, 0xf4f9ff, { y: by + 3.1 }),
    P.box(span * 0.88, 1.0, 9.6, 0xdbe8f5, { y: by + 4.1 }),
    // Deep sapphire viewing gallery glass core
    P.box(span - 0.6, 5.1, 11.8, 0x1d4f82, { y: by }),
    // Structural anchor collars gripping both inner tower walls
    P.box(3.4, 8.8, 15.2, 0xdce7f2, { x: -bx - 1.1, y: by }),
    P.box(3.4, 8.8, 15.2, 0xdce7f2, { x: bx + 1.1, y: by })
  );
  // Crisp vertical panoramic window mullions on both sides of the Sky Bridge
  const mCount = 14;
  for (let i = 0; i <= mCount; i++) {
    const mx = -bx + (i / mCount) * (bx * 2);
    for (const sg of [-1, 1]) {
      metalParts.push(P.box(0.55, 5.2, 0.6, 0xf2f8ff, { x: mx, y: by, z: sg * 6.0 }));
    }
  }
  // Luminous cyan Sky Bridge under-light & crown light ribbons
  glowParts.push(
    P.box(span, 0.75, 13.8, 0x5ef2ff, { y: by - 3.6 }),
    P.box(span + 0.8, 0.7, 14.4, 0x8cf6ff, { y: by + 3.85 })
  );

  // Grand Riyadh Kingdom Mall curved limestone & glass podium
  const pod = [];
  // Stepped travertine plaza plinth
  pod.push(P.geo(new THREE.CylinderGeometry(81, 83, 4.5, 48, 1, false, -Math.PI * 0.56, Math.PI * 1.12), 0xe6dac4, { y: 2.25, z: 16 }));
  // Main sweeping curved alabaster podium body
  pod.push(P.geo(new THREE.CylinderGeometry(76, 77, 19, 48, 1, false, -Math.PI * 0.54, Math.PI * 1.08), 0xf4efe4, { y: 13.5, z: 16 }));
  // Recessed cerulean clerestory & mall display glass bands
  pod.push(P.geo(new THREE.CylinderGeometry(76.8, 76.8, 5.2, 48, 1, true, -Math.PI * 0.53, Math.PI * 1.06), 0x3a82c4, { y: 15.5, z: 16 }));
  pod.push(P.geo(new THREE.CylinderGeometry(77.3, 77.3, 4.0, 48, 1, true, -Math.PI * 0.53, Math.PI * 1.06), 0x5caae8, { y: 7.5, z: 16 }));
  // Sculpted overhanging cornice & parapet cap
  pod.push(P.geo(new THREE.CylinderGeometry(78.5, 78.5, 2.2, 48, 1, false, -Math.PI * 0.55, Math.PI * 1.10), 0xfbf8f2, { y: 23.6, z: 16 }));
  // Colonnade pilasters & landscaped oasis planters curving along the podium front
  for (let i = -7; i <= 7; i++) {
    const a = i * 0.21, px = Math.sin(a) * 77.6, pz = 16 + Math.cos(a) * 77.6;
    pod.push(P.box(2.2, 20.5, 2.2, 0xfaf6ee, { x: px, y: 13.0, z: pz, ry: a }));
    if (i % 2 === 0) pod.push(P.box(6.5, 2.2, 3.2, 0x3ba84b, { x: Math.sin(a) * 80.5, y: 5.4, z: 16 + Math.cos(a) * 80.5, ry: a }));
  }
  // Grand front glazed atrium entry canopy facing the tracks (+Z) & rear podium wing (-Z)
  pod.push(
    P.box(34, 15, 16, 0x4b94d4, { y: 11.5, z: 86 }),
    P.box(38, 2.4, 20, 0xfaf7f0, { y: 19.6, z: 88 }),
    P.box(36, 0.9, 18, 0xffcf40, { y: 18.2, z: 88 }),
    P.box(56, 16, 26, 0xefe9dc, { y: 8, z: -20 }),
    P.box(58, 4.5, 27, 0x4b94d4, { y: 11, z: -20 }),
    P.box(60, 1.8, 28, 0xfaf7f0, { y: 16.5, z: -20 })
  );

  g.add(new THREE.Mesh(merge(metalParts), lmArchMat()));
  g.add(new THREE.Mesh(merge(pod), lmArchMat()));
  g.add(new THREE.Mesh(merge(glowParts), lmAccentMat(0x46f0ff)));

  g.scale.setScalar(LSC);
  g.userData = { ar: 'برج المملكة', en: 'Kingdom Centre · 302 m', short: 'Kingdom Centre', x: 78, color: '#00a3e0' };
  return g;
}

function lmFaisaliah() {
  const g = new THREE.Group();
  const H = 267, R0 = 40, yCap = 0.62 * H, apex = 0.96 * H;
  // Iconic Foster gently convex-curved pyramid profile so the 4 arches cradle The Globe cleanly
  const rAt = (y) => R0 * Math.pow(Math.max(0, 1 - y / apex), 0.72);

  // Sculpted 4-sided curved tapering tower body
  const body = new THREE.CylinderGeometry(1, 1, yCap, 4, 24, false);
  body.rotateY(Math.PI / 4);
  body.translate(0, yCap / 2, 0);
  const bp = body.attributes.position;
  for (let i = 0; i < bp.count; i++) {
    const y = bp.getY(i), r = rAt(y);
    bp.setX(i, bp.getX(i) * r);
    bp.setZ(i, bp.getZ(i) * r);
  }
  const bodyMat = lmGlassMat('faisaliahBody', getFaisaliahTex(), { shininess: 65, specular: 0xfff0d4, emissive: 0x3b3428, emissiveIntensity: 0.22 });
  g.add(new THREE.Mesh(flatGeo(body), bodyMat));

  const parts = [];
  const goldParts = [];
  const glowParts = [];
  const globeY = 0.735 * H, globeR = 11.4;

  // 4 sweeping sculptural curved ivory corner mega-columns from base all the way to apex
  const steps = 18;
  for (let k = 0; k < 4; k++) {
    const a = Math.PI / 4 + k * Math.PI / 2;
    const ca = Math.cos(a), sa = Math.sin(a);
    for (let s = 0; s < steps; s++) {
      const y0 = (s / steps) * apex, y1 = ((s + 1) / steps) * apex;
      const r0 = rAt(y0) * 1.035, r1 = rAt(y1) * 1.035;
      const p0 = new THREE.Vector3(ca * r0, y0, sa * r0);
      const p1 = new THREE.Vector3(ca * r1, y1, sa * r1);
      const rad0 = lerp(2.85, 1.35, s / steps), rad1 = lerp(2.85, 1.35, (s + 1) / steps);
      parts.push(strutBetween(p0, p1, rad1, rad0, 10, 0xf7f3ea));
    }

    // Center vertical architectural spine fin climbing each of the 4 shaft faces
    const af = k * Math.PI / 2;
    const fSteps = 10;
    for (let s = 0; s < fSteps; s++) {
      const y0 = (s / fSteps) * yCap, y1 = ((s + 1) / fSteps) * yCap;
      const d0 = rAt(y0) * Math.SQRT1_2 + 0.5, d1 = rAt(y1) * Math.SQRT1_2 + 0.5;
      const p0 = new THREE.Vector3(Math.cos(af) * d0, y0, Math.sin(af) * d0);
      const p1 = new THREE.Vector3(Math.cos(af) * d1, y1, Math.sin(af) * d1);
      parts.push(strutBetween(p0, p1, 0.85, 0.95, 6, 0xefe9dc));
    }

    // Horizontal radial cradle arms anchoring the Golden Globe directly to the 4 corner arches
    const grLeg = rAt(globeY) * 1.035;
    parts.push(strutBetween(
      new THREE.Vector3(ca * (globeR - 0.5), globeY, sa * (globeR - 0.5)),
      new THREE.Vector3(ca * grLeg, globeY, sa * grLeg),
      0.85, 0.85, 8, 0xf2ede2
    ));
  }

  // Open steel lattice crown above & below The Globe (zero beams clipping through the sphere!)
  const ringHeights = [yCap, 0.825 * H, 0.895 * H];
  for (let ti = 0; ti < ringHeights.length; ti++) {
    const ty = ringHeights[ti], tr = rAt(ty) * 1.035;
    for (let k = 0; k < 4; k++) {
      const a0 = Math.PI / 4 + k * Math.PI / 2, a1 = a0 + Math.PI / 2;
      const q0 = new THREE.Vector3(Math.cos(a0) * tr, ty, Math.sin(a0) * tr);
      const q1 = new THREE.Vector3(Math.cos(a1) * tr, ty, Math.sin(a1) * tr);
      parts.push(strutBetween(q0, q1, 1.05, 1.05, 8, 0xf2ede2));
      if (ti >= 1 && ti < ringHeights.length - 1) {
        const ny = ringHeights[ti + 1], nr = rAt(ny) * 1.035;
        const n0 = new THREE.Vector3(Math.cos(a0) * nr, ny, Math.sin(a0) * nr);
        const n1 = new THREE.Vector3(Math.cos(a1) * nr, ny, Math.sin(a1) * nr);
        parts.push(strutBetween(q0, n1, 0.65, 0.65, 6, 0xe8e2d5));
        parts.push(strutBetween(q1, n0, 0.65, 0.65, 6, 0xe8e2d5));
      }
      if (ti === 0) {
        // V-braces rising from yCap deck corners up to globe cradle collar
        const my = globeY - globeR - 1.5, mr = 5.4;
        parts.push(strutBetween(q0, new THREE.Vector3(Math.cos(a0) * mr, my, Math.sin(a0) * mr), 0.75, 0.9, 6, 0xe8e2d5));
      }
    }
  }

  // Sky-deck transfer platform & central globe pedestal column
  const capW = rAt(yCap) * Math.SQRT2 * 1.02;
  parts.push(
    P.box(capW, 3.6, capW, 0xe8e3d8, { y: yCap }),
    P.box(capW * 0.86, 4.8, capW * 0.86, 0x3b71a6, { y: yCap + 3.8 }),
    P.cyl(4.4, 6.0, globeY - yCap - globeR + 2, 16, 0xdfe4ea, { y: (yCap + globeY - globeR) * 0.5 }),
    // Crown apex cap & stepped steel spire mast
    P.cone(4.8, 12, 4, 0xf5f1e6, { y: apex + 3.5, ry: Math.PI / 4 }),
    P.cyl(2.2, 2.8, 3.5, 12, 0xe4dfd2, { y: apex + 10.5 }),
    P.cyl(0.45, 1.65, 38, 12, 0xfaf7f0, { y: apex + 29 })
  );
  // Crisp illuminated golden-white spire tip & crown accent collar
  glowParts.push(
    P.cyl(0.75, 0.95, 14, 10, 0xffe478, { y: apex + 43 }),
    P.sph(1.9, 0xfff5c0, { y: apex + 49.5 }, 12, 10),
    P.tor(capW * 0.56, 0.75, 8, 28, TAU, 0xffd54f, { y: yCap + 1.8, rx: Math.PI / 2 })
  );

  // Iconic Al Faisaliah Center podium + sculpted blue-glass faceted banquet pyramid
  parts.push(
    P.box(126, 4.5, 96, 0xd8c6a8, { y: 2.25 }),
    P.box(118, 13, 88, 0xefe5d2, { y: 10.5 }),
    P.box(120, 4.2, 90, 0x4586bf, { y: 10.5 }),
    P.box(122, 2.2, 92, 0xfbf7ee, { y: 17.6 }),
    // Sculpted blue-glass pyramid pavilion beside the tower
    P.cone(33, 30, 4, 0x5caae0, { x: 35, y: 31, z: 12, ry: Math.PI / 4 }),
    P.box(46, 3.2, 46, 0xf5efe2, { x: 35, y: 17, z: 12 }),
    // Grand entrance glass canopy facing tracks
    P.box(34, 10, 14, 0x4c93cc, { y: 9, z: 48 }),
    P.box(38, 2.0, 18, 0xfbf7ee, { y: 15, z: 50 })
  );
  // Crisp silver corner edge ribs on the blue-glass pyramid
  for (let k = 0; k < 4; k++) {
    const a = k * Math.PI / 2;
    const p0 = new THREE.Vector3(35 + Math.cos(a) * 32.5, 17, 12 + Math.sin(a) * 32.5);
    const p1 = new THREE.Vector3(35, 46.2, 12);
    parts.push(strutBetween(p0, p1, 0.45, 0.85, 6, 0xf4f8fc));
  }

  // Iconic gleaming Golden Geodesic Sphere ("The Globe")
  const globeMat = new THREE.MeshPhongMaterial({
    color: 0xf4b424,
    emissive: 0x995806,
    emissiveIntensity: 0.5,
    shininess: 135,
    specular: 0xfff7c4,
    fog: false
  });
  const globe = new THREE.Mesh(new THREE.SphereGeometry(globeR, 36, 26), globeMat);
  globe.position.y = globeY;
  g.add(globe);

  // Faceted geodesic wireframe cage cradling the sphere
  const cageMat = new THREE.MeshBasicMaterial({ color: 0xffeb9c, wireframe: true, fog: false });
  const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(globeR + 0.35, 1), cageMat);
  cage.position.y = globeY;
  g.add(cage);

  // Sculpted champagne-gold meridian & equatorial dining-deck structural rings on The Globe
  goldParts.push(
    P.tor(globeR + 0.42, 0.68, 10, 40, TAU, 0xfff0b3, { y: globeY, rx: Math.PI / 2 }),
    P.tor(globeR * 0.86, 0.48, 8, 36, TAU, 0xffe07a, { y: globeY + globeR * 0.5, rx: Math.PI / 2 }),
    P.tor(globeR * 0.86, 0.48, 8, 36, TAU, 0xffe07a, { y: globeY - globeR * 0.5, rx: Math.PI / 2 }),
    P.tor(globeR + 0.32, 0.42, 8, 36, TAU, 0xf7e7be, { y: globeY, ry: Math.PI / 4 }),
    P.tor(globeR + 0.32, 0.42, 8, 36, TAU, 0xf7e7be, { y: globeY, ry: -Math.PI / 4 })
  );

  g.add(new THREE.Mesh(merge(parts), lmArchMat()));
  g.add(new THREE.Mesh(merge(goldParts), lmMetalMat('faisaliahGold', 0xffd76a, { shininess: 120, specular: 0xffffff, emissiveIntensity: 0.3 })));
  g.add(new THREE.Mesh(merge(glowParts), lmAccentMat(0xffe26a)));

  g.scale.setScalar(LSC);
  g.userData = { ar: 'برج الفيصلية', en: 'Al Faisaliah Tower · 267 m', short: 'Al Faisaliah', x: -72, color: '#ffc400' };
  return g;
}

function lmLibrary() {
  // King Fahd National Library: crisp cube wrapped in 3D white diamond tensile sails crowning the heritage dome
  const g = new THREE.Group();
  const tex = getLibraryTex().clone(); tex.needsUpdate = true; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(6, 2);
  const fm = lmGlassMat('libFacade', tex, { shininess: 70, specular: 0xeaf6ff, emissive: 0x26384e, emissiveIntensity: 0.25 });
  const roofMat = lmMetalMat('libRoof', 0xefe6d5, { shininess: 20, emissiveIntensity: 0.16 });
  const box = new THREE.Mesh(new THREE.BoxGeometry(64, 24, 64), [fm, fm, roofMat, roofMat, fm, fm]);
  box.position.y = 14;
  g.add(box);

  const parts = [];
  const glow = [];
  // Stepped sandstone cultural plaza & grand glazed colonnade base
  parts.push(
    P.box(76, 2.2, 76, 0xd8c6a8, { y: 1.1 }),
    P.box(70, 2.0, 70, 0xf2eadb, { y: 3.0 }),
    // Deep crisp alabaster cantilevered roof cornice
    P.box(70, 2.2, 70, 0xfbf8f2, { y: 26.8 }),
    P.box(68, 1.0, 68, 0xd9cbb0, { y: 25.4 }),
    // Corner white structural frame piers
    ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([sx, sz]) => P.box(2.4, 25.5, 2.4, 0xfbf8f2, { x: sx * 32.4, y: 14.5, z: sz * 32.4 })),
    // Lush emerald park planter strips lining the cultural square
    P.box(68, 1.4, 4.0, 0x3eb05a, { y: 2.8, z: 36.2 }),
    P.box(4.0, 1.4, 68, 0x3eb05a, { x: -36.2, y: 2.8 })
  );

  // 3D architectural diamond tensile space-frame mullions proud of the two player-facing facades (-X and +Z)
  for (let i = 0; i < 6; i++) {
    const u0 = -30 + i * 12, u1 = u0 + 12;
    // +Z front facade diamond ribs
    parts.push(
      strutBetween(new THREE.Vector3(u0, 3.2, 32.6), new THREE.Vector3(u1, 25.6, 32.6), 0.35, 0.35, 6, 0xffffff),
      strutBetween(new THREE.Vector3(u1, 3.2, 32.6), new THREE.Vector3(u0, 25.6, 32.6), 0.35, 0.35, 6, 0xffffff)
    );
    // -X corridor-facing facade diamond ribs
    parts.push(
      strutBetween(new THREE.Vector3(-32.6, 3.2, u0), new THREE.Vector3(-32.6, 25.6, u1), 0.35, 0.35, 6, 0xffffff),
      strutBetween(new THREE.Vector3(-32.6, 3.2, u1), new THREE.Vector3(-32.6, 25.6, u0), 0.35, 0.35, 6, 0xffffff)
    );
  }

  // Iconic preserved heritage central ribbed limestone dome rising above the modern tensile cube
  parts.push(
    P.cyl(18.5, 19.5, 4.8, 16, 0xe8ddc6, { y: 29.5 }),
    P.cyl(19.0, 19.0, 2.0, 16, 0x3288b8, { y: 29.8 }),
    P.cyl(19.6, 19.6, 1.2, 16, 0xfaf5eb, { y: 32.2 }),
    P.sph(16.5, 0xf3ead8, { y: 31.8 }, 24, 14),
    P.cyl(2.6, 3.4, 3.2, 12, 0xe8ddc6, { y: 48.2 }),
    P.cone(1.6, 5.5, 10, 0xffcc42, { y: 52.0 })
  );
  // 12 crisp raised heritage ribs curving over the central dome
  for (let k = 0; k < 6; k++) {
    parts.push(P.tor(16.7, 0.42, 6, 24, Math.PI, 0xfbf7ee, { y: 31.8, ry: k * Math.PI / 6 }));
  }

  // Luminous warm-gold base gallery ribbon & emerald-cyan dome accent ring
  glow.push(
    P.box(65.4, 1.3, 65.4, 0xffe4a0, { y: 3.4 }),
    P.tor(18.8, 0.5, 6, 32, TAU, 0x52f09a, { y: 32.5, rx: Math.PI / 2 })
  );

  g.add(new THREE.Mesh(merge(parts), lmArchMat()));
  g.add(new THREE.Mesh(merge(glow), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })));
  g.position.y = DIM.STREET;
  g.userData = { ar: 'مكتبة الملك فهد الوطنية', en: 'King Fahd National Library', short: 'National Library', x: 60, color: '#43b02a', near: true };
  return g;
}

function lmMajdoul() {
  const g = new THREE.Group();
  const H = 245, W = 36, D = 24, TW = Math.PI * 0.75; // true 135° helical twist!
  const twistAt = (y) => (y / H) * TW;
  const taper = (y) => 1 - (y / H) * 0.14;
  // Slightly chamfered elliptical-rectangular cross-section for crisp light facets
  const geo = new THREE.BoxGeometry(W, H, D, 6, 96, 4);
  geo.translate(0, H / 2, 0);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), a = twistAt(y), k = taper(y);
    let x = p.getX(i), z = p.getZ(i);
    const nx = Math.abs(x) / (W / 2), nz = Math.abs(z) / (D / 2);
    const ch = (nx > 0.82 && nz > 0.82) ? 0.92 : 1.0;
    x *= k * ch; z *= k * ch;
    const ca = Math.cos(a), sa = Math.sin(a);
    p.setXYZ(i, x * ca - z * sa, y, x * sa + z * ca);
  }
  geo.computeVertexNormals();
  const tex = getMajdoulTex().clone(); tex.needsUpdate = true; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(1, 10);
  const bodyMat = lmGlassMat('majdoulGlass', tex, { shininess: 110, specular: 0xdff6ff, emissive: 0x164a72, emissiveIntensity: 0.28 });
  g.add(new THREE.Mesh(geo, bodyMat));

  const fins = [];
  const glowParts = [];
  // 28 chamfered metallic twisted floor-slab ledges hugging the helical profile
  for (let tier = 2; tier <= 29; tier++) {
    const y = (tier / 30) * H;
    const a = twistAt(y), k = taper(y);
    const isSky = tier % 7 === 0;
    const col = isSky ? 0xffffff : 0xdbe9f6;
    const hSlab = isSky ? 1.8 : 0.95;
    fins.push(P.box(W * k + 1.3, hSlab, D * k + 1.3, col, { y, ry: -a }));
  }

  // 4 bold pearl-silver helical structural corner fins + 2 glowing turquoise accent ribs
  const corners = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  corners.forEach(([cx, cz], idx) => {
    const pts = [], ledPts = [];
    for (let i = 0; i <= 48; i++) {
      const y = H * i / 48, a = twistAt(y), k = taper(y);
      const x = cx * (W * 0.47) * k, z = cz * (D * 0.47) * k;
      const ca = Math.cos(a), sa = Math.sin(a);
      const rx = x * ca - z * sa, rz = x * sa + z * ca;
      pts.push(new THREE.Vector3(rx, y, rz));
      if (idx === 0 || idx === 3) ledPts.push(new THREE.Vector3(rx * 1.035, y, rz * 1.035));
    }
    fins.push(tint(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 84, 1.15, 8, false), 0xf4f8fc));
    if (ledPts.length) glowParts.push(tint(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ledPts), 84, 0.55, 6, false), 0x38fff2));
  });

  // Helical center-face diagonal ribs along the broad sides for extra architectural rhythm
  for (const cz of [-1, 1]) {
    const pts = [];
    for (let i = 0; i <= 40; i++) {
      const y = H * i / 40, a = twistAt(y), k = taper(y);
      const z = cz * (D * 0.505) * k;
      pts.push(new THREE.Vector3(-z * Math.sin(a), y, z * Math.cos(a)));
    }
    fins.push(tint(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, 0.65, 6, false), 0xe6f1fa));
  }

  // Sculpted twisted penthouse crown & twin sleek spires
  const topA = -twistAt(H), topK = taper(H);
  fins.push(
    P.box(W * topK * 0.94, 4.2, D * topK * 0.94, 0xeef5fc, { y: H + 2.1, ry: topA }),
    P.cyl(10.5, 12.2, 6.5, 24, 0x3b86c4, { y: H + 6.8 }),
    P.cyl(11.4, 11.4, 1.4, 24, 0xf6f9fc, { y: H + 10.4 }),
    P.cyl(5.8, 7.2, 5.0, 20, 0xdce8f4, { y: H + 13.0 }),
    P.cyl(0.4, 1.1, 20, 8, 0xf6f9fc, { x: -3.2, y: H + 23.5 }),
    P.cyl(0.35, 0.9, 15, 8, 0xf6f9fc, { x: 3.2, y: H + 21.0 })
  );
  glowParts.push(
    P.tor(11.7, 0.65, 8, 32, TAU, 0x3ef7ec, { y: H + 10.4, rx: Math.PI / 2 }),
    P.sph(1.3, 0x80fff7, { x: -3.2, y: H + 33.8 }, 10, 8)
  );

  // Stepped modern Riyadh sandstone & turquoise glass podium
  fins.push(
    P.box(96, 4.2, 68, 0xd8c6a8, { y: 2.1 }),
    P.box(88, 12.5, 58, 0xf2eadb, { y: 9.8 }),
    P.box(90, 4.4, 60, 0x2d94b8, { y: 9.8 }),
    P.box(92, 2.0, 62, 0xfaf7f0, { y: 16.8 }),
    P.box(34, 9.0, 14, 0x38a6cc, { y: 8.0, z: 34 }),
    P.box(38, 1.8, 18, 0xfaf7f0, { y: 13.2, z: 36 })
  );
  glowParts.push(P.box(36, 0.7, 16, 0x42fff2, { y: 12.2, z: 36 }));

  g.add(new THREE.Mesh(merge(fins), lmArchMat()));
  g.add(new THREE.Mesh(merge(glowParts), lmAccentMat(0x38f7ec)));

  g.scale.setScalar(LSC);
  g.userData = { ar: 'برج المجدول', en: 'Al Majdoul Tower · 245 m', short: 'Al Majdoul', x: -68, color: '#00b3a6' };
  return g;
}

function lmMOI() {
  // Ministry of Interior: iconic inverted truncated pyramid with flaring sandstone buttresses & grand ribbed dome
  const g = new THREE.Group();
  const H = 54, baseY = 12, rBot = 36, rTop = 68;
  const body = new THREE.CylinderGeometry(rTop, rBot, H, 4, 8, false);
  body.rotateY(Math.PI / 4);
  body.translate(0, baseY + H / 2, 0);
  const tex = getMOITex().clone(); tex.needsUpdate = true; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(10, 4);
  const bodyMat = lmGlassMat('moiBronze', tex, { shininess: 95, specular: 0xffecc0, emissive: 0x4a3014, emissiveIntensity: 0.25 });
  g.add(new THREE.Mesh(flatGeo(body), bodyMat));

  const parts = [];
  const glow = [];

  // Monumental stepped sandstone base & colonnade podium
  parts.push(
    P.box(74, 3.2, 74, 0xd6c3a4, { y: 1.6 }),
    P.box(62, 9.2, 62, 0xeadec7, { y: 7.6 }),
    P.box(64, 3.2, 64, 0x3b6e9e, { y: 7.6 }),
    P.box(66, 1.4, 66, 0xfaf5ea, { y: 12.6 })
  );

  // 4 sculpted outward-flaring sandstone corner buttresses climbing the inverted pyramid edges
  for (let k = 0; k < 4; k++) {
    const a = Math.PI / 4 + k * Math.PI / 2, ca = Math.cos(a), sa = Math.sin(a);
    const p0 = new THREE.Vector3(ca * (rBot + 1.5), baseY, sa * (rBot + 1.5));
    const p1 = new THREE.Vector3(ca * (rTop + 1.8), baseY + H, sa * (rTop + 1.8));
    parts.push(strutBetween(p0, p1, 3.2, 2.6, 8, 0xf5efe2));
  }

  // Deep waffle-coffered cantilevered roof cornice & stepped alabaster parapet
  const topY = baseY + H;
  parts.push(
    P.box(102, 2.4, 102, 0xd8c8ac, { y: topY - 0.6 }),
    P.box(106, 3.4, 106, 0xf7f2e7, { y: topY + 2.0 }),
    P.box(98, 2.2, 98, 0xe8ddc6, { y: topY + 4.4 })
  );
  // Rhythmic coffered bracket teeth under the overhanging cornice on all 4 sides
  for (let i = -4; i <= 4; i++) {
    const u = i * 11;
    parts.push(
      P.box(3.4, 3.0, 4.0, 0xeae0cc, { x: u, y: topY - 1.5, z: 50 }),
      P.box(3.4, 3.0, 4.0, 0xeae0cc, { x: u, y: topY - 1.5, z: -50 }),
      P.box(4.0, 3.0, 3.4, 0xeae0cc, { x: 50, y: topY - 1.5, z: u }),
      P.box(4.0, 3.0, 3.4, 0xeae0cc, { x: -50, y: topY - 1.5, z: u })
    );
  }

  // Grand ribbed pearl-white central dome + clerestory drum + golden lantern finial
  const domeY = topY + 7.5;
  parts.push(
    P.cyl(29, 31, 5.2, 24, 0xefe6d4, { y: topY + 6.5 }),
    P.cyl(29.6, 29.6, 2.4, 24, 0x3578b8, { y: topY + 6.8 }),
    P.sph(27, 0xfaf6ec, { y: domeY }, 28, 16),
    P.cyl(4.8, 5.8, 6.2, 16, 0xefe6d4, { y: domeY + 27.5 }),
    P.cone(3.0, 10.5, 12, 0xffc83d, { y: domeY + 35.5 })
  );
  // 12 sculpted radial ribs over the MOI dome
  for (let k = 0; k < 6; k++) {
    parts.push(P.tor(27.25, 0.55, 6, 28, Math.PI, 0xf2e7d2, { y: domeY, ry: k * Math.PI / 6 }));
  }

  // Luminous royal-azure dome collar ring & warm gold cornice highlight
  glow.push(
    P.tor(29.8, 1.0, 8, 40, TAU, 0x6ce8ff, { y: topY + 9.2, rx: Math.PI / 2 }),
    P.box(106.8, 0.9, 106.8, 0xffd966, { y: topY + 3.8 })
  );

  g.add(new THREE.Mesh(merge(parts), lmArchMat()));
  g.add(new THREE.Mesh(merge(glow), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })));
  g.position.y = DIM.STREET;
  g.userData = { ar: 'وزارة الداخلية', en: 'Ministry of Interior', short: 'Ministry of Interior', x: -95, color: '#8f4fa3', near: true };
  return g;
}

function crystalTower(H, R, sides, twist, col, crownCol) {
  const pts = [];
  const prof = [[0, 1.0], [0.22, 1.07], [0.55, 0.96], [0.78, 0.82], [0.91, 0.48], [1.0, 0.05]];
  for (const [t, r] of prof) pts.push(new THREE.Vector2(R * r, H * t));
  let geo = new THREE.LatheGeometry(pts, sides);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), a = (y / H) * twist, x = p.getX(i), z = p.getZ(i);
    p.setXYZ(i, x * Math.cos(a) - z * Math.sin(a), y, x * Math.sin(a) + z * Math.cos(a));
  }
  geo = flatGeo(geo);
  const g = new THREE.Group();
  const mat = typeof col === 'string' && TEX[col]
    ? facadeTexMat(col, Math.round(TAU * R / 16), Math.round(H / 14), 0.7)
    : lmGlassMat('crys_' + sides + '_' + H, getKafdFacetTex('kafdIce', '#2b7cc4', '#8fd8ff', '#eef8ff'), { shininess: 105, specular: 0xe6f8ff });
  g.add(new THREE.Mesh(geo, mat));
  // Crisp horizontal crystalline facet collars
  const collars = [];
  for (const [t, r] of [[0.22, 1.08], [0.55, 0.97], [0.78, 0.83]]) {
    collars.push(P.cyl(R * r, R * r, 2.2, sides, 0xeef6ff, { y: H * t, ry: -t * twist }));
  }
  collars.push(P.cyl(0.4, 1.1, 18, 8, 0xf2f8ff, { y: H + 8 }));
  g.add(new THREE.Mesh(merge(collars), lmArchMat()));
  if (crownCol) {
    const crown = new THREE.Mesh(new THREE.ConeGeometry(R * 0.48, H * 0.095, sides), glowMat(crownCol, 1));
    crown.position.y = H * 0.955; crown.rotation.y = -twist * 0.95; g.add(crown);
  }
  return g;
}

function texBox(w, h, d, tex, rx, ry, shin = 75) {
  const t = tex.clone(); t.needsUpdate = true; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshPhongMaterial({
    map: t, shininess: shin, specular: 0xd8ecff, emissive: 0x1b3656, emissiveIntensity: 0.24, fog: false
  }));
  m.position.y = h / 2; return m;
}

function lmKAFD() {
  const g = new THREE.Group();
  const arch = [];
  const glowCyan = [];
  const glowGold = [];

  // Helper to build signature KAFD elevated enclosed glass skywalks between towers
  const addSkywalk = (x0, z0, x1, z1, y) => {
    const dx = x1 - x0, dz = z1 - z0, len = Math.hypot(dx, dz);
    const mx = (x0 + x1) * 0.5, mz = (z0 + z1) * 0.5, ry = -Math.atan2(dz, dx);
    arch.push(
      P.box(len, 5.2, 7.6, 0x3686c9, { x: mx, y, z: mz, ry }),
      P.box(len + 1, 1.1, 8.6, 0xf2f7fc, { x: mx, y: y + 3.0, z: mz, ry }),
      P.box(len + 1, 1.2, 8.6, 0xdce6f2, { x: mx, y: y - 3.1, z: mz, ry })
    );
    // Exterior structural steel portal ribs along the skywalk
    const ribs = Math.max(3, Math.floor(len / 9));
    for (let i = 1; i < ribs; i++) {
      const t = i / ribs, rx = lerp(x0, x1, t), rz = lerp(z0, z1, t);
      arch.push(P.box(0.85, 6.8, 9.0, 0xf4f8fc, { x: rx, y, z: rz, ry }));
    }
    glowCyan.push(P.box(len, 0.7, 8.8, 0x4ef4ff, { x: mx, y: y - 3.7, z: mz, ry }));
  };

  // 1. HERO PIF TOWER (385m): iconic chamfered octagonal crystalline skyscraper with diamond exoskeleton
  const H = 385, R = 31;
  const pt = getPIFTex().clone(); pt.needsUpdate = true; pt.wrapS = pt.wrapT = THREE.RepeatWrapping; pt.repeat.set(8, 1.2);
  const pmat = lmGlassMat('pifTower', pt, { shininess: 110, specular: 0xe6f6ff, emissive: 0x163662, emissiveIntensity: 0.28 });
  const shaft = new THREE.CylinderGeometry(R * 0.92, R * 1.02, H * 0.83, 8, 1);
  shaft.rotateY(Math.PI / 8); shaft.translate(0, H * 0.415, 0);
  const crown = new THREE.CylinderGeometry(R * 0.46, R * 0.92, H * 0.145, 8, 1);
  crown.rotateY(Math.PI / 8); crown.translate(0, H * 0.9025, 0);
  const peak = new THREE.CylinderGeometry(R * 0.12, R * 0.46, H * 0.035, 8, 1);
  peak.rotateY(Math.PI / 8); peak.translate(0, H * 0.992, 0);
  g.add(new THREE.Mesh(flatGeo(shaft), pmat), new THREE.Mesh(flatGeo(crown), pmat), new THREE.Mesh(flatGeo(peak), pmat));

  // PIF Tower 8 raised silver-white vertical & converging crown corner ribs + sky-lobby collars
  for (let k = 0; k < 8; k++) {
    const a = Math.PI / 8 + k * Math.PI / 4, ca = Math.cos(a), sa = Math.sin(a);
    const pBase = new THREE.Vector3(ca * R * 1.04, 0, sa * R * 1.04);
    const pSh = new THREE.Vector3(ca * R * 0.94, H * 0.83, sa * R * 0.94);
    const pCr = new THREE.Vector3(ca * R * 0.48, H * 0.975, sa * R * 0.48);
    const pPk = new THREE.Vector3(ca * R * 0.14, H * 1.01, sa * R * 0.14);
    arch.push(
      strutBetween(pBase, pSh, 1.0, 1.2, 6, 0xedf4fc),
      strutBetween(pSh, pCr, 0.9, 1.0, 6, 0xf6faff),
      strutBetween(pCr, pPk, 0.65, 0.85, 6, 0xffffff)
    );
  }
  for (const [fy, fr] of [[H * 0.30, R * 1.00], [H * 0.60, R * 0.97], [H * 0.83, R * 0.95]]) {
    arch.push(P.cyl(fr + 0.8, fr + 0.8, 3.2, 8, 0xeaf2fa, { y: fy, ry: Math.PI / 8 }));
  }
  arch.push(
    P.cyl(R * 0.48, R * 0.48, 2.4, 8, 0xf2f7fc, { y: H * 0.976, ry: Math.PI / 8 }),
    P.cyl(0.5, 1.5, 32, 8, 0xf8fbff, { y: H + 19 })
  );
  glowGold.push(
    P.tor(R * 0.94, 0.85, 6, 8, TAU, 0xffd54f, { y: H * 0.83, rx: Math.PI / 2, rz: Math.PI / 8 }),
    P.tor(R * 0.49, 0.85, 6, 8, TAU, 0xffe270, { y: H * 0.976, rx: Math.PI / 2, rz: Math.PI / 8 }),
    P.sph(2.1, 0xfff3b0, { y: H + 35 }, 10, 8)
  );

  // 2. TADAWUL / CRYSTALLINE DIAMOND TOWER (faceted ice-blue prism)
  const crys = crystalTower(275, 22, 6, Math.PI * 0.22, null, 0x52f0ff);
  crys.position.set(66, 0, -18);
  g.add(crys);

  // 3. KAFD GEOMETRIC SUN-SHADE LATTICE TOWER (front-left of cluster, clear of tracks)
  const latTex = getKafdLatticeTex();
  const lat = texBox(30, 232, 28, latTex, 2.5, 12, 65);
  lat.position.set(-44, 116, 24);
  g.add(lat);
  // Sculpted chamfered crown & glowing cyan cap on Lattice Tower
  arch.push(
    P.box(32, 3.5, 30, 0xf6f3ea, { x: -44, y: 233.5, z: 24 }),
    P.box(22, 16, 20, 0x3b7cb8, { x: -44, y: 243, z: 24 }),
    P.box(25, 2.5, 23, 0xfbf8f0, { x: -44, y: 252, z: 24 })
  );
  glowCyan.push(P.box(32.8, 1.2, 30.8, 0x4ef4ff, { x: -44, y: 235.6, z: 24 }));

  // 4. SLOPED CRYSTALLINE WEDGE TOWER (teal-azure faceted glass with triangular sun-shade fins)
  const wH1 = 215, wH2 = 158;
  const wedge = new THREE.Shape();
  wedge.moveTo(-16, 0); wedge.lineTo(16, 0); wedge.lineTo(16, wH1); wedge.lineTo(-16, wH2); wedge.closePath();
  let wg = new THREE.ExtrudeGeometry(wedge, { depth: 28, bevelEnabled: false });
  wg.translate(0, 0, -14);
  wg = flatGeo(wg);
  const wp = wg.attributes.position, wuv = wg.attributes.uv;
  for (let i = 0; i < wp.count; i++) wuv.setXY(i, (wp.getX(i) + 16) / 16, wp.getY(i) / 36);
  const wMesh = new THREE.Mesh(wg, lmGlassMat('kafdWedge', getKafdFacetTex('kafdTeal', '#1e8a9c', '#82e4ef', '#e8fcff'), { shininess: 100 }));
  wMesh.position.set(42, 0, 42);
  g.add(wMesh);
  const wSlopeL = Math.hypot(33, wH1 - wH2), wAng = Math.atan2(wH1 - wH2, 32);
  arch.push(P.box(wSlopeL, 2.8, 30, 0xf2f8fc, { x: 42, y: (wH1 + wH2) * 0.5 + 1.2, z: 42, rz: wAng }));
  glowCyan.push(P.box(wSlopeL + 0.6, 1.3, 30.8, 0x52f2ff, { x: 42, y: (wH1 + wH2) * 0.5 + 2.7, z: 42, rz: wAng }));

  // 5. STEPPED GEOMETRIC ZIG-ZAG CANTILEVER TOWER (far right of cluster)
  for (let i = 0; i < 19; i++) {
    const sx = 104 + Math.sin(i * 0.85) * 4.5, sz = 24 + Math.cos(i * 0.7) * 3.0;
    arch.push(
      P.box(28, 8.2, 26, i % 2 ? 0x3b6e9c : 0x5da2d6, { x: sx, y: 12 + i * 9.5, z: sz }),
      P.box(30.2, 1.4, 28.2, 0xf2f6fa, { x: sx, y: 16.6 + i * 9.5, z: sz })
    );
  }
  glowGold.push(P.box(30.8, 1.2, 28.8, 0xffd54f, { x: 104, y: 193.5, z: 24 }));

  // 6. WARM DESERT-GOLD CYLINDRICAL TOWER (back-left)
  const goldTex = getKafdFacetTex('kafdBronze', '#c88c3a', '#ffe099', '#fff7e0');
  goldTex.repeat.set(4, 8);
  const cyl = new THREE.Mesh(
    new THREE.CylinderGeometry(16, 17.5, 176, 24),
    lmGlassMat('kafdGoldCyl', goldTex, { shininess: 95, specular: 0xfff2cc, emissive: 0x4a3210, emissiveIntensity: 0.24 })
  );
  cyl.position.set(-36, 88, -48);
  g.add(cyl);
  arch.push(
    P.cyl(17.2, 17.2, 3.0, 24, 0xf7efe0, { x: -36, y: 176.5, z: -48 }),
    P.cyl(12, 14, 10, 24, 0xe8d5b0, { x: -36, y: 182.5, z: -48 })
  );
  glowGold.push(P.tor(17.6, 0.8, 6, 28, TAU, 0xffe066, { x: -36, y: 178, z: -48, rx: Math.PI / 2 }));

  // 7. SIGNATURE KAFD ELEVATED GLASS SKYWALKS linking the towers!
  addSkywalk(0, 0, -44, 24, 92);
  addSkywalk(0, 0, 66, -18, 118);
  addSkywalk(66, -18, 42, 42, 78);

  // 8. KAFD TERRACED WADI PODIUM & ORIGAMI CRYSTALLINE CONFERENCE CENTER
  // Centered at x = +22, width = 230 -> local x in [-93, +137] -> world x >= 108 - 61 = +47m (100% clear of corridor!)
  arch.push(
    P.box(232, 5.5, 236, 0xd8c6a8, { x: 22, y: 2.75, z: 10 }),
    P.box(214, 6.5, 214, 0xefe5d2, { x: 22, y: 8.5, z: 10 }),
    P.box(218, 1.8, 218, 0xfbf8f0, { x: 22, y: 12.2, z: 10 }),
    // Sunken Wadi oasis garden promenade strips across the terraced plaza
    P.box(160, 1.4, 16, 0x3eb05a, { x: 16, y: 12.6, z: 66 }),
    P.box(14, 1.4, 120, 0x32a3c4, { x: -18, y: 12.6, z: 18 }),
    // Origami crystalline faceted KAFD Conference Pavilion facing the tracks
    P.box(88, 13, 34, 0x7cbde8, { x: 8, y: 18.5, z: 88 }),
    P.box(92, 2.2, 38, 0xf4f9ff, { x: 8, y: 25.5, z: 88 })
  );
  for (let i = 0; i < 8; i++) {
    arch.push(P.cone(13.5, 26 + (i % 2) * 8, 3, i % 2 ? 0xa9dcff : 0xf2f8ff, { x: -28 + i * 10.5, y: 31 + (i % 2) * 3, z: 88, ry: i * 0.55 }));
  }

  g.add(new THREE.Mesh(merge(arch), lmArchMat()));
  g.add(new THREE.Mesh(merge(glowCyan), lmAccentMat(0x4ef4ff)));
  g.add(new THREE.Mesh(merge(glowGold), lmAccentMat(0xffd858)));

  g.scale.setScalar(LSC);
  g.userData = { ar: 'مركز الملك عبدالله المالي', en: 'KAFD · PIF Tower 385 m', short: 'KAFD', x: 108, color: '#ffd100' };
  return g;
}

function lmKAFDStation() {
  // Zaha Hadid's iconic sinuous dune-wave KAFD Metro Station right beside the tracks
  const g = new THREE.Group();
  const shell = [];
  const glass = [];
  const glow = [];
  const N = 30;
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    const z = -i * 2.85;
    const waveH = 10.5 + Math.sin(i * 0.38) * 3.8 + Math.cos(i * 0.19) * 2.4;
    const waveX = Math.sin(i * 0.26) * 2.6;
    const sx = 1.42 + Math.sin(i * 0.31) * 0.14;
    // Sculpted pearl-white dune-wave outer structural rib
    const rib = new THREE.TorusGeometry(waveH, 0.72, 8, 22, Math.PI);
    xf(rib, { x: waveX, y: 1.5, z, sx });
    shell.push(tint(rib, i % 2 ? 0xffffff : 0xf0ece2));
    // Recessed sky-blue skylight vault band between undulating ribs
    if (i < N - 1) {
      const glRib = new THREE.TorusGeometry(waveH - 0.65, 1.35, 6, 18, Math.PI);
      xf(glRib, { x: waveX, y: 1.5, z: z - 1.4, sx: sx * 0.99 });
      glass.push(tint(glRib, i % 3 === 0 ? 0x62bcf2 : 0x3b8ed4));
    }
    // Warm golden inner crest highlight every 3rd wave
    if (i % 3 === 0) {
      const acc = new THREE.TorusGeometry(waveH + 0.55, 0.24, 6, 18, Math.PI * 0.72);
      xf(acc, { x: waveX, y: 1.5, z, rz: Math.PI * 0.14, sx });
      glow.push(tint(acc, 0xffe078));
    }
  }
  // Stepped travertine concourse deck & glazed station entry facade
  shell.push(
    P.box(44, 2.2, 88, 0xeae2d2, { y: 1.1, z: -41 }),
    P.box(46, 0.8, 90, 0xfaf7f0, { y: 2.4, z: -41 }),
    P.box(28, 7.5, 4, 0x3984c4, { y: 6.0, z: 1.5 }),
    P.box(32, 1.2, 6, 0xffffff, { y: 10.2, z: 2.2 })
  );
  glow.push(P.box(44, 0.55, 86, 0x4ef4ff, { y: 2.9, z: -41 }));

  g.add(new THREE.Mesh(merge(shell), lmArchMat()));
  g.add(new THREE.Mesh(merge(glass), lmMetalMat('kafdStationGlass', 0xffffff, { vertexColors: true, shininess: 110, specular: 0xffffff, emissive: 0x2266aa, emissiveIntensity: 0.28 })));
  g.add(new THREE.Mesh(merge(glow), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })));
  g.position.y = DIM.STREET;
  g.userData = { near: true, x: 42 };
  return g;
}

function lmRafal() {
  const g = new THREE.Group();
  const H = 308, W = 38, D = 25;
  const hLeft = H * 0.82, hRight = H * 0.985;
  const roofAt = (x) => lerp(hLeft, hRight, (x + W / 2) / W);

  // Main dramatic sloped-crown crystal prism with clean facade UV mapping
  const sh = new THREE.Shape();
  sh.moveTo(-W / 2, 0); sh.lineTo(W / 2, 0); sh.lineTo(W / 2, hRight); sh.lineTo(-W / 2, hLeft); sh.closePath();
  let geo = new THREE.ExtrudeGeometry(sh, { depth: D, bevelEnabled: false });
  geo.translate(0, 0, -D / 2);
  geo = flatGeo(geo);
  const p = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (Math.abs(z) > D * 0.45) uv.setXY(i, (x + W / 2) / W, y / H);
    else uv.setXY(i, (z + D / 2) / D * 0.7, y / H);
  }
  const bodyMat = lmGlassMat('rafalGlass', getRafalTex(), { shininess: 100, specular: 0xdff2ff, emissive: 0x163868, emissiveIntensity: 0.28 });
  g.add(new THREE.Mesh(geo, bodyMat));

  const parts = [];
  const glowParts = [];

  // Crisp raised vertical aluminum sun-shade fins on BOTH front (+Z) and back (-Z) faces
  const nFins = 9;
  for (let i = 0; i < nFins; i++) {
    const fx = -W / 2 + 2.2 + i * (W - 4.4) / (nFins - 1);
    const fh = roofAt(fx) - 16;
    for (const sg of [-1, 1]) {
      parts.push(P.box(0.95, fh, 1.35, i === 0 || i === nFins - 1 ? 0xf6f9fc : 0xdce6f2, { x: fx, y: 16 + fh / 2, z: sg * (D / 2 + 0.55) }));
    }
  }
  // Vertical corner pilasters & side flank mullions
  for (const sx of [-1, 1]) {
    const ch = sx > 0 ? hRight : hLeft;
    parts.push(P.box(1.8, ch, D + 1.6, 0xedf4fc, { x: sx * (W / 2 + 0.4), y: ch / 2 }));
  }
  // Two horizontal mechanical sky-lobby recessed bands
  for (const fy of [H * 0.36, H * 0.66]) {
    parts.push(
      P.box(W + 1.8, 4.2, D + 1.8, 0x203a5c, { y: fy }),
      P.box(W + 2.4, 1.0, D + 2.4, 0xf2f7fc, { y: fy + 2.4 }),
      P.box(W + 2.4, 1.0, D + 2.4, 0xf2f7fc, { y: fy - 2.4 })
    );
  }

  // Sculpted diagonal crown parapet framing + soaring pinnacle blade & twin-tier spire
  const slopeLen = Math.hypot(W + 2.4, hRight - hLeft);
  const slopeAng = Math.atan2(hRight - hLeft, W);
  const slopeMidY = (hLeft + hRight) * 0.5;
  parts.push(
    P.box(slopeLen, 2.8, D + 2.2, 0xf4f8fc, { y: slopeMidY + 1.2, rz: slopeAng }),
    // Iconic soaring vertical aluminum crown fin blade on the high side
    P.box(3.4, H * 0.16, 4.6, 0xf4f8fc, { x: W / 2 - 1.2, y: hRight + H * 0.05 }),
    P.box(1.8, H * 0.12, 9.0, 0xd8e4f0, { x: W / 2 - 1.2, y: hRight + H * 0.03 }),
    P.cyl(0.45, 1.35, 34, 10, 0xf8fbff, { x: W / 2 - 1.2, y: hRight + H * 0.12 + 16 })
  );

  // Signature Burj Rafal luminous crimson-magenta crown ridge & spire beacon
  glowParts.push(
    P.box(slopeLen + 0.8, 1.5, D + 2.9, 0xff3b82, { y: slopeMidY + 2.6, rz: slopeAng }),
    P.box(1.2, H * 0.16, 5.2, 0xff4c90, { x: W / 2 + 0.6, y: hRight + H * 0.05 }),
    P.sph(1.6, 0xff7aae, { x: W / 2 - 1.2, y: hRight + H * 0.12 + 33.5 }, 10, 8)
  );

  // Grand luxury hotel podium (stepped Riyadh sandstone, sapphire atrium, champagne gold trim)
  parts.push(
    P.box(90, 4.5, 68, 0xd8c6a8, { y: 2.25 }),
    P.box(82, 14.5, 58, 0xf2eadb, { y: 11.2 }),
    P.box(84, 5.2, 60, 0x3b7ec2, { y: 11.2 }),
    P.box(86, 2.2, 62, 0xfaf7f0, { y: 19.2 }),
    // Grand arrival porte-cochère facing tracks (+Z)
    P.box(32, 10, 14, 0x458cd1, { y: 9.2, z: 34 }),
    P.box(36, 2.2, 18, 0xfaf7f0, { y: 15.2, z: 36 }),
    P.box(34, 0.9, 16, 0xffcf4a, { y: 13.8, z: 36 })
  );

  g.add(new THREE.Mesh(merge(parts), lmArchMat()));
  g.add(new THREE.Mesh(merge(glowParts), lmAccentMat(0xff3b82)));

  g.scale.setScalar(LSC);
  g.userData = { ar: 'برج رافال', en: 'Burj Rafal · 308 m', short: 'Burj Rafal', x: -70, color: '#e4002b' };
  return g;
}
const LANDMARK_BUILDERS = [lmKingdom, lmFaisaliah, lmLibrary, lmMajdoul, lmMOI, lmKAFD, lmRafal];
