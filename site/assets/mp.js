/* Shared site script: content map, nav/footer, tactile hover, ASCII engine, intro runner, page renderers.
   Every page loads star.js then this file, then calls the MP.* it needs. */
(() => {
"use strict";
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m]);
const H = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, s = u * u * (3 - 2 * u), w = v * v * (3 - 2 * v);
  const a = H(i + j * 57), b = H(i + 1 + j * 57), c = H(i + (j + 1) * 57), d = H(i + 1 + (j + 1) * 57);
  return a + (b - a) * s + (c - a) * w + (a - b - c + d) * s * w; };
const sm = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

/* ================= CONTENT MAP (placeholders; titles are Miranda's) ================= */
// part kinds: study (UX case-study scaffold), gallery, doc, slides, skills, log (prompt history), timeline
const CATS = {
  projects: { href: "projects.html", title: "Projects", short: "Projects", shape: "wire",
    lede: "How I think: research, flows, prototypes, and the reasons behind every decision.",
    tabs: [
      { name: "UX", groups: [{ name: "Case studies", items: [
        { id: "design-thinking", img: "design-thinking/dt1-01", pos: "82% 48%", t: "Design Thinking", sub: "Laurier onboarding · client project", summary: "Research, ideation and a tested prototype to make student onboarding less overwhelming.", parts: [["Design Thinking Deliverable 1", "html"], ["Design Thinking Deliverable 2", "html"], ["Design Thinking Deliverable 3", "html"]] },
        { id: "service-blueprint", img: "service-blueprint/sb-21", pos: "center 30%", t: "Service Blueprint", sub: "Service design · independent", summary: "Mapping a tattoo and piercing studio from first browse to long-term healing.", parts: [["The blueprint", "html"]] },
        { id: "butterco", img: "butterco/billboard", pos: "center 55%", t: "ButterCo", sub: "UX strategy · restaurant concepts", summary: "A gym café redesign and Sprout Cafe, a healthy café for students.", parts: [["Project 1: Gym Café Redesign", "html"], ["Interview guide", "html"], ["Project 2: Sprout Cafe", "html"]] },
        { id: "makerlab-1", img: "makerlab/ml1-sketches", pos: "center 40%", t: "MakerLab 1", sub: "Maker lab · compostable grocery box", summary: "An accessible grocery box that rolls, opens easily and composts.", parts: [["Brief", "html"], ["Write-up", "html"], ["Reflection", "html"], ["Presentation", "html"]] },
        { id: "makerlab-2", img: "makerlab/ml2-sketch", pos: "center 10%", t: "MakerLab 2", sub: "Maker lab · planter and bee habitat", summary: "A modular, open-source windowsill planter with a hive in its base.", parts: [["Write-up", "html"], ["Reflection", "html"], ["Presentation", "html"]] },
        { id: "info-design", img: "info-design/id3-parta-02-t", pos: "center 38%", zoom: 1.16, t: "Info Design", sub: "Makerspace station redesign", summary: "A persona, signage and a station website for the MDC110 Makerspace UX Lab.", parts: [["User persona", "html"], ["Info Design 1", "html"], ["Info Design 2", "html"], ["Info Design 3", "html"], ["Final presentation", "html"]] }] }] },
      { name: "Other", groups: [{ name: "Game", items: [
        { id: "game", img: "game/photo-04", pos: "center 45%", t: "Hiraeth", sub: "Card game · forgetting", summary: "A solo card game about holding on to one memory while the rest slip away.", parts: [["About the game", "html"], ["Digital cards", "html"], ["Rulebook", "html"], ["Final photos", "html"]] }] }] }] },
  art: { href: "art.html", title: "Art", short: "Art", shape: "brush",
    lede: "Where I started: visual arts, graphic design and photography.",
    tabs: [
      { name: "Art", groups: [{ name: "Art", items: [   // the Art page lists these inline (art.js); this list only sets the count
        { id: "portfolio", t: "Visual arts portfolio" }, { id: "mental-health", t: "Mental health posters" }, { id: "whiterooms", t: "The White Rooms" },
        { id: "kimonoir", t: "Kimonoir" }, { id: "travel", t: "Travel" }, { id: "zine", t: "How To: WLU Edition" }, { id: "design", t: "Design and illustration" }] }] }] },
  ai: { href: "ai.html", title: "AI Usage", short: "AI", shape: "graph",
    lede: "AI is a tool to me, not an excuse to get lazy and skip the work. It dramatically increases my productivity and helps me bring my ideas to life, but I shape it to fit my workflow. It doesn’t make the calls or dictate how my projects turn out.",
    tabs: [{ name: "DieFoundry", groups: [{ name: "DieFoundry", items: [
      { id: "diefoundry", t: "DieFoundry", sub: "A dice-forging roguelike", kind: "Roguelike game · personal", summary: "A dice-forging roguelike you can play right on this page.", img: "evo-9", pos: "center 24%", parts: [["Timeline of changes", "timeline"], ["How it feels", "html"], ["DieFoundry Currently", "html"], ["What I learned", "html"]] }] }] },
      { name: "Campus Cup", groups: [{ name: "Campus Cup", items: [
      { id: "campus-cup", t: "Campus Cup", sub: "A fantasy soccer league for my friends", kind: "League website · for friends", summary: "A fantasy soccer league for my friends, with a draft, live matchdays and playoffs.", img: "34-playoffs", pos: "center 30%", parts: [["Timeline of changes", "timeline"], ["Campus Cup Currently", "html"], ["What I learned", "html"]] }] }] }] }
};
const ORDER = ["projects", "art", "ai"];
const ITEMS = [];   // flat list: {cat, tab, group, ...item}
ORDER.forEach(c => CATS[c].tabs.forEach(tb => tb.groups.forEach(g => g.items.forEach(it => ITEMS.push({ ...it, cat: c, tab: tb.name, group: g.name })))));
const countOf = c => ITEMS.filter(i => i.cat === c).length;
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const seedOf = s => [...s].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) % 997, 7);

/* ================= ASCII ENGINE ================= */
const RAMP = " .'`:-~=+*xo%#@";
const LV = 10;
const lerp = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const grad = stops => Array.from({ length: LV }, (_, l) => { const x = l / (LV - 1) * (stops.length - 1), i = Math.min(stops.length - 2, x | 0);
  return "rgb(" + lerp(stops[i], stops[i + 1], x - i).join(",") + ")"; });
const PAL = [grad([[23, 63, 88], [43, 103, 137], [82, 151, 189], [191, 226, 244]]),   // 0 sunlit water
             grad([[13, 61, 56], [23, 163, 145], [86, 243, 216], [232, 255, 251]])]; // 1 sea glow (creatures)
const MONO = "ui-monospace,Menlo,Consolas,monospace";
// palette(a, b): swap the main (a) and secondary (b) ramps for a themed concept; each is 4 stops, dark to bright, as "#rrggbb"
function palette(a, b) { const h = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)); PAL[0] = grad(a.map(h)); if (b) PAL[1] = grad(b.map(h)); }
const ASC = [];
let raf = 0;
/* Scrolling moves content under a still cursor without firing pointer events, so remember where the pointer is
   and, on scroll, re-work out which grids it is over and where. */
const PT = { x: 0, y: 0, on: false };
addEventListener("pointermove", e => { PT.x = e.clientX; PT.y = e.clientY; PT.on = true; }, { passive: true, capture: true });
document.documentElement.addEventListener("pointerleave", () => { PT.on = false; });
addEventListener("scroll", () => { if (!PT.on) return;
  for (const g of ASC) { if (!g.host) continue;   // not g.vis: it updates after this scroll event
    const h = g.host.getBoundingClientRect(), inside = PT.x >= h.left && PT.x <= h.right && PT.y >= h.top && PT.y <= h.bottom;
    if (inside) { const r = g.c.getBoundingClientRect(); g.lx = PT.x - r.left; g.ly = PT.y - r.top; g.hotT = 1; g.in = true; g.dirty = true; }
    else if (g.in) { g.hotT = g.hot0; g.lx = g.ly = -1e4; g.in = false; g.dirty = true; } }
  kick(); }, { passive: true });
const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };

/* grid(canvas, fn, opts): fn(u, v, t, o, L) -> brightness 0..1 for the cell at (u,v) in [0,1]; L = cursor lamp 0..1.
   Set o.c = 1 inside fn to draw that cell in cream instead of ember. */
function grid(c, fn, o = {}) {
  const g = { c, ctx: c.getContext("2d"), fn, cw: o.cw || 8, ch: o.ch || 12, lamp: o.lamp ?? 110, lx: -1e4, ly: -1e4,
    hot: o.hot ?? 0, hotT: o.hot ?? 0, idle: o.idle ?? .55, raw: !!o.raw, fps: o.fps || 30, pre: o.pre, stamp: o.stamp, last: 0, dirty: true,
    t0: performance.now(), st: o.st || {}, seed: o.seed || 0, vis: !!o.vis, ramp: o.ramp || RAMP };
  g.size = () => { const r = c.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    g.W = r.width || 1; g.H = r.height || 1; g.d = d; c.width = Math.max(1, g.W * d | 0); c.height = Math.max(1, g.H * d | 0);
    g.cols = Math.ceil(g.W / g.cw); g.rows = Math.ceil(g.H / g.ch); g.dirty = true; kick(); };
  new ResizeObserver(g.size).observe(c); g.size();
  if (!o.vis) new IntersectionObserver(e => { g.vis = e[e.length - 1].isIntersecting; kick(); }).observe(c);
  const host = o.host || c; g.host = host; g.hot0 = o.hot ?? 0;
  host.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(); g.lx = e.clientX - r.left; g.ly = e.clientY - r.top; g.in = true; g.dirty = true; }, { passive: true });
  host.addEventListener("pointerenter", () => { g.hotT = 1; g.in = true; });
  host.addEventListener("pointerleave", () => { g.hotT = g.hot0; g.lx = g.ly = -1e4; g.in = false; g.dirty = true; });
  ASC.push(g); kick();
  return g;
}
function draw(g, t) {
  const { ctx, cw, ch, cols, rows, W, H: Hh, d } = g;
  ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, W, Hh);
  ctx.font = `500 ${Math.round(ch * .9)}px ${MONO}`; ctx.textBaseline = "middle"; ctx.textAlign = "center";
  const B = Array.from({ length: LV * 2 }, () => []);
  const o = { a: W / Hh, cu: cw / W, cv: ch / Hh, s: g.seed, st: g.st, W, H: Hh, c: 0, g };
  if (g.stamp) {   // particle scenes: g.stamp(t, put, o) marks cells; fn reads o.b[o.j * cols + o.i]
    const n = cols * rows; if (!g.buf || g.buf.length !== n) g.buf = new Float32Array(n); else g.buf.fill(0);
    g.stamp(t, (u, v, val) => { const i = u * W / cw | 0, j = v * Hh / ch | 0;
      if (i >= 0 && j >= 0 && i < cols && j < rows && val > g.buf[j * cols + i]) g.buf[j * cols + i] = val; }, o);
    o.b = g.buf;
  }
  const R = g.lamp, R2 = R * R, lit = g.idle + (1 - g.idle) * g.hot, n = g.ramp.length;
  for (let j = 0; j < rows; j++) { const y = (j + .5) * ch, v = y / Hh;
    for (let i = 0; i < cols; i++) { const x = (i + .5) * cw, u = x / W, dx = x - g.lx, dy = y - g.ly, dd = dx * dx + dy * dy;
      const L = dd < R2 ? (1 - Math.sqrt(dd) / R) ** 2 : 0;
      o.c = 0; o.gl = ""; o.i = i; o.j = j;
      let val = g.fn(u, v, t, o, L);
      if (!g.raw) val = val * lit + L * (.16 + .5 * val);
      if (val < .07) continue; if (val > 1) val = 1;
      B[o.c * LV + Math.min(LV - 1, val * LV | 0)].push(x, y, o.gl || g.ramp[Math.min(n - 1, Math.max(1, val * n | 0))]);   // o.gl: a shape may pick its own character
    } }
  for (let l = 0; l < LV * 2; l++) { const a = B[l]; if (!a.length) continue; ctx.fillStyle = PAL[l / LV | 0][l % LV];
    for (let q = 0; q < a.length; q += 3) ctx.fillText(a[q + 2], a[q], a[q + 1]); }
}
function loop(now) {
  raf = 0; let any = false;
  for (const g of ASC) {
    if (!g.vis || !g.c.isConnected) continue; any = true;
    g.hot += (g.hotT - g.hot) * .12; if (Math.abs(g.hotT - g.hot) > .005) g.dirty = true;
    if (now - g.last < 1000 / g.fps - 2) continue;
    if (RM && !g.dirty) continue;
    g.last = now; g.dirty = false;
    const t = RM ? 3 : (now - g.t0) / 1000;
    if (g.pre) g.pre(t, g);
    draw(g, t);
  }
  if (any) raf = requestAnimationFrame(loop);
}

