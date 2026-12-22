const $ = (q) => document.querySelector(q), all = (q) => document.querySelectorAll(q), clamp = (t) => Math.min(1, Math.max(0, t));
const LAST = 5;
const ease = (a, b, k) => { const t = clamp((k - a) / (b - a)); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t;
function fit() { const k = Math.min(innerWidth / 1200, innerHeight / 675); $("#stage").style.transform = `scale(${k}) translate(-50%, -50%)`; } fit(); addEventListener("resize", fit);
const NS = "http://www.w3.org/2000/svg", el = (tag, attrs = {}, to = $("#over")) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); to.append(e); return e; };
const show1 = (e, k) => { e.style.opacity = k; e.style.display = k > 0.002 ? "" : "none"; return k > 0.002; };
const f1 = (v) => v.toFixed(1), quad = (p, c, q, t) => [0, 1].map((i) => (1 - t) ** 2 * p[i] + 2 * (1 - t) * t * c[i] + t * t * q[i]);
const curve = (p, c, q) => `M${f1(p[0])} ${f1(p[1])}Q${f1(c[0])} ${f1(c[1])} ${f1(q[0])} ${f1(q[1])}`;
const raise = (p, q, k) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 - k * Math.hypot(q[0] - p[0], q[1] - p[1])];
const G = makeGermany($("#land"), 1200, 675, { figure: false }); G.lit = true; for (let i = 0; i < 12; i++) G.draw(0.1);
const IDS = ["rheingau", "hessian-low-mountain", "north-hessian-loess", "havelland", "east-brandenburg"];
const COS = Math.cos((51.2 * Math.PI) / 180), unit = (lon, lat) => [(lon - 10.4) * COS * 2.78, -(lat - 51.2) * 2.78], FLOOR = -G.DEEP;
const LIFT = 0.35;
const within = (x, z, ring) => { let o = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [a, b] = ring[i], [c, d] = ring[j]; if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) o = !o; } return o; };
const inLab = (x, z) => IDS.some((n) => GERMANY.labs[n].some((r) => within(x, z, r)));
function pin(lon, lat) { const [x, z] = unit(lon, lat), p = G.at(lon, lat); if (!inLab(x, z)) return p; const a = G.screen(0, 0, 0), b = G.screen(0, LIFT, 0); return [p[0], p[1] + b[1] - a[1]]; }
const onFloor = (lon, lat) => { const [x, z] = unit(lon, lat); return G.screen(x, FLOOR, z); };
const A = { px: 24.4, x: 600, y: 381 }, B = { px: 15, x: 640, y: 300 }, C = { px: 8, x: 700, y: 300 };
const lerpView = (a, b, k) => ({ px: Math.exp(mix(Math.log(a.px), Math.log(b.px), k)), x: mix(a.x, b.x, k), y: mix(a.y, b.y, k) });
const RES = 20, X0 = -62, Z0 = -60, EU = Object.assign(document.createElement("canvas"), { id: "eumap", width: 124 * RES, height: 112 * RES });
{ const c = EU.getContext("2d"); c.setTransform(RES, 0, 0, RES, -X0 * RES, -Z0 * RES); c.fillStyle = "#f0f2ec"; c.strokeStyle = "#cdd5cd"; c.lineWidth = 1.6 / RES; c.lineJoin = "round";
  for (const k of EUROPE) { const p = new Path2D(k.d); c.fill(p); c.stroke(p); } }
