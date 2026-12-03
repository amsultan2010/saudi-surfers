/* ---------- procedural textures (vibrant stylized Riyadh Subway Surfers palette) ---------- */
const LINES = [
  { id: 1, name: 'Blue',   c: '#0073e6', dk: '#00479e', hi: '#4db3ff', dest: 'OLAYA',     ar: 'العليا' },
  { id: 2, name: 'Red',    c: '#e61924', dk: '#990d16', hi: '#ff5964', dest: 'KSU',       ar: 'الجامعة' },
  { id: 3, name: 'Orange', c: '#f56000', dk: '#b03b00', hi: '#ff9d42', dest: 'JEDDAH RD', ar: 'طريق جدة' },
  { id: 4, name: 'Yellow', c: '#f5b800', dk: '#b87d00', hi: '#ffe052', dest: 'AIRPORT',   ar: 'المطار' },
  { id: 5, name: 'Green',  c: '#0fa83c', dk: '#086b24', hi: '#4ee077', dest: 'MUSEUM',    ar: 'المتحف' },
  { id: 6, name: 'Purple', c: '#7d24d6', dk: '#4c1091', hi: '#b56eff', dest: 'KAFD',      ar: 'كافد' }
];
const FREIGHT_START = 7;
const FREIGHT_STYLES = [
  { id: 7, name: 'Basalt', c: '#d43d28', hi: '#f2614b', dk: '#8f2014', rim: '#61130b', cargo: 'gravel', label: 'شحن الرياض · 07' },
  { id: 8, name: 'Dates',  c: '#14999c', hi: '#32c4c7', dk: '#0b5d60', rim: '#073f42', cargo: 'crates', label: 'تمور نجد · 08' },
  { id: 9, name: 'Spices', c: '#e89217', hi: '#ffb946', dk: '#9e5a08', rim: '#6e3c04', cargo: 'sacks',  label: 'سوق الرياض · 09' }
];
const AR_FONT = "'Lalezar','Geeza Pro','Noto Kufi Arabic',sans-serif";
const EN_FONT = "'Lilita One','Arial Rounded MT Bold','Trebuchet MS',sans-serif";
const TEX = {};

function roundRect(g, x, y, w, h, r) {
  const rr = Math.min(r, w * 0.5, h * 0.5);
  g.beginPath();
  g.moveTo(x + rr, y);
  g.lineTo(x + w - rr, y);
  g.quadraticCurveTo(x + w, y, x + w, y + rr);
  g.lineTo(x + w, y + h - rr);
  g.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  g.lineTo(x + rr, y + h);
  g.quadraticCurveTo(x, y + h, x, y + h - rr);
  g.lineTo(x, y + rr);
  g.quadraticCurveTo(x, y, x + rr, y);
  g.closePath();
}

/* ---------- Authentic Riyadh Metro trains (slanted curved shield front, line-color U-collar, continuous dark glass band, curved multi-stripe swooshes) ---------- */
function drawRiyadhMetroEmblem(g, cx, cy, sz, col = '#ffffff') {
  // Iconic crisp geometric double-chevron arrow emblem (from real Riyadh Metro nose glass)
  g.save();
  g.translate(cx, cy);
  g.strokeStyle = col;
  g.lineWidth = Math.max(2.5, sz * 0.16);
  g.lineCap = 'square';
  g.lineJoin = 'miter';
  // Top horizontal bar + angled Z/arrow chevron + bottom bar
  g.beginPath();
  g.moveTo(-sz * 0.62, -sz * 0.44);
  g.lineTo(sz * 0.62, -sz * 0.44);
  g.moveTo(-sz * 0.62, sz * 0.44);
  g.lineTo(sz * 0.62, sz * 0.44);
  g.moveTo(-sz * 0.18, -sz * 0.44);
  g.lineTo(sz * 0.34, 0);
  g.lineTo(-sz * 0.24, sz * 0.44);
  g.moveTo(-sz * 0.52, 0);
  g.lineTo(sz * 0.26, 0);
  g.stroke();
  g.restore();
}

function drawMetroSwoosh(g, xBase, yBot, yTop, dir, W, H, L, wide = false) {
  // Graceful curved multi-stripe swoosh ribbons (charcoal + vibrant line color) sweeping up from lower skirt into dark glass band (Photo 1!)
  const stripes = wide
    ? [
        { off: 0,   w: 13, col: '#4a5260' },
        { off: 21,  w: 12, col: '#606978' },
        { off: 41,  w: 11, col: '#788294' },
        { off: 62,  w: 14, col: L.dk },
        { off: 84,  w: 17, col: L.c },
        { off: 108, w: 11, col: L.hi }
      ]
    : [
        { off: 0,  w: 10, col: '#545d6d' },
        { off: 16, w: 9,  col: '#6e788a' },
        { off: 32, w: 9,  col: '#8893a6' },
        { off: 49, w: 12, col: L.c }
      ];
  g.save();
  g.lineCap = 'butt';
  for (const st of stripes) {
    const sx = xBase + dir * st.off;
    const sweep = wide ? 155 : 74;
    g.strokeStyle = st.col;
    g.lineWidth = st.w;
    g.beginPath();
    g.moveTo(sx, yBot);
    g.bezierCurveTo(
      sx - dir * (sweep * 0.14), yBot - (yBot - yTop) * 0.52,
      sx - dir * (sweep * 0.56), yTop + (yBot - yTop) * 0.12,
      sx - dir * sweep, yTop
    );
    g.stroke();
  }
  g.restore();
}

