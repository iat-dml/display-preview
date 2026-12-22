const $ = (q) => document.querySelector(q), all = (q) => document.querySelectorAll(q), clamp = (t) => Math.min(1, Math.max(0, t)), LAST = 5;
const ease = (a, b, k) => { const t = clamp((k - a) / (b - a)); return t * t * (3 - 2 * t); }, set = (e, o) => { for (const k in o) e.setAttribute(k, o[k]); };
function fit() { const k = Math.min(innerWidth / 1200, innerHeight / 675); $("#stage").style.transform = `scale(${k}) translate(-50%, -50%)`; } fit(); addEventListener("resize", fit);
const ONE = { words: [0, 0.5], green: [0.35, 1.35], grow: [0.25, 1.45], pale: [1.0, 1.6], kind: [1.35, 1.8], aim: [1.7, 2.15], ask: [2.05, 2.7] };
const TWO = { panel: [0, 0.6], kind: [0.25, 0.7], aim: [0.6, 1.05], ask: [0.95, 1.6] };
const THREE = { move: [0, 1.2], land: [0.6, 1.6], band: [1.2, 2.3] };
const FOUR = { weave: [0, 0.7], strand: 1.0, start: [0.55, 1.45, 2.35], name: 0.65, dots: 3.4 };
const FIVE = { pale: [0, 0.8], line: [0.3, 1.0] };
const D = makeDomains($("#domains"));
const CHIPS = (() => { const s = $("#stage").getBoundingClientRect(), k = s.width / 1200, q = ["#q .in", "#q .on"].map((id) => { const b = $(id).getBoundingClientRect(); return [(b.left - s.left) / k, (b.top - s.top) / k, b.width / k, b.height / k]; });
  const pen = document.createElement("canvas").getContext("2d"); pen.font = '600 49.2px "Segoe UI", sans-serif'; const m = pen.measureText("in"), up = m.fontBoundingBoxAscent;
  return D.small(q.map((r) => [...r, 5.9]), q.map(([x, y]) => [x + 5.9, y + up, 49.2])); })();
const J = [604, 300], X0 = 494, R = 15, TURN = (2 * Math.PI) / 3, STRANDS = [
  { name: ["Environmental conditions"], colour: "var(--environment)", at: [1166, 74, "end"], d: `M1081.5 292.3C1081 10 592 10 ${J[0]} ${J[1] - 12}` },
  { name: ["Socio-economic conditions", "and actor constellations"], colour: "var(--society)", at: [650, 176, "start"], d: `M755.8 348C725 310 680 300 ${J[0]} ${J[1]}` },
  { name: ["Institutional conditions"], colour: "var(--institutions)", at: [1166, 612, "end"], d: `M968.6 448C930 660 604 660 ${J[0]} ${J[1] + 12}` },
];
const text = (s, x, y, cls, to) => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${to}">${s}</text>`;
let html = "";
for (const i of [0, 2, 1]) { const S = STRANDS[i], [sx, sy] = S.d.slice(1).split("C")[0].split(" "), [x, y, to] = S.at;
  html += `<g class="strand" id="s${i}"><path class="halo" pathLength="1" d="${S.d}"/><path class="core" pathLength="1" style="stroke:${S.colour}" d="${S.d}"/><circle class="foot" cx="${sx}" cy="${sy}" r="9" style="fill:${S.colour}" stroke="#fff" stroke-width="2.5"/>
    <circle class="dot" r="5" fill="#fff" style="stroke:${S.colour}" stroke-width="2"><animateMotion dur="${3.4 + i * 0.5}s" repeatCount="indefinite" path="${S.d}"/></circle></g><g id="n${i}">${text(S.name[0], x, y, "name", to)}${S.name[1] ? text(S.name[1], x, y + 24, "more", to) : ""}</g>`; }
{ const N = 56, segs = []; [0, 1, 2].forEach((i, k) => { const at = (j) => { const t = j / N, a = -Math.PI / 2 + k * TURN + t * 4 * Math.PI, grow = Math.min(1, t * 4), y0 = (k - 1) * 12; return [J[0] - t * (J[0] - X0), J[1] + y0 * (1 - grow) + R * Math.sin(a) * grow, Math.cos(a)]; };
    for (let j = 0; j < N; j++) { const a = at(j), b = at(j + 1); segs.push({ z: a[2], i, d: `M${a[0]} ${a[1]}L${b[0]} ${b[1]}` }); } });
  html += '<g id="weave" clip-path="url(#weaving)">' + segs.sort((a, b) => a.z - b.z).map((s) => `<path stroke="#fff" stroke-width="9" style="stroke-linecap:butt" d="${s.d}"/><path style="stroke:${STRANDS[s.i].colour}" stroke-width="6" d="${s.d}"/>`).join("") + "</g>"; }
