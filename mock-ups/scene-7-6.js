const $ = (q) => document.querySelector(q), all = (q) => document.querySelectorAll(q), clamp = (t) => Math.min(1, Math.max(0, t)), mix = (a, b, t) => a + (b - a) * t, LAST = 3;
function fit() { const k = Math.min(innerWidth / 1200, innerHeight / 675); $("#stage").style.transform = `scale(${k}) translate(-50%, -50%)`; } fit(); addEventListener("resize", fit);
const F = makeFields($("#land"), $("#table"), 1200, 675);
const c = posterSign({ letter: "c", title: "Zukunft Land and its network managers", line: "with the visions of the five Living Labs", people: [["Nina Hagemann", null]], picture: "zukunft-land.svg" }); $("#sign-c").append(c);
const d = posterSign({ letter: "d", title: "Innovation Fields", line: "a shared space for co-design across the Living Labs", people: [["Name to follow", null]], picture: "poster-d.png" }); $("#sign-d").append(d);
const LABS = ["Rheingau", "Hessian Low<br>Mountain Range", "North Hessian<br>Loess Plain", "Havelland", "East<br>Brandenburg"], ABOVE = [14.5, 13, 10, 8.5, 10.5];
$("#names").innerHTML = LABS.map((n) => `<span>${n}</span>`).join(""); const NAMES = [...all("#names span")];
$("#labels").innerHTML = F.FIELDS.map((f) => `<span>${f.name}</span>`).join(""); const LABELS = [...all("#labels span")];
const NS = "http://www.w3.org/2000/svg", make = (tag, cls) => { const e = document.createElementNS(NS, tag); e.setAttribute("class", cls); $("#lines").append(e); return e; };
let LINKS = null;
const GROWN = F.begins(F.FIELDS.length - 1) + F.PLAN.model + 0.3, MET = F.people[F.people.length - 1] + F.PLAN.walk + 0.3;

let step = 0, go = 0, grow = 0, meet = 0, leave = 0, last = null;
function show(n, instant = false) {
  step = Math.max(0, Math.min(LAST, n));
  if (instant) { go = step > 0 ? 1 : 0; leave = step > 0 ? 99 : 0; grow = step > 1 ? 99 : 0; meet = step > 2 ? 99 : 0; }
  all("[data-from]").forEach((e) => e.classList.toggle("show", step >= e.dataset.from && step <= e.dataset.to)); c.classList.toggle("show", step === 0);
}
function curve([x1, y1], T) {
  const a = Math.atan2((T.y - y1) / 0.57735, x1 - T.x), xq = T.x + 0.8 * T.rx * Math.cos(a), yq = T.y - 0.8 * T.ry * Math.sin(a), dy = Math.max(60, yq - y1);
  return `M${x1} ${y1}C${x1} ${y1 + dy * 0.45} ${mix(xq, x1, 0.12)} ${yq - dy * 0.75} ${xq} ${yq}`;
}
function frame(now) {
  const dt = last === null ? 0 : Math.max(0, Math.min(0.1, (now - last) / 1000)); last = now;
  go = clamp(go + (step > 0 ? dt / 2.6 : -dt / 1.2)); leave = step > 0 ? Math.min(99, leave + dt) : 0;
  grow = step > 1 ? Math.min(99, grow + dt) : Math.max(0, Math.min(grow, GROWN) - dt * 12); if (step > 2 && grow < GROWN) grow = GROWN;
  meet = step > 2 ? Math.min(99, meet + dt) : Math.max(0, Math.min(meet, MET) - dt * 6);
  const S = F.draw(dt, { go, grow, meet, leave });
  const up = go >= 0.5 ? 1 : 0, seen = up ? clamp((go - 0.7) / 0.3) : 1 - clamp((go - 0.05) / 0.25);
  NAMES.forEach((e, n) => { const [x, y] = S.blocks[n]; e.style.opacity = seen; e.style.transform = `translate(${x}px, ${y + (up ? -ABOVE[n] : 11.1) * S.px}px) translateY(${-100 * up}%)`; });
  LABELS.forEach((e, i) => { const m = S.models[i], [, y] = m.at, left = m.slot > 90 && m.slot < 270;
    e.style.textAlign = left ? "right" : "left"; e.style.transform = `translate(${S.table.x + (left ? -1 : 1) * (S.table.rx + 14)}px, ${y}px) translate(${left ? "-100%" : "0%"}, -50%)`; e.style.opacity = clamp((m.k - 0.3) / 0.5); });
  if (!LINKS) LINKS = S.plots.map(() => ({ path: make("path", "line"), dot: make("circle", "dot"), flash: make("ellipse", "flash") }));
  S.plots.forEach((p, j) => { const L = LINKS[j], [x, y] = p.at;
    L.path.setAttribute("d", curve(p.at, S.table)); L.path.setAttribute("pathLength", 1); L.path.style.strokeDashoffset = 1 - p.line; L.path.style.opacity = p.line > 0 ? 1 : 0;
    L.dot.setAttribute("cx", x); L.dot.setAttribute("cy", y); L.dot.setAttribute("r", 4); L.dot.style.opacity = p.line > 0 ? 1 : 0;
    const f = p.k > 0 && p.k < 1 ? p.k : 0; L.flash.setAttribute("cx", x); L.flash.setAttribute("cy", y + 0.25 * p.r); L.flash.setAttribute("rx", p.r * (0.3 + 0.9 * f)); L.flash.setAttribute("ry", p.r * (0.3 + 0.9 * f) * 0.58); L.flash.style.opacity = f > 0 ? (1 - f) * 0.9 : 0; });
  d.classList.toggle("show", step === 3 && meet > MET - 0.6);
  requestAnimationFrame(frame);
}
F.draw(0, { go: 0, grow: 0, meet: 0, leave: 0 }); F.draw(0, { go: 1, grow: 99, meet: 99, leave: 99 });
$("#wait").remove(); show(Number(location.hash.slice(1)) || 0, true); requestAnimationFrame(frame);
addEventListener("keydown", (e) => { if (["ArrowRight", " ", "PageDown"].includes(e.key)) { e.preventDefault(); show(step + 1); } if (["ArrowLeft", "PageUp"].includes(e.key)) show(step - 1); });
$("#stage").addEventListener("click", () => show(step + 1));
