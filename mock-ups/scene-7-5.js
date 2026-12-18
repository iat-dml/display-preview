const $ = (q) => document.querySelector(q), all = (q) => document.querySelectorAll(q), clamp = (t) => Math.min(1, Math.max(0, t)), ease = (t) => t * t * (3 - 2 * t), mix = (a, b, t) => a + (b - a) * t, LAST = 4;
function fit() { const k = Math.min(innerWidth / 1200, innerHeight / 675); $("#stage").style.transform = `scale(${k}) translate(-50%, -50%)`; } fit(); addEventListener("resize", fit);
const N = makeNetwork($("#net"), 1200, 675), V = makeVision($("#land"), 1200, 675), NOW = new Date().getFullYear(), THEN = 2040;
const c = posterSign({ letter: "c", title: "Zukunft Land and its network managers", line: "with the visions of the five Living Labs", people: [["Nina Hagemann", null]], picture: "zukunft-land.svg" }); $("#sign-c").append(c);
const KEPT = "sustainable and resilient agricultural and food systems".split(" ");
all("q").forEach((q) => { q.innerHTML = KEPT.map((x) => `<span>${x}</span>`).join(" "); }); $("#kept").innerHTML = KEPT.map((x) => `<span>${x}</span>`).join("");
const places = (q) => { const s = $("#stage").getBoundingClientRect(), k = s.width / 1200; return [...all(`${q} q span`)].map((e) => { const b = e.getBoundingClientRect(); return [(b.left - s.left) / k, (b.top - s.top) / k, b.height / k]; }); };
const PLACES = { card: places("#card"), ask: places("#ask") };
function keep(where) { $("#kept").className = where || ""; if (where) [...$("#kept").children].forEach((e, i) => { const [x, y, h] = PLACES[where][i]; e.style.transform = `translate(${x}px, ${y}px) scale(${h / PLACES.ask[i][2]})`; }); }