$("#strands").innerHTML = html;
const l1 = $("#l1"), PLACE = [l1.getStartPositionOfChar(18).x, l1.getEndPositionOfChar(28).x]; $("#under").setAttribute("x", PLACE[0]);

let step = 0, last = null; const since = [0, 0, 0, 0, 0, 0];
function show(n, instant = false) {
  const was = step; step = Math.max(0, Math.min(LAST, n));
  if (instant || step < was) for (let k = 1; k <= LAST; k++) since[k] = k <= step ? 99 : 0;
  else if (step > was) { for (let k = 1; k < step; k++) since[k] = 99; since[step] = 0; }
}
const see = (e, o) => { e.style.opacity = o; e.style.display = o > 0.002 ? "" : "none"; };
function frame(now) {
  const dt = last === null ? 0 : Math.max(0, Math.min(0.1, (now - last) / 1000)); last = now; for (let k = 1; k <= step; k++) since[k] = Math.min(99, since[k] + dt);
  const [, t1, t2, t3, t4, t5] = since, pale = 1 - 0.78 * ease(...FIVE.pale, t5);
  const words = 1 - ease(...ONE.words, t1); $("#q").style.opacity = $("#logo").style.opacity = words; see($("#green"), 1 - ease(...ONE.green, t1));
  const on = ease(...TWO.panel, t2), dim = 1 - 0.55 * ease(...ONE.pale, t1) * (1 - on), look = [{ panel: 1, word: 1, kind: ease(...ONE.kind, t1), aim: ease(...ONE.aim, t1), ask: ease(...ONE.ask, t1) }, { panel: dim, word: dim, kind: ease(...TWO.kind, t2), aim: ease(...TWO.aim, t2), ask: ease(...TWO.ask, t2) }];
  if (t3 > 0) D.draw(D.big, D.left, ease(...THREE.move, t3), look); else D.draw(CHIPS, D.big, ease(...ONE.grow, t1), look);
  D.root.style.opacity = $("#picture").style.opacity = pale;
  const land = ease(...THREE.land, t3); see($("#land"), land); $("#land").setAttribute("transform", `translate(${(36 * (1 - land)).toFixed(1)} 0)`);
  const band = ease(...THREE.band, t3); see($("#band"), band > 0 ? 1 : 0); $("#reveal rect").setAttribute("width", 512 * band); all("#band .dim").forEach((e) => (e.style.fillOpacity = 1 - 0.72 * ease(...FIVE.pale, t5))); $("#under").setAttribute("width", (PLACE[1] - PLACE[0]) * ease(...FIVE.line, t5));
  see($("#strands"), t4 > 0 ? 1 : 0); $("#weaving rect").setAttribute("width", 130 * ease(...FOUR.weave, t4)); see($(".rule"), ease(FOUR.start[2] + 0.5, FOUR.start[2] + 1.1, t4));
  STRANDS.forEach((_, i) => { const a = FOUR.start[i], k = ease(a, a + FOUR.strand, t4), g = $(`#s${i}`); see(g, k); g.querySelectorAll("path").forEach((p) => (p.style.strokeDashoffset = k - 1)); see(g.querySelector(".foot"), ease(a + FOUR.strand - 0.15, a + FOUR.strand + 0.15, t4)); see(g.querySelector(".dot"), ease(FOUR.dots, FOUR.dots + 0.4, t4) * (1 - ease(...FIVE.pale, t5))); see($(`#n${i}`), ease(a + FOUR.name, a + FOUR.name + 0.4, t4)); });
  requestAnimationFrame(frame);
}
if (location.hash) show(Number(location.hash.slice(1)) || 0, true); else { show(1); since[1] = -0.3; }
requestAnimationFrame(frame);
const alone = parent === window;
const next = () => { if (step === LAST && alone) location.href = "scene-7-3.html"; else show(step + 1); }, back = () => { if (step === 0 && alone) location.href = "scene-7-1.html#3"; else show(step - 1); };
addEventListener("keydown", (e) => { if (["ArrowRight", " ", "PageDown"].includes(e.key)) { e.preventDefault(); next(); } if (["ArrowLeft", "PageUp"].includes(e.key)) back(); });
$("#stage").addEventListener("click", next);