function drawTrainSide(g, W, H, L) {
  // 1. Clean crisp pearl-white body shell + dark recessed underbody chassis skirt
  g.fillStyle = fillLinearGrad(g, 0, 0, 0, H, [
    [0, '#ffffff'], [0.62, '#f7faff'], [0.85, '#ebf2fa'], [0.90, '#dce5f0'], [0.91, '#1a202c'], [1, '#11151f']
  ]);
  g.fillRect(0, 0, W, H);

  // 2. Sleek jet-black upper roof brow running full car length
  g.fillStyle = fillLinearGrad(g, 0, 0, 0, H * 0.13, [[0, '#0c111b'], [0.65, '#192233'], [1, '#0e1420']]);
  g.fillRect(0, 0, W, H * 0.125);
  // Subtle crisp sky catchlight along upper black roof edge
  g.fillStyle = 'rgba(180,220,255,.16)';
  g.fillRect(0, H * 0.02, W, H * 0.025);

  // 3. Upper pearl-white roofline ribbon (0.125..0.205) with angled line-color accent ticks above each door
  g.fillStyle = '#ffffff';
  g.fillRect(0, H * 0.125, W, H * 0.085);
  for (const dx of [0.255, 0.745]) {
    const cx = dx * W;
    for (let k = -2; k <= 2; k++) {
      g.fillStyle = k === 0 ? L.hi : L.c;
      g.beginPath();
      const bx = cx + k * 24;
      g.moveTo(bx - 6, H * 0.205);
      g.lineTo(bx + 10, H * 0.13);
      g.lineTo(bx + 22, H * 0.13);
      g.lineTo(bx + 6, H * 0.205);
      g.closePath();
      g.fill();
    }
  }

  // 4. Continuous glossy black panoramic side window band (slanted aerodynamic nose cut at both ends!)
  g.fillStyle = fillLinearGrad(g, 0, H * 0.20, 0, H * 0.64, [[0, '#0d1320'], [0.5, '#141e30'], [1, '#0a0f1a']]);
  g.beginPath();
  g.moveTo(W * 0.045, H * 0.20);
  g.lineTo(W * 0.955, H * 0.20);
  g.lineTo(W * 0.985, H * 0.64);
  g.lineTo(W * 0.015, H * 0.64);
  g.closePath();
  g.fill();
  // Thin bright chrome/silver upper & lower window-band trim pinstripe
  g.fillStyle = 'rgba(215,230,248,.45)';
  g.fillRect(W * 0.045, H * 0.20, W * 0.91, 3);
  g.fillRect(W * 0.015, H * 0.638, W * 0.97, 3);

  // 5. Sleek aerodynamic black nose cheek wrap + subtle vibrant line-color edge at very ends (0..0.03 and 0.97..1.0)
  for (const s of [-1, 1]) {
    const edgeX = s < 0 ? 0 : W;
    g.fillStyle = '#0e1420';
    g.beginPath();
    g.moveTo(edgeX, H * 0.12);
    g.lineTo(edgeX - s * W * 0.032, H * 0.12);
    g.lineTo(edgeX - s * W * 0.008, H * 0.56);
    g.lineTo(edgeX, H * 0.56);
    g.closePath();
    g.fill();
    // Vibrant wraparound line-color edge showing where the front U-collar meets the side
    g.fillStyle = L.c;
    g.beginPath();
    g.moveTo(edgeX, H * 0.18);
    g.lineTo(edgeX - s * W * 0.016, H * 0.20);
    g.lineTo(edgeX - s * W * 0.004, H * 0.68);
    g.lineTo(edgeX, H * 0.72);
    g.closePath();
    g.fill();
  }

  // 6. Recessed panoramic passenger windows with bright Subway Surfers sky reflections
  const winRanges = [
    [0.058, 0.175], // Front cab/panoramic window
    [0.342, 0.440], // Mid-left window
    [0.455, 0.545], // Center window
    [0.560, 0.658], // Mid-right window
    [0.825, 0.942]  // Rear cab/panoramic window
  ];
  for (let i = 0; i < winRanges.length; i++) {
    const [u0, u1] = winRanges[i];
    const wx = u0 * W, ww = (u1 - u0) * W, wy = H * 0.255, wh = H * 0.335;
    // Deep recessed rubber surround
    g.fillStyle = '#060a12';
    roundRect(g, wx - 6, wy - 6, ww + 12, wh + 12, 16);
    g.fill();
    // Reflective tinted sky glass
    g.fillStyle = fillLinearGrad(g, wx, wy, wx, wy + wh, [
      [0, '#5ec6ff'], [0.32, '#247ad6'], [0.68, '#133b75'], [1, '#0c2245']
    ]);
    roundRect(g, wx, wy, ww, wh, 12);
    g.fill();
    // Diagonal sunlit specular glass gloss + subtle interior seat silhouette
    g.save();
    roundRect(g, wx, wy, ww, wh, 12);
    g.clip();
    g.fillStyle = 'rgba(10,18,34,.35)';
    g.fillRect(wx, wy + wh * 0.68, ww, wh * 0.32);
    g.fillStyle = 'rgba(255,255,255,.46)';
    g.beginPath();
    g.moveTo(wx + ww * 0.08, wy + wh); g.lineTo(wx + ww * 0.36, wy);
    g.lineTo(wx + ww * 0.52, wy); g.lineTo(wx + ww * 0.24, wy + wh);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,.20)';
    g.beginPath();
    g.moveTo(wx + ww * 0.62, wy + wh); g.lineTo(wx + ww * 0.80, wy);
    g.lineTo(wx + ww * 0.88, wy); g.lineTo(wx + ww * 0.70, wy + wh);
    g.fill();
    g.restore();
  }

  // 7. Flush bi-parting double sliding doors with signature TOP & BOTTOM vibrant line-color bars (Photo 1!)
  for (const dx of [0.255, 0.745]) {
    const cx = dx * W, dw = W * 0.136, dy = H * 0.205, dh = H * 0.695;
    // Flush door outline seam
    g.strokeStyle = 'rgba(20,28,42,.45)';
    g.lineWidth = 4;
    roundRect(g, cx - dw / 2, dy, dw, dh, 8);
    g.stroke();
    // Upper dark glass door zone
    g.fillStyle = '#0e1524';
    g.fillRect(cx - dw / 2 + 2, dy, dw - 4, H * 0.435);
    // Signature vibrant line-color horizontal bar at TOP of doors
    g.fillStyle = L.c;
    g.fillRect(cx - dw / 2 + 4, dy + 6, dw - 8, H * 0.036);
    g.fillStyle = L.hi;
    g.fillRect(cx - dw / 2 + 4, dy + 6, dw - 8, H * 0.010);
    // Signature vibrant line-color horizontal bar at BOTTOM of window zone on doors
    g.fillStyle = L.c;
    g.fillRect(cx - dw / 2 + 4, H * 0.605, dw - 8, H * 0.036);
    g.fillStyle = L.hi;
    g.fillRect(cx - dw / 2 + 4, H * 0.605, dw - 8, H * 0.010);
    // Paired tall flush door glass panes
    const pw = dw * 0.37, ph = H * 0.325, py = H * 0.26;
    for (const s of [-1, 1]) {
      const px = cx + s * (dw * 0.225) - pw / 2;
      g.fillStyle = '#060a12';
      roundRect(g, px - 4, py - 4, pw + 8, ph + 8, 10);
      g.fill();
      g.fillStyle = fillLinearGrad(g, px, py, px, py + ph, [[0, '#68ccff'], [0.42, '#2278d4'], [1, '#0f2b59']]);
      roundRect(g, px, py, pw, ph, 7);
      g.fill();
      g.fillStyle = 'rgba(255,255,255,.42)';
      g.beginPath();
      g.moveTo(px + 6, py + ph - 6); g.lineTo(px + pw * 0.45, py + 6);
      g.lineTo(px + pw * 0.70, py + 6); g.lineTo(px + pw * 0.28, py + ph - 6);
      g.fill();
    }
    // Crisp dark rubber vertical center door seal
    g.fillStyle = '#1b2333';
    g.fillRect(cx - 4, dy + 2, 8, dh - 4);
    // Green door status LED indicator pill
    g.fillStyle = '#22f06a';
    roundRect(g, cx - 14, dy - 16, 28, 9, 4.5);
    g.fill();
    // Subtle yellow boarding threshold strip at bottom of door
    g.fillStyle = '#ffd514';
    g.fillRect(cx - dw / 2 + 6, H * 0.875, dw - 12, H * 0.025);
  }

  // 8. Signature curved multi-stripe swoosh ribbons on the pearl-white lower body skirt (Photo 1!)
  drawMetroSwoosh(g, W * 0.145, H * 0.905, H * 0.642, -1, W, H, L, true);  // Front sweeping swoosh
  drawMetroSwoosh(g, W * 0.855, H * 0.905, H * 0.642, 1, W, H, L, true);   // Rear sweeping swoosh
  drawMetroSwoosh(g, W * 0.365, H * 0.905, H * 0.645, -1, W, H, L, false); // Mid-left swoosh
  drawMetroSwoosh(g, W * 0.635, H * 0.905, H * 0.645, 1, W, H, L, false);  // Mid-right swoosh

  // 9. Crisp bilingual Riyadh Metro branding + line badge centered on lower pearl-white skirt
  const cx = W * 0.5;
  g.fillStyle = L.c;
  roundRect(g, cx - W * 0.115, H * 0.705, W * 0.23, H * 0.145, 22);
  g.fill();
  g.strokeStyle = '#ffffff';
  g.lineWidth = 4;
  g.stroke();
  // Line number circle on left of branding pill
  g.fillStyle = '#ffffff';
  g.beginPath(); g.arc(cx - W * 0.088, H * 0.778, H * 0.056, 0, TAU); g.fill();
  textBlock(g, String(L.id), cx - W * 0.088, H * 0.782, `bold ${H * 0.082 | 0}px ${EN_FONT}`, L.dk);
  // Crisp bilingual text
  textBlock(g, 'مترو الرياض', cx + W * 0.015, H * 0.752, `bold ${H * 0.068 | 0}px ${AR_FONT}`, '#ffffff', 'center', 'rgba(0,0,0,.28)', 3);
  textBlock(g, 'RIYADH METRO', cx + W * 0.015, H * 0.816, `bold ${H * 0.042 | 0}px ${EN_FONT}`, '#ffffff', 'center', 'rgba(0,0,0,.24)', 2);

  // Subtle nose-side Riyadh Metro emblem marks (matching Photo 1 nose cheek logo!)
  drawRiyadhMetroEmblem(g, W * 0.046, H * 0.77, 20, L.c);
  drawRiyadhMetroEmblem(g, W * 0.954, H * 0.77, 20, L.c);

  // Subtle panel seam lines & crisp end shading
  g.fillStyle = 'rgba(15,23,42,.12)';
  for (const sx of [0.185, 0.33, 0.67, 0.815]) g.fillRect(W * sx, H * 0.125, 2, H * 0.78);
  g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(0, 0, 8, H); g.fillRect(W - 8, 0, 8, H);
}