$("#stage").insertBefore(EU, $("#under")); $("#dach").innerHTML = EUROPE.filter((c) => ["AT", "CH", "LI"].includes(c.id)).map((c) => `<path d="${c.d}"/>`).join("");
function floorMatrix() { const o = G.screen(0, FLOOR, 0), x = G.screen(1, FLOOR, 0), z = G.screen(0, FLOOR, 1); return [x[0] - o[0], x[1] - o[1], z[0] - o[0], z[1] - o[1], o[0], o[1]]; }
const css = (m) => m.map((v) => v.toFixed(4)).join(" ");
const STILL = [[95, 303.5, 234.5, 437.5], [241, 315.5, 378.5, 439.5], [385, 333.5, 527.5, 440.5], [534, 334.5, 671, 440.5], [680, 328.5, 818, 441]];
const defs = $("#over defs"), FLY = STILL.map(([x0, y0, x1, y1], i) => {
  const cp = el("clipPath", { id: `blk${i}`, clipPathUnits: "userSpaceOnUse" }, defs); el("rect", { x: x0 - 3, y: y0 - 3, width: x1 - x0 + 6, height: y1 - y0 + 6 }, cp);
  const g = el("g", {}, $("#fly")), inner = el("g", { "clip-path": `url(#blk${i})` }, g); el("image", { href: "assets/scene-7-10-end.png", x: 0, y: 120, width: 1200, height: 335 }, inner);
  return { g, c: [(x0 + x1) / 2, (y0 + y1) / 2] };
});
const COOP = [
  { lab: 0, d: [-0.3, 0.25], from: [-40, 600] }, { lab: 0, d: [0.4, -0.25], from: [-40, 330] },
  { lab: 1, d: [0.25, 0.3], from: [380, 720] },
  { lab: 2, d: [-0.35, -0.15], from: [260, -40] }, { lab: 2, d: [0.35, 0.35], from: [700, 720] },
  { lab: 3, d: [-0.1, 0.15], from: [560, -40] },
  { lab: 4, d: [-0.45, 0.35], from: [1240, 520] }, { lab: 4, d: [0.4, -0.45], from: [1240, 200] },
];
const ONE = { still: [0, 0.6], fly: 0.35, flyEach: 0.08, flight: 1.6, map: [0.8, 1.9], tags: 2.3, tagGap: 0.32, tagFlight: 1.2 };
COOP.forEach((c) => {
  c.trail = el("path", { class: "trail" }, $("#tags")); c.ripple = el("ellipse", { class: "ripple" }, $("#tags"));
  c.g = el("g", { class: "tag" }, $("#tags")); el("ellipse", { class: "base", rx: 5, ry: 2 }, c.g); el("path", { class: "stem", d: "M0 0V-15" }, c.g);
  el("rect", { class: "card", x: -11, y: -29, width: 22, height: 15, rx: 2 }, c.g); el("path", { class: "rec", d: "M-6.5 -24.5H6.5M-6.5 -19H2" }, c.g);
});
const tagAt = (c, v) => { const [x, y] = G.region(IDS[c.lab]); return [x + c.d[0] * v.px, y + c.d[1] * v.px * G.SIN]; };
function plate({ logo, ar, h = 32, lines }) {
  const g = el("g", { class: "plate", filter: "url(#lift)" }, $("#plates")), r = el("rect", { rx: 6 }, g); let w, H;
  if (logo) { let lw = h * ar, lh = h; if (lw > 150) { lw = 150; lh = 150 / ar; } w = lw + 22; H = lh + 16; el("image", { href: `assets/logos/${logo}`, x: -lw / 2, y: -lh / 2, width: lw, height: lh }, g); }
  else { const T = lines.map((L) => { const [[cls, s]] = Object.entries(L), t = el("text", { class: cls }, g); t.textContent = s; return t; }); H = lines.length * 18 + 14; w = Math.max(...T.map((t) => t.getComputedTextLength())) + 28; T.forEach((t, i) => t.setAttribute("y", f1(-H / 2 + 20 + i * 18))); }
  Object.entries({ x: -w / 2, y: -H / 2, width: w, height: H }).forEach(([k, v]) => r.setAttribute(k, f1(v))); return { g, w, H };
}
const VERBUND = [
  { logo: "zalf-iat.png", ar: 1.017, h: 40, at: [14.13, 52.51], A: [912, 250, 1], B: [990, 212, 0.8], C: [868, 200, 0.66] },
  { logo: "hnee.svg", ar: 2.564, h: 48, at: [13.82, 52.83], A: [905, 156, 1] },
  { logo: "atb.png", ar: 3.694, h: 38, at: [13.01, 52.43], A: [905, 342, 1] },
  { logo: "thuenen.svg", ar: 3.536, at: [10.45, 52.3], A: [262, 186, 1] },
  { logo: "kassel.png", ar: 5.161, at: [9.86, 51.34], A: [262, 262, 1] },
  { logo: "jlu.png", ar: 2.795, h: 38, at: [8.68, 50.58], A: [262, 418, 1] },
  { logo: "bonn.svg", ar: 2.513, h: 36, at: [7.1, 50.73], A: [262, 340, 1] },
  { logo: "hgu.png", ar: 3.122, at: [7.97, 49.99], A: [262, 494, 1] },
  { logo: "lfl.png", ar: 1.815, at: [11.73, 48.4], A: [880, 562, 1] },
];
const BEYOND = {
  verbund: { lines: [{ name: "Verbund Reallaborforschung" }, { name: "Agrar- und Ernährungssysteme" }], C: [990, 258, 0.78] },
  gtpf: { logo: "gtpf.svg", ar: 2.151, h: 38, B: [990, 302, 1], C: [990, 332, 0.78] },
  netz: { logo: "netzwerk-reallabore.png", ar: 4.414, h: 30, B: [990, 392, 1], C: [990, 402, 0.78] },
  aep: { logo: "agroecology-partnership.png", ar: 1.939, h: 46, C: [236, 330, 1] },
  safer: { logo: "safer.png", ar: 0.834, h: 48, C: [368, 330, 1] },
  soil: { lines: [{ small: "EU Mission" }, { name: "A Soil Deal for Europe" }], C: [380, 176, 1] },
  medsoil: { lines: [{ name: "MEDSoil+" }, { small: "University of Évora" }], C: [262, 522, 1] },
};
const EVORA = [-7.91, 38.57];
for (const P of [...VERBUND, ...Object.values(BEYOND)]) Object.assign(P, plate(P));
for (const P of VERBUND) { P.pin = el("circle", { class: "pin", r: 3.5 }, $("#pins")); P.leader = el("line", { class: "leader" }, $("#leaders")); P.arc = el("path", { class: "arc", pathLength: 1, "stroke-dasharray": "1 1" }, $("#arcs")); }
const HUB_H = 9, MID = [0, 1].map((i) => VERBUND.reduce((s, P) => s + unit(...P.at)[i], 0) / VERBUND.length);
const hubDot = el("circle", { class: "hub", r: 6 }, $("#pins")), hubLeader = el("line", { class: "leader" }, $("#leaders"));
[...VERBUND].map((P) => { const [x, z] = unit(...P.at); return [P, (Math.atan2(x - MID[0], MID[1] - z) + 2 * Math.PI) % (2 * Math.PI)]; }).sort((a, b) => a[1] - b[1]).forEach(([P], j) => (P.turn = j));
const evoraPin = el("circle", { class: "pin", r: 3.5 }, $("#pins")), evoraLeader = el("line", { class: "leader" }, $("#leaders")), saferLeg = el("line", { class: "leader" }, $("#leaders"));
const LINKS = [
  { to: "gtpf", when: [3, 1.8, 2.6] }, { to: "netz", when: [3, 2.3, 3.1] }, { to: "soil", when: [4, 2.8, 3.6] }, { to: "evora", when: [4, 3.3, 4.1] },
].map((L) => ({ ...L, path: el("path", { class: "link", pathLength: 1, "stroke-dasharray": "1 1" }, $("#links")) }));
const SURVEYS = IDS.map((id, i) => ({ id, when: [4, 2.3 + i * 0.12, 3.0 + i * 0.12], path: el("path", { class: "link planned" }, $("#links")) }));
const PULSES = [...VERBUND, ...LINKS, ...SURVEYS].map(() => el("circle", { class: "pulse", r: 3.6 }, $("#pulses")));
const signA = posterSign({ letter: "a", title: "Data and Modelling<br>Infrastructure for Living Labs", line: "making the data of all our projects usable for wider learning", people: [["Benjamin Black", null]], picture: "explorer-landscape.png" }); $("#sign-a").append(signA);
const signK = posterSign({ letter: "k", title: "Cooperation within and<br>beyond our Living Labs", line: "projects and networks in our Living Labs, and beyond them", people: [["Name to follow", null]], picture: "poster-k.png" }); $("#sign-k").append(signK);
let step = 0, last = null; const since = [0, 0, 0, 0, 0, 0];
function show(n, instant = false) {
  const was = step; step = Math.max(0, Math.min(LAST, n));
  if (instant || step < was) for (let k = 1; k <= LAST; k++) since[k] = k <= step ? 99 : 0;
  else if (step > was) { for (let k = 1; k < step; k++) since[k] = 99; since[step] = 0; }
  if (instant) { document.body.classList.add("instant"); setTimeout(() => document.body.classList.remove("instant"), 60); }
  all("[data-from]").forEach((e) => e.classList.toggle("show", step >= e.dataset.from && step <= e.dataset.to));
}
function draw(dt) {
  const [, t1, t2, t3, t4, t5] = since, k3 = step >= 3 ? ease(0, 2.2, t3) : 0, k4 = step >= 4 ? ease(0, 2.4, t4) : 0;
  const v = (G.frame = k4 > 0 ? lerpView(B, C, k4) : lerpView(A, B, k3)); G.sea = 1 - k3;  G.draw(dt);
  const where = (P) => { const a = P.A || P.B || P.C, b = P.B || a, c = P.C || b, [u, w] = k4 > 0 ? [b, c] : [a, b], k = k4 > 0 ? k4 : k3; return [0, 1, 2].map((i) => mix(u[i], w[i], k)); };
  const put = (P, o) => { if (!show1(P.g, o)) return null; const [x, y, s] = where(P); P.g.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(3)})`); return [x, y, s]; };
  const side = (P, q, p) => [q[0] + (Math.sign(p[0] - q[0]) * P.w * q[2]) / 2, q[1]];
  const edge = (P, q, p) => { const dx = p[0] - q[0], dy = p[1] - q[1], t = Math.min((P.w * q[2]) / 2 / Math.abs(dx || 1e-6), (P.H * q[2]) / 2 / Math.abs(dy || 1e-6)); return [q[0] + dx * t, q[1] + dy * t]; };
  const lead = (line, a, b, o) => { if (!show1(line, o)) return; Object.entries({ x1: a[0], y1: a[1], x2: b[0], y2: b[1] }).forEach(([k, z]) => line.setAttribute(k, f1(z))); };
  show1($("#was"), step === 0 ? 1 : 1 - ease(...ONE.still, t1)); $("#land").style.opacity = step === 0 ? 0 : ease(...ONE.map, t1);
  FLY.forEach((F, i) => {
    const k = step === 0 ? 0 : ease(ONE.fly + i * ONE.flyEach, ONE.fly + i * ONE.flyEach + ONE.flight, t1); if (!show1(F.g, step === 0 ? 1 : 1 - ease(0.72, 1, k))) return;
    const to = G.region(IDS[i]), x = mix(F.c[0], to[0], k), y = mix(F.c[1], to[1], k) - 50 * Math.sin(Math.PI * k), s = mix(1, 0.22, k);
    F.g.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(3)}) translate(${f1(-F.c[0])} ${f1(-F.c[1])})`);
  });
  signA.classList.toggle("show", step === 0);
  const tagScale = v.px / A.px;
  COOP.forEach((c, j) => {
    const s0 = ONE.tags + j * ONE.tagGap, f = step >= 1 ? ease(s0, s0 + ONE.tagFlight, t1) : 0, land = tagAt(c, v), ctl = raise(c.from, land, 0.3);
    if (!show1(c.g, f > 0 ? 1 : 0)) { show1(c.trail, 0); show1(c.ripple, 0); return; }
    const p = f < 1 ? quad(c.from, ctl, land, f) : land; c.g.setAttribute("transform", `translate(${f1(p[0])} ${f1(p[1])}) scale(${(f < 1 ? 1 : tagScale).toFixed(3)})`);
    const after = t1 - (s0 + ONE.tagFlight);
    if (show1(c.trail, f < 1 ? 0.9 : 0.9 * (1 - ease(0, 0.8, after)))) c.trail.setAttribute("d", curve(c.from, [mix(c.from[0], ctl[0], f), mix(c.from[1], ctl[1], f)], p));
    const q = ease(0, 0.7, after); if (show1(c.ripple, f === 1 && q < 1 ? 1 - q : 0)) Object.entries({ cx: land[0], cy: land[1], rx: 4 + 18 * q, ry: (4 + 18 * q) * G.SIN }).forEach(([k, z]) => c.ripple.setAttribute(k, f1(z)));
  });
  const V = BEYOND, home = pin(...VERBUND[0].at), pinR = 3.5 * (0.55 + 0.45 * tagScale), hub = G.screen(MID[0], HUB_H, MID[1]), hubO = step < 2 ? 0 : step === 2 ? ease(0.1, 0.6, t2) : 1;
  V.verbund.A = [hub[0], hub[1] - 10 - V.verbund.H / 2, 1]; V.verbund.B = [hub[0], hub[1] - 9 - (V.verbund.H * 0.9) / 2, 0.9];
  const vb = put(V.verbund, hubO); if (vb) lead(hubLeader, edge(V.verbund, vb, hub), hub, hubO); else show1(hubLeader, 0);
  if (show1(hubDot, hubO)) { hubDot.setAttribute("cx", f1(hub[0])); hubDot.setAttribute("cy", f1(hub[1])); hubDot.setAttribute("r", f1(6 * (0.55 + 0.45 * tagScale))); }
  VERBUND.forEach((P, i) => {
    const s0 = 0.9 + P.turn * 0.3, drawn = step === 2 ? ease(s0, s0 + 0.6, t2) : step > 2 ? 1 : 0;
    const o = step < 2 ? 0 : step === 2 ? ease(s0 + 0.45, s0 + 0.9, t2) : i === 0 ? 1 : 1 - ease(0, 0.7, t3);
    const p = pin(...P.at), at = put(P, o); show1(P.pin, step < 2 ? 0 : step === 2 ? ease(s0 + 0.4, s0 + 0.6, t2) : 1);
    P.pin.setAttribute("cx", f1(p[0])); P.pin.setAttribute("cy", f1(p[1])); P.pin.setAttribute("r", f1(pinR)); P.p = p;
    if (at) lead(P.leader, side(P, at, p), p, o); else show1(P.leader, 0);
    if (show1(P.arc, drawn > 0 ? 1 : 0)) { P.ctl = [(hub[0] + p[0]) / 2, (hub[1] + p[1]) / 2]; P.arc.setAttribute("d", curve(hub, P.ctl, p)); P.arc.setAttribute("stroke-dashoffset", (1 - drawn).toFixed(3)); }
  });
  VERBUND[0].pin.classList.toggle("home", step >= 3);
  show1(EU, step < 3 ? 0 : step === 3 ? ease(0.3, 1.8, t3) : 1); show1($("#dach"), step === 3 ? ease(1, 2, t3) : step === 4 ? 1 - ease(0, 1.2, t4) : 0);
  if (step >= 3) { const [a, b, c, d, e, f] = floorMatrix(); $("#dach").setAttribute("transform", `matrix(${css([a, b, c, d, e, f])})`);
    EU.style.transform = `matrix(${css([a / RES, b / RES, c / RES, d / RES, a * X0 + c * Z0 + e, b * X0 + d * Z0 + f]).replaceAll(" ", ", ")})`; }
  const seen = { gtpf: step === 3 ? ease(2.4, 2.9, t3) : step > 3 ? 1 : 0, netz: step === 3 ? ease(2.9, 3.4, t3) : step > 3 ? 1 : 0,
    safer: step === 4 ? ease(2.9, 3.4, t4) : step > 4 ? 1 : 0, aep: step === 4 ? ease(3.3, 3.8, t4) : step > 4 ? 1 : 0,
    soil: step === 4 ? ease(3.4, 3.9, t4) : step > 4 ? 1 : 0, medsoil: step === 4 ? ease(4.1, 4.6, t4) : step > 4 ? 1 : 0 };
  const at = Object.fromEntries(Object.entries(seen).map(([k, o]) => [k, put(V[k], o)]));
  const evora = onFloor(...EVORA), evoraSeen = step === 4 ? ease(3.9, 4.2, t4) : step > 4 ? 1 : 0;
  if (show1(evoraPin, evoraSeen)) { evoraPin.setAttribute("cx", f1(evora[0])); evoraPin.setAttribute("cy", f1(evora[1])); }
  if (at.medsoil) lead(evoraLeader, side(V.medsoil, at.medsoil, evora), evora, seen.medsoil); else show1(evoraLeader, 0);
  if (at.safer && at.aep) lead(saferLeg, side(V.safer, at.safer, at.aep), side(V.aep, at.aep, at.safer), seen.aep); else show1(saferLeg, 0);
  LINKS.forEach((L) => {
    const [s, a, b] = L.when, k = step < s ? 0 : step === s ? ease(a, b, since[s]) : 1, P = V[L.to];
    if (!show1(L.path, k > 0 ? 1 : 0)) return;
    L.end = L.to === "evora" ? evora : side(P, where(P), home); L.ctl = raise(home, L.end, 0.22);
    L.path.setAttribute("d", curve(home, L.ctl, L.end)); L.path.setAttribute("stroke-dashoffset", (1 - k).toFixed(3));
  });
  SURVEYS.forEach((S) => {
    const [s, a, b] = S.when, k = step < s ? 0 : step === s ? ease(a, b, since[s]) : 1;
    if (!show1(S.path, k > 0 ? 1 : 0)) return;
    S.from = G.region(S.id); S.end = side(V.safer, where(V.safer), S.from); S.ctl = raise(S.from, S.end, 0.12);
    S.path.setAttribute("d", curve(S.from, [mix(S.from[0], S.ctl[0], k), mix(S.from[1], S.ctl[1], k)], quad(S.from, S.ctl, S.end, k)));
  });
  const runs = [...VERBUND.map((P) => [hub, P.ctl, P.p]), ...LINKS.map((L) => [home, L.ctl, L.end]), ...SURVEYS.map((S) => [S.from, S.ctl, S.end])];
  PULSES.forEach((c, j) => {
    const u = step === 5 && t5 > 0.4 ? (((t5 - 0.4) / 2.6 + j * 0.04) % 1) : -1, r = runs[j];
    if (!show1(c, u >= 0 && r[1] ? Math.sin(Math.PI * u) : 0)) return; const p = quad(...r, u); c.setAttribute("cx", f1(p[0])); c.setAttribute("cy", f1(p[1]));
  });
  $("#mark").classList.toggle("both", step === 5 && t5 > 0.5);
  signK.classList.toggle("show", (step === 4 && t4 > 4.8) || step === 5);
}

function run() {
  function frame(now) {
    const dt = last === null ? 0 : Math.max(0, Math.min(0.1, (now - last) / 1000)); last = now;
    for (let k = 1; k <= step; k++) since[k] = Math.min(99, since[k] + dt);
    draw(dt); requestAnimationFrame(frame);
  }
  $("#wait").remove(); show(Number(location.hash.slice(1)) || 0, true); requestAnimationFrame(frame);
  addEventListener("keydown", (e) => { if (["ArrowRight", " ", "PageDown"].includes(e.key)) { e.preventDefault(); show(step + 1); } if (["ArrowLeft", "PageUp"].includes(e.key)) show(step - 1); });
  $("#stage").addEventListener("click", () => show(step + 1));
}
run();
