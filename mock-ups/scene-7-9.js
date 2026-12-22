const $ = (q) => document.querySelector(q), all = (q) => document.querySelectorAll(q), clamp = (t) => Math.min(1, Math.max(0, t)), LAST = 4;
const ease = (a, b, k) => { const t = clamp((k - a) / (b - a)); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
function fit() { const k = Math.min(innerWidth / 1200, innerHeight / 675); $("#stage").style.transform = `scale(${k}) translate(-50%, -50%)`; } fit(); addEventListener("resize", fit);
const M = makeMonitoring($("#land"), 1200, 675), { FOOT: O, PV, SHEET, COMPARE, FARM, NEAR, WIDE, HOME, SENSORS, SENSOR, TABLET_AT, FARMERS, TEAM } = M;
const OLD = { px: 18, x: 640, y: 418 };
const signH = posterSign({ letter: "h", title: "Policy Labs", line: "how innovations might function in a policy and regulatory setting", people: [["Name to follow", null]], picture: "poster-h.png" }); $("#sign-h").append(signH);
const signI = posterSign({ letter: "i", title: "Social-ecological monitoring", line: "making change visible across scales and actors", people: [["Name to follow", null], ["Name to follow", null]], picture: "poster-i.png" }); $("#sign-i").append(signI);
const TEAL = "#356259", SLATE = "#465555";
const TURN = { open: [0, 0.95], shift: [1.0, 2.1], kind: [2.0, 2.5], aim: [2.5, 3.0], veil: [0.1, 0.9], close: [0, 1.0], texts: [0, 0.25], clear: [0.25, 1.0], wait: 0.6 };
const ONE = { lift: [0, 1.3], drop: [0.25, 1.6], lines: [0, 0.7], look: [0, 0.4], zoom: [0.3, 2.1] };
const TWO = { compare: [0, 0.6], sensors: [0.3, 0.3], grow: 0.5, kneel: [0.9, 1.4], field: [1.1, 1.6], outcome: [1.5, 2.9],
  farm: [2.6, 3.3], people: [2.8, 3.7], farmName: [3.2, 3.7], says: [3.9, 5.0, 6.1], who: [0, 1, 0], pop: 0.3, hold: 0.3, fly: 0.6,
  region: [6.9, 7.7], sat: [7.1, 9.9], regionName: [7.3, 7.8], system: [7.3, 9.9] };
const THREE = { fade: [0, 0.5], pull: [0.2, 3.2], fly: [0.3, 1.6], ring: [1.3, 0.12, 0.6], feed: [2.0, 0.25, 0.7], land: [1.6, 0.35, 0.8], foot: 0.5, line: 0.8, sign: 4.8 };
const rect = (x, y, w, d, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${d}" ${more}/>`, F = rect(O.x0, O.z0, O.x1 - O.x0, O.z1 - O.z0);
const bars = (c, o) => PV.zs.map((z) => rect(PV.x0 - 0.15, z - 0.5, PV.x1 - PV.x0 + 0.3, 1, `fill="${c}" fill-opacity="${o}"`)).join("");
const ARABLE = [[-8, -3.9, 10.1, 11.9], [2.9, -3.9, 5.1, 11.9]];
$("#plan").innerHTML = `<defs>
  <pattern id="crop" patternUnits="userSpaceOnUse" width=".7" height=".7" patternTransform="rotate(45)"><line x1=".35" y1="0" x2=".35" y2=".7" stroke="#cdbf8c" stroke-width=".07"/></pattern>
  <pattern id="wood" patternUnits="userSpaceOnUse" width="1.1" height="1.1"><circle cx=".55" cy=".55" r=".24" fill="none" stroke="#7f9868" stroke-width=".07"/></pattern></defs>
<g id="sheet">
  ${rect(-8, -8, 16, 16, 'fill="#f8f6ef" fill-opacity=".5"')}${rect(-8, -8, 16, 3.4, 'fill="#dfe8d2" fill-opacity=".55"')}${rect(-8, -8, 16, 3.4, 'fill="url(#wood)"')}
  ${ARABLE.map(([x, y, w, d]) => rect(x, y, w, d, 'fill="#f0e9cd" fill-opacity=".55"') + rect(x, y, w, d, 'fill="url(#crop)"')).join("")}
  <path d="M-8 -4.6H8M-8 -3.9H2.1M2.9 -3.9H8M2.1 -3.9V8M2.9 -3.9V8" stroke="#b9ae90" stroke-width=".06" fill="none"/><path d="M-2.6 -3.9V8" stroke="#8a8f86" stroke-width=".07"/>
  <circle cx="5.6" cy="-6.3" r="2.6" fill="none" stroke="#8a9a94" stroke-width=".07" stroke-dasharray=".3 .25"/><circle cx="5.6" cy="-6.3" r=".5" fill="#fff" stroke="${SLATE}" stroke-width=".08"/>
  <path d="M5.6 -6.3v-.38M5.6 -6.3l.33 .19M5.6 -6.3l-.33 .19" stroke="${SLATE}" stroke-width=".07"/>
  <text x="-7.3" y="7.5" font-size="1.9" fill="${SLATE}" font-family="Segoe UI, sans-serif">§</text>
  <g transform="translate(4.6 5.3)">${rect(0, 0, 3, 2.4, `fill="#fff" stroke="${SLATE}" stroke-width=".05"`)}${rect(0.3, 0.3, 0.55, 0.4, 'fill="#dfe8d2"')}${rect(0.3, 0.95, 0.55, 0.4, 'fill="#f0e9cd"')}${rect(0.3, 1.6, 0.55, 0.4, 'fill="none" stroke="#8a9a94" stroke-width=".05" stroke-dasharray=".12 .1"')}
    <path d="M1.1 .5H2.6M1.1 1.15H2.4M1.1 1.8H2.6" stroke="#a7aea9" stroke-width=".07"/></g>
  ${rect(-8, -8, 16, 16, `fill="none" stroke="${SLATE}" stroke-width=".08"`)}
</g>
<g id="piece"><g id="new">${F.replace("/>", ' fill="#e2eee9"/>')}${F.replace("/>", ' fill="url(#crop)"/>')}${bars(TEAL, 0.8)}</g>${F.replace("/>", ` fill="none" stroke="${TEAL}" stroke-width=".24"/>`)}</g>`;
const SHEETG = $("#sheet"), PIECE = $("#piece"), NEWG = $("#new");
const basis = (Y) => { const o = M.screen(0, Y, 0), a = M.screen(1, Y, 0), c = M.screen(0, Y, 1); return `matrix(${a[0] - o[0]} ${a[1] - o[1]} ${c[0] - o[0]} ${c[1] - o[1]} ${o[0]} ${o[1]})`; };
const NS = "http://www.w3.org/2000/svg", el = (tag, attrs = {}, to = $("#over")) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); to.append(e); return e; };
const CORNERS = [[-8, 8], [8, 8], [8, -8]].map(([x, z]) => ({ x, z, e: el("line", { class: "corner" }, $("#under")) })), TOP = 1.75;
const RISE = [[O.x0, O.z1], [O.x1, O.z1], [O.x1, O.z0]].map(([x, z]) => ({ x, z, e: el("line", { class: "rise" }, $("#under")) }));
const set = (e, [x1, y1], [x2, y2]) => { e.setAttribute("x1", x1); e.setAttribute("y1", y1); e.setAttribute("x2", x2); e.setAttribute("y2", y2); };
const L = Object.fromEntries(["scan", "foot", "cone", "pulse", "feed", "ring", "sat", "says", "names", "signs", "labs"].map((k) => [k, el("g")]));
const NAMES = { rheingau: "Rheingau", "hessian-low-mountain": "Hessian Low Mountain Range", "north-hessian-loess": "North Hessian Loess Plain", havelland: "Havelland", "east-brandenburg": "East Brandenburg" };
const foot = (cls) => el("path", { class: "foot " + cls }, L.foot), feedLine = () => ({ path: el("path", { class: "feed", pathLength: 1 }, L.feed), dot: el("circle", { class: "feed-dot", r: 2.6 }, L.feed) });
const FT = { compare: foot("field"), farm: foot("farm"), region: foot("region") }, BLOCK = { x0: -7.96, x1: 7.96, z0: -7.96, z1: 7.96 };
const HOMELAB = el("text", { class: "lab" }, L.labs); HOMELAB.textContent = NAMES["east-brandenburg"];
const OTHERS = M.others.map((o, n) => { if (!o) return null; const q = { n, at: o.at, plot: foot("plot"), farm: foot("farm"), region: foot("region"), ...feedLine(), lab: el("text", { class: "lab" }, L.labs) }; q.lab.textContent = NAMES[o.name]; return q; });
const SCAN = el("polygon", { class: "scan" }, L.scan), BEAM = el("polygon", { class: "beam" }, L.cone);
const SAT = el("g", { class: "sat" }, L.sat); SAT.innerHTML = '<line class="rod" x1="-22" y1="0" x2="22" y2="0"/><rect class="wing" x="-31" y="-5" width="18" height="10" rx="1"/><rect class="wing" x="13" y="-5" width="18" height="10" rx="1"/><path d="M-25 -5V5M-19 -5V5M19 -5V5M25 -5V5" stroke="#80BDBD" stroke-width=".9"/><rect class="body" x="-7" y="-7" width="14" height="13" rx="1.5"/><path d="M-3.5 6L0 10L3.5 6Z" fill="#465555"/>';
const PULSE = SENSORS.map(() => [0, 1].map(() => el("ellipse", { class: "pulse" }, L.pulse)));
const SAYS = TWO.says.map(() => { const g = el("g", { class: "say" }, L.says); g.innerHTML = '<path d="M-10 -8H10Q12 -8 12 -6V4Q12 6 10 6H-2L-6 10L-5.5 6H-10Q-12 6 -12 4V-6Q-12 -8 -10 -8Z"/><path class="text" d="M-6.5 -3.2H6.5M-6.5 1H3"/>'; return g; });
const W = 56, SIGN = {
  field: '<path class="counter" d="M0 17H56"/><path class="trace" pathLength="1" d="M0 17H18C26 17 27 5 35 5H56"/>',
  farm: '<path class="base" d="M0 19H56"/>' + [[12, 11], [28, 8], [44, 13]].map(([x, h]) => `<g class="tick"><path d="M${x} 19V${19 - h}"/><circle cx="${x}" cy="${19 - h}" r="2.6"/></g>`).join(""),
  region: `<path class="trace" pathLength="1" d="M${Array.from({ length: 29 }, (_, i) => `${i * 2} ${(11 + 5 * Math.sin(i * 0.36 + 0.4) + 1.2 * Math.sin(i * 1.3)).toFixed(1)}`).join("L")}"/>`,
};
const SCALES = {
  field: { name: "Field", at: [-2.55, 0.06, 7.6], x: 300, y: 500, end: "end" },
  farm: { name: "Farm", at: [-7.75, 0.06, -3.6], x: 384, y: 214, end: "end" },
  region: { name: "Living Lab region", at: [7.96, 0.06, -7.96], x: 912, y: 392, end: "start", bare: true },
};
const SIGN_K = 1.35;
for (const [id, q] of Object.entries(SCALES)) {
  const [ax, ay] = M.screen(q.at[0], q.at[1], q.at[2]); q.g = el("g", { class: "name" }, L.names);
  q.g.innerHTML = (q.bare ? "" : `<line class="lead" x1="${q.x + (q.end === "end" ? 8 : -8)}" y1="${q.y - 6}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}"/><circle class="tip" cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="2.6"/>`) + `<text x="${q.x}" y="${q.y}" text-anchor="${q.end}">${q.name}</text>`;
  q.sx = q.end === "end" ? q.x - W * SIGN_K : q.x; q.sy = q.y + 10; q.s = el("g", { class: "sign" }, L.signs); q.s.innerHTML = SIGN[id];
}
const TRACE = { field: SCALES.field.s.querySelector(".trace"), region: SCALES.region.s.querySelector(".trace") }, TICKS = SCALES.farm.s.querySelectorAll(".tick");
const RING = { x: 600, y: 188, r: 44 }, DOMAINS = ["#8fc5c5", "#bac662", "#5c6969", "#aac492", "#52b87e"];
const arc = (a0, a1) => { const p = (a) => [RING.x + RING.r * Math.cos((a * Math.PI) / 180), RING.y + RING.r * Math.sin((a * Math.PI) / 180)], [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0.toFixed(1)} ${y0.toFixed(1)}A${RING.r} ${RING.r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };
const SEGS = DOMAINS.map((c, i) => el("path", { class: "ring", stroke: c, pathLength: 1, d: arc(-126 + i * 72 + 1.5, -126 + (i + 1) * 72 - 1.5) }, L.ring));
const ANCHOR = [{ at: [SENSORS[1][0], SENSORS[1][1]], up: 1.35 * SENSOR }, { at: [TABLET_AT[0], TABLET_AT[1]], up: 1.5 }, { at: [-7.9, -7.9], up: 0.1 }];
const FEEDS = ANCHOR.map(feedLine);
function feed(f, [sx, sy], k) {
  const on = k > 0.001; f.path.style.opacity = on ? 1 : 0; f.dot.style.opacity = on ? 1 : 0; if (!on) return;
  const a = Math.atan2(sy - RING.y, sx - RING.x), ex = RING.x + (RING.r + 10) * Math.cos(a), ey = RING.y + (RING.r + 10) * Math.sin(a);
  f.path.setAttribute("d", `M${sx.toFixed(1)} ${sy.toFixed(1)}Q${sx.toFixed(1)} ${ey.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`); f.path.style.strokeDashoffset = 1 - k; f.dot.setAttribute("cx", sx.toFixed(1)); f.dot.setAttribute("cy", sy.toFixed(1));
}
function outline(n, b, k = 1, seg = 8, lift = 0.06) {
  const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, s = mix(0.3, 1, k), x0 = cx + (b.x0 - cx) * s, x1 = cx + (b.x1 - cx) * s, z0 = cz + (b.z0 - cz) * s, z1 = cz + (b.z1 - cz) * s, P = [];
  const run = (ax, az, bx, bz) => { for (let i = 0; i < seg; i++) { const x = mix(ax, bx, i / seg), z = mix(az, bz, i / seg), p = M.screen(x, M.ground(x, z, n) + lift, z, n); P.push(p[0].toFixed(1) + " " + p[1].toFixed(1)); } };
  run(x0, z0, x1, z0); run(x1, z0, x1, z1); run(x1, z1, x0, z1); run(x0, z1, x0, z0); return "M" + P.join("L") + "Z";
}
const square = ([x, z], r) => ({ x0: Math.max(-7.8, x - r), x1: Math.min(7.8, x + r), z0: Math.max(-7.8, z - r), z1: Math.min(7.8, z + r) });
const show1 = (e, k) => { e.style.opacity = k; e.style.display = k > 0.002 ? "" : "none"; return k > 0.002; };
const cut = (poly, f) => { const out = []; poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length], a = f(p), b = f(q); if (a >= 0) out.push(p); if ((a >= 0) !== (b >= 0)) { const t = a / (a - b); out.push([mix(p[0], q[0], t), mix(p[1], q[1], t)]); } }); return out; };
const SQ = [[-8, -8], [8, -8], [8, 8], [-8, 8]], passed = (c) => cut(SQ, ([x, z]) => c - (x - z)), strip = (c, w) => cut(cut(SQ, ([x, z]) => c + w - (x - z)), ([x, z]) => x - z - (c - w));
const hull = (P) => { P = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const x = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), half = (L) => { const H = []; for (const p of L) { while (H.length >= 2 && x(H[H.length - 2], H[H.length - 1], p) <= 0) H.pop(); H.push(p); } H.pop(); return H; }; return half(P).concat(half(P.slice().reverse())); };
const turnSvg = $("#turn"), VEIL = el("rect", { width: 1200, height: 675, fill: "#fff" }, turnSvg), D = makeDomains(el("g", {}, turnSvg)), LINE = el("rect", { fill: TEAL }, turnSvg), LINES = { mark: [30, 60, 122, 8], open: [-10, 566, 1220, 22] };
function turn(t, c) {
  const open = ease(...TURN.open, t), shift = ease(...TURN.shift, t), shut = ease(...TURN.close, c); turnSvg.style.display = t > 0 && shut < 1 ? "" : "none"; $("#mark").style.visibility = t > 0 && shut < 1 ? "hidden" : ""; if (!(t > 0 && shut < 1)) return;
  const words = 1 - ease(...TURN.texts, c), kind = ease(...TURN.kind, t) * words, aim = ease(...TURN.aim, t) * words, on = mix(0.45, 1, shift), off = mix(1, 0.45, shift), look = [{ panel: off, word: mix(1, 0.5, shift), kind: 0.6 * kind, aim: 0.6 * kind, ask: 0 }, { panel: on, word: mix(0.5, 1, shift), kind, aim, ask: 0 }];
  if (shut > 0) D.draw(D.turn, D.mark, shut, look); else if (shift > 0) D.draw(D.big, D.turn, shift, look); else D.draw(D.mark, D.big, open, look);
  const k = shut > 0 ? 1 - shut : open; ["x", "y", "width", "height"].forEach((n, i) => LINE.setAttribute(n, mix(LINES.mark[i], LINES.open[i], k).toFixed(1))); VEIL.style.opacity = ease(...TURN.veil, t) * (1 - ease(...TURN.clear, c));
}