function drawTrainFront(g, W, H, L) {
  // 1. Clean pearl-white shell base
  g.fillStyle = fillLinearGrad(g, 0, 0, 0, H, [
    [0, '#ffffff'], [0.55, '#f6f9fe'], [0.85, '#e8f0f9'], [1, '#cedae8']
  ]);
  g.fillRect(0, 0, W, H);

  // 2. Sculpted swept lower white cheek / bumper fairing shading (frames recessed central coupler bay)
  g.fillStyle = fillLinearGrad(g, 0, H * 0.62, 0, H, [[0, '#ffffff'], [0.55, '#eef4fb'], [1, '#d3dfec']]);
  g.fillRect(0, H * 0.62, W, H * 0.38);

  // 3. Glossy jet-black upper domed roof brow arching smoothly across top
  g.fillStyle = fillLinearGrad(g, 0, 0, 0, H * 0.26, [[0, '#0a0f18'], [0.55, '#162033'], [1, '#0c121e']]);
  g.beginPath();
  g.moveTo(0, 0);
  g.lineTo(W, 0);
  g.lineTo(W, H * 0.22);
  g.quadraticCurveTo(W * 0.5, H * 0.14, 0, H * 0.22);
  g.closePath();
  g.fill();
  // Glossy curved sky sheen along black roof brow
  g.fillStyle = fillLinearGrad(g, 0, H * 0.02, 0, H * 0.13, [
    [0, 'rgba(160,218,255,.28)'], [0.5, 'rgba(120,190,255,.10)'], [1, 'rgba(255,255,255,0)']
  ]);
  g.beginPath();
  g.ellipse(W * 0.5, H * 0.075, W * 0.38, H * 0.048, 0, 0, TAU);
  g.fill();

  // 4. Thin glossy black chin-shadow collar directly underneath the colored U-collar & feeding into coupler bay
  g.fillStyle = '#0e131e';
  g.beginPath();
  g.moveTo(W * 0.02, H * 0.44);
  g.bezierCurveTo(W * 0.04, H * 0.64, W * 0.18, H * 0.77, W * 0.50, H * 0.815);
  g.bezierCurveTo(W * 0.82, H * 0.77, W * 0.96, H * 0.64, W * 0.98, H * 0.44);
  g.lineTo(W * 0.94, H * 0.10);
  g.lineTo(W * 0.06, H * 0.10);
  g.closePath();
  g.fill();

  // 5. SIGNATURE BOLD LINE-COLORED U-SHAPED / V-SHAPED WRAPAROUND COLLAR (Iconic across all 3 Riyadh Metro photos!)
  g.save();
  g.fillStyle = fillLinearGrad(g, 0, H * 0.08, 0, H * 0.78, [
    [0, L.c], [0.24, L.c], [0.74, L.c], [1, L.dk]
  ]);
  g.beginPath();
  // Outer sweeping U/V curve hugging the left, bottom curve, and right cheeks
  g.moveTo(W * 0.045, H * 0.065);
  g.bezierCurveTo(W * 0.015, H * 0.32, W * 0.045, H * 0.56, W * 0.16, H * 0.675);
  g.bezierCurveTo(W * 0.28, H * 0.76, W * 0.40, H * 0.785, W * 0.50, H * 0.79);
  g.bezierCurveTo(W * 0.60, H * 0.785, W * 0.72, H * 0.76, W * 0.84, H * 0.675);
  g.bezierCurveTo(W * 0.955, H * 0.56, W * 0.985, H * 0.32, W * 0.955, H * 0.065);
  // Top transition back to inner windshield edge
  g.lineTo(W * 0.845, H * 0.135);
  g.bezierCurveTo(W * 0.865, H * 0.34, W * 0.82, H * 0.53, W * 0.71, H * 0.62);
  g.bezierCurveTo(W * 0.62, H * 0.685, W * 0.55, H * 0.705, W * 0.50, H * 0.708);
  g.bezierCurveTo(W * 0.45, H * 0.705, W * 0.38, H * 0.685, W * 0.29, H * 0.62);
  g.bezierCurveTo(W * 0.18, H * 0.53, W * 0.135, H * 0.34, W * 0.155, H * 0.135);
  g.closePath();
  g.fill();
  // Subtle glossy specular catchlights along both curved U-collar shoulders (stays saturated in daylight!)
  g.clip();
  g.fillStyle = 'rgba(255,255,255,.15)';
  g.beginPath(); g.ellipse(W * 0.095, H * 0.27, W * 0.024, H * 0.16, -0.08, 0, TAU); g.fill();
  g.beginPath(); g.ellipse(W * 0.905, H * 0.27, W * 0.024, H * 0.16, 0.08, 0, TAU); g.fill();
  g.fillStyle = 'rgba(255,255,255,.14)';
  g.beginPath(); g.ellipse(W * 0.50, H * 0.745, W * 0.22, H * 0.018, 0, 0, TAU); g.fill();
  g.restore();

  // 6. TALL GLOSSY BLACK PANORAMIC TEARDROP / SHIELD WINDSHIELD MASK
  const shieldPath = (inset = 0) => {
    const t = inset;
    g.beginPath();
    g.moveTo(W * (0.155 + t), H * (0.145 + t * 0.8));
    g.quadraticCurveTo(W * 0.50, H * (0.115 + t * 0.8), W * (0.845 - t), H * (0.145 + t * 0.8));
    g.bezierCurveTo(W * (0.855 - t), H * 0.36, W * (0.80 - t), H * 0.54, W * (0.695 - t * 0.8), H * (0.625 - t * 0.6));
    g.quadraticCurveTo(W * 0.57, H * (0.70 - t * 0.8), W * 0.50, H * (0.704 - t * 0.8));
    g.quadraticCurveTo(W * 0.43, H * (0.70 - t * 0.8), W * (0.305 + t * 0.8), H * (0.625 - t * 0.6));
    g.bezierCurveTo(W * (0.20 + t), H * 0.54, W * (0.145 + t), H * 0.36, W * (0.155 + t), H * (0.145 + t * 0.8));
    g.closePath();
  };
  // Deep jet-black shield bezel frame
  g.fillStyle = '#070b12';
  shieldPath(0);
  g.fill();
  // Glossy dark obsidian-sapphire panoramic windshield glass pane (unmistakably black-tinted like Photos 1, 2, 3!)
  g.save();
  shieldPath(0.034);
  g.fillStyle = fillLinearGrad(g, 0, H * 0.14, 0, H * 0.67, [
    [0, '#09101c'], [0.22, '#132640'], [0.55, '#0b182b'], [0.84, '#070f1c'], [1, '#0d192b']
  ]);
  g.fill();
  g.clip();
  // Subtle interior cab depth ribs (like Photo 3!)
  g.strokeStyle = 'rgba(120,175,235,.13)';
  g.lineWidth = 3;
  for (const ix of [0.34, 0.43, 0.57, 0.66]) {
    g.beginPath(); g.moveTo(W * ix, H * 0.24); g.lineTo(W * (0.5 + (ix - 0.5) * 0.62), H * 0.65); g.stroke();
  }
  // Sleek curved panoramic sky reflection gloss bands
  g.fillStyle = 'rgba(145,212,255,.22)';
  g.beginPath();
  g.moveTo(W * 0.20, H * 0.64); g.lineTo(W * 0.45, H * 0.14);
  g.lineTo(W * 0.56, H * 0.14); g.lineTo(W * 0.31, H * 0.64);
  g.closePath(); g.fill();
  g.fillStyle = 'rgba(220,242,255,.24)';
  g.beginPath();
  g.moveTo(W * 0.60, H * 0.64); g.lineTo(W * 0.77, H * 0.14);
  g.lineTo(W * 0.82, H * 0.14); g.lineTo(W * 0.65, H * 0.64);
  g.closePath(); g.fill();
  // Sleek upper glowing white LED accent bracket (\_____/) + destination LED display (Photo 1!)
  g.strokeStyle = '#ffffff';
  g.lineWidth = 5;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(W * 0.21, H * 0.175);
  g.lineTo(W * 0.26, H * 0.225);
  g.lineTo(W * 0.74, H * 0.225);
  g.lineTo(W * 0.79, H * 0.175);
  g.stroke();
  g.fillStyle = 'rgba(5,8,15,.84)';
  roundRect(g, W * 0.27, H * 0.165, W * 0.46, H * 0.056, 8);
  g.fill();
  textBlock(g, `${L.dest} · ${L.ar}`, W * 0.50, H * 0.194, `bold ${H * 0.040 | 0}px ${AR_FONT}`, '#ffe780');
  // Single sleek diagonal windshield wiper parked cleanly left of center emblem (Photo 1!)
  g.strokeStyle = '#06090f';
  g.lineWidth = 6;
  g.beginPath(); g.moveTo(W * 0.43, H * 0.65); g.lineTo(W * 0.27, H * 0.31); g.stroke();
  g.strokeStyle = '#3d4a61';
  g.lineWidth = 2;
  g.beginPath(); g.moveTo(W * 0.428, H * 0.645); g.lineTo(W * 0.272, H * 0.315); g.stroke();
  g.restore();

  // Crisp white Riyadh Metro geometric arrow/chevron emblem centered clearly near lower windshield apex (Photo 3!)
  drawRiyadhMetroEmblem(g, W * 0.50, H * 0.575, 24, '#ffffff');

  // 7. ICONIC SLANTED TEARDROP LED HEADLIGHTS nestled along inner angled edges of black windshield shield (Photos 1, 2, 3!)
  for (const s of [-1, 1]) {
    g.save();
    // Slanted teardrop housing following the shield contour
    g.fillStyle = '#0d1320';
    g.beginPath();
    g.moveTo(W * (0.5 + s * 0.335), H * 0.33);
    g.lineTo(W * (0.5 + s * 0.290), H * 0.38);
    g.lineTo(W * (0.5 + s * 0.228), H * 0.575);
    g.lineTo(W * (0.5 + s * 0.278), H * 0.595);
    g.closePath();
    g.fill();
    // Crisp glowing white-cyan LED array core
    const gx = W * (0.5 + s * 0.285);
    g.fillStyle = fillLinearGrad(g, gx, H * 0.35, gx, H * 0.58, [
      [0, '#ffffff'], [0.5, '#dff6ff'], [0.85, '#9ce2ff'], [1, '#ff9d2e']
    ]);
    g.beginPath();
    g.moveTo(W * (0.5 + s * 0.322), H * 0.355);
    g.lineTo(W * (0.5 + s * 0.296), H * 0.39);
    g.lineTo(W * (0.5 + s * 0.242), H * 0.565);
    g.lineTo(W * (0.5 + s * 0.268), H * 0.575);
    g.closePath();
    g.fill();
    // Individual crisp LED cell bars inside teardrop array
    g.strokeStyle = 'rgba(20,40,70,.35)';
    g.lineWidth = 2;
    for (let k = 1; k <= 5; k++) {
      const t = k / 6;
      const lx1 = W * (0.5 + s * lerp(0.322, 0.242, t));
      const lx2 = W * (0.5 + s * lerp(0.296, 0.268, t));
      const ly = H * lerp(0.36, 0.57, t);
      g.beginPath(); g.moveTo(lx1, ly); g.lineTo(lx2, ly + 3); g.stroke();
    }
    g.restore();
  }

  // 8. Sculpted Swept White Lower Cheek Fairings + Recessed Matte Black Central Coupler Bay (Photos 2 & 3!)
  // Recessed dark matte coupler cavity
  g.fillStyle = '#10141c';
  roundRect(g, W * 0.27, H * 0.775, W * 0.46, H * 0.165, 22);
  g.fill();
  g.strokeStyle = '#2d3647';
  g.lineWidth = 4;
  g.stroke();
  // Subtle coupler bay interior bolts & brake sockets
  g.fillStyle = '#2a3140';
  g.fillRect(W * 0.32, H * 0.83, W * 0.36, H * 0.055);
  g.fillStyle = '#5c687d';
  for (const bx of [0.35, 0.65]) { g.beginPath(); g.arc(W * bx, H * 0.86, 8, 0, TAU); g.fill(); }
  // Sculpted white lower chin lip & cheek bevel highlights framing the bay
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.moveTo(W * 0.22, H * 0.935);
  g.quadraticCurveTo(W * 0.50, H * 0.975, W * 0.78, H * 0.935);
  g.lineTo(W * 0.74, H * 0.968);
  g.quadraticCurveTo(W * 0.50, H * 1.00, W * 0.26, H * 0.968);
  g.closePath();
  g.fill();
  // Clean aerodynamic cheek contour lines on left & right white bumpers
  g.strokeStyle = 'rgba(130,150,180,.35)';
  g.lineWidth = 4;
  for (const s of [-1, 1]) {
    g.beginPath();
    g.moveTo(W * (0.5 + s * 0.48), H * 0.62);
    g.quadraticCurveTo(W * (0.5 + s * 0.30), H * 0.76, W * (0.5 + s * 0.24), H * 0.93);
    g.stroke();
  }
}

function drawTrainRoof(g, W, H, L) {
  // Sleek dark-charcoal/obsidian outer brow + clean pearl-white shoulders + line-color pinstripes + flush dark equipment channel
  g.fillStyle = '#283040'; g.fillRect(0, 0, W, H);
  // Glossy black outer roof edges (matching black upper side brow)
  g.fillStyle = '#0e1420'; g.fillRect(0, 0, W * 0.14, H); g.fillRect(W * 0.86, 0, W * 0.14, H);
  // Clean pearl-white shoulder margins
  g.fillStyle = '#f2f7fc'; g.fillRect(W * 0.14, 0, W * 0.08, H); g.fillRect(W * 0.78, 0, W * 0.08, H);
  // Vibrant line-color edge pinstripes
  g.fillStyle = L ? L.c : '#0095ff';
  g.fillRect(W * 0.215, 0, W * 0.035, H); g.fillRect(W * 0.75, 0, W * 0.035, H);
  // Flush low-profile louvered roof HVAC vents & service panels
  for (let y = 18; y < H; y += 64) {
    g.fillStyle = '#1b2230'; roundRect(g, W * 0.29, y, W * 0.42, 40, 7); g.fill();
    g.fillStyle = '#4e5a70';
    for (let k = 0; k < 4; k++) g.fillRect(W * 0.33, y + 7 + k * 8, W * 0.34, 4);
  }
}

