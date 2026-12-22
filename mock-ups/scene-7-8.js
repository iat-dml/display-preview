const $ = (q) => document.querySelector(q), all = (q) => document.querySelectorAll(q), clamp = (t) => Math.min(1, Math.max(0, t)), LAST = 2;
const ease = (a, b, k) => { const t = clamp((k - a) / (b - a)); return t * t * (3 - 2 * t); };
function fit() { const k = Math.min(innerWidth / 1200, innerHeight / 675); $("#stage").style.transform = `scale(${k}) translate(-50%, -50%)`; } fit(); addEventListener("resize", fit);
const P = makePolicy($("#land"), 1200, 675), { FOOT: O, PV, SHEET } = P;
const h = posterSign({ letter: "h", title: "Policy Labs", line: "how innovations might function in a policy and regulatory setting", people: [["Name to follow", null]], picture: "poster-h.png" }); $("#sign-h").append(h);
const RED = "#b5533c", TEAL = "#356259", SLATE = "#465555";
const ONE = { down: 1.6, look: [0.6, 1.8], rise: [1.5, 2.3], clash: [2.1, 2.6], pulse: 2.6, end: 3.4 };
const TWO = { trace: [2.9, 3.9], lift: [3.9, 4.5], fit: [4.5, 5.3], back: [5.4, 6.0], talk: 6.1, sign: 6.1, end: 6.7 };
const box = (x, y, w, d, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${d}" ${more}/>`, F = box(O.x0, O.z0, O.x1 - O.x0, O.z1 - O.z0);
const bars = (c, o) => PV.zs.map((z) => box(PV.x0 - 0.15, z - 0.5, PV.x1 - PV.x0 + 0.3, 1, `fill="${c}" fill-opacity="${o}"`)).join("");
const ARABLE = [[-8, -3.9, 10.1, 11.9], [2.9, -3.9, 5.1, 11.9]];
$("#plan").innerHTML = `<defs>
  <pattern id="crop" patternUnits="userSpaceOnUse" width=".7" height=".7" patternTransform="rotate(45)"><line x1=".35" y1="0" x2=".35" y2=".7" stroke="#cdbf8c" stroke-width=".07"/></pattern>
  <pattern id="wood" patternUnits="userSpaceOnUse" width="1.1" height="1.1"><circle cx=".55" cy=".55" r=".24" fill="none" stroke="#7f9868" stroke-width=".07"/></pattern></defs>
<g id="sheet">
  ${box(-8, -8, 16, 16, 'fill="#f8f6ef" fill-opacity=".5"')}${box(-8, -8, 16, 3.4, 'fill="#dfe8d2" fill-opacity=".55"')}${box(-8, -8, 16, 3.4, 'fill="url(#wood)"')}
  ${ARABLE.map(([x, y, w, d]) => box(x, y, w, d, 'fill="#f0e9cd" fill-opacity=".55"') + box(x, y, w, d, 'fill="url(#crop)"')).join("")}
  <path d="M-8 -4.6H8M-8 -3.9H2.1M2.9 -3.9H8M2.1 -3.9V8M2.9 -3.9V8" stroke="#b9ae90" stroke-width=".06" fill="none"/><path d="M-2.6 -3.9V8" stroke="#8a8f86" stroke-width=".07"/>
  <circle cx="5.6" cy="-6.3" r="2.6" fill="none" stroke="#8a9a94" stroke-width=".07" stroke-dasharray=".3 .25"/><circle cx="5.6" cy="-6.3" r=".5" fill="#fff" stroke="${SLATE}" stroke-width=".08"/>
  <path d="M5.6 -6.3v-.38M5.6 -6.3l.33 .19M5.6 -6.3l-.33 .19" stroke="${SLATE}" stroke-width=".07"/>
  <text x="-7.3" y="7.5" font-size="1.9" fill="${SLATE}">§</text>
  <g transform="translate(4.6 5.3)">${box(0, 0, 3, 2.4, `fill="#fff" stroke="${SLATE}" stroke-width=".05"`)}${box(0.3, 0.3, 0.55, 0.4, 'fill="#dfe8d2"')}${box(0.3, 0.95, 0.55, 0.4, 'fill="#f0e9cd"')}${box(0.3, 1.6, 0.55, 0.4, 'fill="none" stroke="#8a9a94" stroke-width=".05" stroke-dasharray=".12 .1"')}
    <path d="M1.1 .5H2.6M1.1 1.15H2.4M1.1 1.8H2.6" stroke="#a7aea9" stroke-width=".07"/></g>
  ${box(-8, -8, 16, 16, `fill="none" stroke="${SLATE}" stroke-width=".08"`)}
  <g id="hole">${F.replace("/>", ' fill="#fff" stroke="#8a9590" stroke-width=".06" stroke-dasharray=".25 .2"/>')}</g>
</g>
<g id="piece">
  ${F.replace("/>", ' fill="#f0e9cd"/>')}${F.replace("/>", ' fill="url(#crop)"/>')}
  <g id="red">${F.replace("/>", ` id="red-area" fill="${RED}" fill-opacity=".2" stroke="${RED}" stroke-width=".14"/>`)}${bars(RED, 0.5)}</g>
  <g id="new">${F.replace("/>", ' fill="#e2eee9"/>')}${F.replace("/>", ' fill="url(#crop)"/>')}${bars(TEAL, 0.8)}</g>
  ${F.replace("/>", ` id="frame" fill="none" stroke="${TEAL}" stroke-width=".24" pathLength="1" stroke-dasharray="1 1"/>`)}
</g>`;
const SHEETG = $("#sheet"), PIECE = $("#piece"), RED_G = $("#red"), RED_A = $("#red-area"), NEW = $("#new"), FRAME = $("#frame"), HOLE = $("#hole");
const basis = (Y) => { const o = P.screen(0, Y, 0), a = P.screen(1, Y, 0), c = P.screen(0, Y, 1); return `matrix(${a[0] - o[0]} ${a[1] - o[1]} ${c[0] - o[0]} ${c[1] - o[1]} ${o[0]} ${o[1]})`; };
const NS = "http://www.w3.org/2000/svg", line = (cls) => { const e = document.createElementNS(NS, "line"); e.setAttribute("class", cls); $("#under").append(e); return e; };
const CORNERS = [[-8, 8], [8, 8], [8, -8]].map(([x, z]) => ({ x, z, e: line("corner") })), TOP = 1.75;
const RISE = [[O.x0, O.z1], [O.x1, O.z1], [O.x1, O.z0]].map(([x, z]) => ({ x, z, e: line("rise") }));
const set = (e, [x1, y1], [x2, y2]) => { e.setAttribute("x1", x1); e.setAttribute("y1", y1); e.setAttribute("x2", x2); e.setAttribute("y2", y2); };

let step = 0, t1 = 0, t2 = 0, last = null;
function show(n, instant = false) {
  step = Math.max(0, Math.min(LAST, n));
  if (instant) { t1 = step > 0 ? 99 : 0; t2 = step > 1 ? 99 : 0; }
  all("[data-from]").forEach((e) => e.classList.toggle("show", step >= e.dataset.from && step <= e.dataset.to));
}
function frame(now) {
  const dt = last === null ? 0 : Math.max(0, Math.min(0.1, (now - last) / 1000)); last = now;
  t1 = step > 0 ? Math.min(99, t1 + dt) : Math.max(0, Math.min(t1, ONE.end) - dt * 4); t2 = step > 1 ? Math.min(99, t2 + dt) : Math.max(0, Math.min(t2, TWO.end) - dt * 6);
  const down = ease(0, ONE.down, t1), Y = SHEET + 14 * (1 - down), seen = clamp(t1 / 0.7);
  const lift = 1.6 * (ease(...TWO.lift, t2) - ease(...TWO.back, t2)), fit = ease(...TWO.fit, t2), trace = ease(...TWO.trace, t2);
  const S = P.draw(dt, { up: ease(...ONE.look, t1), come: t2, talk: t2 > TWO.talk ? 1 : 0 });
  const o = (k) => Math.max(0.003, k);
  $("#plan").style.opacity = o(seen); SHEETG.setAttribute("transform", basis(Y)); PIECE.setAttribute("transform", basis(Y + lift));
  const clash = ease(...ONE.clash, t1), pulse = Math.sin(Math.PI * clamp((t1 - ONE.pulse) / 0.7));
  RED_G.style.opacity = o(clash * (1 - fit)); RED_A.setAttribute("fill-opacity", 0.2 + 0.3 * pulse); NEW.style.opacity = o(fit);
  FRAME.style.strokeDashoffset = 1 - trace; FRAME.style.opacity = o(trace > 0 ? 1 : 0); HOLE.style.opacity = o(clamp(lift / 0.3));
  for (const c of CORNERS) { set(c.e, P.screen(c.x, 0.1, c.z), P.screen(c.x, Y, c.z)); c.e.style.opacity = 0.8 * seen; }
  const rise = ease(...ONE.rise, t1);
  for (const r of RISE) { set(r.e, P.screen(r.x, TOP, r.z), P.screen(r.x, TOP + rise * (Y + lift - TOP), r.z)); r.e.style.opacity = rise > 0 ? 1 : 0; r.e.style.stroke = fit > 0.5 ? TEAL : RED; }
  h.classList.toggle("show", step === 2 && t2 > TWO.sign && S.arrived);
  requestAnimationFrame(frame);
}
$("#wait").remove(); show(Number(location.hash.slice(1)) || 0, true); requestAnimationFrame(frame);
addEventListener("keydown", (e) => { if (["ArrowRight", " ", "PageDown"].includes(e.key)) { e.preventDefault(); show(step + 1); } if (["ArrowLeft", "PageUp"].includes(e.key)) show(step - 1); });
$("#stage").addEventListener("click", () => show(step + 1));