/* ---- shape library (u,v in [0,1]; o.a = aspect) ---- */
const starSdf = (x, y, rot) => { if (!rot) return MP_STAR.sdfAt(x, y); const c = Math.cos(rot), s = Math.sin(rot); return MP_STAR.sdfAt(x * c + y * s, -x * s + y * c); };
function star(u, v, o, cx, cy, size, rot = 0) {   // < 0 inside Miranda's logo centred at (cx,cy), size = half-height in v units, turned by rot
  if (!window.MP_STAR) return 1;
  return starSdf((u - cx) * o.a / size, (v - cy) / size, rot);
}
/* starLine: the logo as ASCII line art. Sets o.gl to the stroke's direction (- \ | /), or * where strokes cross; returns false outside it. */
function starLine(u, v, o, cx, cy, size, rot = 0) {
  if (!window.MP_STAR) return false;
  const d = (x, y) => starSdf((x - cx) * o.a / size, (y - cy) / size, rot) * size;   // distance in v units
  if (d(u, v) > o.cv * .45) return false;
  const r = o.cv * .9, s = [[1, 0], [1, 1], [0, 1], [1, -1]].map(([x, y]) => { const n = Math.hypot(x, y), du = x / n * r / o.a, dv = y / n * r;
    return d(u + du, v + dv) + d(u - du, v - dv); });   // the stroke runs along the direction that stays inside it both ways
  const ord = [0, 1, 2, 3].sort((a, b) => s[a] - s[b]);
  o.gl = s[ord[1]] - s[ord[0]] < r * .25 && s[ord[1]] < 0 ? "*" : "-\\|/"[ord[0]];
  return true;
}
const segD = (px, py, ax, ay, bx, by) => { const vx = bx - ax, vy = by - ay, l = Math.max(1e-6, vx * vx + vy * vy),
  h = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / l)); return Math.hypot(px - ax - vx * h, py - ay - vy * h); };
const SH = {
  noise: (u, v, t, o) => .1 + .22 * vn(u * o.a * 7 + o.s, v * 7 + t * .25),
  wire(u, v, t, o) {   // UX: a wireframe with a cursor travelling between blocks
    const R = [[.07, .12, .86, .16], [.07, .36, .4, .52], [.53, .36, .4, .22], [.53, .66, .4, .22]];
    let val = .05 + .06 * vn(u * 20, v * 20 + t * .3);
    for (const [x, y, w, h] of R) { const e = Math.min(Math.abs(u - x), Math.abs(u - x - w)) < o.cu * .7 && v > y && v < y + h
        || Math.min(Math.abs(v - y), Math.abs(v - y - h)) < o.cv * .7 && u > x && u < x + w;
      if (e) val = .62; else if (u > x && u < x + w && v > y && v < y + h) val = Math.max(val, .14 + .08 * Math.sin(u * 40 + o.s)); }
    const ph = (t * .35 + o.s * .1) % 1, k = ph * 4 | 0, f = ease((ph * 4) % 1), a = R[k], b = R[(k + 1) % 4];
    const cx = a[0] + a[2] / 2 + (b[0] + b[2] / 2 - a[0] - a[2] / 2) * f, cy = a[1] + a[3] / 2 + (b[1] + b[3] / 2 - a[1] - a[3] / 2) * f;
    const d = Math.hypot((u - cx) * o.a, v - cy); if (d < .06) { o.c = 1; val = Math.max(val, 1 - d / .06); }
    return val;
  },
  brush(u, v, t, o) {   // Art: three flowing strokes with bristle texture
    let val = .05;
    for (let k = 0; k < 3; k++) { const y = .25 + .25 * k + .1 * Math.sin(u * 5 + k * 2 + t * .5 + o.s), w = .07 + .03 * Math.sin(u * 7 + k);
      const d = Math.abs(v - y); if (d < w) { const b = .45 + .5 * vn(u * 4 + k * 9, v * 60); val = Math.max(val, b * (1 - d / w * .6)); if (k === 1) o.c = 1; } }
    return val;
  },
  aperture(u, v, t, o) {   // Photo: lens blades opening and closing
    const x = (u - .5) * o.a, y = v - .5, r = Math.hypot(x, y), an = Math.atan2(y, x), open = .14 + .07 * Math.sin(t * .8 + o.s);
    if (r > .44) return .04 + .05 * vn(u * 30, v * 30);
    if (r > .4) return .7;
    if (r < open) return .03;
    const f = ((an + t * .3) / (Math.PI * 2) * 7 + r * 3 + 70) % 1;
    return f < .08 ? .75 : .2 + .1 * vn(an * 5, r * 20);
  },
  graph(u, v, t, o) {   // AI: a constellation of nodes drifting across the whole plate, linking up when they come close. Your cursor nudges them and links in
    const g = o.g;
    if (g._gt !== t) {   // once per frame: move the nodes, then find the links
      const a = g.W / g.H, on = g.lx > -1e3, cx = g.lx / g.H, cy = g.ly / g.H; g._gt = t;
      g._P = Array.from({ length: 14 }, (_, k) => { const w = .05 + .05 * H(k * 3.3);   // each roams the whole space on its own slow loop
        let x = a * (.5 + .46 * Math.sin(t * w + 6.3 * H(k + .5) + o.s)), y = .5 + .42 * Math.sin(t * w * 1.37 + 6.3 * H(k * 7.1));
        if (on) { const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy); if (d < .25) { const p = (1 - d / .25) ** 2 * .08 / (d + .01); x += dx * p; y += dy * p; } }   // nudged aside
        return [x, y, H(k * 9.7) > .45]; });   // big [o] or small o
      g._L = []; const P = g._P;
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const d = Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]); if (d < .48) g._L.push([P[i], P[j], 1 - d / .48, i * 16 + j]); }
      if (on) for (const p of P) { const d = Math.hypot(p[0] - cx, p[1] - cy); if (d < .3) g._L.push([p, [cx, cy], 1 - d / .3, -1]); }   // your cursor joins the network
      g._C = on ? [cx, cy] : null; }
    const X = u * o.a, ci = c => [c[0] / o.a / o.cu | 0, c[1] / o.cv | 0];
    if (g._C) { const [i, j] = ci(g._C); if (o.i === i && o.j === j) { o.gl = "+"; o.c = 1; return .9; } }
    for (const p of g._P) { const [ni, nj] = ci(p), d = o.i - ni;
      if (o.j === nj && (d === 0 || p[2] && Math.abs(d) === 1)) { if (d) { o.gl = d < 0 ? "[" : "]"; return .45; } o.gl = "o"; o.c = 1; return .9; } }
    for (const [A, B, s, key] of g._L) { if (key < 0) continue; const f = (t * .15 * (1 + 2 * g.hot) + key * .618) % 1; if (f > .25) continue;   // now and then a pulse runs a link
      const q = f / .25; if (Math.hypot(X - A[0] - (B[0] - A[0]) * q, v - A[1] - (B[1] - A[1]) * q) < o.cv * .6) { o.gl = "*"; o.c = 1; return .5 + .45 * s; } }
    let best = 0;
    for (const [A, B, s, key] of g._L) if (s > best && segD(X, v, A[0], A[1], B[0], B[1]) < o.cv * .45) { best = s;   // the links, fainter as they stretch
      const an = Math.atan2(B[1] - A[1], B[0] - A[0]); o.gl = "-\\|/"[Math.round((an % Math.PI + Math.PI) % Math.PI / (Math.PI / 4)) % 4]; o.c = key < 0 ? 1 : 0; }
    return best ? .14 + .38 * best : 0;
  },
  /* door(inner): an arched doorway in a stone wall; the plank door swings open on hover (o.g.hot) to show inner */
  door: inner => (u, v, t, o) => {
    const w = .3, ay = .42, x = (u - .5) * o.a, p = ease(o.g.hot), ins = v < ay ? Math.hypot(x, v - ay) < w : Math.abs(x) < w && v < .97;
    if (!ins) { const row = Math.floor(v * 11), m = (v * 11) % 1 < .14 || ((u * o.a * 5 + (row & 1) * .5) % 1) < .07; return m ? .05 : .12 + .05 * vn(u * 40, v * 40); }
    const edge = v < ay ? w - Math.hypot(x, v - ay) : Math.min(w - Math.abs(x), .97 - v); if (edge < o.cu * 1.2 * o.a) return .6;
    const lw = 2 * w * Math.cos(p * 1.45), rx = x + w;   // leaf hinged on the left, foreshortened as it opens
    if (rx < lw) { if (star(u, v, o, .5 - (w - lw / 2) / o.a, .62, .07 * lw / (2 * w) + .001) < 0) { o.c = 1; return .75; }
      return (rx / lw * 7) % 1 < .12 ? .32 : .16 + .06 * vn(u * 9, v * 60); }
    return .08 + inner(u, v, t, o) * (.3 + .7 * p);
  },
  /* sleeve(inner): an LP sleeve with inner as its cover art; the record slides out and spins on hover */
  sleeve: inner => (u, v, t, o) => {
    const p = ease(o.g.hot), x = u * o.a, sx0 = .04, sx1 = .62, sy0 = .16, sy1 = .84;
    if (x > sx0 && x < sx1 && v > sy0 && v < sy1) { if (x - sx0 < o.cu * o.a || sx1 - x < o.cu * o.a || v - sy0 < o.cv || sy1 - v < o.cv) { o.c = 1; return .5; } return .06 + inner(u, v, t, o) * .9; }
    return record(u, v, o, (.5 + .26 * p) / o.a, .5, .33, t * (.5 + 3 * p));
  },
  logo(u, v, t, o) { const s = star(u, v, o, .5, .5, .4); return s < 0 ? .85 : .05 + Math.max(0, .3 - s * 2) * (.6 + .4 * Math.sin(t * 2)); },
  wireframe(u, v, t, o) {   // Projects door: a sunken wireframe of a page
    let gl = boxGl(u, v, o, .04, .06, .92, .88); if (gl) { o.gl = gl; return .32; }   // the screen
    if (Math.abs(v - .14) < o.cv * .5 && u > .04 && u < .96) { o.gl = "-"; return .22; }
    if (Math.abs(v - .1) < o.cv * .5 && [.07, .095, .12].some(x => Math.abs(u - x) < o.cu * .6)) { o.gl = "o"; return .4; }
    for (let k = 0; k < WB.length; k++) { const [x, y, w, h] = WB[k];
      gl = boxGl(u, v, o, x, y, w, h); if (gl) { o.gl = gl; return .36; }
      if (u > x && u < x + w && v > y && v < y + h) {
        if (k === 1) { const X = u * o.a, x0 = x * o.a, x1 = (x + w) * o.a;   // image placeholder: the classic crossed box
          if (segD(X, v, x0, y, x1, y + h) < o.cv * .5) { o.gl = dirGl(x1 - x0, h); return .28; }
          if (segD(X, v, x0, y + h, x1, y) < o.cv * .5) { o.gl = dirGl(x1 - x0, -h); return .28; } }
        if (k !== 1 && [.4, .65].some(r => Math.abs(v - y - h * r) < o.cv * .5) && u < x + w * (.55 + .3 * H(k))) { o.gl = "~"; return .3; } } }
    return 0; },
  /* Projects banner: a page wireframe that sketches itself in light, slowly. A soft pen traces each block, the lines waver
     like they're drawn underwater and glow at the edges, then copy lines and the image cross drift in; it holds, dims, and starts over */
  wirebuild(u, v, t, o) {
    const fade = 1, BX = [[.03, .05, .94, .9], ...WB];
    const X0 = u * o.a, r = o.cv * .6, G = o.cv * 2.8;   // core half-width and glow reach, in v units
    const lit = d => d < r ? 1 : d < G ? .32 * (1 - (d - r) / (G - r)) ** 2 : 0;
    let best = 0, warm = 0;
    for (let k = 0; k < BX.length; k++) {
      // the page is there from the start; now and then one block is rubbed out along its outline, rests, and is drawn back in
      const [x, y, w, h] = BX[k], per = 13 + 9 * H(k * 4.3 + 1), ph = ((t + per * H(k * 7.7)) / per) % 1;
      const p = k === 0 ? 1 : ph < .14 ? 1 - ease(ph / .14) : ph < .22 ? 0 : ph < .4 ? ease((ph - .22) / .18) : 1; if (p <= 0) continue;
      const W = w * o.a, P = 2 * (W + h), X = X0 - x * o.a, Y = v - y;
      if (X < -G || X > W + G || Y < -G || Y > h + G) continue;
      const E = [[Math.abs(Y), Math.min(W, Math.max(0, X)) / P], [Math.abs(X - W), (W + Math.min(h, Math.max(0, Y))) / P],
        [Math.abs(Y - h), (W + h + W - Math.min(W, Math.max(0, X))) / P], [Math.abs(X), (2 * W + h + h - Math.min(h, Math.max(0, Y))) / P]];
      const q = E.reduce((m, e) => e[0] < m[0] ? e : m)[1];   // how far round the outline this point is
      // a rounded box whose sides bow and breathe: distance to a soft-cornered rectangle, pushed by slow waves that travel round it
      const Rr = Math.min(W, h) * .28, ax = Math.abs(X - W / 2) - (W / 2 - Rr), ay = Math.abs(Y - h / 2) - (h / 2 - Rr);
      const sd = Math.hypot(Math.max(ax, 0), Math.max(ay, 0)) + Math.min(Math.max(ax, ay), 0) - Rr;
      const bow = .016 * Math.sin(q * Math.PI * 6 + t * .35 + k * 1.7) + .008 * Math.sin(q * Math.PI * 14 - t * .5 + k);
      for (const d of [Math.abs(sd + bow)]) { if (q > p || d > G) continue;
        let val = lit(d) * (.78 + .22 * Math.sin(q * 50 - t * 1.2)) * (k === 1 ? .9 : .66);   // light runs softly along the line
        const head = p < 1 ? Math.max(0, 1 - (p - q) / .06) : 0;   // the pen tip glows and leaves a warm trail
        if (head) { val = Math.max(val, lit(d * .55) * (.5 + .5 * head)); if (head > .3 && d < G * .8) warm = 1; }
        if (val > best) { best = val; o.c = k === 1 ? 1 : 0; } }
      if (k && X > r * 2 && X < W - r * 2 && Y > r * 2 && Y < h - r * 2) {
        const c = p;   // its content goes and comes with it
        if (k === 2) { const x0 = x * o.a, x1 = (x + w) * o.a;   // the image placeholder: its cross draws corner to corner
          const d = Math.min(segD(X0, v, x0, y, x0 + (x1 - x0) * c, y + h * c), segD(X0, v, x0, y + h, x0 + (x1 - x0) * c, y + h - h * c));
          const val = lit(d * 1.4) * .5; if (val > best) { best = val; o.c = 1; } }
        else for (const rr of k === 1 ? [.5] : [.33, .55, .77]) { const ly = Y - h * rr - .012 * Math.sin(X * 6 + t * .5 + rr * 9) - .005 * Math.sin(X * 15 - t * .7);   // copy lines roll like slow swell
          if (X < (W - 4 * r) * c * (rr === .77 ? .55 : .85)) { const val = lit(Math.abs(ly) * 1.6) * .48; if (val > best) { best = val; o.c = 1; } } } }
    }
    return Math.min(o.c ? .68 : .8, best * fade); },   // outlines teal, contents sea-glow green; both stop short of the near-white top
  strokes(u, v, t, o) { const val = SH.brush(u, v, t, o); return val > .1 ? val * .6 : 0; }   // Art door: the brush strokes, calmer
};
const dirGl = (dx, dy) => "-\\|/"[Math.round((Math.atan2(dy, dx) % Math.PI + Math.PI) % Math.PI / (Math.PI / 4)) % 4];   // line character for a direction (y down)
const boxGl = (u, v, o, x, y, w, h) => { const ex = (Math.abs(u - x) < o.cu * .5 || Math.abs(u - x - w) < o.cu * .5) && v > y - o.cv * .5 && v < y + h + o.cv * .5,
  ey = (Math.abs(v - y) < o.cv * .5 || Math.abs(v - y - h) < o.cv * .5) && u > x - o.cu * .5 && u < x + w + o.cu * .5;
  return ex && ey ? "+" : ey ? "-" : ex ? "|" : ""; };