/* ---------- Open-top freight / cargo railcar textures (IDs 7, 8, 9) ---------- */
function drawFreightSide(g, W, H, F) {
  g.fillStyle = fillLinearGrad(g, 0, 0, 0, H, [[0, F.hi], [0.16, F.c], [0.82, F.c], [1, F.dk]]);
  g.fillRect(0, 0, W, H);
  // Heavy riveted top lip & bottom sill beam
  g.fillStyle = F.rim; g.fillRect(0, 0, W, H * 0.10); g.fillRect(0, H * 0.88, W, H * 0.12);
  g.fillStyle = 'rgba(255,255,255,.26)'; g.fillRect(0, H * 0.09, W, H * 0.025);
  // Corrugated vertical ribs & recessed shadow flutes
  const ribs = 16, step = W / ribs;
  for (let i = 0; i < ribs; i++) {
    const x = i * step;
    g.fillStyle = 'rgba(0,0,0,.24)'; g.fillRect(x, H * 0.10, step * 0.18, H * 0.78);
    g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(x + step * 0.18, H * 0.10, step * 0.14, H * 0.78);
    // Rivets along top & bottom flanges
    g.fillStyle = 'rgba(255,255,255,.35)';
    g.beginPath(); g.arc(x + step * 0.5, H * 0.05, 3.5, 0, TAU); g.fill();
    g.beginPath(); g.arc(x + step * 0.5, H * 0.94, 3.5, 0, TAU); g.fill();
  }
  // Horizontal reinforcement belt rail
  g.fillStyle = F.dk; g.fillRect(0, H * 0.48, W, H * 0.08);
  g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(0, H * 0.47, W, H * 0.02);
  // Subtle desert dust wear along bottom edge
  noise(g, W, H, 1600, ['rgba(255,235,205,.12)', 'rgba(30,15,5,.14)'], 0.45, 2, 5);
  // Stenciled cargo ID plate
  g.fillStyle = 'rgba(15,15,20,.45)'; roundRect(g, W * 0.37, H * 0.21, W * 0.26, H * 0.22, 8); g.fill();
  g.strokeStyle = 'rgba(255,240,210,.7)'; g.lineWidth = 3; g.stroke();
  textBlock(g, F.label, W * 0.5, H * 0.325, `bold ${H * 0.11 | 0}px ${AR_FONT}`, '#fff5dc');
}

function drawFreightEnd(g, W, H, F) {
  g.fillStyle = fillLinearGrad(g, 0, 0, 0, H, [[0, F.c], [0.8, F.dk], [1, F.rim]]);
  g.fillRect(0, 0, W, H);
  // Horizontal corrugated ribs
  for (let y = H * 0.14; y < H * 0.86; y += H * 0.12) {
    g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(W * 0.06, y, W * 0.88, H * 0.035);
    g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(W * 0.06, y + H * 0.035, W * 0.88, H * 0.02);
  }
  // Corner steel reinforcement posts
  g.fillStyle = F.rim; g.fillRect(0, 0, W * 0.08, H); g.fillRect(W * 0.92, 0, W * 0.08, H);
  g.fillRect(0, 0, W, H * 0.09); g.fillRect(0, H * 0.88, W, H * 0.12);
  // Yellow/white reflective safety corner markers
  g.fillStyle = '#ffd21f';
  g.fillRect(W * 0.10, H * 0.78, W * 0.14, H * 0.06);
  g.fillRect(W * 0.76, H * 0.78, W * 0.14, H * 0.06);
  textBlock(g, String(F.id), W * 0.5, H * 0.45, `bold ${H * 0.24 | 0}px ${EN_FONT}`, 'rgba(255,245,220,.85)');
}

function drawFreightTop(g, W, H, F) {
  if (F.cargo === 'gravel') {
    g.fillStyle = '#3b3e47'; g.fillRect(0, 0, W, H);
    noise(g, W, H, 2800, ['#23262e', '#525763', '#6b707d', '#2f323b', '#868b96'], 0.85, 2, 7);
  } else if (F.cargo === 'crates') {
    g.fillStyle = '#c88c46'; g.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 28) { g.fillStyle = '#a06a2b'; g.fillRect(0, y, W, 3); }
    noise(g, W, H, 800, ['#deb068', '#8a5820'], 0.4, 2, 5);
  } else {
    g.fillStyle = '#c9a673'; g.fillRect(0, 0, W, H);
    noise(g, W, H, 1800, ['#b38e58', '#dfc08e', '#9c7844'], 0.65, 1.5, 4);
  }
  // Steel top flange border
  g.strokeStyle = F.rim; g.lineWidth = 10; g.strokeRect(5, 5, W - 10, H - 10);
}