let step = 0, last = null, covered = false, stood = false; const since = [0, 0, 0, 0, 0];
function show(n, instant = false) {
  const was = step; step = Math.max(0, Math.min(LAST, n));
  if (instant || step < was) for (let k = 1; k <= LAST; k++) since[k] = k <= step ? 99 : 0;
  else if (step > was) { for (let k = 1; k < step; k++) since[k] = 99; since[step] = 0; }
  if (instant) { document.body.classList.add("instant"); setTimeout(() => document.body.classList.remove("instant"), 60); }
  all("[data-from]").forEach((e) => e.classList.toggle("show", step >= e.dataset.from && step <= e.dataset.to)); $("#mark").classList.toggle("flip", step >= 1);
}
function frame(now) {
  const dt = last === null ? 0 : Math.max(0, Math.min(0.1, (now - last) / 1000)); last = now;
  for (let k = 1; k <= step; k++) since[k] = Math.min(99, since[k] + dt);
  const act = Math.max(0, step - 1), [, t0, tc, t2, t3] = since, t1 = Math.max(0, tc - TURN.wait);
  const hidden = t0 > TURN.veil[1] && tc === 0, still = hidden && t0 > TURN.aim[1] + 0.2;
  if (hidden !== covered) $("#stage").classList.toggle("covered", (covered = hidden)); if (!(still && stood)) turn(t0, tc); stood = still; if (hidden) return requestAnimationFrame(frame);
  const zoom = ease(...ONE.zoom, t1), pull = ease(...THREE.pull, t3), lerp = (a, b, k) => ({ px: Math.exp(mix(Math.log(a.px), Math.log(b.px), k)), x: mix(a.x, b.x, k), y: mix(a.y, b.y, k) });
  const view = pull > 0 ? lerp(NEAR, WIDE, pull) : lerp(OLD, NEAR, zoom);
  let says = -1; TWO.says.forEach((s, i) => { if (t2 > s - 0.3 && t2 < s + TWO.pop + TWO.hold) says = i; });
  const begins = (n) => THREE.land[0] + (3 - n) * THREE.land[1], lands = [0, 1, 2, 3].map((n) => ease(begins(n), begins(n) + THREE.land[2], t3));
  const s0 = TWO.sensors[0], sg = TWO.sensors[1], ks = [ease(s0, s0 + TWO.grow, t2), ease(s0 + sg, s0 + sg + TWO.grow, t2)];
  M.draw(dt, { view, up: act === 0 ? 1 : 1 - ease(...ONE.look, t1), talk: act === 0 ? 1 : 0, leave: act >= 1 ? t1 : 0,
    sensors: ks, field: ease(...TWO.kneel, t2), farm: ease(...TWO.people, t2), speaker: says >= 0 ? TWO.who[says] : null, lands });
  const lift = ease(...ONE.lift, t1), drop = ease(...ONE.drop, t1), Ys = SHEET + 10 * lift, Yp = mix(SHEET, 0.08, drop), o = (k) => Math.max(0.003, k);
  SHEETG.setAttribute("transform", basis(Ys)); SHEETG.style.opacity = o(1 - lift); SHEETG.style.visibility = lift < 1 ? "" : "hidden"; PIECE.setAttribute("transform", basis(Yp)); NEWG.style.opacity = o(1 - drop);
  for (const c of CORNERS) { set(c.e, M.screen(c.x, 0.1, c.z), M.screen(c.x, Ys, c.z)); c.e.style.opacity = 0.8 * (1 - lift); }
  const fade = 1 - ease(...ONE.lines, t1); for (const r of RISE) { set(r.e, M.screen(r.x, TOP, r.z), M.screen(r.x, Math.max(TOP, Yp), r.z)); r.e.style.opacity = fade; }
  signH.classList.toggle("show", step === 0);
  const kc = ease(...TWO.compare, t2); if (show1(FT.compare, kc)) FT.compare.setAttribute("d", outline(HOME, COMPARE, kc));
  const kf = ease(...TWO.farm, t2); if (show1(FT.farm, kf)) FT.farm.setAttribute("d", outline(HOME, FARM, kf, 12));
  const kr = ease(...TWO.region, t2); if (show1(FT.region, kr)) FT.region.setAttribute("d", outline(HOME, BLOCK, kr, 20));
  const out = 1 - ease(...THREE.fade, t3);
  PULSE.forEach((rings, i) => { const [x, z] = SENSORS[i], [px, py] = M.screen(x, M.ground(x, z) + 1.35 * SENSOR, z), on = (ks[i] >= 1 ? 1 : 0) * out, s = Math.sqrt(view.px / NEAR.px);
    rings.forEach((e, j) => { const f = ((t2 + j * 0.8) % 1.6) / 1.6; if (!show1(e, on * (1 - f * f))) return; e.setAttribute("cx", px.toFixed(1)); e.setAttribute("cy", (py - 4 * s).toFixed(1)); e.setAttribute("rx", ((4 + 22 * f) * s).toFixed(1)); e.setAttribute("ry", ((2 + 9 * f) * s).toFixed(1)); }); });
  SAYS.forEach((g, i) => { const local = act >= 2 ? t2 - TWO.says[i] : -1, life = TWO.pop + TWO.hold + TWO.fly;
    TICKS[i].style.opacity = act >= 3 ? 1 : ease(life - 0.1, life + 0.25, local);
    if (!show1(g, local > 0 && local < life ? 1 : 0)) return; const [fx, fz] = FARMERS[TWO.who[i]], a = M.screen(fx, M.ground(fx, fz) + TEAM * 1.1, fz), b = M.screen(TABLET_AT[0], M.ground(TABLET_AT[0], TABLET_AT[1]) + 1.35, TABLET_AT[1]);
    a[1] -= 12; const f = ease(0, TWO.fly, local - TWO.pop - TWO.hold), k = Math.min(1, local / TWO.pop), c = [mix(a[0], b[0], 0.5), Math.min(a[1], b[1]) - 26], q = (u, v, w) => (1 - f) * (1 - f) * u + 2 * f * (1 - f) * v + f * f * w;
    g.setAttribute("transform", `translate(${q(a[0], c[0], b[0]).toFixed(1)} ${q(a[1], c[1], b[1]).toFixed(1)}) scale(${(mix(1, 0.35, f) * (k < 1 ? k * (1 + 0.3 * Math.sin(k * Math.PI)) : 1)).toFixed(3)})`); g.style.opacity = 1 - ease(0.8, 1, f); });
  const sp = act >= 2 ? (t2 - TWO.sat[0]) / (TWO.sat[1] - TWO.sat[0]) : -1, sx = mix(view.x - 340, view.x + 340, clamp(sp)), sy = 142, c = ((sx - view.x) * Math.SQRT2) / view.px;
  show1(SAT, sp > 0 && sp < 1 ? Math.min(clamp(sp / 0.08), clamp((1 - sp) / 0.08)) : 0); SAT.setAttribute("transform", `translate(${sx.toFixed(1)} ${sy})`);
  const tint = sp <= 0 ? 0 : sp < 1 ? 0.34 : 0.34 * (1 - ease(0, 1.2, t2 - TWO.sat[1]));
  if (show1(SCAN, tint) && c > -16) SCAN.setAttribute("points", passed(Math.min(16, c)).map(([x, z]) => M.screen(x, M.ground(x, z) + 0.05, z).map((v) => v.toFixed(1)).join(",")).join(" "));
  const seen = sp > 0 && sp < 1 ? strip(c, 1.1).map(([x, z]) => M.screen(x, M.ground(x, z) + 0.05, z)) : [];
  if (show1(BEAM, seen.length > 2 ? 0.5 : 0)) BEAM.setAttribute("points", hull([[sx - 4, sy + 7], [sx + 4, sy + 7], ...seen]).map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" "));
  const shown = { field: ease(...TWO.field, t2), farm: ease(...TWO.farmName, t2), region: ease(...TWO.regionName, t2) };
  ["field", "farm", "region"].forEach((id, i) => { const q = SCALES[id], f = ease(THREE.fly[0] + i * 0.12, THREE.fly[1] + i * 0.12, t3), s = mix(SIGN_K, 0.4, f);
    show1(q.g, shown[id] * out); show1(q.s, shown[id] * (1 - ease(0.7, 1, f)));
    q.s.setAttribute("transform", `translate(${mix(q.sx, RING.x - (W / 2) * s, f).toFixed(1)} ${mix(q.sy, RING.y - 10 * s, f).toFixed(1)}) scale(${s.toFixed(3)})`); });
  TRACE.field.style.strokeDashoffset = 1 - ease(...TWO.outcome, t2); TRACE.region.style.strokeDashoffset = 1 - ease(...TWO.system, t2);
  SEGS.forEach((e, i) => { const k = ease(THREE.ring[0] + i * THREE.ring[1], THREE.ring[0] + i * THREE.ring[1] + THREE.ring[2], t3); if (show1(e, k > 0 ? 1 : 0)) e.style.strokeDashoffset = 1 - k; });
  FEEDS.forEach((f, i) => { const k = ease(THREE.feed[0] + i * THREE.feed[1], THREE.feed[0] + i * THREE.feed[1] + THREE.feed[2], t3), { at: [x, z], up } = ANCHOR[i]; feed(f, M.screen(x, M.ground(x, z) + up, z), k); });
  OTHERS.forEach((q) => { if (!q) return; const b = begins(q.n), kl = ease(b + 0.5, b + 0.5 + THREE.foot, t3);
    [[q.plot, square(q.at, 1.7), 8], [q.farm, square(q.at, 4.6), 10], [q.region, BLOCK, 20]].forEach(([e, r, seg], j) => { const k = ease(b + 0.5 + j * 0.15, b + 0.5 + j * 0.15 + THREE.foot, t3); if (show1(e, k)) e.setAttribute("d", outline(q.n, r, k, seg)); });
    feed(q, M.screen(q.at[0], M.ground(q.at[0], q.at[1], q.n) + 0.3, q.at[1], q.n), ease(b + 0.9, b + 0.9 + THREE.line, t3));
    if (show1(q.lab, kl)) { const [x, y] = M.screen(7.6, -2.6, 7.6, q.n); q.lab.setAttribute("x", x.toFixed(1)); q.lab.setAttribute("y", (y + 21).toFixed(1)); q.lab.style.fontSize = "14px"; } });
  const [lx, ly] = M.screen(7.6, -2.6, 7.6); HOMELAB.setAttribute("x", lx.toFixed(1)); HOMELAB.setAttribute("y", (ly + mix(28, 21, pull)).toFixed(1)); HOMELAB.style.fontSize = mix(17, 14, pull).toFixed(1) + "px";
  signI.classList.toggle("show", step === LAST && t3 > THREE.sign);
  requestAnimationFrame(frame);
}
$("#wait").remove(); show(Number(location.hash.slice(1)) || 0, true); requestAnimationFrame(frame);
addEventListener("keydown", (e) => { if (["ArrowRight", " ", "PageDown"].includes(e.key)) { e.preventDefault(); show(step + 1); } if (["ArrowLeft", "PageUp"].includes(e.key)) show(step - 1); });
$("#stage").addEventListener("click", () => show(step + 1));
