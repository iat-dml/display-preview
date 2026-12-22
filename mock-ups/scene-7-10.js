const $ = (q) => document.querySelector(q), all = (q) => document.querySelectorAll(q), clamp = (t) => Math.min(1, Math.max(0, t));
const LAST = 4;
const ease = (a, b, k) => { const t = clamp((k - a) / (b - a)); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
function fit() { const k = Math.min(innerWidth / 1200, innerHeight / 675); $("#stage").style.transform = `scale(${k}) translate(-50%, -50%)`; } fit(); addEventListener("resize", fit);
const M = makeMonitoring($("#land"), 1200, 675), { FOOT: O, COMPARE, FARM, WIDE, HOME, SENSORS, SENSOR, TABLET_AT, GAP, FLOOR } = M;
const TEAL = "#356259";
const NS = "http://www.w3.org/2000/svg", el = (tag, attrs = {}, to = $("#over")) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); to.append(e); return e; };
const show1 = (e, k) => { e.style.opacity = k; e.style.display = k > 0.002 ? "" : "none"; return k > 0.002; };
const pts = (P) => P.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join("L");
const lerpView = (a, b, k) => ({ px: Math.exp(mix(Math.log(a.px), Math.log(b.px), k)), x: mix(a.x, b.x, k), y: mix(a.y, b.y, k) });
const S = Math.SQRT1_2, at = (u, v, y) => M.screen(S * (u + v), y, S * (v - u)), U = (n) => (n - HOME) * GAP, HALF = 8 * Math.SQRT2;
const NAMES = ["Rheingau", "Hessian Low Mountain Range", "North Hessian Loess Plain", "Havelland", "East Brandenburg"];
const signI = posterSign({ letter: "i", title: "Social-ecological monitoring", line: "making change visible across scales and actors", people: [["Name to follow", null], ["Name to follow", null]], picture: "poster-i.png" }); $("#sign-i").append(signI);
const signA = posterSign({ letter: "a", title: "Data and Modelling<br>Infrastructure for Living Labs", line: "making the data of all our projects usable for wider learning", people: [["Benjamin Black", null]], picture: "explorer-landscape.png" }); $("#sign-a").append(signA);
const END9 = el("g"), BLOCK = { x0: -7.96, x1: 7.96, z0: -7.96, z1: 7.96 };
function outline(n, b, k = 1, seg = 8, lift = 0.06) {
  const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, s = mix(0.3, 1, k), x0 = cx + (b.x0 - cx) * s, x1 = cx + (b.x1 - cx) * s, z0 = cz + (b.z0 - cz) * s, z1 = cz + (b.z1 - cz) * s, P = [];
  const run = (ax, az, bx, bz) => { for (let i = 0; i < seg; i++) { const x = mix(ax, bx, i / seg), z = mix(az, bz, i / seg); P.push(M.screen(x, M.ground(x, z, n) + lift, z, n)); } };
  run(x0, z0, x1, z0); run(x1, z0, x1, z1); run(x1, z1, x0, z1); run(x0, z1, x0, z0); return "M" + pts(P) + "Z";
}
const square = ([x, z], r) => ({ x0: Math.max(-7.8, x - r), x1: Math.min(7.8, x + r), z0: Math.max(-7.8, z - r), z1: Math.min(7.8, z + r) });
const basis = (Y) => { const o = M.screen(0, Y, 0), a = M.screen(1, Y, 0), c = M.screen(0, Y, 1); return `matrix(${a[0] - o[0]} ${a[1] - o[1]} ${c[0] - o[0]} ${c[1] - o[1]} ${o[0]} ${o[1]})`; };
const TRIAL = el("g", {}, END9); TRIAL.innerHTML = `<rect x="${O.x0}" y="${O.z0}" width="${O.x1 - O.x0}" height="${O.z1 - O.z0}" fill="none" stroke="${TEAL}" stroke-width=".24"/>`;
const RING = { x: 600, y: 188, r: 44 }, DOMAINS = ["#8fc5c5", "#bac662", "#5c6969", "#aac492", "#52b87e"];
const arc = (a0, a1) => { const p = (a) => [RING.x + RING.r * Math.cos((a * Math.PI) / 180), RING.y + RING.r * Math.sin((a * Math.PI) / 180)], [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0.toFixed(1)} ${y0.toFixed(1)}A${RING.r} ${RING.r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };
DOMAINS.forEach((c, i) => el("path", { class: "ring", stroke: c, d: arc(-126 + i * 72 + 1.5, -126 + (i + 1) * 72 - 1.5) }, END9));
const foot = (cls) => el("path", { class: "foot " + cls }, END9), feedLine = () => ({ path: el("path", { class: "feed" }, END9), dot: el("circle", { class: "feed-dot", r: 2.6 }, END9) });
const FT = { compare: foot("field"), farm: foot("farm"), region: foot("region") };
const ANCHOR = [{ at: SENSORS[1], up: 1.35 * SENSOR }, { at: [TABLET_AT[0], TABLET_AT[1]], up: 1.5 }, { at: [-7.9, -7.9], up: 0.1 }], FEEDS = ANCHOR.map(feedLine);
const OTHERS = M.others.map((o, n) => o && { n, at: o.at, plot: foot("plot"), farm: foot("farm"), region: foot("region"), ...feedLine() });
const LABS = NAMES.map((name) => { const t = el("text", { class: "lab" }, END9); t.textContent = name; return t; });
function feed(f, [sx, sy]) { const a = Math.atan2(sy - RING.y, sx - RING.x), ex = RING.x + (RING.r + 10) * Math.cos(a), ey = RING.y + (RING.r + 10) * Math.sin(a);
  f.path.setAttribute("d", `M${sx.toFixed(1)} ${sy.toFixed(1)}Q${sx.toFixed(1)} ${ey.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`); f.dot.setAttribute("cx", sx.toFixed(1)); f.dot.setAttribute("cy", sy.toFixed(1)); }
function drawEnd9(k) {
  if (!show1(END9, Math.min(k, 0.995))) return;
  TRIAL.setAttribute("transform", basis(0.08));
  FT.compare.setAttribute("d", outline(HOME, COMPARE)); FT.farm.setAttribute("d", outline(HOME, FARM, 1, 12)); FT.region.setAttribute("d", outline(HOME, BLOCK, 1, 20));
  FEEDS.forEach((f, i) => { const { at: [x, z], up } = ANCHOR[i]; feed(f, M.screen(x, M.ground(x, z) + up, z)); });
  OTHERS.forEach((q) => { if (!q) return; q.plot.setAttribute("d", outline(q.n, square(q.at, 1.7))); q.farm.setAttribute("d", outline(q.n, square(q.at, 4.6), 1, 10)); q.region.setAttribute("d", outline(q.n, BLOCK, 1, 20));
    feed(q, M.screen(q.at[0], M.ground(q.at[0], q.at[1], q.n) + 0.3, q.at[1], q.n)); });
  LABS.forEach((t, n) => { const [x, y] = M.screen(7.6, -2.6, 7.6, n); t.setAttribute("x", x.toFixed(1)); t.setAttribute("y", (y + 21).toFixed(1)); });
}
const PICTURES = {
  map: { w: 88, h: 60, svg: '<g stroke="#fff" stroke-width="1"><path d="M-38 -6L-26 -22L-10 -20L-12 -3Z" fill="#c9dbb5"/><path d="M-10 -20L8 -24L16 -8L-12 -3Z" fill="#8fb07a"/><path d="M-38 -6L-12 -3L-16 14L-32 18Z" fill="#5f8f6a"/><path d="M-12 -3L16 -8L14 12L-16 14Z" fill="#b8cf9c"/><path d="M-32 18L-16 14L14 12L6 24L-24 25Z" fill="#dfe9d4"/></g>' +
    '<path d="M-38 -6L-26 -22L-10 -20L8 -24L16 -8L14 12L6 24L-24 25L-32 18Z" fill="none" stroke="#465555" stroke-width="1.1"/>' + ["#dfe9d4", "#b8cf9c", "#8fb07a", "#5f8f6a"].map((c, i) => `<rect x="24" y="${-17 + i * 9}" width="6" height="6" fill="${c}"/><path d="M33 ${-14 + i * 9}H39" stroke="#9aa5a1" stroke-width="1.4"/>`).join("") },
  curve: { w: 94, h: 56, svg: '<path class="axis" d="M-38 20H40M-38 20V-22"/><path d="M-36 6L-24 0L-12 2L0 -8L12 -6L24 -14L38 -18V-8L24 -4L12 4L0 2L-12 10L-24 8L-36 14Z" fill="#80BDBD" fill-opacity=".35"/>' +
    '<path class="trace" d="M-36 10L-24 4L-12 6L0 -3L12 -1L24 -9L38 -13"/><path class="trace b" d="M-36 15L-24 14L-12 12L0 11L12 9L24 8L38 5"/>' },
  sample: { w: 80, h: 58, svg: '<path class="axis" d="M-32 21H34"/>' + [18, 30, 24, 38, 14, 28].map((h, i) => `<rect x="${-28 + i * 10}" y="${21 - h}" width="7" height="${h}" fill="${i === 3 ? "#356259" : "#B1BE4D"}"/>`).join("") },
  interview: { w: 92, h: 52, svg: '<text x="-40" y="12" font-size="40" fill="#356259" font-family="Georgia, serif">\u201C</text><path d="M-14 -12H36M-14 -3H32M-14 6H36M-14 15H18" stroke="#9ab3ad" stroke-width="2.4" stroke-linecap="round"/>' },
  survey: { w: 72, h: 62, svg: [[0, 42, "#356259"], [42, 28, "#80BDBD"], [70, 18, "#B1BE4D"], [88, 12, "#aac492"]].map(([a, l, c]) => `<circle cx="-12" cy="0" r="18" fill="none" stroke="${c}" stroke-width="10" pathLength="100" stroke-dasharray="${l - 0.8} ${100.8 - l}" stroke-dashoffset="${-a}" transform="rotate(-90 -12 0)"/>`).join("") +
    [0, 1, 2].map((i) => `<path d="M14 ${-10 + i * 10}H28" stroke="#9aa5a1" stroke-width="2" stroke-linecap="round"/>`).join("") },
};
function picture(kind, to) { const p = PICTURES[kind], g = el("g", { class: "pic" }, to); g.innerHTML = `<rect class="card" x="${-p.w / 2}" y="${-p.h / 2}" width="${p.w}" height="${p.h}" rx="4"/>` + p.svg; return g; }
const AGRO = { x0: -0.6, x1: 3.6, z0: -3.6, z1: 7.8 };
const ELSEWHERE = [
  { n: HOME + 1, h: (x, z) => 0.25 * Math.sin(x * 0.32 + 1) + 0.2 * Math.cos(z * 0.4) },
  { n: HOME + 2, h: (x, z) => 0.9 + 0.75 * Math.sin((x - z) * 0.19 + 0.4) + 0.2 * Math.cos(z * 0.6) },
];
const ROWS = [-2.3, 2.3].flatMap((x) => Array.from({ length: 10 }, (_, i) => [x + 0.08 * Math.sin(i * 3), -6.5 + i * 1.45]));
function makeTrees(to, spots) { const T = el("g", { class: "trees" }, to); return { T, list: spots.slice().sort((a, b) => a[0] + a[1] - (b[0] + b[1])).map(([x, z]) => ({ x, z, stem: el("line", { class: "stem" }, T), crown: el("circle", {}, T) })) }; }
function drawTrees(t, P, h, kt, px) {
  const r = 0.55 * px, N = t.list.length;
  t.list.forEach((q, i) => { const y = h(q.x, q.z), kk = clamp(kt * N - i), on = kk > 0.01; q.stem.style.display = q.crown.style.display = on ? "" : "none"; if (!on) return;
    const [ax, ay] = P(q.x, y, q.z), [bx, by] = P(q.x, y + 0.8 * kk, q.z), [cx, cy] = P(q.x, y + 0.8 + 0.6 * kk, q.z);
    q.stem.setAttribute("x1", ax.toFixed(1)); q.stem.setAttribute("y1", ay.toFixed(1)); q.stem.setAttribute("x2", bx.toFixed(1)); q.stem.setAttribute("y2", by.toFixed(1));
    q.crown.setAttribute("cx", cx.toFixed(1)); q.crown.setAttribute("cy", cy.toFixed(1)); q.crown.setAttribute("r", (r * kk).toFixed(2)); });
}
function wire(p, to) {
  const g = el("g", { class: "wire" }, to), lit = el("path", { class: "lit" }, g), grid = el("path", { class: "grid" }, g), soil = el("path", { class: "soil" }, g), edge = el("path", { class: "edge" }, g);
  return { ...p, g, lit, grid, soil, edge, ...makeTrees(to, ROWS) };
}
function drawWire(w, k, kt, px) {
  const { n, h } = w, P = (x, y, z) => M.screen(x, y, z, n), line = (f, m = 16) => "M" + pts(Array.from({ length: m + 1 }, (_, i) => f(-8 + (16 * i) / m)));
  if (show1(w.g, k)) {
    w.edge.setAttribute("d", [line((x) => P(x, h(x, -8), -8)), line((x) => P(x, h(x, 8), 8)), line((z) => P(-8, h(-8, z), z)), line((z) => P(8, h(8, z), z)),
      ...[[-8, 8], [8, 8], [8, -8]].map(([x, z]) => "M" + pts([P(x, h(x, z), z), P(x, FLOOR, z)])), "M" + pts([P(-8, FLOOR, 8), P(8, FLOOR, 8), P(8, FLOOR, -8)])].join(""));
    const G = []; for (let c = -6; c <= 6; c += 2) { G.push(line((x) => P(x, h(x, c) + 0.02, c))); G.push(line((z) => P(c, h(c, z) + 0.02, z))); } w.grid.setAttribute("d", G.join(""));
    w.soil.setAttribute("d", [line((x) => P(x, h(x, 8) - 0.7, 8)), line((z) => P(8, h(8, z) - 0.7, z)), line((x) => P(x, FLOOR + 1, 8), 2), line((z) => P(8, FLOOR + 1, z), 2)].join(""));
    w.lit.setAttribute("d", [line((x) => P(x, h(x, -8), -8)), line((z) => P(8, h(8, z), z)).replace("M", "L"), line((x) => P(-x, h(-x, 8), 8)).replace("M", "L"), line((z) => P(-8, h(-8, -z), -z)).replace("M", "L")].join("") + "Z");
    w.grid.style.opacity = w.soil.style.opacity = ease(0.4, 1, k);
  }
  drawTrees(w, P, h, kt, px);
}
const verdict = (w, i, on) => { w.T.classList.toggle("settled", on && i === 0); w.g.classList.toggle("settled", on && i === 0); w.T.classList.toggle("faint", on && i === 1); };
let step = 0, last = null; const since = [0, 0, 0, 0, 0];
function show(n, instant = false) {
  const was = step; step = Math.max(0, Math.min(LAST, n));
  if (instant || step < was) for (let k = 1; k <= LAST; k++) since[k] = k <= step ? 99 : 0;
  else if (step > was) { for (let k = 1; k < step; k++) since[k] = 99; since[step] = 0; }
  if (instant) { document.body.classList.add("instant"); setTimeout(() => document.body.classList.remove("instant"), 60); }
  all("[data-from]").forEach((e) => e.classList.toggle("show", step >= e.dataset.from && step <= e.dataset.to));
}
function run(draw) {
  function frame(now) {
    const dt = last === null ? 0 : Math.max(0, Math.min(0.1, (now - last) / 1000)); last = now;
    for (let k = 1; k <= step; k++) since[k] = Math.min(99, since[k] + dt);
    draw(since[1], since[2], since[3], dt, since[4]); requestAnimationFrame(frame);
  }
  $("#wait").remove(); show(Number(location.hash.slice(1)) || 0, true); requestAnimationFrame(frame);
  addEventListener("keydown", (e) => { if (["ArrowRight", " ", "PageDown"].includes(e.key)) { e.preventDefault(); show(step + 1); } if (["ArrowLeft", "PageUp"].includes(e.key)) show(step - 1); });
  $("#stage").addEventListener("click", () => show(step + 1));
}
const V1 = { px: 8.4, x: WIDE.x, y: 478 }, Z3 = { px: 19, x: 600 - U(2) * 19, y: 392 }, V4 = { px: 6, x: 749, y: 388 };
const ONE = { fade: [0, 0.6], go: [0, 0.6], view: [0.2, 1.2], plate: [0.3, 0.9], first: 1.0, col: 0.12, kind: 0.45, rise: 0.9, morph: 0.3, file: 0.6, archive: [2.4, 2.9] };
const TWO = { close: [0, 0.6], cat: [0, 0.7], hit: [0.8, 1.1], lit: 0.9, every: 0.1, pics: 1.8, apart: 0.2, down: 0.9, sign: 3.8 };
const THREE = { pics: [0, 0.5], feed: 0.2, gap: 0.12, flight: 1.0, hide: [1.2, 1.7], zoom: [1.2, 2.8], mark: [2.6, 3.0], reach: [3.2, 4.4], veil: [1.6, 2.8], name: [2.4, 3.0], trees: 4.4, row: 0.35, grow: 0.9, settle: 6.0 };
const FOUR = { view: [0, 1.8], back: [1.2, 1.8], wire: [1.8, 2.8], apart: 0.3, fly: 2.6, gap: 0.15, flight: 1.0, trees: [4.2, 5.8], settle: 6.1 };
const GLYPH = {
  map: '<path d="M-12 -8L-4 -11L4 -8L12 -11V8L4 11L-4 8L-12 11Z" fill="#dfeadf"/><path class="ink" d="M-12 -8L-4 -11L4 -8L12 -11V8L4 11L-4 8L-12 11ZM-4 -11V8M4 -8V11"/><path d="M1 -7a3.2 3.2 0 0 1 3.2 3.2c0 2.6 -3.2 6 -3.2 6s-3.2 -3.4 -3.2 -6A3.2 3.2 0 0 1 1 -7Z" fill="#356259"/>',
  table: '<rect x="-12" y="-10" width="24" height="20" rx="1.5" fill="#fff"/><rect x="-12" y="-10" width="24" height="6" fill="#80BDBD"/><path class="ink" d="M-12 -4H12M-12 2H12M-4 -10V10M4 -10V10"/><rect class="ink" x="-12" y="-10" width="24" height="20" rx="1.5"/>',
  interview: '<rect x="-4.5" y="-13" width="9" height="15" rx="4.5" fill="#dfeadf"/><rect class="ink" x="-4.5" y="-13" width="9" height="15" rx="4.5"/><path class="ink" d="M-8.5 -2a8.5 8.5 0 0 0 17 0M0 6.5V11M-5 11H5"/>',
  sample: '<path d="M-6 -1V7a3.5 3.5 0 0 0 7 0V-1Z" fill="#B1BE4D"/><path class="ink" d="M-6 -11V7a3.5 3.5 0 0 0 7 0V-11M-8.5 -11H3.5"/><path d="M5 3V8a2.5 2.5 0 0 0 5 0V3Z" fill="#80BDBD"/><path class="ink" d="M5 -6V8a2.5 2.5 0 0 0 5 0V-6M3.5 -6H11.5"/>',
  photo: '<rect x="-12" y="-9" width="24" height="18" rx="1.5" fill="#e6efe9"/><path d="M-12 9L-4 0L2 5L6 1L12 7V9Z" fill="#8fae7d"/><circle cx="6" cy="-4" r="2.4" fill="#dcbd5c"/><rect class="ink" x="-12" y="-9" width="24" height="18" rx="1.5"/>',
  curve: '<path class="ink" d="M-11 10H12M-11 10V-11"/><path d="M-9 5L-4 1L0 3L4 -4L8 -2L11 -8" fill="none" stroke="#356259" stroke-width="1.8" stroke-linejoin="round"/><circle cx="11" cy="-8" r="2" fill="#356259"/>',
  survey: '<rect x="-9" y="-11" width="18" height="23" rx="2" fill="#fff"/><rect class="ink" x="-9" y="-11" width="18" height="23" rx="2"/><rect x="-4" y="-13" width="8" height="4" rx="1" fill="#356259"/>' +
    [-5, 1, 7].map((y, i) => `<rect class="ink" x="-6" y="${y - 2}" width="4" height="4"/>${i < 2 ? `<path d="M-5.4 ${y}l1 1.2 2 -2.6" fill="none" stroke="#356259" stroke-width="1.3"/>` : ""}<path class="ink" d="M0 ${y}H6"/>`).join(""),
};
const KINDS = [["photo", "map", "table"], ["survey", "curve", "photo"], ["table", "sample", "map"], ["curve", "interview", "photo"], ["map", "survey", "curve"]];
const TURN = [-14, 8, -4, 12, -9, 5, 15, -11, 3, -6, 10, -13, 7, -2, 11], SIZE = [1.15, 0.9, 1.2, 1, 1.3, 0.85, 1.1, 1.25, 0.95, 1.2, 0.9, 1.05, 1.3, 1, 0.9];
const card = (kind) => `<rect class="body" x="-27" y="-18" width="54" height="36" rx="3"/><path class="strip" d="M-27 -10V-15a3 3 0 0 1 3 -3H24a3 3 0 0 1 3 3V-10Z"/><path class="field" d="M-22 -14H-13M-9 -14H0M4 -14H13"/>` +
  `<g transform="translate(-13 4) scale(.68)">${GLYPH[kind]}</g><path class="rec" d="M0 -2H20M0 4H17M0 10H20"/>`;
const col = (view, n) => view.x + U(n) * view.px, GY = 300;
const PLATE = el("g", { class: "plate" }), C = NAMES.map((_, n) => col(V1, n)), PL = C[0] - 106, PR = C[4] + 46;
PLATE.innerHTML = `<rect class="plate-band" x="${PL}" y="${GY - 27}" width="${PR - PL}" height="54" rx="8"/>` +
  C.map((c) => `<rect class="slot" x="${c - 31}" y="${GY - 21}" width="62" height="42" rx="3"/><rect class="slot-strip" x="${c - 27}" y="${GY - 18}" width="54" height="8" rx="2"/><path class="slot-field" d="M${c - 22} ${GY - 14}H${c - 13}M${c - 9} ${GY - 14}H${c}M${c + 4} ${GY - 14}H${c + 13}"/>`).join("") +
  `<g transform="translate(${C[0] - 82} ${GY})"><path d="M-9 -12H4L9 -7V12H-9Z" fill="#fff"/><path class="ink" d="M-9 -12H4L9 -7V12H-9Z"/><text class="para" x="0" y="6">§</text></g>` +
  `<g transform="translate(${C[0] - 55} ${GY})"><path d="M-9 -12H4L9 -7V12H-9Z" fill="#fff"/><path class="ink" d="M-9 -12H4L9 -7V12H-9Z"/>` +
  [-5, 1, 7].map((y) => `<rect class="ink" x="-6" y="${y - 2}" width="4" height="4"/><path d="M-5.4 ${y}l1 1.2 2 -2.6" fill="none" stroke="#356259" stroke-width="1.3"/><path class="ink" d="M0 ${y}H6"/>`).join("") + "</g>";
const SP = 30, AW = 4 * GAP * V1.px + 76 + SP, ARCHIVE = el("g", { class: "archive" });
ARCHIVE.innerHTML = `<path class="spine" d="M6 -27H${SP}V113H6a6 6 0 0 1 -6 -6V-21a6 6 0 0 1 6 -6Z"/>` +
  `<g class="drum" transform="translate(${SP / 2} 43)"><path d="M-8.5 -9V9a8.5 3 0 0 0 17 0V-9M-8.5 -3a8.5 3 0 0 0 17 0M-8.5 3a8.5 3 0 0 0 17 0"/><ellipse cy="-9" rx="8.5" ry="3"/></g>` +
  `<rect class="frame" x="0" y="-27" width="${AW}" height="140" rx="6" vector-effect="non-scaling-stroke"/>`;
const ITEMS = KINDS.flatMap((kinds, n) => kinds.map((kind, i) => { const shape = el("g", { class: "shape" }), c = el("g", { class: "unit" }); shape.innerHTML = GLYPH[kind]; c.innerHTML = card(kind); return { n, i, kind, shape, card: c, j: n * 3 + i }; }));
const CAT = el("g"); CAT.innerHTML = '<rect class="cat-frame" x="-62" y="-22" width="54" height="130" rx="3"/>' + [0, 1, 2].map((i) => `<g transform="translate(0 ${i * 43})">` + NAMES.map((_, j) => `<rect class="cat-box ${i === 1 ? "row" : ""}" x="${-55 + j * 8.5}" y="-3" width="6" height="6"/>`).join("") + "</g>").join("") + '<path class="find" d="M-8 43H0"/>';
const HITS = CAT.querySelectorAll(".row");
const PICS = NAMES.map((_, n) => ({ copy: el("g", { class: "unit lit" }), pic: picture(KINDS[n][1], $("#over")) })); PICS.forEach((p, n) => (p.copy.innerHTML = card(KINDS[n][1])));
const VEIL = el("path", { class: "veil", "fill-rule": "evenodd" });
const MARK = el("g"), MARKS = ["mark-halo", "mark-trees"].map((c) => el("path", { class: c }, MARK));
const REACH = el("g"), REACHES = ["mark-halo", "reach"].map((c) => el("path", { class: c }, REACH));
const NAME = el("text", { class: "plate-label", "text-anchor": "middle" }); NAME.textContent = NAMES[2];
const UPROWS = [-5.4, -2.6, 5.6].map((x) => makeTrees($("#over"), Array.from({ length: 10 }, (_, i) => [x, -3.0 + i * 1.15]))), FAINT_ROW = 0;
const FEED = [[0, 0], [1, 1], [3, 1], [4, 2], [2, 2]].map(([n, i]) => { const g = el("g", { class: "unit" }); g.innerHTML = card(KINDS[n][i]); return { n, i, g }; });
const WIRES = ELSEWHERE.map((p) => wire(p, $("#over")));
const FLY = [[2, 0, 0], [2, 1, 1], [3, 2, 0], [0, 1, 1], [4, 0, 0]].map(([n, i, to]) => { const g = el("g", { class: "unit" }); g.innerHTML = card(KINDS[n][i]); return { n, i, to, g }; });
const place = (e, x, y, s, turn = 0) => e.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${turn}) scale(${s.toFixed(3)})`);
const between = (a, b, k) => ({ x0: mix(a.x0, b.x0, k), x1: mix(a.x1, b.x1, k), z0: mix(a.z0, b.z0, k), z1: mix(a.z1, b.z1, k) });
const NHL = 2, onNHL = (x, y, z) => M.screen(x, y, z, NHL), hNHL = (x, z) => M.ground(x, z, NHL);
const arcTo = (a, b, f, lift = 40) => { const c = [mix(a[0], b[0], 0.5), Math.min(a[1], b[1]) - lift], q = (u, v, w) => (1 - f) * (1 - f) * u + 2 * f * (1 - f) * v + f * f * w; return [q(a[0], c[0], b[0]), q(a[1], c[1], b[1])]; };

run((t1, t2, t3, dt, t4) => {
  const view = step >= 4 ? lerpView(Z3, V4, ease(...FOUR.view, t4)) : step >= 3 ? lerpView(V1, Z3, ease(...THREE.zoom, t3)) : lerpView(WIDE, V1, ease(...ONE.view, t1)), s = view.px / V1.px;
  const gone = step >= 1 ? ease(...ONE.go, t1) : 0, k9 = 1 - gone;
  M.draw(dt, { view, up: 0, talk: 0, leave: 99, sensors: [k9, k9], field: k9, farm: k9, lands: [1, 1, 1, 1] });
  drawEnd9(step >= 1 ? 1 - ease(...ONE.fade, t1) : 1); signI.classList.toggle("show", step === 0);
  const row = (i) => 152 - (1 - s) * 20 + i * 43 * s, L = col(view, 0) - (38 + SP) * s, R = col(view, NAMES.length - 1) + 38 * s;
  const shift = step >= 4 ? 600 - (L - 66 * s + R) / 2 : 0, x0 = L + shift, acol = (n) => col(view, n) + shift;
  const kept = step <= 2 ? 1 : step === 3 ? 1 - ease(...THREE.hide, t3) : ease(...FOUR.back, t4);
  if (show1(ARCHIVE, step === 1 ? ease(...ONE.archive, t1) : step >= 2 ? kept : 0)) place(ARCHIVE, x0, row(0), s);
  show1(PLATE, step === 1 ? ease(...ONE.plate, t1) : step === 2 ? 1 - ease(...TWO.close, t2) : 0);
  ITEMS.forEach((q) => {
    const go = ONE.first + q.n * ONE.col + q.i * ONE.kind, local = step >= 1 ? t1 - go : -1, b = M.others[q.n] || { at: [(O.x0 + O.x1) / 2, (O.z0 + O.z1) / 2] };
    const [sx, sy] = M.screen(b.at[0], M.ground(b.at[0], b.at[1], q.n) + 1.2, b.at[1], q.n), r = ease(0, ONE.rise, local), m = ease(ONE.rise - 0.05, ONE.rise + ONE.morph, local), f = ease(ONE.rise + ONE.morph + 0.1, ONE.rise + ONE.morph + 0.1 + ONE.file, local);
    const c = acol(q.n), x = f > 0 ? c : mix(sx, c, r), y = f > 0 ? mix(GY, row(q.i), f) : mix(sy, GY, r);
    if (show1(q.shape, local > 0 ? 1 - m : 0)) place(q.shape, x, y, SIZE[q.j] * ease(0, 0.3, local), TURN[q.j]);
    if (show1(q.card, m * kept)) place(q.card, x, y, s);
    q.card.classList.toggle("lit", step >= 2 && q.i === 1 && (step > 2 || t2 > TWO.lit + q.n * TWO.every));
  });
  if (show1(CAT, step === 2 ? ease(...TWO.cat, t2) : step > 2 ? kept : 0)) place(CAT, x0 - 4 * s, row(0), s);
  HITS.forEach((e) => e.classList.toggle("cat-hit", step >= 2 && (step > 2 || t2 > TWO.hit[0])));
  const out = step >= 3 ? 1 - ease(...THREE.pics, t3) : 1;
  PICS.forEach(({ copy, pic }, n) => { const f = step >= 2 ? ease(TWO.pics + n * TWO.apart, TWO.pics + n * TWO.apart + TWO.down, t2) : 0, x = col(view, n), y = mix(row(1), 318, f);
    if (show1(copy, f > 0 && f < 1 ? 1 - ease(0.6, 1, f) : 0)) place(copy, x, y, s * mix(1, 1.5, f));
    if (show1(pic, ease(0.55, 1, f) * out)) place(pic, x, y, s * mix(0.7, 1, ease(0.55, 1, f))); });
  signA.classList.toggle("show", step >= 2 && (step > 2 || t2 > TWO.sign));
  const into = onNHL(1.6, hNHL(1.6, 2.3) + 0.6, 2.3);
  FEED.forEach((q, k) => { const f = step === 3 ? ease(THREE.feed + k * THREE.gap, THREE.feed + k * THREE.gap + THREE.flight, t3) : 0; if (!show1(q.g, f > 0 && f < 1 ? 1 - ease(0.75, 1, f) : 0)) return;
    const [x, y] = arcTo([acol(q.n), row(q.i)], into, f, 20); place(q.g, x, y, s * mix(1, 0.35, f)); });
  if (show1(VEIL, step === 3 ? ease(...THREE.veil, t3) : step === 4 ? 1 - ease(0, 1, t4) : 0)) VEIL.setAttribute("d", "M-10 -10H1210V685H-10Z M" + pts([[-8, 6, -8], [8, 6, -8], [8, FLOOR - 0.2, -8], [8, FLOOR - 0.2, 8], [-8, FLOOR - 0.2, 8], [-8, 6, 8]].map(([x, y, z]) => onNHL(x, y, z))) + "Z");
  const km = step >= 3 ? ease(...THREE.mark, t3) : 0; if (show1(MARK, km)) { const d = outline(NHL, AGRO, km, 10); MARKS.forEach((e) => e.setAttribute("d", d)); }
  const kr = step >= 3 ? ease(...THREE.reach, t3) : 0; if (show1(REACH, kr > 0 ? 1 : 0)) { const d = outline(NHL, between(AGRO, BLOCK, kr), 1, 16, 0.08); REACHES.forEach((e) => e.setAttribute("d", d)); }
  if (show1(NAME, step === 3 ? ease(...THREE.name, t3) : step === 4 ? 1 - ease(0, 0.5, t4) : 0)) { const [x, y] = onNHL(7.6, FLOOR, 7.6); NAME.setAttribute("x", x.toFixed(1)); NAME.setAttribute("y", (y + 28).toFixed(1)); }
  UPROWS.forEach((t, i) => { drawTrees(t, onNHL, hNHL, step >= 3 ? ease(THREE.trees + i * THREE.row, THREE.trees + i * THREE.row + THREE.grow, t3) : 0, view.px);
    const on = step >= 4 || (step === 3 && t3 > THREE.settle); t.T.classList.toggle("settled", on && i !== FAINT_ROW); t.T.classList.toggle("faint", on && i === FAINT_ROW); });
  const kt = step >= 4 ? ease(...FOUR.trees, t4) : 0;
  WIRES.forEach((w, i) => { drawWire(w, step >= 4 ? ease(FOUR.wire[0] + i * FOUR.apart, FOUR.wire[1] + i * FOUR.apart, t4) : 0, kt, view.px); verdict(w, i, step >= 4 && t4 > FOUR.settle); });
  FLY.forEach((q, k) => { const f = step >= 4 ? ease(FOUR.fly + k * FOUR.gap, FOUR.fly + k * FOUR.gap + FOUR.flight, t4) : 0; if (!show1(q.g, f > 0 && f < 1 ? 1 - ease(0.75, 1, f) : 0)) return;
    const w = ELSEWHERE[q.to], [x, y] = arcTo([acol(q.n), row(q.i)], M.screen(0, w.h(0, 0) + 0.5, 0, w.n), f); place(q.g, x, y, s * mix(1, 0.35, f)); });
});