const WB = [[.09, .2, .82, .1], [.09, .36, .48, .3], [.62, .36, .29, .13], [.62, .53, .29, .13], [.09, .72, .25, .17], [.375, .72, .25, .17], [.66, .72, .25, .17]];

/* record(u,v,o,cx,cy,R,rot): a vinyl LP: grooves, a fixed sheen, a dust streak that shows the spin, the logo on the label */
function record(u, v, o, cx, cy, R, rot) {
  const x = (u - cx) * o.a, y = v - cy, r = Math.hypot(x, y); if (r > R) return 0;
  if (r < R * .035) return .02;
  if (r < R * .34) { const c = Math.cos(-rot), s = Math.sin(-rot), lx = x * c - y * s, ly = x * s + y * c;
    if (window.MP_STAR && MP_STAR.sdfAt(lx / (R * .24), ly / (R * .24)) < 0) { o.c = 0; return .95; } o.c = 1; return .5; }
  const a = Math.atan2(y, x), sheen = Math.max(0, Math.cos(2 * (a - .8))) ** 6, da = Math.atan2(Math.sin(a - rot), Math.cos(a - rot));
  if (Math.abs(da) < .04 && r > R * .5) return .55;
  return .22 + .12 * (Math.sin(r * 420) > .6) + .35 * sheen;
}

/* text mask: returns m(u, v, o) -> 0..1 coverage of `lines` fitted into box [x, y, w, h] (u,v units), in Anton */
function textMask(lines, box) {
  let dat, w, h, key;
  return (u, v, o) => {
    const k = o.W + "x" + o.H + (document.fonts && document.fonts.check("40px Anton") ? 1 : 0);
    if (k !== key) { key = k; w = Math.ceil(o.W); h = Math.ceil(o.H);   // full resolution, so a cell can be read in quarters
      const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const x = cv.getContext("2d");
      const bw = box[2] * w, bh = box[3] * h, lh = 1.2; let fs = bh / lines.length / lh;
      x.font = `${fs}px Anton,Impact,sans-serif`; x.letterSpacing = fs * .06 + "px";   // a little air between letters so they stay apart once they are ASCII
      const mw = Math.max(...lines.map(l => x.measureText(l).width)); if (mw > bw) fs *= bw / mw;
      x.font = `${fs}px Anton,Impact,sans-serif`; x.letterSpacing = fs * .06 + "px"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "#fff";
      const top = box[1] * h + (bh - fs * lh * lines.length) / 2;
      lines.forEach((l, i) => x.fillText(l, (box[0] + box[2] / 2) * w, top + fs * lh * (i + .5)));
      dat = x.getImageData(0, 0, w, h).data; }
    const X = Math.min(w - 1, Math.max(0, u * w | 0)), Y = Math.min(h - 1, Math.max(0, v * h | 0));
    return dat[(Y * w + X) * 4 + 3] / 255;
  };
}

/* ================= INTRO RUNNER =================
   intro(key, fn, dur): full-screen ASCII scene for `dur` s, then the view scrolls on down from it to the page.
   Plays once per session per concept; any click/key skips; reduced motion skips it. */
function intro(key, fn, dur, opts = {}) {
  const root = document.documentElement, K = "mp-intro-" + key;
  let seen = false; try { seen = sessionStorage.getItem(K) === "1"; } catch (e) {}
  if (RM || seen || /nointro/.test(location.hash)) { root.classList.add("ready"); return; }
  root.classList.add("intro-on");
  const c = document.createElement("canvas"); c.className = "intro-cv"; c.setAttribute("aria-hidden", "true");
  const sk = document.createElement("button"); sk.className = "intro-skip"; sk.textContent = "skip intro →";
  document.body.append(c, sk);
  const { pre: userPre, ...rest } = opts, SLIDE = 1050;
  let ended = false, g;
  const end = () => { if (ended) return; ended = true; root.classList.remove("intro-on", "intro-slide"); root.classList.add("ready");
    try { sessionStorage.setItem(K, "1"); } catch (e) {}
    c.remove(); ASC.splice(ASC.indexOf(g), 1); };
  const skip = () => { const t = (performance.now() - g.t0) / 1000; if (t < dur) g.t0 = performance.now() - dur * 1000; };
  const go = () => { userPre && userPre(0, c);   // its first frame's backdrop right away, before the first draw
    g = grid(c, fn, { ...rest, lamp: 0, hot: 1, fps: 60, raw: true, vis: true,
      pre: t => { userPre && userPre(t, c);
        // the scene keeps going while the view scrolls on down: the overlay leaves the top as the page comes up beneath it, never on top of it
        if (t >= dur && !g.out) { g.out = 1; sk.remove(); removeEventListener("keydown", skip);
          root.classList.add("ready", "intro-slide");   // the page is already in place, so it scrolls in rather than floating up
          root.classList.remove("intro-on");   // the scrollbar comes back now, while the page is still below the screen, so its width change never shows
          const o = { duration: SLIDE, easing: "cubic-bezier(.5,1,.89,1)" }, vh = innerHeight;   // ease-out that starts at the speed the scene's dive ends with (~1.9 screens/s), then settles
          c.animate([{ transform: "none" }, { transform: `translateY(${-vh}px)` }], { ...o, fill: "forwards" });
          for (const e of document.body.children) if (e !== c) e.animate([{ transform: `translateY(${vh}px)` }, { transform: "none" }], o);
          setTimeout(end, SLIDE); } } });
  };
  sk.onclick = skip; c.addEventListener("pointerdown", skip); addEventListener("keydown", skip);
  go();   // straight away: the name re-renders by itself once its font arrives, so there is no reason to wait
}

/* ================= TACTILE ================= */
function tact(root = document) {
  $$(".tact", root).forEach(el => {
    if (el._t) return; el._t = 1;
    el.addEventListener("pointermove", e => { if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", x * 100 + "%"); el.style.setProperty("--my", y * 100 + "%");
      if (!RM) { el.style.setProperty("--ry", ((x - .5) * 6).toFixed(2) + "deg"); el.style.setProperty("--rx", ((.5 - y) * 6).toFixed(2) + "deg"); } });
    el.addEventListener("pointerleave", () => { el.style.removeProperty("--rx"); el.style.removeProperty("--ry"); el.classList.remove("down"); });
    el.addEventListener("pointerdown", () => el.classList.add("down"));
    addEventListener("pointerup", () => el.classList.remove("down"));
  });
}


/* ================= OCEAN: the sea behind every page and the seabed footer, shared by all pages ================= */
const SEA = { BU: [], dep: 0, sy: 0 };
const bubbles = (u, v, t, o, n) => { for (let k = 0; k < n; k++) { const bx = .05 + H(k * 3.1) * .9, by = 1 - ((t * (.07 + .05 * H(k)) + H(k + 9)) % 1.1);
  if (Math.hypot((u - bx - .01 * Math.sin(t * 2 + k)) * o.a, v - by) < .012) return .5; } return 0; };
const kelp = (u, v, t, o, K) => { for (const [x, h] of K) { const cx = x + .015 * Math.sin(v * 7 + t * .9 + x * 9) * (1 - v);
  if (v > 1 - h && Math.abs((u - cx) * o.a) < .011) return .55; } return 0; };
const rays = (u, v, t) => { const k = (u * 1.3 + v * .5 - t * .02) * 3.4; return k - Math.floor(k) < .1 && v < .8 ? .2 * (1 - v / .8) : 0; };   // sunlight from the surface
/* All three doors share one hover: your cursor drags a wake of dappled light through the water. Each recent cursor point is a
   ripple that widens and fades, and the light is broken into caustics (the net of light on a pool floor), so it never reads as
   a flat circle. Whatever the card shows brightens and wavers inside it. */
