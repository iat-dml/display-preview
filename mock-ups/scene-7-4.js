const $ = (q) => document.querySelector(q), all = (q) => document.querySelectorAll(q), clamp = (t) => Math.min(1, Math.max(0, t)), ease = (t) => t * t * (3 - 2 * t), mix = (a, b, t) => a + (b - a) * t, LAST = 4;
function fit() { const k = Math.min(innerWidth / 1200, innerHeight / 675); $("#stage").style.transform = `scale(${k}) translate(-50%, -50%)`; } fit(); addEventListener("resize", fit);
const N = makeNetwork($("#net"), 1200, 675), G = makePeople($("#germany"), 1200, 675), view = explorerView($("#stage")), C = G.crew; G.lit = true; EXPLORER.region = G.flatRegion("east-brandenburg"); $("#stage").append($("#sign-a"));
const a = posterSign({ letter: "a", title: "Data and Modelling<br>Infrastructure for Living Labs", line: "with the Living Lab Explorer to try out", people: [["Benjamin Black", null]], picture: "explorer-landscape.png" }); $("#sign-a").append(a);
const b = posterSign({ letter: "b", title: "The people in our Living Labs", line: "Social network analysis", people: [["Name to come", null]], picture: "network-analysis.png" }); $("#sign-b").append(b);
const c = posterSign({ letter: "c", title: "Zukunft Land and its network managers", people: [], picture: "zukunft-land.svg" }); $("#sign-c").append(c);
const TEAM = [["Kristina Heilemann", null], ["N. N.", null], ["Silke Flörke", null], ["Sebastian Rogga", null], ["Julia Gunnoltz", null], ["Nina Hagemann", null]];
$("#team").innerHTML = TEAM.map((p, i) => `<figure class="${i < 5 ? "manager" : "head"}" style="left:${i < 5 ? i * 76 : 430}px;--wait:${i < 5 ? 0.35 + i * 0.3 : 0.75}s">${portrait(p)}<figcaption>${p[0].startsWith("N.") ? p[0] : p[0].replace(" ", "<br>")}</figcaption></figure>`).join("");
$("#types").innerHTML = ["Farmers", "Businesses", "Policy makers", "Associations", "Researchers"].map((n, i) => `<span style="left:${G.row[i][0]}px;top:${G.row[i][1] + 12}px;--wait:${0.3 + i * 0.18}s">${n}</span>`).join("");
const UNIT = 40 / 12.25, MID = LANDS[N.HOME].mid, WIDE = G.WIDE, HOME = [WIDE.x + MID[0] * WIDE.px, WIDE.y + MID[1] * WIDE.px * G.SIN], FIRST = G.first.map(([x, y]) => [x - HOME[0], y - HOME[1]]);
function views(s) {
  const p1 = N.BLOCK.px, p0 = WIDE.px / UNIT, px = Math.exp(mix(Math.log(p0), Math.log(p1), s)), k = (px - p0) / (p1 - p0), x = mix(HOME[0], N.BLOCK.x, k), y = mix(HOME[1], N.BLOCK.y, k), g = px * UNIT; return [{ px, x, y }, { px: g, x: x - MID[0] * g, y: y - MID[1] * g * G.SIN }]; }

let step = 0, zoom = 0, away = 0, last = null, talks = 0;
function show(n, instant = false) {
  step = Math.max(0, Math.min(LAST, n)); G.go(null, { instant, map: step === 0 });
  if (instant) { zoom = step > 3 ? 1 : 0; away = step ? 1 : 0; C.others = step ? 9 : 0; C.managers = step > 1 ? 9 : 0; C.row = step === 1 ? 9 : 0; C.links = step === 3 ? 9 : 0; talks = step > 3 ? 99 : 0; }
  const on = (q, yes) => $(q).classList.toggle("show", yes); a.classList.toggle("show", step === 0); c.classList.toggle("show", step === 3); on("#mark", step > 0); all(".say").forEach((e) => e.classList.toggle("show", step >= e.dataset.from && step <= e.dataset.to));
  on("#logo", step === 3); all(".manager").forEach((e) => e.classList.toggle("show", step === 2 || step === 3)); on("#team .head", step === 3); on("#place", step === 4);
}
const run = (v, on, dt, max, back = 8) => (on ? Math.min(99, v + dt) : Math.max(0, Math.min(v, max) - dt * back));
function frame(now) {
  const dt = last === null ? 0 : Math.max(0, Math.min(0.1, (now - last) / 1000)); last = now;
  away = clamp(away + (step ? dt / 0.9 : G.flat > 0.98 ? -dt / 0.9 : 0)); if (away < 1 || step === 0) { view.draw(99, away); view.el.style.display = ""; } else view.el.style.display = "none";
  zoom = clamp(zoom + (step > 3 ? dt / 2.4 : talks > 0.5 ? 0 : -dt / 1.8)); const s = ease(zoom), [n, g] = views(s), near = s > 0 || step > 3, up = G.flat < 0.03 && away === 1;
  C.others = run(C.others, step > 0 && up, dt, 2); C.row = run(C.row, step === 1 && up, dt, 1.6, 5); C.managers = run(C.managers, step > 1 && up, dt, 2.9); C.links = run(C.links, step === 3, dt, 2.2, 5); C.hide = near ? N.HOME : null;
  $("#types").classList.toggle("show", step === 1 && up); talks = run(talks, step > 3 && zoom > 0.85, dt, N.PLAN.all, 30); b.classList.toggle("show", step > 3 && talks > 2.5);
  $("#net").style.opacity = near ? 1 : 0; if (near) N.draw(dt, { view: n, near: zoom, first: FIRST, lift: 0.4 * UNIT, talks });
  const far = 1 - clamp((s - 0.16) / 0.5); $("#germany").style.opacity = far; if (far > 0) { G.frame = g; G.draw(step === 1 && away < 0.7 ? 0 : dt); }
  const q = near && step > 3 ? N.bubble : null; if (q) { $("#bubble").style.transform = `translate(${q.x + (q.side > 0 ? -6 : -40)}px, ${q.y - 26}px)`; $("#bubble path").setAttribute("transform", q.side > 0 ? "" : "translate(46 0) scale(-1 1)"); } $("#bubble").style.opacity = q ? 1 : 0;
  requestAnimationFrame(frame);
}
N.draw(0, { view: N.BLOCK, near: 1, first: FIRST, lift: 0, talks: 99 }); Object.assign(C, { managers: 9, others: 9, links: 9, row: 9 }); G.frame = WIDE; G.draw(0);
$("#wait").remove(); show(Number(location.hash.slice(1)) || 0, true); requestAnimationFrame(frame);
addEventListener("keydown", (e) => { if (["ArrowRight", " ", "PageDown"].includes(e.key)) { e.preventDefault(); show(step + 1); } if (["ArrowLeft", "PageUp"].includes(e.key)) show(step - 1); });
$("#stage").addEventListener("click", () => show(step + 1));