const LABS = [["Rheingau"], ["Hessian Low<br>Mountain Range"], ["North Hessian<br>Loess Plain"], ["Havelland"], ["East<br>Brandenburg"]], GAP = 24.4;
$("#names").innerHTML = LABS.map(([n], i) => `<span style="left:${V.WIDE.x + (i - 3) * GAP * V.WIDE.px}px;--wait:${1.2 + [1.0, 0.7, 0.35, 0, 0.35][i]}s">${n}</span>`).join("");
let step = 0, dive = 0, future = 0, talks = 0, wide = 0, others = 0, last = null;
function show(n, instant = false) {
  step = Math.max(0, Math.min(LAST, n));
  if (instant) { dive = step > 0 ? 1 : 0; future = step > 1 ? 1 : 0; talks = step > 3 ? 99 : 0; wide = step > 3 ? 1 : 0; others = step > 3 ? 99 : 0; }
  all("[data-from]").forEach((e) => e.classList.toggle("show", step >= e.dataset.from && step <= e.dataset.to)); keep(["", "card", "ask", "ask"][step]);
  const on = (q, yes) => $(q).classList.toggle("show", yes); on("#place", step > 0 && step < 4); on("#names", step === 4); c.classList.toggle("show", step === 4);
}
const run = (v, on, dt, max, back = 8) => (on ? Math.min(99, v + dt) : Math.max(0, Math.min(v, max) - dt * back));
const put = (e, p, k, dx = 0) => { e.style.opacity = k; if (k > 0) e.style.transform = `translate(${p[0] + dx}px, ${p[1]}px)`; };
let said = -1; const SEED = $("#paths .seed"), RING = $("#paths .ring"), PATH = $("#paths path");
function frame(now) {
  const dt = last === null ? 0 : Math.max(0, Math.min(0.1, (now - last) / 1000)); last = now;
  if (step > 3 && talks < V.PLAN.end + 2) talks = V.PLAN.end + 2;
  dive = clamp(dive + (step > 0 ? dt / 1.5 : future > 0 ? 0 : -dt / 1.1)); future = clamp(future + (step > 1 ? dt / 2.6 : talks > 0 ? 0 : -dt / 1.2)); wide = clamp(wide + (step > 3 ? dt / 2.2 : -dt / 1.6)); others = run(others, step > 3, dt, 2.6, 3); talks = run(talks, step > 2 && future > 0.9, dt, V.PLAN.all, 14);
  const out = ease(clamp(dive / 0.55)), up = ease(clamp((dive - 0.3) / 0.7)), net = $("#net"); net.style.opacity = 1 - out; net.style.transformOrigin = "372px 350px"; net.style.transform = `scale(${1 + 1.9 * out})`; net.style.visibility = out < 1 ? "" : "hidden"; if (out < 1) N.draw(dt, { view: N.BLOCK, near: 1, first: FIRST, lift: 0, talks: 99 });
  const s = ease(wide), small = NEAR.px * 0.22, px = wide > 0 ? Math.exp(mix(Math.log(NEAR.px), Math.log(V.WIDE.px), s)) : mix(small, NEAR.px, up), k = (px - NEAR.px) / (V.WIDE.px - NEAR.px), view = wide > 0 ? { px, x: mix(NEAR.x, V.WIDE.x, k), y: mix(NEAR.y, V.WIDE.y, k) } : { px, x: mix(372, NEAR.x, up), y: mix(350, NEAR.y, up) };
  $("#land").style.opacity = clamp(up / 0.15); if (up > 0) V.draw(dt, { view, future, talks, others });
  const year = Math.round(mix(NOW, THEN, ease(clamp((future - 0.05) / 0.85)))); $("#place b").textContent = year === NOW ? "today" : year;
  const q = step === 3 ? V.says : null, b = $("#bubble"); if (q) { if (said !== q.i) { said = q.i; b.firstChild.innerHTML = V.IDEAS[q.i].text; } const w = b.offsetWidth, left = Math.max(20, Math.min(676 - w, q.at[0] - w * (q.side < 0 ? 0.84 : 0.16))); b.lastChild.style.left = `${q.at[0] - left}px`; put(b, [left, q.at[1] - b.offsetHeight - 11 + 6 * (1 - q.k)], q.k); } else put(b, null, 0);
  const d = step === 3 ? V.dots : null; put($(".dots"), d && [d[0] - 20, d[1] - 34], d ? 1 : 0);
  const p = step === 3 ? V.drop : null; $("#paths").style.display = p ? "" : "none"; if (p) { const [x0, y0] = p.from, [x1, y1] = p.to, cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - 26, e = ease(p.k), a = 1 - e, at = (f, m, g) => a * a * f + 2 * a * e * m + e * e * g, x = at(x0, cx, x1), y = at(y0, cy, y1), hide = p.ring > 0 ? 0 : 1;
    PATH.setAttribute("d", `M${x0} ${y0}Q${mix(x0, cx, e)} ${mix(y0, cy, e)} ${x} ${y}`); PATH.style.opacity = hide * 0.55; SEED.setAttribute("cx", x); SEED.setAttribute("cy", y); SEED.style.opacity = hide; for (const [n, v] of Object.entries({ cx: x1, cy: y1, rx: 8 + 120 * p.ring, ry: (8 + 120 * p.ring) * 0.58 })) RING.setAttribute(n, v); RING.style.opacity = p.ring > 0 ? (1 - p.ring) * 0.9 : 0; }
  requestAnimationFrame(frame);
}
const NEAR = V.NEAR, FIRST = [[0, 0], [0, 0], [0, 0], [0, 0]];
N.draw(0, { view: N.BLOCK, near: 1, first: FIRST, lift: 0, talks: 99 }); V.draw(0, { view: NEAR, future: 0, talks: 0, others: 0 }); V.draw(0, { view: V.WIDE, future: 0.5, talks: 99, others: 99 });
$("#wait").remove(); show(Number(location.hash.slice(1)) || 0, true); requestAnimationFrame(frame);
addEventListener("keydown", (e) => { if (["ArrowRight", " ", "PageDown"].includes(e.key)) { e.preventDefault(); show(step + 1); } if (["ArrowLeft", "PageUp"].includes(e.key)) show(step - 1); });
$("#stage").addEventListener("click", () => show(step + 1));