const wakeCard = (g, content, bg = (u, v, t) => rays(u, v, t) * .8) => {
  let WK = [];
  Object.assign(g, { fps: 60, cw: 6, ch: 9, lamp: 0 }); g.size();   // same cell size as the hero tank; the wake replaces the round lamp
  g.pre = (t, gg) => { WK = WK.filter(p => t - p.t < 1.4);
    if (gg.lx > -1e3) { const l = WK[WK.length - 1]; if (!l || t - l.t > .045 || Math.hypot(gg.lx - l.x, gg.ly - l.y) > 14) WK.push({ x: gg.lx, y: gg.ly, t }); }
    if (WK.length > 30) WK.shift(); gg.dirty = true; };
  const wakeAt = (px, py, t) => { let w = 0;
    for (const p of WK) { const a = t - p.t, r = 34 + a * 80, d2 = (px - p.x) ** 2 + (py - p.y) ** 2;   // ripples widen as they age
      if (d2 < r * r * 4) w = Math.max(w, Math.exp(-d2 / (r * r)) * (1 - a / 1.4) ** 2); }
    if (!w) return 0;
    const k = 1 - Math.abs(Math.sin(px * .055 + 1.8 * Math.sin(py * .045 + t * 1.2) + t * .7) + Math.sin(py * .06 + 1.8 * Math.sin(px * .04 - t))) / 2;
    return w * (.45 + .9 * k ** 2); };   // caustic network
  g.fn = (u, v, t, o) => {
    const L = wakeAt(u * o.W, v * o.H, t);
    const val = content(u + L * .012 * Math.sin(v * 38 + t * 2.6), v + L * .012 * Math.cos(u * 30 + t * 2.2), t, o);   // water wobble inside the wake
    if (val) { if (L > .25) o.c = 1; return val + L * .8; }
    o.c = 0; o.gl = "";
    if (L > .1) { o.c = L > .35 ? 1 : 0; return L * .85; }   // the shimmer itself
    return bg(u, v, t, o); };   // sunlight, by default
};

function sea() {
/* ---- the sea behind the page: bubbles rise near the surface, turn to marine snow, and the deep starts to glow ---- */
const P = Array.from({ length: 80 }, (_, k) => ({ x: H(k * 3.7), y: H(k * 9.1), z: .35 + H(k * 1.3) * .65, s: H(k * 5.5) }));
const c = document.createElement("canvas"); c.className = "sea"; c.setAttribute("aria-hidden", "true"); document.body.prepend(c);
  const depth = () => { SEA.dep = Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)); SEA.sy = scrollY; };
  addEventListener("scroll", depth, { passive: true }); depth();
grid(c, (u, v, t, o) => { const b = o.b[o.j * o.g.cols + o.i]; if (b > 1.5) { o.c = 1; return b - 2; } return b || 0; },
  { raw: true, lamp: 0, idle: 1, hot: 1, fps: 30, cw: 10, ch: 15, vis: true, ramp: " .··°°°",
  stamp(t, put, o) {
    P.forEach(p => { const sn = p.s < SEA.dep * 1.25 - .1;   // deeper = more of the bubbles have become snow
      let y = p.y + (sn ? t * .012 : -t * .03) * p.z - SEA.sy / o.H * .3 * p.z;   // drift + scroll parallax (nearer = faster)
      y = ((y % 1.1) + 1.1) % 1.1 - .05;
      const x = p.x + .008 * Math.sin(t * .9 + p.y * 30), glow = p.s > .8 ? sm(.3, .75, SEA.dep) : 0;   // bioluminescence below the twilight zone
      put(x, y, glow ? 2 + glow * (.3 + .35 * (.5 + .5 * Math.sin(t * 1.6 + p.y * 40))) : sn ? .13 + .08 * p.z : .26 + .24 * p.z); });
    const now = performance.now();
    SEA.BU = SEA.BU.filter(b => now - b.t0 < 2400);
    SEA.BU.forEach(b => { const a = (now - b.t0) / 1000; put(b.x / o.W + .006 * Math.sin(a * 6 + b.k), b.y / o.H - a * b.v - a * a * .03, .75 - a * .22); });
  } });
addEventListener("pointerdown", e => { if (RM || e.target.closest("a,button,.hero2,.log,input")) return;
  for (let k = 0; k < 7; k++) SEA.BU.push({ x: e.clientX + (Math.random() - .5) * 30, y: e.clientY + Math.random() * 10, v: .06 + Math.random() * .1, k: k * 1.7, t0: performance.now() }); });
}
function seabed() {
/* ---- the seabed (footer): sand, kelp, and the star logo as a starfish you can play with.
   Your light wakes the sand, the starfish turns a little to face you, and a tap spins it and sends a ring through the sand ---- */
const f = $(".foot"); if (!f) return;
  $("div:last-child", f).insertAdjacentHTML("beforeend", '<button class="pill up" type="button">Swim back up</button>');
  f.insertAdjacentHTML("beforeend", '<canvas class="bed" aria-hidden="true"></canvas>');
  $(".up", f).onclick = () => { scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" }); $(".brand").focus({ preventScroll: true }); };
const bedC = $(".bed"), SF = { rot: 0, spin: -9, near: false }, RG = [], SFX = .5, SFY = .49, SFS = .42;
const bedG = grid(bedC, () => 0, { idle: .8, ramp: " ..,:-~=+*oO" });
wakeCard(bedG, (u, v, t, o) => {
  const sp = t - SF.spin, rot = SF.rot + (sp < 1.6 ? ease(sp / 1.6) * Math.PI * 2 : 0),   // a full turn after a tap
    sz = SFS * (1 + (sp < .5 ? .12 * Math.sin(sp / .5 * Math.PI) : .015 * Math.sin(t * 1.3)));   // a pop, then slow breathing
  if (starLine(u, v, o, SFX, SFY, sz, rot)) { o.c = 1; return .75 + .25 * Math.sin(t * (SF.near ? 6 : 1.4) - u * 8); }   // the shimmer quickens when you're close
  if (star(u, v, o, SFX, SFY, sz, rot) < .22) return 0;   // a clear halo so the strokes read against the sand
  let rb = 0; const px = u * o.W, py = v * o.H;
  for (const r of RG) { const e = (t - r.t) / 1.8, dd = Math.abs(Math.hypot(px - r.x, (py - r.y) * 2) - e * o.W * .45);   // squashed: it spreads flat along the sand
    if (e < 1 && dd < 9) rb = Math.max(rb, .5 * (1 - e) * (1 - dd / 9)); }
  const sand = .5 + .08 * Math.sin(u * o.a * 3) + .04 * Math.sin(u * o.a * 9 + 1);
  if (v > sand) { if (rb > .1) o.c = 1; return .2 + .18 * vn(u * o.a * 30, v * 30) + .12 * (v - sand) + rb; }
  return kelp(u, v, t, o, [[.08, .55], [.12, .4], [.86, .5], [.9, .62], [.94, .35]]) * .8 || bubbles(u, v, t, o, 6) * .7;
}, () => 0);   // no sunlight this deep
const bedPre = bedG.pre;
bedG.pre = (t, g) => { bedPre(t, g);
  const live = g.lx > -1e3, cx = SFX * g.W, cy = SFY * g.H;
  SF.near = live && Math.hypot(g.lx - cx, g.ly - cy) < SFS * g.H; bedC.style.cursor = SF.near ? "pointer" : "";
  SF.rot += ((live ? Math.max(-.35, Math.min(.35, (g.lx - cx) / g.W * .9)) : 0) - SF.rot) * .05;   // turns a little to face you
  while (RG.length && t - RG[0].t > 1.8) RG.shift(); };
bedC.addEventListener("pointerdown", e => { if (RM) return;
  const r = bedC.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, t = (performance.now() - bedG.t0) / 1000;
  RG.push({ x, y, t });
  if (Math.hypot(x - SFX * r.width, y - SFY * r.height) < SFS * r.height && t - SF.spin > 1.2) { SF.spin = t;
    for (let k = 0; k < 16; k++) SEA.BU.push({ x: r.left + SFX * r.width + (Math.random() - .5) * 120, y: r.top + SFY * r.height + (Math.random() - .5) * 50, v: .08 + Math.random() * .14, k: k * 1.3, t0: performance.now() }); } });
}
/* ---- category banners: the same scene as that category's door on the homepage, drawn big, with the seabed's caustic wake.
   The whole banner is the cursor's playground; a tap sends a ring through the water and a burst of bubbles ---- */
const BOX = { projects: [.02, .1, .96, .8] };   // where a scene sits, [x, y, w, h] in banner units; others fill the banner
function heroFx(sec, cat) {
  const c = $("canvas", sec), scene = { projects: SH.wirebuild, art: SH.strokes, ai: SH.graph }[cat], bx = BOX[cat], RG = [];
  sec.classList.add("hx");
  const g = grid(c, () => 0, { host: sec, idle: .9, ramp: " ..,:-~=+*oO", seed: 7 });
  const inBox = bx ? (u, v, t, o) => { const x = (u - bx[0]) / bx[2], y = (v - bx[1] - .012 * Math.sin(t * .6)) / bx[3];   // it floats, gently
    if (x < -.02 || x > 1.02 || y < -.02 || y > 1.02) return 0;
    const a = o.a, cu = o.cu, cv = o.cv; o.a = a * bx[2] / bx[3]; o.cu = cu / bx[2]; o.cv = cv / bx[3];   // the scene sees its own box as the whole plate
    const val = scene(x, y, t, o);
    o.a = a; o.cu = cu; o.cv = cv; return val; } : scene;
  wakeCard(g, (u, v, t, o) => {
    let rb = 0; const px = u * o.W, py = v * o.H;
    for (const r of RG) { const e = (t - r.t) / 1.6, dd = Math.abs(Math.hypot(px - r.x, py - r.y) - e * o.W * .5);
      if (e < 1 && dd < 10) rb = Math.max(rb, .55 * (1 - e) * (1 - dd / 10)); }
    const val = inBox(u, v, t, o); if (rb > .1) { o.c = 1; o.gl = ""; }
    return val ? val * (1.25 + .5 * g.hot) + rb : rb;   // a little brighter than the door, brighter still while you're in the banner
  }, (u, v, t, o) => rays(u, v, t) * .7 || bubbles(u, v, t, o, 10) * .55);
  const pre = g.pre; g.pre = (t, gg) => { pre(t, gg); while (RG.length && t - RG[0].t > 1.6) RG.shift(); };
  sec.addEventListener("pointerdown", e => { if (RM || e.target.closest("a,button")) return;
    const r = c.getBoundingClientRect(); RG.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: (performance.now() - g.t0) / 1000 });
    for (let k = 0; k < 12; k++) SEA.BU.push({ x: e.clientX + (Math.random() - .5) * 60, y: e.clientY + (Math.random() - .5) * 20, v: .07 + Math.random() * .12, k: k * 1.3, t0: performance.now() }); });
}
/* ================= CHROME: nav and footer ================= */
/* navJelly: the homepage's jellyfish, drawn the same way (bright-rimmed bell, dim inside, five swaying tentacles) but sized in
   pixels to fit the ~57px bar. Each pulses (squeeze fast, relax slowly, a little jet up each time) and drifts slowly sideways,
   wrapping round. [home x, phase, size] */
const NJ = [[.12, 0, 1], [.35, 2.2, .8], [.57, 1.1, .9], [.79, 3.4, .75], [.97, .7, .85]];
const navJelly = (u, v, t, o) => { const X = u * o.W, Y = v * o.H, tw = o.cu * o.W * .5;
  for (const [hx, ph, s] of NJ) {
    const c = ((t + ph) / 2.8) % 1, sq = c < .25 ? Math.sin(c / .25 * Math.PI / 2) : Math.cos((c - .25) / .75 * Math.PI / 2) ** 2,
      lift = c < .3 ? ease(c / .3) : 1 - (c - .3) / .7;
    const jx = ((hx + .01 * t * s + .03 * Math.sin(t * .3 + ph)) % 1.1 - .05) * o.W, jy = o.H * .42 + 3 * Math.sin(t * .5 + ph) - 4 * lift;
    const r = 22 * s * (1 - .14 * sq), rh = r * .75 * (1 + .25 * sq), x = X - jx, y = Y - jy, tl = 30 * s;
    if (Math.abs(x) > r * 1.2 || y < -rh || y > tl) continue;
    if (y < 0) { const e = (x / r) ** 2 + (y / rh) ** 2; if (e < 1) return (e > .35 ? .85 : .45) * (.55 + .45 * s); continue; }   // a wider rim than the big ones, or a bell this small is all inside
    for (let q = -2; q <= 2; q++) if (Math.abs(x - q * r * .38 - 3 * s * Math.sin(y * .25 / s - t * 3 + q)) < tw) return .6 * (1 - y / tl) * (.55 + .45 * s); }
  return 0; };