function buildTextures() {
  // 1. High-res 3-track railway bed: 8.6 m across (u) x 10 m along (v)
  // Warm desert-granite ballast, chunky beveled sleepers with bolt plates, gleaming twin steel rails per track!
  TEX.track = canvasTex(1024, 1024, (g, W, H) => {
    // Rich warm desert gravel ballast base (crisp sunlit contrast, never muddy)
    g.fillStyle = '#c49876'; g.fillRect(0, 0, W, H);
    noise(g, W, H, 24000, ['#a67756', '#dfb898', '#8f6246', '#ecd0b4', '#754e38', '#d1a480'], 0.80, 1.8, 5.5);
    const pxm = W / 8.6, pvm = H / 10;
    const lanes = [-2.6, 0, 2.6];

    // Crisp darkened ballast trench under each of the 3 tracks
    for (const lx of lanes) {
      const cu = (lx + 4.3) * pxm;
      const bg = g.createLinearGradient(cu - 1.3 * pxm, 0, cu + 1.3 * pxm, 0);
      bg.addColorStop(0, 'rgba(68,38,22,0)');
      bg.addColorStop(0.2, 'rgba(68,38,22,.26)');
      bg.addColorStop(0.5, 'rgba(52,28,16,.36)');
      bg.addColorStop(0.8, 'rgba(68,38,22,.26)');
      bg.addColorStop(1, 'rgba(68,38,22,0)');
      g.fillStyle = bg; g.fillRect(cu - 1.3 * pxm, 0, 2.6 * pxm, H);
    }

    // Chunky warm timber sleepers (14 per 10 m)
    for (const lx of lanes) {
      const cu = (lx + 4.3) * pxm;
      const sw = 2.28 * pxm, sh = 0.34 * pvm;
      for (let k = 0; k < 14; k++) {
        const v = (k + 0.5) * (H / 14);
        // Crisp cast shadow below sleeper
        g.fillStyle = 'rgba(38,16,8,.56)';
        g.fillRect(cu - sw / 2 + 4, v - sh / 2 + 7, sw, sh);
        // Main sleeper warm timber body
        g.fillStyle = '#8c4f28';
        g.fillRect(cu - sw / 2, v - sh / 2, sw, sh);
        // Sunlit upper bevel highlight
        g.fillStyle = '#c27b47';
        g.fillRect(cu - sw / 2, v - sh / 2, sw, sh * 0.30);
        // Lower dark bevel edge
        g.fillStyle = '#592c14';
        g.fillRect(cu - sw / 2, v + sh * 0.3, sw, sh * 0.2);
        // Crisp wood grain streaks
        g.fillStyle = 'rgba(50,20,8,.34)';
        g.fillRect(cu - sw * 0.44, v - 2, sw * 0.35, 3);
        g.fillRect(cu + sw * 0.05, v + 3, sw * 0.36, 3);
        // Steel tie plates + rail clip bolts where twin rails cross
        for (const rx of [-0.72, 0.72]) {
          const ru = cu + rx * pxm;
          g.fillStyle = '#363d4d';
          g.fillRect(ru - 0.14 * pxm, v - sh * 0.42, 0.28 * pxm, sh * 0.84);
          g.fillStyle = '#a4b2c7';
          for (const bx of [-0.09, 0.09]) for (const by of [-0.26, 0.26]) {
            g.fillRect(ru + bx * pxm - 2, v + by * sh - 2, 4, 4);
          }
        }
      }
    }

    // Gleaming twin metallic steel rails along all 3 lanes (bold Subway Surfers readability!)
    for (const lx of lanes) {
      const cu = (lx + 4.3) * pxm;
      for (const rx of [-0.72, 0.72]) {
        const ru = cu + rx * pxm;
        const rw = 0.145 * pxm;
        // Rail shadow on sleepers/gravel
        g.fillStyle = 'rgba(18,14,18,.52)';
        g.fillRect(ru - rw * 0.4 + 4, 0, rw * 1.15, H);
        // Dark metallic rail flange & web
        g.fillStyle = '#2d3545';
        g.fillRect(ru - rw * 0.55, 0, rw * 1.1, H);
        // Brushed bright steel rail head
        g.fillStyle = '#899bb5';
        g.fillRect(ru - rw * 0.38, 0, rw * 0.76, H);
        // Bright sunlit specular crown line
        g.fillStyle = '#f5faff';
        g.fillRect(ru - rw * 0.16, 0, rw * 0.32, H);
      }
    }
  });

  // 2. Platform / sidewalk sandstone paving (tile = 4 m)
  TEX.paver = canvasTex(512, 512, (g, W, H) => {
    g.fillStyle = '#d4955c'; g.fillRect(0, 0, W, H);
    const step = W / 4;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const x = c * step, y = r * step;
      g.fillStyle = (r + c) % 2 ? '#ffdaaa' : '#f7c688';
      g.fillRect(x + 4, y + 4, step - 8, step - 8);
      // Crisp top/left sunlit bevel + bottom/right shade
      g.fillStyle = 'rgba(255,255,255,.38)'; g.fillRect(x + 4, y + 4, step - 8, 8); g.fillRect(x + 4, y + 4, 6, step - 8);
      g.fillStyle = 'rgba(120,60,20,.22)'; g.fillRect(x + 4, y + step - 10, step - 8, 6);
      // Warm Najdi corner diamond inlay
      g.fillStyle = '#e69745';
      g.beginPath(); g.moveTo(x + step / 2, y + step / 2 - 10); g.lineTo(x + step / 2 + 10, y + step / 2); g.lineTo(x + step / 2, y + step / 2 + 10); g.lineTo(x + step / 2 - 10, y + step / 2); g.closePath(); g.fill();
    }
    noise(g, W, H, 2600, ['rgba(255,255,255,.14)', 'rgba(120,60,20,.10)'], 0.5, 1.5, 3.5);
  });

  // 3. Riyadh Metro car atlases (2048x1024 crisp high-res per line 1..6)
  TEX.train = {};
  for (const L of LINES) {
    TEX.train[L.id] = canvasTex(2048, 1024, (g) => {
      g.save(); drawTrainSide(g, 2048, 512, L); g.restore();
      g.save(); g.translate(0, 512); drawTrainFront(g, 512, 512, L); g.restore();
      g.save(); g.translate(512, 512); drawTrainRoof(g, 256, 512, L); g.restore();
    }, false);
  }

  // 4. Open-top Freight / Cargo railcar atlases (IDs 7, 8, 9)
  TEX.freight = {};
  for (const F of FREIGHT_STYLES) {
    TEX.freight[F.id] = canvasTex(1024, 512, (g) => {
      g.save(); drawFreightSide(g, 1024, 256, F); g.restore();
      g.save(); g.translate(0, 256); drawFreightEnd(g, 256, 256, F); g.restore();
      g.save(); g.translate(256, 256); drawFreightTop(g, 128, 256, F); g.restore();
    }, false);
  }

  // 5. Wooden Riyadh Cargo Crate texture (for freight car 8 & barriers/props)
  TEX.crate = canvasTex(512, 512, (g, W, H) => {
    g.fillStyle = '#de9b43'; g.fillRect(0, 0, W, H);
    // Horizontal wooden slats
    for (let i = 0; i < 6; i++) {
      const y = i * (H / 6);
      g.fillStyle = i % 2 ? '#eba94f' : '#d49038';
      g.fillRect(0, y + 3, W, H / 6 - 6);
      g.fillStyle = '#854e18'; g.fillRect(0, y, W, 5);
    }
    noise(g, W, H, 1800, ['rgba(125,65,15,.22)', 'rgba(255,230,175,.20)'], 0.5, 2, 7);
    // Diagonal wooden cross-brace
    g.save();
    g.strokeStyle = '#c47f2d'; g.lineWidth = 44;
    g.beginPath(); g.moveTo(42, 42); g.lineTo(W - 42, H - 42); g.stroke();
    g.strokeStyle = '#754312'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(58, 26); g.lineTo(W - 26, H - 58); g.moveTo(26, 58); g.lineTo(W - 58, H - 26); g.stroke();
    g.restore();
    // Outer chunky timber frame
    g.strokeStyle = '#b87223'; g.lineWidth = 48; g.strokeRect(24, 24, W - 48, H - 48);
    g.strokeStyle = '#6e3d0f'; g.lineWidth = 6; g.strokeRect(48, 48, W - 96, H - 96); g.strokeRect(3, 3, W - 6, H - 6);
    // Iron corner brackets & nails
    g.fillStyle = '#363c4a';
    for (const [cx, cy] of [[24, 24], [W - 24, 24], [24, H - 24], [W - 24, H - 24]]) {
      g.fillRect(cx - 20, cy - 20, 40, 40);
      g.fillStyle = '#b4bfd1'; g.beginPath(); g.arc(cx, cy, 6, 0, TAU); g.fill();
      g.fillStyle = '#363c4a';
    }
    // Stenciled Riyadh Dates badge
    g.fillStyle = 'rgba(12,78,42,.86)'; roundRect(g, W * 0.20, H * 0.36, W * 0.60, H * 0.28, 12); g.fill();
    textBlock(g, 'تمور الرياض', W * 0.5, H * 0.46, `bold 52px ${AR_FONT}`, '#ffeb6b');
    textBlock(g, 'RIYADH DATES', W * 0.5, H * 0.58, `bold 28px ${EN_FONT}`, '#ffffff');
  }, false);

  // 6. Loading ramp deck with grip slats & glowing directional chevron arrows
  TEX.rampDeck = canvasTex(512, 512, (g, W, H) => {
    g.fillStyle = '#ad7036'; g.fillRect(0, 0, W, H);
    // Transverse planks
    for (let y = 0; y < H; y += 32) {
      g.fillStyle = (y / 32) % 2 ? '#be7e3f' : '#9c622d';
      g.fillRect(0, y + 3, W, 26);
      g.fillStyle = '#633915'; g.fillRect(0, y, W, 4);
    }
    noise(g, W, H, 1500, ['rgba(255,225,170,.18)', 'rgba(55,25,8,.22)'], 0.5, 2, 5);
    // Side yellow/black hazard edges
    g.fillStyle = '#ffd514'; g.fillRect(0, 0, 34, H); g.fillRect(W - 34, 0, 34, H);
    g.fillStyle = '#1b1f2b';
    for (let y = -34; y < H + 34; y += 64) {
      g.beginPath(); g.moveTo(0, y); g.lineTo(34, y + 26); g.lineTo(34, y + 52); g.lineTo(0, y + 26); g.fill();
      g.beginPath(); g.moveTo(W - 34, y); g.lineTo(W, y + 26); g.lineTo(W, y + 52); g.lineTo(W - 34, y + 26); g.fill();
    }
    // Bold upward directional chevron arrows
    for (const cy of [H * 0.24, H * 0.52, H * 0.80]) {
      g.strokeStyle = 'rgba(40,18,4,.55)'; g.lineWidth = 28; g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath(); g.moveTo(W * 0.28, cy + 44); g.lineTo(W * 0.5, cy - 28); g.lineTo(W * 0.72, cy + 44); g.stroke();
      g.strokeStyle = '#ffe536'; g.lineWidth = 18;
      g.beginPath(); g.moveTo(W * 0.28, cy + 40); g.lineTo(W * 0.5, cy - 32); g.lineTo(W * 0.72, cy + 40); g.stroke();
    }
  }, false);

  // 7. Gleaming gold coin face (256x256 rich warm Subway Surfers gold + bold embossed star contrast)
  TEX.coin = canvasTex(256, 256, (g, W, H) => {
    // Edge rim band (sampled at u=0.02 for torus/cylinder rim) in rich burnished amber-gold
    g.fillStyle = '#cc6600'; g.fillRect(0, 0, W, H);
    const gr = g.createRadialGradient(92, 78, 12, 128, 128, 126);
    gr.addColorStop(0, '#fff48c'); gr.addColorStop(0.32, '#ffd014'); gr.addColorStop(0.72, '#f29000'); gr.addColorStop(1, '#bd5600');
    g.fillStyle = gr; g.beginPath(); g.arc(128, 128, 124, 0, TAU); g.fill();
    // Bold recessed dark-amber groove + crisp bright gold inner bevel ring
    g.strokeStyle = '#943c00'; g.lineWidth = 14; g.beginPath(); g.arc(128, 128, 102, 0, TAU); g.stroke();
    g.strokeStyle = '#ffe866'; g.lineWidth = 8; g.beginPath(); g.arc(128, 128, 92, 0, TAU); g.stroke();
    // Subtle glossy diagonal specular band across face
    g.save(); g.beginPath(); g.arc(128, 128, 88, 0, TAU); g.clip();
    g.fillStyle = 'rgba(255,252,215,.30)';
    g.beginPath(); g.moveTo(28, 192); g.lineTo(142, 26); g.lineTo(182, 26); g.lineTo(68, 192); g.fill();
    g.restore();
    // High-contrast embossed 5-point Subway Surfers star (deep bronze drop shadow + rich gold face + crisp outline)
    drawStarPath(g, 132, 136, 5, 70, 31); g.fillStyle = '#7d3000'; g.fill();
    drawStarPath(g, 128, 128, 5, 67, 30);
    g.fillStyle = fillLinearGrad(g, 80, 68, 176, 188, [[0, '#fff899'], [0.42, '#ffd41f'], [1, '#de7200']]);
    g.fill();
    g.strokeStyle = '#9e4200'; g.lineWidth = 5; g.stroke();
  }, false);

  // 8. Hoverboard deck textures (512x1024 crisp stylized art for 'sadu', 'falcon', 'metro')
  TEX.board = {
    sadu: canvasTex(512, 1024, (g, W, H) => {
      g.fillStyle = '#e0192b'; g.fillRect(0, 0, W, H);
      // Outer obsidian & gold border strips
      g.fillStyle = '#181620'; g.fillRect(0, 0, 56, H); g.fillRect(W - 56, 0, 56, H);
      g.fillStyle = '#ffc41a'; g.fillRect(56, 0, 24, H); g.fillRect(W - 80, 0, 24, H);
      g.fillStyle = '#ffffff'; g.fillRect(80, 0, 14, H); g.fillRect(W - 94, 0, 14, H);
      // Traditional Saudi Sadu geometric spine diamonds
      for (let y = 76; y < H - 40; y += 116) {
        g.fillStyle = '#ffffff';
        g.beginPath(); g.moveTo(W / 2, y - 50); g.lineTo(W / 2 + 128, y); g.lineTo(W / 2, y + 50); g.lineTo(W / 2 - 128, y); g.closePath(); g.fill();
        g.fillStyle = '#181620';
        g.beginPath(); g.moveTo(W / 2, y - 34); g.lineTo(W / 2 + 86, y); g.lineTo(W / 2, y + 34); g.lineTo(W / 2 - 86, y); g.closePath(); g.fill();
        g.fillStyle = '#ffc41a';
        g.beginPath(); g.moveTo(W / 2, y - 18); g.lineTo(W / 2 + 44, y); g.lineTo(W / 2, y + 18); g.lineTo(W / 2 - 44, y); g.closePath(); g.fill();
        g.fillStyle = '#e61c2e';
        g.beginPath(); g.arc(W / 2, y, 10, 0, TAU); g.fill();
      }
      // Subtle woven thread lines
      g.fillStyle = 'rgba(255,255,255,.09)';
      for (let y = 0; y < H; y += 8) g.fillRect(0, y, W, 2);
      // Nose/tail Sadu cross bands
      drawSaduPattern(g, 0, 18, W, 62);
      drawSaduPattern(g, 0, H - 80, W, 62);
    }, false),

    falcon: canvasTex(512, 1024, (g, W, H) => {
      g.fillStyle = fillLinearGrad(g, 0, 0, 0, H, [[0, '#00c45e'], [0.5, '#009144'], [1, '#005c2b']]);
      g.fillRect(0, 0, W, H);
      // Sweeping metallic gold rim rails
      g.fillStyle = '#ffd029'; g.fillRect(0, 0, 44, H); g.fillRect(W - 44, 0, 44, H);
      g.fillStyle = '#fff5b8'; g.fillRect(44, 0, 10, H); g.fillRect(W - 54, 0, 10, H);
      // Stylized layered golden falcon wing chevrons
      for (let i = 0; i < 6; i++) {
        const y = 170 + i * 118;
        g.fillStyle = i % 2 === 0 ? '#ffd029' : '#e6a010';
        g.beginPath();
        g.moveTo(W / 2, y - 48); g.lineTo(W - 64, y + 32); g.lineTo(W - 64, y + 72);
        g.lineTo(W / 2, y - 4); g.lineTo(64, y + 72); g.lineTo(64, y + 32);
        g.closePath(); g.fill();
      }
      // Central royal crest medallion
      g.fillStyle = '#054020'; g.beginPath(); g.arc(W / 2, H * 0.44, 118, 0, TAU); g.fill();
      g.strokeStyle = '#ffe55c'; g.lineWidth = 14; g.stroke();
      textBlock(g, 'صقر', W / 2, H * 0.445, `bold 104px ${AR_FONT}`, '#ffe55c', 'center', '#032914', 8);
    }, false),

    metro: canvasTex(512, 1024, (g, W, H) => {
      g.fillStyle = fillLinearGrad(g, 0, 0, 0, H, [[0, '#ffffff'], [0.5, '#eef7ff'], [1, '#d8ecfc']]);
      g.fillRect(0, 0, W, H);
      // Carbon nose & tail grip pads
      g.fillStyle = '#141c2c'; g.fillRect(0, 0, W, 150); g.fillRect(0, H - 150, W, 150);
      // Electric cyan edge rails
      g.fillStyle = '#00aaff'; g.fillRect(0, 0, 38, H); g.fillRect(W - 38, 0, 38, H);
      g.fillStyle = '#7ee0ff'; g.fillRect(38, 0, 12, H); g.fillRect(W - 50, 0, 12, H);
      // All 6 Riyadh Metro line racing stripes running down the deck
      const sw = 36, startX = W / 2 - sw * 3;
      for (let i = 0; i < 6; i++) {
        g.fillStyle = LINES[i].c;
        g.fillRect(startX + i * sw + 3, 120, sw - 6, H - 240);
      }
      // Crisp futuristic center visor badge
      g.fillStyle = '#111a2e'; roundRect(g, 92, H * 0.41, W - 184, 152, 34); g.fill();
      g.strokeStyle = '#38ccff'; g.lineWidth = 10; g.stroke();
      textBlock(g, 'مترو', W / 2, H * 0.465, `bold 74px ${AR_FONT}`, '#ffffff');
      textBlock(g, 'RIYADH METRO', W / 2, H * 0.52, `bold 32px ${EN_FONT}`, '#7ee0ff');
    }, false)
  };

  // 9. Barriers & hazard signage (2x crispness)
  TEX.lowBoard = canvasTex(512, 192, (g, W, H) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#f02929';
    for (let x = -128; x < W + 128; x += 128) {
      g.beginPath(); g.moveTo(x, H); g.lineTo(x + 64, 0); g.lineTo(x + 128, 0); g.lineTo(x + 64, H); g.closePath(); g.fill();
    }
    // Metallic bevel border & bolts
    g.strokeStyle = '#252a36'; g.lineWidth = 16; g.strokeRect(8, 8, W - 16, H - 16);
    g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 4; g.strokeRect(18, 18, W - 36, H - 36);
    g.fillStyle = '#9aa3b2';
    for (const bx of [32, W - 32]) for (const by of [32, H - 32]) { g.beginPath(); g.arc(bx, by, 7, 0, TAU); g.fill(); }
  });
  TEX.stripeYK = canvasTex(512, 128, (g, W, H) => {
    g.fillStyle = '#ffd21f'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#1f1d2e';
    for (let x = -H; x < W + H; x += 128) {
      g.beginPath(); g.moveTo(x, H); g.lineTo(x + 64, H); g.lineTo(x + 64 + H, 0); g.lineTo(x + H, 0); g.closePath(); g.fill();
    }
    g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(0, 0, W, 10);
    g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, H - 10, W, 10);
  });
  TEX.duckSign = canvasTex(512, 256, (g, W, H) => {
    g.fillStyle = fillLinearGrad(g, 0, 0, 0, H, [[0, '#ff483b'], [1, '#c91c18']]);
    roundRect(g, 8, 8, W - 16, H - 16, 32); g.fill();
    g.strokeStyle = '#ffffff'; g.lineWidth = 14; roundRect(g, 20, 20, W - 40, H - 40, 24); g.stroke();
    textBlock(g, 'انخفض', W * 0.5, H * 0.37, `bold 104px ${AR_FONT}`, '#ffffff', 'center', '#6b0a08', 8);
    textBlock(g, '▼  DUCK  ▼', W * 0.5, H * 0.76, `bold 54px ${EN_FONT}`, '#ffe359', 'center', '#6b0a08', 7);
  }, false);

  // 10. Crisp Saudi Shemagh weave
  TEX.shemagh = canvasTex(128, 128, (g, W, H) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#d9162b';
    for (let i = 0; i < 8; i++) { g.fillRect(i * 16 + 6, 0, 4, H); g.fillRect(0, i * 16 + 6, W, 4); }
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) {
      g.fillRect(i * 16 + 4, j * 16 + 4, 8, 8);
      if ((i + j) % 2 === 0) g.fillRect(i * 16 + 1, j * 16 + 7, 14, 2);
    }
  });
  TEX.shadow = canvasTex(64, 64, (g) => {
    const gr = g.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, 'rgba(45,18,10,.55)'); gr.addColorStop(1, 'rgba(45,18,10,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  }, false);
  TEX.glow = canvasTex(128, 128, (g) => {
    const gr = g.createRadialGradient(64, 64, 4, 64, 64, 63); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.28, 'rgba(255,245,210,.82)'); gr.addColorStop(1, 'rgba(255,220,150,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  }, false);

  // 11. Tower glass (shared by background Riyadh towers)
  const glass = (key, base, hi, frame) => {
    TEX[key] = canvasTex(256, 256, (g, W, H) => {
      const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, hi); gr.addColorStop(0.55, base); gr.addColorStop(1, hi);
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,255,255,.22)'; g.beginPath(); g.moveTo(0, H * 0.7); g.lineTo(W * 0.5, 0); g.lineTo(W * 0.72, 0); g.lineTo(0, H); g.fill();
      g.fillStyle = frame;
      for (let i = 0; i <= 8; i++) g.fillRect(i * 32 - 2, 0, 4, H);
      for (let r = 0; r < 4; r++) g.fillRect(0, r * 64 + 56, W, 8);
    });
  };
  glass('fGlassBlue', '#2898f2', '#9ee0ff', '#f2faff');
  glass('fGlassTeal', '#10c9b8', '#98faf0', '#f0fffc');
  glass('fGlassDark', '#2b5ca3', '#7cb3f0', '#e6f0ff');
  glass('fGlassBronze', '#e8a445', '#ffe39e', '#fff6e0');
  glass('fGlassSilver', '#96b4d4', '#f2f7fc', '#ffffff');
  glass('fGlassSky', '#54b8f5', '#e6f7ff', '#ffffff');
  for (const k of ['fGlassBlue', 'fGlassTeal', 'fGlassDark', 'fGlassBronze', 'fGlassSilver', 'fGlassSky']) TEX[k + 'N'] = TEX[k];
}

/* ---------- Rich Najdi / Salmani & contemporary Riyadh storefront facades ----------
   Top 7/8 (0..AH) = detailed facade art;
   Bottom 1/8 (AH..H) = left half pal.wall (for roof PATCH), right half #ffffff (for crisp vertex-colored 3D awnings/merlons!). */
const SHOPS = [
  ['قهوة', 'QAHWA'], ['تمور', 'DATES'], ['شاورما', 'SHAWARMA'], ['بخور', 'BUKHOOR'],
  ['سوق الرياض', 'RIYADH SOUQ'], ['كرك', 'KARAK'], ['حلويات', 'SWEETS'], ['عطور', 'OUD'],
  ['كنافة', 'KUNAFA'], ['مخبز', 'BAKERY'], ['مطعم', 'RESTAURANT'], ['عصير', 'JUICE']
];
const WALLS = [
  { wall: '#facc82', trim: '#e08e36', dark: '#a65919', shutter: '#00a392' }, // Sunlit Najdi limestone gold
  { wall: '#f57e56', trim: '#cf4c2d', dark: '#942c16', shutter: '#1978c8' }, // Vibrant terracotta clay
  { wall: '#ffebc2', trim: '#e0a958', dark: '#a8742b', shutter: '#e0312b' }, // Crisp Diriyah cream
  { wall: '#ff9c8f', trim: '#db5c56', dark: '#9e3330', shutter: '#009e73' }, // Coral rose sandstone
  { wall: '#ffd154', trim: '#e69412', dark: '#a86200', shutter: '#1465c9' }, // Bright saffron ochre
  { wall: '#f5a962', trim: '#cf6f2b', dark: '#944714', shutter: '#00a854' }, // Warm Salmani honey stone
  { wall: '#7adcd0', trim: '#28a898', dark: '#137568', shutter: '#e6492d' }, // Punchy desert turquoise
  { wall: '#fae0b4', trim: '#d6974b', dark: '#995f22', shutter: '#9a36c9' }  // Warm ivory limestone
];
const SIGN_COLS = ['#00a651', '#0d74e6', '#eb2828', '#8a34e0', '#ff7b00', '#009688'];

function facadeTexture(wM, hM, pal, shop, style) {
  const W = 1024, H = 1024, AH = 896;
  const shutterCol = pal.shutter || '#1f8a7c';
  return canvasTex(W, H, (g) => {
    // Rich warm stucco / limestone plaster wall with subtle vertical sun gradient
    g.fillStyle = fillLinearGrad(g, 0, 0, 0, AH, [[0, pal.wall], [0.75, pal.wall], [1, pal.trim]]);
    g.fillRect(0, 0, W, AH);
    // Subtle stone masonry courses
    g.fillStyle = 'rgba(80,40,15,.06)';
    for (let y = 24; y < AH; y += 44) g.fillRect(0, y, W, 3);
    const pm = W / wM, py = AH / hM;

    // Ground floor shopfront (4.5 m tall)
    const gf = 4.5 * py;
    // Limestone plinth / cornice dividing ground floor & upper stories
    g.fillStyle = pal.dark; g.fillRect(0, AH - gf - 18, W, 22);
    g.fillStyle = 'rgba(255,255,255,.32)'; g.fillRect(0, AH - gf - 18, W, 5);
    // Lower stone wainscot along street base
    g.fillStyle = pal.trim; g.fillRect(0, AH - 0.65 * py, W, 0.65 * py);

    const doorW = Math.min(W * 0.68, 9.5 * pm), dx = (W - doorW) / 2;
    const shopTop = AH - gf + 1.05 * py;
    const shopH = gf - 1.05 * py;
    // Recessed dark storefront portal frame
    g.fillStyle = '#2d2233'; roundRect(g, dx - 6, shopTop - 6, doorW + 12, shopH + 6, 10); g.fill();
    // Warm sunlit glowing shop interior window
    g.fillStyle = fillLinearGrad(g, dx, shopTop, dx, shopTop + shopH * 0.68, [
      [0, '#fff2bd'], [0.55, '#ffd478'], [1, '#e89d42']
    ]);
    g.fillRect(dx + 14, shopTop + 14, doorW - 28, shopH * 0.62);
    // Subtle interior pendant lamp & shelf silhouettes
    g.fillStyle = 'rgba(130,65,20,.22)';
    g.fillRect(dx + 22, shopTop + shopH * 0.44, doorW - 44, 10);
    for (let k = 0; k < 3; k++) {
      const lx = dx + (k + 0.5) * (doorW / 3);
      g.fillRect(lx - 2, shopTop + 14, 4, 24);
      g.beginPath(); g.arc(lx, shopTop + 42, 12, Math.PI, 0); g.fill();
    }
    // Crisp white diagonal shop window reflection
    g.fillStyle = 'rgba(255,255,255,.32)';
    g.beginPath(); g.moveTo(dx + 26, shopTop + shopH * 0.64); g.lineTo(dx + 96, shopTop + 14); g.lineTo(dx + 146, shopTop + 14); g.lineTo(dx + 76, shopTop + shopH * 0.64); g.fill();
    // Wooden storefront mullions & kickplate
    g.fillStyle = '#6c4228';
    g.fillRect(dx + 10, shopTop + shopH * 0.65, doorW - 20, shopH * 0.35);
    for (let k = 1; k < 4; k++) g.fillRect(dx + k * doorW / 4 - 4, shopTop + 12, 8, shopH - 12);

    // Striped shop awning header painted cleanly above storefront
    const awCol = SIGN_COLS[(shop[1].length + (wM | 0)) % SIGN_COLS.length];
    const awY = shopTop - 2, awH = 0.42 * py, stripes = 10, sw = (doorW + 24) / stripes;
    for (let s = 0; s < stripes; s++) {
      g.fillStyle = s % 2 === 0 ? awCol : '#ffffff';
      g.fillRect(dx - 12 + s * sw, awY, sw + 1, awH * 0.72);
      g.beginPath(); g.arc(dx - 12 + (s + 0.5) * sw, awY + awH * 0.72, sw * 0.5, 0, Math.PI); g.fill();
    }
    g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(dx - 12, awY + awH * 0.72, doorW + 24, 8);

    // Vibrant high-contrast bilingual shop signboard
    const sc = SIGN_COLS[(shop[0].length + (wM | 0)) % SIGN_COLS.length];
    const sy = AH - gf + 0.04 * py, sh = 0.94 * py;
    g.fillStyle = 'rgba(0,0,0,.28)'; roundRect(g, dx - 6, sy + 8, doorW + 16, sh, 16); g.fill();
    g.fillStyle = sc; roundRect(g, dx - 10, sy, doorW + 20, sh, 16); g.fill();
    g.strokeStyle = '#ffffff'; g.lineWidth = 8; g.stroke();
    g.strokeStyle = '#ffd93d'; g.lineWidth = 3; roundRect(g, dx, sy + 9, doorW, sh - 18, 10); g.stroke();
    textBlock(g, shop[0], W / 2 - doorW * 0.21, sy + sh * 0.48, `bold ${Math.min(92, sh * 0.66) | 0}px ${AR_FONT}`, '#ffffff', 'center', 'rgba(0,0,0,.4)', 6);
    textBlock(g, shop[1], W / 2 + doorW * 0.24, sy + sh * 0.52, `bold ${Math.min(54, sh * 0.42) | 0}px ${EN_FONT}`, '#ffe852', 'center', 'rgba(0,0,0,.4)', 5);

    // Upper floors: Najdi farjat vents, carved wooden mashrabiya, limestone arches, louvered shutters
    const floors = Math.max(1, Math.floor((hM - 4.5 - 1.2) / 3.4));
    const bays = Math.max(2, Math.round(wM / 3.3));
    for (let f = 0; f < floors; f++) {
      const y0 = AH - gf - (f + 1) * 3.4 * py;
      // Decorative floor stringcourse
      g.fillStyle = 'rgba(65,30,10,.14)'; g.fillRect(0, y0 + 3.22 * py, W, 7);
      g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(0, y0 + 3.16 * py, W, 5);

      for (let b = 0; b < bays; b++) {
        const cx = (b + 0.5) * W / bays;
        const ww = Math.min(1.55 * pm, W / bays * 0.58), wh = 2.05 * py, wy = y0 + 0.62 * py;

        // Classic Najdi triangular "farjat" vent clusters between window bays
        if (b < bays - 1) {
          const vx = (b + 1) * W / bays, vy = wy + wh * 0.32, ts = 15;
          g.fillStyle = '#4a2b19';
          for (const [ox, oy] of [[0, -ts * 1.15], [-ts * 0.9, 0], [ts * 0.9, 0]]) {
            g.beginPath(); g.moveTo(vx + ox, vy + oy - ts * 0.6); g.lineTo(vx + ox + ts * 0.65, vy + oy + ts * 0.55); g.lineTo(vx + ox - ts * 0.65, vy + oy + ts * 0.55); g.closePath(); g.fill();
          }
        }

        if (style === 'mash' && (b + f) % 2 === 0) {
          // Carved wooden Mashrabiya projecting balcony screen
          g.fillStyle = 'rgba(40,18,8,.30)'; roundRect(g, cx - ww * 0.66 + 8, wy + 8, ww * 1.32, wh + 20, 10); g.fill();
          g.fillStyle = '#6d3b1e'; roundRect(g, cx - ww * 0.66, wy - 8, ww * 1.32, wh + 22, 10); g.fill();
          g.fillStyle = '#3a1d0d'; g.fillRect(cx - ww * 0.56, wy + 4, ww * 1.12, wh - 2);
          g.save(); g.beginPath(); g.rect(cx - ww * 0.56, wy + 4, ww * 1.12, wh - 2); g.clip();
          g.strokeStyle = '#c8874b'; g.lineWidth = 4;
          for (let k = -wh; k < ww * 1.4; k += 18) {
            g.beginPath(); g.moveTo(cx - ww * 0.6 + k, wy); g.lineTo(cx - ww * 0.6 + k + wh, wy + wh); g.stroke();
            g.beginPath(); g.moveTo(cx - ww * 0.6 + k + wh, wy); g.lineTo(cx - ww * 0.6 + k, wy + wh); g.stroke();
          }
          g.restore();
          // Timber corbel brackets & sill
          g.fillStyle = '#4f2812'; g.fillRect(cx - ww * 0.72, wy + wh + 6, ww * 1.44, 16);
          for (const bx of [-0.52, 0, 0.52]) g.fillRect(cx + bx * ww - 7, wy + wh + 22, 14, 18);
        } else if (style === 'arch') {
          // Najdi / Salmani arched window with crisp white limestone surround & sky glass
          g.fillStyle = 'rgba(40,18,8,.22)';
          g.beginPath(); g.moveTo(cx - ww / 2 - 10 + 6, wy + wh + 14); g.lineTo(cx - ww / 2 - 10 + 6, wy + ww / 2 + 6); g.arc(cx + 6, wy + ww / 2 + 6, ww / 2 + 10, Math.PI, 0); g.lineTo(cx + ww / 2 + 10 + 6, wy + wh + 14); g.fill();
          g.fillStyle = '#ffffff';
          g.beginPath(); g.moveTo(cx - ww / 2 - 10, wy + wh + 8); g.lineTo(cx - ww / 2 - 10, wy + ww / 2); g.arc(cx, wy + ww / 2, ww / 2 + 10, Math.PI, 0); g.lineTo(cx + ww / 2 + 10, wy + wh + 8); g.fill();
          g.fillStyle = fillLinearGrad(g, cx, wy, cx, wy + wh, [[0, '#72c8ff'], [0.55, '#2282e0'], [1, '#124a94']]);
          g.beginPath(); g.moveTo(cx - ww / 2, wy + wh); g.lineTo(cx - ww / 2, wy + ww / 2); g.arc(cx, wy + ww / 2, ww / 2, Math.PI, 0); g.lineTo(cx + ww / 2, wy + wh); g.fill();
          // Window panes & white reflection
          g.fillStyle = 'rgba(255,255,255,.52)'; g.fillRect(cx - ww / 2 + 10, wy + ww * 0.45, 11, wh - ww * 0.5);
          g.fillStyle = '#ffffff'; g.fillRect(cx - 3, wy + 8, 6, wh - 8); g.fillRect(cx - ww / 2, wy + wh * 0.56, ww, 6);
          g.fillStyle = pal.dark; g.fillRect(cx - ww / 2 - 14, wy + wh + 4, ww + 28, 14);
        } else {
          // Framed window with vibrant louvered Riyadh wooden shutters & window sill
          g.fillStyle = 'rgba(40,18,8,.22)'; g.fillRect(cx - ww / 2 - 26 + 6, wy + 6, ww + 52, wh + 12);
          g.fillStyle = '#ffffff'; g.fillRect(cx - ww / 2 - 8, wy - 8, ww + 16, wh + 16);
          g.fillStyle = fillLinearGrad(g, cx, wy, cx, wy + wh, [[0, '#72c8ff'], [0.55, '#207cd9'], [1, '#10448a']]);
          g.fillRect(cx - ww / 2, wy, ww, wh);
          g.fillStyle = '#ffffff'; g.fillRect(cx - 3, wy, 6, wh); g.fillRect(cx - ww / 2, wy + wh * 0.48, ww, 6);
          g.fillStyle = 'rgba(255,255,255,.48)'; g.fillRect(cx - ww / 2 + 8, wy + 8, ww * 0.28, 12);
          // Louvered wooden shutters on left & right
          for (const sx of [cx - ww / 2 - 28, cx + ww / 2 + 4]) {
            g.fillStyle = shutterCol; g.fillRect(sx, wy - 4, 24, wh + 8);
            g.fillStyle = 'rgba(0,0,0,.22)';
            for (let ly = wy + 6; ly < wy + wh; ly += 14) g.fillRect(sx + 3, ly, 18, 4);
          }
          g.fillStyle = pal.dark; g.fillRect(cx - ww / 2 - 14, wy + wh + 6, ww + 28, 14);
        }
      }
    }

    // Ornate Najdi stepped triangular parapet frieze along top
    const ty = Math.max(46, AH - gf - floors * 3.4 * py - 4);
    g.fillStyle = pal.trim; g.fillRect(0, 0, W, ty);
    g.fillStyle = pal.dark;
    for (let x = 0; x < W; x += 48) {
      g.beginPath(); g.moveTo(x, ty - 2); g.lineTo(x + 24, ty - 34); g.lineTo(x + 48, ty - 2); g.closePath(); g.fill();
    }
    g.fillStyle = '#fff4de'; g.fillRect(0, ty - 2, W, 7);
    noise(g, W, AH, 2200, ['rgba(0,0,0,.06)', 'rgba(255,255,255,.09)'], 0.5, 1.5, 4);

    // Bottom 1/8 strip: left half = pal.wall (for roof PATCH), right half = pure white (for vertex-colored 3D awnings/merlons!)
    g.fillStyle = pal.wall; g.fillRect(0, AH, W * 0.5, H - AH);
    g.fillStyle = '#ffffff'; g.fillRect(W * 0.5, AH, W * 0.5, H - AH);
  }, false);
}

/* ---------- Overhead Riyadh Souq / Metro archway & highway signs ---------- */
const SIGN_TEXTS = [
  ['سوق الرياض', 'RIYADH SOUQ'], ['الدرعية', 'DIRIYAH'], ['محطة العليا', 'OLAYA STATION'],
  ['طريق الملك فهد', 'KING FAHD RD'], ['المركز المالي', 'KAFD'], ['طريق العروبة', 'AL URUBAH RD'],
  ['طريق التخصصي', 'TAKHASSUSI ST'], ['مطار الملك خالد', 'KKIA AIRPORT']
];
function signTex(i) {
  const [ar, en] = SIGN_TEXTS[i % SIGN_TEXTS.length];
  return canvasTex(1024, 320, (g, W, H) => {
    g.fillStyle = fillLinearGrad(g, 0, 0, 0, H, [[0, '#00b85c'], [1, '#007a3d']]);
    roundRect(g, 8, 8, W - 16, H - 16, 36); g.fill();
    g.strokeStyle = '#ffffff'; g.lineWidth = 14; roundRect(g, 26, 26, W - 52, H - 52, 24); g.stroke();
    // Crisp Saudi gold corner accents
    g.fillStyle = '#ffe03b';
    for (const [cx, cy] of [[52, 52], [W - 52, 52], [52, H - 52], [W - 52, H - 52]]) { g.beginPath(); g.arc(cx, cy, 8, 0, TAU); g.fill(); }
    textBlock(g, ar, W * 0.5, H * 0.37, `bold 116px ${AR_FONT}`, '#ffffff', 'center', 'rgba(0,30,15,.45)', 8);
    textBlock(g, en.toUpperCase(), W * 0.5, H * 0.74, `bold 62px ${EN_FONT}`, '#ffea4d', 'center', 'rgba(0,30,15,.45)', 6);
  }, false);
}
function bridgeTex(ar, en) {
  return canvasTex(1024, 256, (g, W, H) => {
    // Rich sunlit Najdi limestone archway fascia
    g.fillStyle = fillLinearGrad(g, 0, 0, 0, H, [[0, '#ffd48c'], [0.7, '#f2b666'], [1, '#d68a38']]);
    g.fillRect(0, 0, W, H);
    noise(g, W, H, 1200, ['rgba(255,255,255,.12)', 'rgba(95,45,12,.08)'], 0.5, 2, 5);
    // Najdi triangular parapet frieze along top
    g.fillStyle = '#b55920';
    for (let x = 0; x < W; x += 36) {
      g.beginPath(); g.moveTo(x, H * 0.24); g.lineTo(x + 18, 8); g.lineTo(x + 36, H * 0.24); g.closePath(); g.fill();
    }
    g.fillStyle = '#ffffff'; g.fillRect(0, H * 0.24, W, 6);
    g.fillStyle = '#944618'; g.fillRect(0, H - 14, W, 14);
    // Centered vibrant Saudi emerald & gold archway sign plaque
    g.fillStyle = '#009c4d'; roundRect(g, W * 0.20, H * 0.32, W * 0.60, H * 0.56, 20); g.fill();
    g.strokeStyle = '#ffffff'; g.lineWidth = 8; g.stroke();
    g.strokeStyle = '#ffe03b'; g.lineWidth = 3; roundRect(g, W * 0.212, H * 0.36, W * 0.576, H * 0.48, 14); g.stroke();
    textBlock(g, ar, W * 0.5, H * 0.51, `bold 64px ${AR_FONT}`, '#ffffff', 'center', 'rgba(0,30,15,.4)', 6);
    textBlock(g, en.toUpperCase(), W * 0.5, H * 0.74, `bold 36px ${EN_FONT}`, '#ffea4d', 'center', 'rgba(0,30,15,.4)', 4);
  }, false);
}

/* ---------- open-road and landmark textures ---------- */
function buildRoadTextures() {
  // 3-lane road 11 m wide (u) x 10 m (v); inner edge at u=0
  TEX.asphalt = canvasTex(512, 512, (g, W, H) => {
    g.fillStyle = '#6f727d'; g.fillRect(0, 0, W, H);
    noise(g, W, H, 10000, ['#626570', '#7c808b', '#888b96', '#585b66'], 0.55, 1, 3);
    const pxm = W / 11, pvm = H / 10;
    g.fillStyle = '#ffd21f'; g.fillRect(0.3 * pxm, 0, 0.2 * pxm, H);
    g.fillStyle = '#f7f7f2'; g.fillRect(10.5 * pxm, 0, 0.2 * pxm, H);
    for (const u of [3.65, 7.3]) g.fillRect(u * pxm - 3, 1 * pvm, 0.18 * pxm, 3 * pvm);
    g.fillStyle = 'rgba(0,0,0,.08)'; for (const u of [1.2, 4.9, 8.5]) g.fillRect(u * pxm, 0, 1.0 * pxm, H);
  });
  TEX.road = TEX.asphalt;
  TEX.sand = canvasTex(512, 512, (g, W, H) => {
    g.fillStyle = '#d7b07b'; g.fillRect(0, 0, W, H);
    noise(g, W, H, 12000, ['#c89e68', '#e3c292', '#bd925c', '#ebd0a4'], 0.6, 1.5, 4);
  });
  TEX.median = canvasTex(256, 256, (g, W, H) => {
    g.fillStyle = '#479c38'; g.fillRect(0, 0, W, H);
    noise(g, W, H, 6000, ['#38892c', '#5eb548', '#2a7524', '#78cc58'], 0.72, 1, 4);
  });
  // Kingdom Centre: silver glass reflecting the sky, darker toward the base
  TEX.kingdom = canvasTex(512, 1024, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, '#e3eef8'); gr.addColorStop(0.3, '#bdd1e4'); gr.addColorStop(0.55, '#f2d6b3'); gr.addColorStop(0.75, '#8fa6bd'); gr.addColorStop(1, '#4f6278');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    const gx = g.createLinearGradient(0, 0, W, 0); gx.addColorStop(0, 'rgba(40,60,90,.35)'); gx.addColorStop(0.45, 'rgba(255,255,255,.2)'); gx.addColorStop(0.55, 'rgba(255,255,255,.35)'); gx.addColorStop(1, 'rgba(40,60,90,.4)');
    g.fillStyle = gx; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,255,255,.24)'; for (let x = 0; x < W; x += 8) g.fillRect(x, 0, 1, H);
    g.fillStyle = 'rgba(30,40,60,.18)'; for (let y = 0; y < H; y += 6) g.fillRect(0, y, W, 1);
  });
  // Al Faisaliah: horizontal aluminium louvres with big X braces on each face (one face per quarter)
  TEX.faisaliah = canvasTex(1024, 1024, (g, W, H) => {
    g.fillStyle = '#c9c6bd'; g.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 9) { g.fillStyle = (y / 9) % 2 ? '#8f969f' : '#e3ded2'; g.fillRect(0, y, W, 5); }
    const fw = W / 4;
    g.strokeStyle = '#f4f1ea'; g.lineWidth = 9;
    for (let f = 0; f < 4; f++) {
      const x0 = f * fw;
      for (let k = 0; k < 5; k++) {
        const y0 = H - (k + 1) * H / 5, y1 = H - k * H / 5;
        g.beginPath(); g.moveTo(x0 + 6, y1); g.lineTo(x0 + fw / 2, y0); g.lineTo(x0 + fw - 6, y1); g.stroke();
        g.beginPath(); g.moveTo(x0 + fw / 2, y0); g.lineTo(x0 + fw / 2, y1); g.stroke();
      }
      g.fillStyle = '#eeeae1'; g.fillRect(x0, 0, 10, H); g.fillRect(x0 + fw - 10, 0, 10, H);
    }
  });
  // PIF tower: dark glass with large diamond tracery
  TEX.pif = canvasTex(512, 1024, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, '#2b3f5c'); gr.addColorStop(0.5, '#5a7896'); gr.addColorStop(1, '#2b3f5c');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,255,255,.08)'; for (let y = 0; y < H; y += 8) g.fillRect(0, y, W, 2);
    g.strokeStyle = '#c9d6e3'; g.lineWidth = 6;
    const dh = H / 4;
    for (let k = 0; k < 4; k++) { const y0 = k * dh; g.beginPath(); g.moveTo(W / 2, y0); g.lineTo(W, y0 + dh / 2); g.lineTo(W / 2, y0 + dh); g.lineTo(0, y0 + dh / 2); g.closePath(); g.stroke(); }
  });
  TEX.lattice = canvasTex(256, 512, (g, W, H) => {
    g.fillStyle = '#5e7a96'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#f5f3ee';
    for (let y = 0; y < H; y += 32) for (let x = 0; x < W; x += 32) {
      const o = (y / 32) % 2 ? 16 : 0;
      g.fillRect(x + o, y, 22, 6); g.fillRect(x + o, y, 6, 26); if (Math.random() < 0.5) g.fillRect(x + o + 10, y + 12, 18, 8);
    }
  });
  TEX.fins = canvasTex(256, 256, (g, W, H) => {
    g.fillStyle = '#7d6b57'; g.fillRect(0, 0, W, H);
    for (let x = 0; x < W; x += 16) { g.fillStyle = '#e6d6bd'; g.fillRect(x, 0, 9, H); g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(x + 9, 0, 2, H); }
  });
  TEX.majdoul = canvasTex(512, 512, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, '#5b9fd6'); gr.addColorStop(0.5, '#a9d4f2'); gr.addColorStop(1, '#4a8cc6');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 16) { g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(0, y, W, 4); }
  });
}