const home = () => "index.html";
function chrome(cur) {
  const top = document.createElement("header"); top.className = "top";
  top.innerHTML = `<a class="brand" href="${home()}" aria-label="Miranda Priatel, home"><span class="mk"></span><span>miranda priatel</span></a>
    <nav aria-label="Main">${ORDER.map(c => `<a href="${CATS[c].href}"${c === cur ? ' aria-current="page"' : ""}>${CATS[c].title}</a>`).join("")}<a href="#contact">Contact</a></nav>`;
  document.body.prepend(top);
  // anchored nav: solid once you leave the very top; --hh keeps anchors and sticky panels clear of it
  const bar = () => { top.classList.toggle("on", scrollY > 24); document.documentElement.style.setProperty("--hh", top.offsetHeight + "px"); };
  addEventListener("scroll", bar, { passive: true }); addEventListener("resize", bar); bar();
  // the bar is water too: a faint wake as you pass over it, and once it's solid, jellyfish drift through it (dimmed behind the words)
  top.insertAdjacentHTML("afterbegin", '<canvas class="topfx" aria-hidden="true"></canvas>');
  const tg = grid($(".topfx", top), () => 0, { host: top, idle: 1, ramp: " ..,:-~=+*oO" });
  wakeCard(tg, () => 0, () => 0); tg.fps = 30;
  let J = 0, TX = []; const wf = tg.fn, wp = tg.pre, words = $$("a", top);
  const jl = (u, v, t, o) => { const j = navJelly(u, v, t, o); if (!j) return 0; const x = u * o.W; return j * J * .6 * (TX.some(([a, b]) => x > a && x < b) ? .35 : 1); };
  tg.fn = (u, v, t, o) => J > .05 && jl(u, v, t, o) || wf(u, v, t, o) * .3;
  tg.pre = (t, g) => { wp(t, g); J += ((top.classList.contains("on") ? 1 : 0) - J) * .08;
    const l = top.getBoundingClientRect().left; TX = words.map(a => { const r = a.getBoundingClientRect(); return [r.left - l - 4, r.right - l + 4]; }); };
  const f =document.createElement("footer"); f.className = "foot"; f.id = "contact";
  f.innerHTML = `<div><p class="eyebrow"><span class="mk"></span> contact</p>
      <p class="say">Say hi. <a href="mailto:miranda.priatel@gmail.com">Contact me</a></p>
      <nav class="fnav" aria-label="Keep exploring"><span>Keep exploring</span>${ORDER.map(c => `<a class="pill" href="${CATS[c].href}"${c === cur ? ' aria-current="page"' : ""}>${CATS[c].title} <i aria-hidden="true">→</i></a>`).join("")}</nav></div>
    <div><ul><li><a class="chip" href="mailto:miranda.priatel@gmail.com">miranda.priatel@gmail.com</a></li><li><a class="chip" href="https://www.instagram.com/mrandapp/" target="_blank" rel="noopener">@mrandapp</a></li>
      <li><a class="chip" href="https://www.linkedin.com/in/miranda-priatel-3864193a5/" target="_blank" rel="noopener">LinkedIn</a></li><li><a class="chip" href="#" aria-disabled="true">Résumé (placeholder)</a></li></ul>
      <p class="end" style="margin-top:14px"><span class="mk"></span> crafted with purpose in Brantford, ON · © ${new Date().getFullYear()}</p></div>`;
  document.body.append(f);
  sea(); seabed();
}

/* doors: the four category cards used by every homepage. blurbs = {ux: "...", ...} lets a concept re-voice them */
function doors(el, blurbs = {}, kicker = c => `${String(ORDER.indexOf(c) + 1).padStart(2, "0")} · ${countOf(c)} project${countOf(c) === 1 ? "" : "s"}`, wrap = "") {
  el.classList.add("doors");
  el.innerHTML = ORDER.map(c => `<a class="door tact${c === "ai" ? " small" : ""}" href="${CATS[c].href}"><div class="pl"><canvas class="plate" data-shape="${wrap ? wrap + ":" : ""}${CATS[c].shape}" aria-hidden="true"></canvas></div>
    <div class="b"><span class="k">${kicker(c)}</span><h3>${CATS[c].title}</h3><p>${esc(blurbs[c] || CATS[c].lede)}</p><span class="go">Go look <i>→</i></span></div></a>`).join("");
  plates(el); tact(el);
}
function plates(root = document) {
  $$("canvas.plate", root).forEach(c => { if (c._g) return;
    const host = c.closest(".tact") || c;
    const [a, b] = (c.dataset.shape || "noise").split(":");   // "door:wire" wraps a shape in a door
    c._g = grid(c, b ? SH[a](SH[b] || SH.noise) : SH[a] || SH.noise, { host, seed: +c.dataset.seed || seedOf(c.dataset.shape || "x"), idle: .5, lamp: 90 }); });
}

/* headings: letters bob in your wake, like dragging a finger through water */
function wake(el, text = el.textContent) {
  el.classList.add("wk");
  el.innerHTML = `<span class="sr">${esc(el.textContent)}</span><span aria-hidden="true">${text.split(" ").map(w => `<span class="w">${[...w].map(c => `<span class="ch">${esc(c)}</span>`).join("")}</span>`).join(" ")}</span>`;
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches || RM) return;
  const CH = $$(".ch", el), ACC = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
  el.addEventListener("pointermove", e => { CH.forEach(c => { if (c._a && c._a.playState === "running") return;
    const r = c.getBoundingClientRect(); if (Math.hypot(r.left + r.width / 2 - e.clientX, r.top + r.height / 2 - e.clientY) > r.height * .7) return;
    c._a = c.animate([{ transform: "none" }, { transform: `translateY(-.14em) rotate(${e.movementX > 0 ? 6 : -6}deg)`, color: ACC, offset: .25 }, { transform: "translateY(.05em)", offset: .6 }, { transform: "none" }],
      { duration: 900, easing: "cubic-bezier(.23,1,.32,1)" }); }); });
}

/* ================= CATEGORY PAGE ================= */
const SKILLS = [
  ["Design", ["Illustrator", "Photoshop", "Lightroom", "Canva", "Krita", "ibis Paint", "Clip Studio Paint"]],
  ["Making", ["Photography", "Visual arts", "Physical prototyping"]],
  ["Building", ["GitHub", "VS Code", "Firebase", "Cloudflare", "Claude Code", "Claude"]],
  ["People", ["Presentation skills", "People skills"]]
];
/* skills sit in a tinted box beside the last cards on Projects, filling the row */
const skillsBox = () => `<section class="sk" aria-labelledby="sk-h"><p class="k">what I work with</p><h3 id="sk-h">Skills</h3>${SKILLS.map(([g, l]) =>
  `<div class="sk-g"><p class="k">${g}</p><ul>${l.map(s => `<li class="chip">${s}</li>`).join("")}</ul></div>`).join("")}</section>`;
function category(cat) {
  const C = CATS[cat]; chrome(cat);
  if (cat === "ai") return aiInline();
  if (cat === "art" && window.MP_ART) return artInline(C);
  const main = $("main"); main.classList.add("cat-" + cat);
  const tabs = C.tabs.length > 1 && cat !== "projects";   // Projects lists every section in one scroll
  main.innerHTML = `
  <section class="cat-hero"><canvas aria-hidden="true"></canvas>
    <div class="wrap"><p class="eyebrow"><a href="${home()}">home</a> / ${esc(C.short.toLowerCase())}</p>
      <h1 class="cat-h">${esc(C.title)}</h1><p class="lede">${esc(C.lede)}</p>
      ${cat === "projects" ? `<p class="ph-t" style="margin-top:10px">Names of classmates, clients and participants have been blacked out in these documents for privacy.</p>`
        : `<p class="ph-t" style="margin-top:10px">Placeholder — a short paragraph introducing this category in Miranda's voice.</p>`}</div></section>
  <div class="wrap">
    ${tabs ? `<div class="tabs" role="tablist" aria-label="${esc(C.title)} sections">${C.tabs.map((tb, i) =>
      `<button class="chip" role="tab" id="t-${slug(tb.name)}" aria-controls="p-${slug(tb.name)}" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${esc(tb.name)}</button>`).join("")}</div>` : ""}
    ${C.tabs.map((tb, i) => `<div class="tabp" role="${tabs ? "tabpanel" : "region"}" id="p-${slug(tb.name)}" ${tabs ? `aria-labelledby="t-${slug(tb.name)}"` : `aria-label="${esc(tb.name)}"`} ${i && tabs ? "hidden" : ""}>
      ${!tabs && C.tabs.length > 1 ? `<h2 class="tab-h">${esc(tb.name)}</h2>` : ""}${tb.groups.map((g, gi) => `<section class="grp"><h2 class="grp-h"><span class="mk"></span>${esc(g.name)}</h2><div class="cards">
        ${g.items.map(it => card({ ...it, group: g.name }, C)).join("")}${cat === "projects" && i === C.tabs.length - 1 && gi === tb.groups.length - 1 ? skillsBox() : ""}</div></section>`).join("")}</div>`).join("")}
  </div>`;
  if (tabs) {
    const bt = $$("[role=tab]", main), show = i => { bt.forEach((b, k) => { b.setAttribute("aria-selected", k === i); b.tabIndex = k === i ? 0 : -1;
      $("#" + b.getAttribute("aria-controls")).hidden = k !== i; }); history.replaceState(null, "", "#" + slug(C.tabs[i].name)); };
    bt.forEach((b, i) => { b.onclick = () => show(i);
      b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = (i + d + bt.length) % bt.length; show(n); bt[n].focus(); } }; });
    const h = C.tabs.findIndex(tb => "#" + slug(tb.name) === location.hash); if (h > 0) show(h);
  }
  heroFx($(".cat-hero", main), cat); plates(); tact(); wake($(".cat-h", main));
  if (cat === "projects") $$(".cards canvas.plate", main).forEach(c => wakeCard(c._g, c._g.fn));   // the homepage doors' caustic wake
}
/* the Art page: no cards, every group sits right on the page (content: art.js) */
function artInline(C) {
  const main = $("main"); main.classList.add("cat-art");
  main.innerHTML = `<section class="cat-hero"><canvas aria-hidden="true"></canvas>
    <div class="wrap"><p class="eyebrow"><a href="${home()}">home</a> / art</p><h1 class="cat-h">${esc(C.title)}</h1><p class="lede">${esc(C.lede)}</p></div></section>
  <div class="wrap ar">${window.MP_ART}</div>`;
  heroFx($(".cat-hero", main), "art"); plates(); tact(main); lightbox();
  $$(".cat-h, .ar .tab-h", main).forEach(h => wake(h));
  // section chips open a collapsed section before jumping to it
  $$(".ar-nav a", main).forEach(a => a.addEventListener("click", () => { const f = $(a.hash + " > .ar-fold", main); if (f) f.open = true; }));
  // the works index: choosing a row opens every page of that work in the reader beside it
  const pv = $(".ar-pv", main); if (!pv) return;
  initPV(pv);
  const rows = $$(".ar-row", main), works = pv.parentElement, narrow = matchMedia("(max-width:860px)");
  // one column: the reader opens right under the work you picked, so the next pick is never a long scroll back up
  const place = () => { const b = $(".ar-row[aria-current]", main); if (narrow.matches) b.after(pv); else works.append(pv); };
  rows.forEach(b => b.onclick = () => { if (b.hasAttribute("aria-current")) return;
    rows.forEach(r => r.toggleAttribute("aria-current", r === b)); pv._set(b.dataset.pages.split(" "), b.dataset.t);
    place(); if (narrow.matches) b.scrollIntoView({ block: "start", behavior: RM ? "auto" : "smooth" }); });
  rows[0]?.toggleAttribute("aria-current", true); place(); narrow.addEventListener("change", place);
  $$(".ar-book", main).forEach(book);
}
/* a flip book: two-page spreads (cover and back cover alone), a page turns over the spine when you go forward or back.
   Click the right page or → for next, the left page or ← for back. */
function book(el) {
  const P = el.dataset.pages.split(" "), S = [[null, 0]];
  for (let k = 1; k < P.length - 1; k += 2) S.push([k, k + 1 < P.length - 1 ? k + 1 : null]);
  S.push([P.length - 1, null]);
  el.innerHTML = `<div class="bk-spread"><button class="bk-p bk-l" type="button" aria-label="Previous pages"><img alt=""></button><button class="bk-p bk-r" type="button" aria-label="Next pages"><img alt=""></button>
      <div class="bk-hint" aria-hidden="true"><p class="k">issue #1</p><p class="bk-hint-big">Flip through the zine</p><p>Click the cover, or use the arrow keys, to turn the page.</p></div>
      <div class="bk-hint bk-hint-end"><p class="k">the end</p><p class="bk-hint-big">Thanks for reading</p><button class="pill bk-again" type="button">Back to the cover</button></div>
      <div class="bk-leaf" hidden><div class="bk-f"><img alt=""></div><div class="bk-b"><img alt=""></div></div></div>
    <div class="bk-bar"><button class="pill" type="button" data-d="-1" aria-label="Previous pages">←</button><span class="bk-n" aria-live="polite"></span><button class="pill" type="button" data-d="1" aria-label="Next pages">→</button></div>`;
  const L = $(".bk-l", el), Rt = $(".bk-r", el), leaf = $(".bk-leaf", el), [f, b] = $$(".bk-leaf img", el), n = $(".bk-n", el), bt = $$(".bk-bar button", el);
  const [hint, endHint] = $$(".bk-hint", el);
  let s = 0, busy = false;
  const put = (slot, k) => { const img = $("img", slot); slot.classList.toggle("bk-empty", k == null); if (k != null) { img.src = P[k]; img.alt = `Zine page ${k + 1}`; } };
  const label = () => { const [a, c] = S[s]; n.textContent = a == null ? "Cover" : c == null && s === S.length - 1 ? "Back cover" : `Pages ${a}–${c}`;   // the zine numbers its pages after the cover
    bt[0].disabled = L.disabled = !s; bt[1].disabled = Rt.disabled = s === S.length - 1;
    hint.hidden = s !== 0; endHint.hidden = s !== S.length - 1;
    el.dataset.solo = !s ? "r" : s === S.length - 1 ? "l" : ""; };   // a lone cover slides to the centre   // fill the empty half beside the cover and back cover
  const go = d => { const t = s + d; if (busy || t < 0 || t >= S.length) return;
    const [cl, cr] = S[s], [nl, nr] = S[t]; s = t; label();
    if (RM) { put(L, nl); put(Rt, nr); return; }
    busy = true; leaf.hidden = false; leaf.classList.toggle("bk-back", d < 0);
    if (d > 0) { f.src = P[cr]; b.src = P[nl]; put(Rt, nr); } else { f.src = P[cl]; b.src = P[nr]; put(L, nl); }
    let done = false; const end = () => { if (done) return; done = true; if (d > 0) put(L, nl); else put(Rt, nr); leaf.hidden = true; busy = false; };
    leaf.animate([{ transform: "rotateY(0deg)" }, { transform: `rotateY(${d > 0 ? -180 : 180}deg)` }], { duration: 700, easing: "cubic-bezier(.45,.05,.35,1)" }).finished.then(end);
    setTimeout(end, 900); };   // if the tab pauses animations, finish the turn anyway
  L.onclick = () => go(-1); Rt.onclick = () => go(1);
  $(".bk-again", el).onclick = () => { s = 0; put(L, null); put(Rt, 0); label(); Rt.focus(); }; bt.forEach(x => x.onclick = () => go(+x.dataset.d));
  el.tabIndex = 0; el.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); go(d); } };
  P.forEach(p => { new Image().src = p; });   // eight pages: load them all so turns never flash
  put(L, null); put(Rt, 0); label();
}
function card(it, C) {
  const n = it.parts ? it.parts.length : 0;
  return `<a class="card tact" href="project.html?p=${it.id}"><div class="pl">${it.img ? `<img class="pl-img" src="assets/work/${it.img}.webp" alt="" loading="lazy" decoding="async" style="object-position:${it.pos || "center"}${it.zoom ? `;--z:${it.zoom}` : ""}">` : ""}<canvas class="plate" data-shape="${C.shape}" data-seed="${seedOf(it.id)}" aria-hidden="true"></canvas>
    ${it.summary ? "" : `<span class="ph-badge">image placeholder</span>`}</div>
    <div class="b"><span class="k">${esc(it.sub || it.group)}${n ? ` · ${n} parts` : ""}</span><h3>${esc(it.t)}</h3>
    ${it.summary ? `<p>${esc(it.summary)}</p>` : `<p class="ph-t">One-line summary</p>`}<span class="go">Open <i>→</i></span></div></a>`;
}


/* ================= SWARM: creatures that follow (or flee) the cursor and scatter on click =================
   Positions are in hero-height units: x in [0, aspect], y in [0, 1]. Call s.step(t, g) from a grid's pre(). */
function swarm(n, { mode = "follow", speed = 1, top = .12, bottom = .86, spread = 1 } = {}) {
  const F = Array.from({ length: n }, (_, k) => ({ k, x: .2 + H(k) * 1.4, y: top + H(k + 5) * (bottom - top), vx: 0, vy: 0, h: 0, sz: .8 + H(k + 2) * .6 }));
  let sc = 0, sx = 0, sy = 0, lt = -1;
  return { F,
    scare(x, y) { sc = 1; sx = x; sy = y; },
    step(t, g) {
      if (RM) return;
      const k = lt < 0 ? 1 : Math.min(3, Math.max(0, (t - lt) * 30)); lt = t;   // frame-rate independent: tuned per 30fps frame
      const a = g.W / g.H, live = g.lx > -1e3, cx = g.lx / g.H, cy = g.ly / g.H;
      F.forEach(f => {
        let tx = a * (.5 + .4 * Math.sin(t * .11 * speed + f.k * 1.3)), ty = (top + bottom) / 2 + (bottom - top) * .4 * Math.sin(t * .17 * speed + f.k * 2.1);
        if (live && mode === "follow") { tx = cx + Math.cos(f.k * 2.1 + t * .6) * .09 * spread; ty = cy + Math.sin(f.k * 1.7 + t * .5) * .06 * spread; }
        f.vx += (tx - f.x) * .0016 * speed * k; f.vy += (ty - f.y) * .0016 * speed * k;
        if (live && mode === "flee") { const dx = f.x - cx, dy = f.y - cy, d = Math.hypot(dx, dy) + .01; if (d < .28) { f.vx += dx / d * .005 * (1 - d / .28) * k; f.vy += dy / d * .005 * (1 - d / .28) * k; } }
        if (sc > .02) { const dx = f.x - sx, dy = f.y - sy, d = Math.hypot(dx, dy) + .02; f.vx += dx / d * .006 * sc * k; f.vy += dy / d * .006 * sc * k; }
        const dmp = .95 ** k; f.vx *= dmp; f.vy *= dmp; f.x = Math.min(a + .1, Math.max(-.1, f.x + f.vx * k)); f.y = Math.min(bottom, Math.max(top, f.y + f.vy * k));
        if (Math.hypot(f.vx, f.vy) > .0004) { let dh = Math.atan2(f.vy, f.vx) - f.h; dh = Math.atan2(Math.sin(dh), Math.cos(dh)); f.h += dh * (1 - .88 ** k); }
      });
      sc *= .9 ** k; g.dirty = true;
    } };
}

/* ================= JOURNEY MAP: Miranda's path to UX with a mood curve (shared by every concept) =================
   journey(el, labels): labels can re-voice the row names to suit a theme, e.g. { mood: "Blood pressure" } */
const STAGES = [   // [stage, doing, thinking, feeling, mood 0-1]
  ["Ottawa", "Growing up in Ottawa.", "“This city is boring.”", "restless", .35],
  ["Canterbury", "Four years in the Visual Arts program.", "“I’m going to be a fine artist.”", "inspired", .8],
  ["The mural", "Months painting a mural, ten hours a day.", "“I want my art to reach people in more ways.”", "burnt out", .45],
  ["Python", "Fell in love with Python in grade 11.", "“Maybe computer science?”", "hooked", .85],
  ["Math", "Failed math. Twice.", "“…okay, maybe not.”", "crushed", .1],
  ["Laurier UX", "Moved to Brantford to study UX Design.", "“People, stories, outcomes. This is it.”", "home", .95]];
function journey(jm, labels = {}) {
  const Lb = { stage: "Stage", doing: "Doing", thinking: "Thinking", mood: "Mood", feeling: "Feeling", ...labels };
  jm.classList.add("jm");
  const ST = STAGES;
  jm.innerHTML = `<div class="rh">${Lb.stage}</div>${ST.map((s, i) => `<button class="stg" type="button" data-c="${i}"><span class="k">${String(i + 1).padStart(2, "0")}</span><b>${s[0]}</b></button>`).join("")}
    <div class="rh">${Lb.doing}</div>${ST.map((s, i) => `<div class="dt" data-c="${i}">${s[1]}</div>`).join("")}
    <div class="rh">${Lb.thinking}</div>${ST.map((s, i) => `<div class="th" data-c="${i}">${s[2]}</div>`).join("")}
    <div class="rh">${Lb.mood}</div><div class="mood"><canvas class="plate" aria-hidden="true"></canvas></div>
    <div class="rh">${Lb.feeling}</div>${ST.map((s, i) => `<div class="fe" data-c="${i}">${s[3]}</div>`).join("")}`;
  let act = 5, mk = 5;
  const setAct = i => { act = i; $$("[data-c]", jm).forEach(el => el.classList.toggle("on", +el.dataset.c === i)); mg.dirty = true; MP.kick(); };
  $$("[data-c]", jm).forEach(el => { el.addEventListener("pointerenter", () => setAct(+el.dataset.c)); if (el.tagName === "BUTTON") { el.onfocus = () => setAct(+el.dataset.c); el.onclick = () => setAct(+el.dataset.c); } });
  const curve = u => { const x = u * 6 - .5, i = Math.max(0, Math.min(4, Math.floor(x))), f = Math.max(0, Math.min(1, x - i)), s = (1 - Math.cos(f * Math.PI)) / 2;
    return .88 - (ST[i][4] + (ST[i + 1][4] - ST[i][4]) * s) * .74; };
  const mg = grid($(".mood canvas", jm), (u, v, t, o, L) => {
    const vc = curve(u), mu = (mk + .5) / 6;
    if (star(u, v, o, mu, curve(mu), .13) < 0) { o.c = 0; return 1; }
    const d = Math.abs(v - vc);
    let val = d < o.cv * .8 ? .75 : v > vc ? .07 + .05 * Math.sin(u * 200) : 0;
    if (Math.floor(u * 6) === act) val += .08;
    return val;
  }, { idle: 1, hot: 1, lamp: 70, raw: false, fps: 30, pre() { const d = act - mk; if (Math.abs(d) > .005) { mk += d * (RM ? 1 : .12); mg.dirty = true; } } });
  setAct(5);
}

/* ================= PROJECT PAGE (project.html?p=id) ================= */
const STUDY = [["Overview", "Role · timeline · tools · team"], ["Problem", "What was broken, and for whom?"], ["Research", "Methods, who I talked to, what surprised me"],
  ["Ideation", "Sketches, flows, options I threw away and why"], ["Prototype", "Wireframes to hi-fi"], ["Testing", "What users did vs. what I expected"],
  ["Outcome", "What changed, with evidence"], ["Reflection", "What I'd do differently"]];
function ph(label, ratio = "16/10") { return `<div class="ph" style="aspect-ratio:${ratio}"><canvas class="plate" data-shape="noise" aria-hidden="true"></canvas><span>${esc(label)}</span></div>`; }
/* timeline: a case-study slider. Phase chips jump between phases, Back/Next and the arrow keys move one step,
   the bar shows progress, "Show all" turns it into a plain list, and a screenshot opens full size in a dialog.
   Data comes from assets/<id>.js (window.MP_TIMELINES[id]), images from assets/<id>/. T.tall: portrait phone screenshots. */
function tlHTML(T, id) {
  const n = T.steps.length, pad = i => String(i + 1).padStart(2, "0");
  const starts = T.phases.map((_, p) => T.steps.findIndex(s => s.p === p));
  return `<div class="tls${T.tall ? " tall" : ""}">
    <div class="tls-top">
      <p class="tls-count"><b>01</b> / ${pad(n - 1)}</p>
      <p class="tls-ph">${esc(T.phases[0][0])} · ${esc(T.phases[0][1])}</p>
      <div class="tls-nav"><button class="pill" type="button" data-d="-1">Back</button><button class="pill" type="button" data-d="1">Next</button><button class="pill tls-view" type="button" aria-pressed="false">Show all</button></div>
    </div>
    <div class="tls-ticks" aria-hidden="true">${T.steps.map((s, i) => `<button type="button" tabindex="-1" data-i="${i}" data-t="${esc(s.t)}"${i && s.p !== T.steps[i - 1].p ? ' class="ph0"' : ""}><i></i></button>`).join("")}</div>
    <nav class="tls-phases" aria-label="Jump to a phase">${T.phases.map(([name, dates], p) => `<button type="button" data-p="${p}" data-i="${starts[p]}"><span>${esc(name)}</span><small>${esc(dates)}</small></button>`).join("")}</nav>
    <ol class="tls-track" tabindex="0" aria-label="Timeline steps. Use the left and right arrow keys to move between them.">${T.steps.map((s, i) => `<li class="tls-s${s.img ? "" : " noimg"}${s.wide ? " wide" : ""}" data-p="${s.p}" aria-label="Step ${i + 1} of ${n}">
      <div class="tls-h"><span class="k">${pad(i)} · ${esc(s.when)}</span>${s.tag ? `<span class="chip tls-tag">${esc(s.tag)}</span>` : ""}<h3>${esc(s.t)}</h3></div>
      ${s.img ? `<button class="tls-fig" type="button" data-src="assets/${id}/${s.img}.webp" data-alt="${esc(s.alt)}" aria-label="Open this screenshot full size"><img src="assets/${id}/${s.img}.webp" alt="${esc(s.alt)}" loading="lazy" decoding="async"></button>` : ""}
      <div class="tls-cols">
        <section class="tls-pr"><div class="tls-hd"><p class="k">prompt</p><button class="tls-copy" type="button">Copy</button></div><p>${esc(s.prompt)}</p></section>
        <section class="tls-why"><p class="k">rationale</p><p>${esc(s.why || "")}</p></section>
      </div></li>`).join("")}</ol>
    <dialog class="tls-dlg" aria-label="Screenshot"><button class="pill tls-x" type="button">Close</button><img alt=""></dialog>
  </div>`;
}
function initTL(root, T) {
  const tr = $(".tls-track", root), slides = $$(".tls-s", root), n = slides.length, cnt = $(".tls-count b", root), ph = $(".tls-ph", root),
    ticks = $$(".tls-ticks button", root), nav = $(".tls-phases", root), chips = $$(".tls-phases button", root), btns = $$(".tls-nav [data-d]", root),
    view = $(".tls-view", root), dlg = $(".tls-dlg", root), img = $("img", dlg);
  const pad = i => String(i + 1).padStart(2, "0"), L = () => root.classList.contains("list");
  let cur = 0, lock = 0, justDragged = false;
  // the track is as tall as the step you're on, so a short step leaves no hole under it
  const fit = () => { const h = slides[cur].offsetHeight; tr.style.height = L() ? "" : h ? h + "px" : tr.style.height; };
  const ro = new ResizeObserver(fit); slides.forEach(s => ro.observe(s));
  const render = () => { const p = +slides[cur].dataset.p, [name, dates] = T.phases[p];
    cnt.textContent = pad(cur); ph.textContent = `${name} · ${dates}`;
    ticks.forEach((t, k) => { t.classList.toggle("done", k <= cur); t.toggleAttribute("aria-current", k === cur); });
    slides.forEach((s, k) => { const off = !L() && k !== cur; s.toggleAttribute("inert", off); s.setAttribute("aria-hidden", off); });
    chips.forEach(c => { const on = +c.dataset.p === p; c.toggleAttribute("aria-current", on);
      if (on) nav.scrollTo({ left: c.offsetLeft - nav.offsetLeft - nav.clientWidth / 2 + c.offsetWidth / 2, behavior: RM ? "auto" : "smooth" }); });
    btns.forEach(b => b.disabled = +b.dataset.d < 0 ? cur === 0 : cur === n - 1); fit(); };
  const go = i => { i = Math.max(0, Math.min(n - 1, i)); cur = i; render(); lock = Date.now() + 800;
    const behavior = RM ? "auto" : "smooth";
    if (L()) slides[i].scrollIntoView({ behavior, block: "start" }); else tr.scrollTo({ left: i * tr.clientWidth, behavior }); };
  tr.addEventListener("scroll", () => { if (L() || Date.now() < lock) return;
    const i = Math.round(tr.scrollLeft / tr.clientWidth); if (i !== cur && i >= 0 && i < n) { cur = i; render(); } }, { passive: true });
  addEventListener("resize", () => { if (!L()) tr.scrollLeft = cur * tr.clientWidth; });
  btns.forEach(b => b.onclick = () => go(cur + +b.dataset.d));
  chips.forEach(c => c.onclick = () => go(+c.dataset.i));
  // the ruler: one tick per prompt; hovering previews its title where the phase name sits
  ticks.forEach(t => { t.onclick = () => go(+t.dataset.i); t.onpointerenter = () => ph.textContent = `${pad(+t.dataset.i)} · ${t.dataset.t}`; t.onpointerleave = render; });
  root.addEventListener("keydown", e => { if (e.target.closest("dialog")) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(cur + (e.key === "ArrowRight" ? 1 : -1)); } });
  view.onclick = () => { const on = !L(); root.classList.toggle("list", on); view.setAttribute("aria-pressed", on); view.textContent = on ? "Step by step" : "Show all";
    render(); if (on) slides[cur].scrollIntoView({ block: "start" }); else go(cur); };
  // mouse drag to slide (touch and trackpads already scroll natively)
  let drag = null;
  tr.addEventListener("pointerdown", e => { if (L() || e.pointerType !== "mouse" || e.button) return; drag = { x: e.clientX, l: tr.scrollLeft, moved: false }; });
  addEventListener("pointermove", e => { if (!drag) return; const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) > 4) { drag.moved = true; tr.classList.add("drag"); } if (drag.moved) tr.scrollLeft = drag.l - dx; });
  addEventListener("pointerup", e => { if (!drag) return; const d = drag; drag = null; if (!d.moved) return;
    justDragged = true; setTimeout(() => { justDragged = false; tr.classList.remove("drag"); }, 60);
    const dx = e.clientX - d.x, w = tr.clientWidth; go(Math.round(d.l / w) + (Math.abs(dx) > w * .12 ? (dx < 0 ? 1 : -1) : 0)); });
  tr.addEventListener("dragstart", e => e.preventDefault());
  // a screenshot opens full size, except at the end of a drag
  $$(".tls-fig", root).forEach(f => f.onclick = () => { if (justDragged) return; img.src = f.dataset.src; img.alt = f.dataset.alt; dlg.showModal(); });
  $(".tls-x", dlg).onclick = () => dlg.close();
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  $$(".tls-copy", root).forEach(b => b.onclick = () => { const txt = b.closest(".tls-pr").querySelector("p:not(.k)").textContent;
    navigator.clipboard?.writeText(txt).then(() => { b.textContent = "Copied"; setTimeout(() => b.textContent = "Copy", 1400); }).catch(() => {}); });
  render();
}
/* paged document viewer (work.js doc()): scroll-snap track, Back/Next, arrow keys, live page count */
/* calm reader: one page at a time, pages swap instantly (no sliding), a strip of every page to jump to, full screen on demand.
   Built from data-pages (space-separated image paths) and data-t (title); v._set(pages, title) swaps in another document. */
function initPV(v) {
  const note = $(".pv-note", v)?.outerHTML || "";
  const ch = (v.dataset.ch || "").split("|").filter(Boolean).map(s => { const j = s.indexOf(":"); return [+s.slice(0, j), s.slice(j + 1)]; });
  v._set = (pages, t) => {
    const n = pages.length; let i = 0;
    // the page itself turns pages: left half back, right half forward; Full screen is its own button
    v.innerHTML = `<div class="pv-top"><p class="pv-t">${esc(t)}</p>${n > 1 ? `<span class="pv-n" aria-live="polite"></span>
        <div class="pv-nav"><button class="pill" type="button" data-d="-1" aria-label="Previous page">←</button><button class="pill" type="button" data-d="1" aria-label="Next page">→</button></div>` : ""}
        <button class="pill pv-fs" type="button" aria-label="Open this page full screen">⤢ Full screen</button></div>
      ${n > 1 ? `<div class="pv-prog" aria-hidden="true"><i></i></div>` : ""}
      ${ch.length && n > 1 ? `<div class="pv-ch" aria-label="Sections">${ch.map(([k, l]) => `<button class="chip" type="button" data-k="${k}">${esc(l)}</button>`).join("")}</div>` : ""}
      <div class="pv-stage${n > 1 ? "" : " solo"}"><img alt="">${n > 1 ? `<button class="pv-z pv-zl" type="button" data-d="-1" aria-label="Previous page"><span>←</span></button><button class="pv-z pv-zr" type="button" data-d="1" aria-label="Next page"><span>→</span></button>` : `<button class="pv-z pv-zf" type="button" aria-label="Open this page full screen"></button>`}</div>
      ${n > 1 ? `<div class="pv-th" aria-label="All pages">${pages.map((s, k) => `<button type="button" data-k="${k}" aria-label="Page ${k + 1}"><img src="${s}" alt="" loading="lazy" decoding="async"><span>${k + 1}</span></button>`).join("")}</div>` : ""}
      <div hidden>${pages.map((s, k) => `<button class="lb-go" type="button" data-src="${s}" hidden><img alt="${esc(t)}, page ${k + 1}"></button>`).join("")}</div>${note}`;
    const img = $(".pv-stage img", v), cnt = $(".pv-n", v), bt = $$(".pv-nav button, .pv-z[data-d]", v), th = $$(".pv-th button", v), lb = $$(".lb-go", v), cb = $$(".pv-ch button", v), prog = $(".pv-prog i", v);
    const go = k => { i = Math.max(0, Math.min(n - 1, k)); img.src = pages[i]; img.alt = `${t}, page ${i + 1}`;
      if (n > 1) { cnt.textContent = `Page ${i + 1} of ${n}`; bt.forEach(b => b.disabled = +b.dataset.d < 0 ? !i : i === n - 1);
        prog.style.width = `${(i + 1) / n * 100}%`;
        let cur = -1; ch.forEach(([k], j) => { if (k <= i) cur = j; }); cb.forEach((b, j) => b.toggleAttribute("aria-current", j === cur));
        th.forEach((b, j) => b.toggleAttribute("aria-current", j === i)); const c = th[i], s = c.parentElement;   // keep the current thumb in view, without moving the page
        if (c.offsetLeft < s.scrollLeft || c.offsetLeft + c.offsetWidth > s.scrollLeft + s.clientWidth) s.scrollLeft = c.offsetLeft - s.clientWidth / 2 + c.offsetWidth / 2;
        if (pages[i + 1]) new Image().src = pages[i + 1]; } };
    bt.forEach(b => b.onclick = () => go(i + +b.dataset.d));
    th.concat(cb).forEach(b => b.onclick = () => go(+b.dataset.k));
    $(".pv-fs", v).onclick = () => lb[i].click(); const zf = $(".pv-zf", v); if (zf) zf.onclick = () => lb[i].click();
    v.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d && n > 1 && !e.target.closest(".lb")) { e.preventDefault(); go(i + d); } };
    lightbox(); go(0);
  };
  v._set(v.dataset.pages.split(" "), v.dataset.t || "");
}
/* one shared full-size viewer for every .lb-go button; Back/Next and arrow keys step through the same document or grid */
function lightbox() {
  let dlg = $(".lb"); if (!dlg) { document.body.insertAdjacentHTML("beforeend", `<dialog class="lb" aria-label="Full size view"><div class="lb-bar"><span class="lb-n"></span><button class="pill" type="button" data-d="-1">Back</button><button class="pill" type="button" data-d="1">Next</button><button class="pill lb-x" type="button">Close</button></div><img alt=""></dialog>`); dlg = $(".lb"); }
  const img = $("img", dlg), num = $(".lb-n", dlg); let set = [], i = 0;
  const show = k => { i = (k + set.length) % set.length; const b = set[i]; img.src = b.dataset.src; img.alt = $("img", b)?.alt || ""; num.textContent = `${i + 1} / ${set.length}`; };
  $$(".lb-go").forEach(b => b.onclick = () => { set = $$(".lb-go", b.closest(".pv,.pg") || b.parentElement); show(set.indexOf(b)); dlg.showModal(); });
  $$("[data-d]", dlg).forEach(b => b.onclick = () => show(i + +b.dataset.d));
  $(".lb-x", dlg).onclick = () => dlg.close();
  dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
  dlg.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) show(i + d); };
}
function partHTML(name, kind, id) {
  const P = s => `<p class="ph-t">${esc(s)}</p>`;
  const TL = (window.MP_TIMELINES || {})[id];
  if (kind === "timeline" && TL) return tlHTML(TL, id);
  switch (kind) {
    case "study": return `<div class="meta">${["Role", "Timeline", "Tools", "Team"].map(k => `<div><span class="k">${k}</span><span class="ph-t">tbd</span></div>`).join("")}</div>
      ${STUDY.slice(1).map(([h, q]) => `<div class="step"><h4><span class="mk"></span>${h}</h4>${P(q)}${h === "Prototype" || h === "Research" ? ph(h + " image placeholder") : ""}</div>`).join("")}`;
    case "doc": return `${P("Placeholder — summary of the " + name.toLowerCase())}<div class="doc">${Array.from({ length: 7 }, (_, i) => `<i style="width:${60 + H(i + name.length) * 38}%"></i>`).join("")}</div>
      <a class="chip" href="#" aria-disabled="true">Open PDF (placeholder)</a>`;
    case "slides": return `<div class="slides" data-n="5"><div class="sl-v">${ph("Slide 1 of 5 — placeholder", "16/9")}</div>
      <div class="sl-c"><button class="chip" data-d="-1" aria-label="Previous slide">←</button><span class="k">1 / 5</span><button class="chip" data-d="1" aria-label="Next slide">→</button></div></div>`;
    case "skills": return `${P("Skills list — placeholder")}<ul class="skills">${["Skill", "Skill", "Skill", "Skill", "Skill", "Skill"].map((s, i) => `<li class="chip">${s} ${i + 1}</li>`).join("")}</ul>`;
    case "timeline": return `<ol class="tl">${["v0.1", "v0.2", "v0.3", "v1.0"].map(v => `<li><span class="k">${v} · date</span><h4>Change — placeholder</h4>${P("What changed, why, and whether AI was involved")}</li>`).join("")}</ol>`;
    case "html": return ((window.MP_CONTENT || {})[id] || {})[name] || P("Placeholder — content coming soon");
    default: return `${P("Placeholder — a sentence or two of context")}<div class="gal">${[1, 2, 3].map(i => ph("Image " + i + " — placeholder", i === 1 ? "4/5" : "1/1")).join("")}</div>`;
  }
}
/* the intro of an item: its hook and cover. Real text wins over the placeholder. */
function heroBits(HERO) {
  const hook = HERO.hook ? `<p class="lede">${esc(HERO.hook)}</p>` : `<p class="ph-t">Placeholder — one-sentence hook: what this is and why it matters.</p>`;
  return hook;
}
/* the body of an item (contents, parts, timeline) under a given header; used by project pages and the AI page */
const itemHref = it => it.cat === "ai" ? `${CATS.ai.href}#${it.id}` : `project.html?p=${it.id}`;
/* pre: prefix for the part ids, for a second item on the same page */
function bodyHTML(it, pre = "") {
  const pid = n => slug(n).startsWith(pre) ? slug(n) : pre + slug(n);
  const C = CATS[it.cat], parts = it.parts || [[it.t, it.kind || "gallery"]];
  const one = parts.length === 1;
  const same = ITEMS.filter(i => i.cat === it.cat), nx = same[(same.indexOf(it) + 1) % same.length];
  return `<div class="wrap p-body${one ? " solo" : ""}">
    ${one ? "" : `<aside class="toc" aria-label="On this page"><p class="k">on this page</p><ol>${parts.map(([n]) => `<li><a href="#${pid(n)}">${esc(n)}</a></li>`).join("")}</ol><div class="bar"><i></i></div></aside>`}
    <div>${parts.map(([n, k], i) => `<section class="part" id="${pid(n)}">${one ? "" : `<p class="k">${String(i + 1).padStart(2, "0")}</p>`}<h2>${esc(n)}</h2>${partHTML(n, k, it.id)}</section>`).join("")}
      <p class="endmark"><span class="mk"></span></p>
      ${nx !== it ? `<a class="next tact" href="${itemHref(nx)}"><span class="k">next in ${esc(C.title)}</span><span class="nt">${esc(nx.t)} <i>→</i></span></a>` : ""}</div>
  </div>`;
}
function mountItem(it, head) { $("main").innerHTML = head + bodyHTML(it); plates(); tact(); wireItem(it, $("main")); }
function wireItem(it, root) {
  $$(".tls", root).forEach(r => initTL(r, (window.MP_TIMELINES || {})[it.id]));
  $$(".pv", root).forEach(initPV); lightbox();
  $$(".slides", root).forEach(s => { let i = 0; const n = +s.dataset.n, lab = $(".sl-c .k", s), sp = $(".ph span", s);
    $$("button", s).forEach(b => b.onclick = () => { i = (i + +b.dataset.d + n) % n; lab.textContent = `${i + 1} / ${n}`; sp.textContent = `Slide ${i + 1} of ${n} — placeholder`; }); });
  const links = $$(".toc a", root), bar = $(".toc .bar i", root);
  if (!bar) return;
  const spy = () => { const y = innerHeight * .35; let cur = 0; $$(".part", root).forEach((p, k) => { if (p.getBoundingClientRect().top < y) cur = k; });
    links.forEach((a, k) => a.toggleAttribute("aria-current", k === cur));
    const b = $(".p-body", root).getBoundingClientRect(); bar.style.transform = `scaleY(${Math.max(0, Math.min(1, (y - b.top) / b.height))})`; };
  addEventListener("scroll", spy, { passive: true }); spy();
}
function project() {
  const id = new URLSearchParams(location.search).get("p"), it = ITEMS.find(i => i.id === id) || ITEMS[0], C = CATS[it.cat];
  if (it.cat === "ai") return location.replace(itemHref(it));   // AI projects live in tabs on the AI page
  chrome(it.cat); document.title = it.t + " — Miranda Priatel";
  mountItem(it, `<section class="p-hero wrap"><p class="eyebrow"><a href="${home()}">home</a> / <a href="${C.href}${C.tabs.length > 1 ? "#" + slug(it.tab) : ""}">${esc(C.short.toLowerCase())}</a> / ${esc(it.id)}</p>
    <h1 class="cat-h">${esc(it.t)}</h1>${it.sub ? `<p class="lede">${esc(it.sub)}</p>` : ""}
    ${heroBits((window.MP_TIMELINES || {})[it.id] || (window.MP_HERO || {})[it.id] || {})}</section>`);
}
/* the AI page: one tab per project, each sitting right on the page. The tabs are the projects page's cards, which shrink to a row once one is open. Called from category() after chrome(). */
function aiInline() {
  const its = ITEMS.filter(i => i.cat === "ai"), TL = window.MP_TIMELINES || {}, main = $("main");
  document.title = CATS.ai.title + " — Miranda Priatel";
  const stats = ({ phases: P, steps }) => `<dl class="ai-stats"><div><dt>prompts</dt><dd>${steps.length}</dd></div><div><dt>phases</dt><dd>${P.length}</dd></div>
    <div><dt>built</dt><dd>${esc(P[0][1].split(" to ")[0])} to ${esc(P[P.length - 1][1].split(" to ").pop())}</dd></div></dl>`;
  main.classList.add("ai");   // ocean.css: the page's spacing scale
  main.innerHTML = `<section class="cat-hero ai-hero"><canvas aria-hidden="true"></canvas><div class="wrap"><p class="eyebrow"><a href="${home()}">home</a> / ai</p>
    <h1 class="cat-h">${esc(CATS.ai.title)}</h1>
    <div id="ai-why"><p class="lede">${esc(CATS.ai.lede)}</p>
      <p class="lede">Below are two projects and all ${its.reduce((n, it) => n + TL[it.id].steps.length, 0)} prompts behind them, each one shown with the reason I wrote it. DieFoundry is a dice-forging roguelike I took from a rules chat to a game you can play in about a week. Campus Cup is a fantasy soccer league for my friends, with a draft, live matchdays and playoffs.</p></div>
    <p class="lede" id="ai-ask"></p>
    <div class="ai-nav"><button class="card tact ai-home" type="button"><span class="b"><span class="k">Back to the start</span><span class="ct">AI Usage home</span></span></button>
    <div class="tabs" role="tablist" aria-label="AI projects" aria-describedby="ai-ask">${its.map(it => `<button class="card tact" role="tab" id="t-${it.id}" aria-controls="i-${it.id} p-${it.id}"><span class="pl"><img class="pl-img" src="assets/${it.id}/${it.img}.webp" alt="" decoding="async" style="object-position:${it.pos}"><canvas class="plate" data-shape="${CATS.projects.shape}" data-seed="${seedOf(it.id)}" aria-hidden="true"></canvas></span>
      <span class="b"><span class="k">${esc(it.kind)} · ${TL[it.id].steps.length} prompts</span><span class="ct">${esc(it.t)}</span><span class="p">${esc(it.summary)}</span><span class="go">Open <i>→</i></span></span></button>`).join("")}</div></div>
    ${its.map(it => `<div id="i-${it.id}"><h2 class="sub-h">${esc(it.t)}</h2>${heroBits(TL[it.id])}${stats(TL[it.id])}${TL[it.id].play ? `<a class="btn solid ai-play" href="${TL[it.id].play}">Play ${esc(it.t)}</a>` : ""}</div>`).join("")}</div></section>
    ${its.map((it, i) => `<div class="ai-p" role="tabpanel" id="p-${it.id}" aria-labelledby="t-${it.id}">${bodyHTML(it, i ? "" : it.id + "-")}</div>`).join("")}`;
  plates(); tact(); its.forEach(it => wireItem(it, $("#p-" + it.id)));
  $$(".tabs canvas.plate", main).forEach(c => wakeCard(c._g, c._g.fn));   // the same caustic wake as the projects page cards
  const bt = $$("[role=tab]", main), why = $("#ai-why"), ask = $("#ai-ask"), tabs = $(".ai-nav", main);
  let cur;   // the open project; -1 is none, which is how the page starts
  const show = (i, glide) => { if (i === cur) return; cur = i;
    const y = tabs.getBoundingClientRect().top; why.hidden = i >= 0; main.classList.toggle("pick", i < 0);
    ask.hidden = i < 0; ask.textContent = i < 0 ? "" : `Select ${its[i].t} again to close it.`;
    its.forEach((it, k) => { const on = k === i; bt[k].setAttribute("aria-selected", on); bt[k].tabIndex = on || i < 0 && !k ? 0 : -1;
      ["#i-", "#p-"].forEach(p => { const e = $(p + it.id); e.hidden = !on;
        if (on && glide && !RM) e.animate([{ opacity: 0, transform: "translateY(8px)" }, {}], { duration: 240, easing: "cubic-bezier(.23,1,.32,1)" }); }); });
    // the paragraph comes and goes, so the buttons slide to their new place instead of jumping
    const dy = y - tabs.getBoundingClientRect().top;
    if (glide && dy && !RM) [ask, tabs].forEach(e => e.animate([{ transform: `translateY(${dy}px)` }, {}], { duration: 240, easing: "cubic-bezier(.23,1,.32,1)" }));
    // hiding an iframe doesn't stop its music: swap in a fresh one, which waits (loading="lazy") until it's seen
    $$(".ai-p[hidden] iframe").forEach(f => f.replaceWith(f.cloneNode())); window.MP_STOP_AUDIO?.();
    dispatchEvent(new Event("resize")); dispatchEvent(new Event("scroll")); };   // hidden sliders and contents lists lose their place: these handlers put it back
  // the first choice is a step Back can undo; switching between projects isn't
  const pick = (i, glide) => { const first = cur < 0; show(i, glide); history[first ? "pushState" : "replaceState"](null, "", "#" + its[i].id); };
  const close = () => { show(-1, true); history.replaceState(null, "", location.pathname + location.search); };
  $(".ai-home", main).onclick = () => { const was = cur; close(); bt[was].focus(); };   // it hides itself, so focus goes to the project that was open
  bt.forEach((b, i) => { b.onclick = () => i === cur ? close() : pick(i, true);
    b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = (i + d + bt.length) % bt.length; pick(n); bt[n].focus(); } }; });
  // no hash: nothing open. #diefoundry and #campus-cup open a tab; a link to any part opens the tab that holds it, then goes there
  const route = () => { const id = decodeURIComponent(location.hash.slice(1)), el = id ? document.getElementById(id) : null;
    const i = its.findIndex(it => it.id === id || el?.closest("#p-" + it.id)); if (i >= 0 || !id || cur === undefined) show(i);   // other links, like #contact, leave the open project alone
    if (i >= 0) el ? el.scrollIntoView() : scrollTo(0, 0); };
  addEventListener("hashchange", route); route();
  wake($(".ai-hero .cat-h"));
  heroFx($(".ai-hero"), "ai");   // the whole hero is the cursor's playground, not just the canvas under the text
}

window.MP = { wake, dirGl, bubbles, kelp, rays, wakeCard, SEA, journey, STAGES, swarm, palette, record, RM, $, $$, esc, H, vn, sm, ease, segD, CATS, ORDER, ITEMS, countOf, grid, SH, star, starLine, textMask, intro, tact, chrome, doors, plates, category, project, kick };
})();
