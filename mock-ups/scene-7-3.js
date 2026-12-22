const LABS = [
  { id: "rheingau", name: "Rheingau", feature: "Viticulture on steep slopes above the Rhine", where: [4, 48, "middle"] },
  { id: "hessian-low-mountain", name: "Hessian Low Mountain Range", feature: "Cattle and grassland in the uplands", where: [26, 20, "start"] },
  { id: "north-hessian-loess", name: "North Hessian Loess Plain", feature: "Organic farming on fertile loess", where: [30, 8, "start"] },
  { id: "havelland", name: "Havelland", feature: "Peatland meadows, drained for decades", where: [-6, 42, "middle"] },
  { id: "east-brandenburg", name: "East Brandenburg", feature: "Arable farming on dry, sandy soils", where: [4, 42, "start"] },
];
const CITIES = [["Berlin", 13.4, 52.52, 0, 17], ["Hamburg", 9.99, 53.55, 0, 19], ["Cologne", 6.96, 50.94, 0, 22], ["Frankfurt", 8.75, 50.13, 18, 4, "start"], ["Munich", 11.58, 48.14, 0, 23], ["Dresden", 13.74, 51.05, 0, 17]], LENS = { x: 880, y: 376, r: 274 }, LAST = 6;

const $ = (q) => document.querySelector(q), set = (e, o) => { for (const k in o) e.setAttribute(k, o[k]); }, ease = (t) => t * t * (3 - 2 * t), clamp = (t) => Math.min(1, Math.max(0, t));
const G = makeGermany($("#land"), 1200, 675);
$("#labels").innerHTML = CITIES.map(([n, a, b, dx, dy, to = "middle"]) => { const [x, y] = G.at(a, b); return `<text class="city" x="${x + dx}" y="${y + dy}" text-anchor="${to}">${n}</text>`; }).join("") + LABS.map((l) => { const [x, y] = G.region(l.id), [a, b, t] = l.where; return `<text class="where" x="${x + a}" y="${y + b}" text-anchor="${t}">${l.name}</text>`; }).join("");
const sign = posterSign({ letter: "a", title: "Data and Modelling<br>Infrastructure for Living Labs", line: "with the Living Lab Explorer to try out", people: [["Benjamin Black", null]], picture: "explorer-landscape.png" }); $("#sign").append(sign);
const view = explorerView($("#stage")); $("#stage").append($("#sign")); EXPLORER.region = G.flatRegion("east-brandenburg"); let tour = 0;
const WAY = { wait: 0.4, all: 4.4, band: { x: -8, y: 262, w: 508, h: 76 }, chip: { x: 688, y: 152, s: 0.92 } }, part = (a, b, v) => ease(clamp((v - a) / (b - a))), mix = (a, b, v) => a + (b - a) * v;
let t = location.hash ? WAY.all : -WAY.wait;
const D = makeDomains($("#panes")), W0 = $("#l1").getStartPositionOfChar(18).x, LINE = 294, WIDE = $("#word").getComputedTextLength(), N = 120;
function even(q) {
  const area = q.reduce((s, [a, b], i) => { const [c, d] = q[(i + 1) % q.length]; return s + a * d - c * b; }, 0); if (area < 0) q = [...q].reverse();
  const i0 = q.reduce((m, p, i) => (p[0] + p[1] < q[m][0] + q[m][1] ? i : m), 0); q = [...q.slice(i0), ...q.slice(0, i0)]; q.push(q[0]);
  const L = [0]; for (let i = 1; i < q.length; i++) L.push(L[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1])); let j = 0;
  return Array.from({ length: N }, (_, k) => { const s = (k / N) * L[L.length - 1]; while (L[j + 1] < s) j++; const f = (s - L[j]) / (L[j + 1] - L[j] || 1); return [mix(q[j][0], q[j + 1][0], f), mix(q[j][1], q[j + 1][1], f)]; });
}
const onStage = ([x, z]) => { const [a, b] = G.at(10.4 + x / (Math.cos((51.2 * Math.PI) / 180) * 2.78), 51.2 - z / 2.78); return [a, b - G.LIFT * G.BLOCK.px * G.COS]; };
const PLACES = LABS.map((l) => ({ at: G.region(l.id), rings: GERMANY.labs[l.id].filter((q) => q.length > 8).map((q) => even(q.slice(0, -1).map(onStage))) }));
$("#places").innerHTML = PLACES.map(() => "<path/>").join(""); $("#holes").innerHTML = PLACES.map((p) => `<circle cx="${p.at[0]}" cy="${p.at[1]}" r="0" fill="url(#soft)"/>`).join("");
const pieces = [...$("#places").children], holes = [...$("#holes").children], outline = (q) => "M" + q.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join("L") + "Z";
function way(dt) {
  t = Math.min(WAY.all, t + dt * (step ? 2.5 : 1)); const v = Math.max(0, t), B = WAY.band, C = WAY.chip, k = part(0.1, 0.9, v), m = part(0.3, 1.2, v), fade = part(0, 0.3, v);
  $("#old").style.opacity = 0.22 * (1 - part(0, 0.5, v)); for (const q of ["#inter", "#l2"]) $(q).style.opacity = 0.28 * (1 - part(0, 0.3, v));
  const s = mix(1, C.s, k), x = mix(W0, C.x, k), y = mix(LINE, C.y, k); set($("#word"), { transform: `translate(${x} ${y}) scale(${s})` }); set($("#chip"), { x: x - 12, y: y - 27 * s, width: WIDE * s + 24, height: 38 * s }); $("#chip").style.opacity = part(0.1, 0.4, v);
  set($("#under"), { x, y: y + 6 * s, width: WIDE * s * (1 - k) }); document.querySelectorAll(".claim").forEach((q) => (q.style.opacity = part(0.75, 1.4, v)));
  const rest = { kind: 1 - fade, aim: 1 - fade, ask: 1 - fade }; D.draw(D.left, D.mark, m, [rest, rest]); D.root.style.opacity = m < 1 ? mix(0.22, 1, part(0, 0.8, v)) : 0; $("#mark").style.opacity = m < 1 ? 0 : "";
  const w = B.w / 5, gap = 9 * part(0.2, 0.9, v); set($("#whole"), { x: B.x, y: B.y, width: gap > 0 ? 0 : B.w, height: B.h });
  PLACES.forEach((p, i) => { const k = part(1.15 + i * 0.17, 2.35 + i * 0.17, v), x = B.x + i * w + gap / 2, q = even([[x, B.y], [x + w - gap, B.y], [x + w - gap, B.y + B.h], [x, B.y + B.h]]), dip = 40 * Math.sin(Math.PI * k);
    pieces[i].style.strokeOpacity = k; set(pieces[i], { d: p.rings.map((ring) => outline(ring.map((a, j) => [mix(q[j][0], a[0], k), mix(q[j][1], a[1], k) + dip]))).join("") }); });
  holes.forEach((h, i) => set(h, { r: 720 * part(2.2 + i * 0.17, 3.7 + i * 0.17, v) ** 2 }));
  if (t === WAY.all) { $("#way").style.display = "none"; $("#mark").style.opacity = ""; $("#mark").classList.remove("both"); $("#labels").classList.toggle("off", step > 5); }
}
let step = 0, lensOpen = 0, shown = -1, page = 0; const lab = () => (step > 0 && step < 6 ? step - 1 : -1);
function fill(i) { shown = i; set($("#view"), { href: `assets/block-${LABS[i].id}.png` }); $(".big").textContent = LABS[i].name; $(".feature").textContent = LABS[i].feature; }
function show(n, instant = false) {
  step = Math.max(0, Math.min(LAST, n)); const i = lab(); G.go(step ? LABS[Math.min(4, step - 1)].id : null, { instant, map: step > 5 }); if (instant) { page = step > 5 ? 1 : 0; tour = step > 5 ? 99 : 0; lensOpen = i >= 0 ? 1 : 0; if (i >= 0) fill(i); }
  document.querySelectorAll(".where").forEach((e, k) => e.classList.toggle("show", step > k + 1 || (instant && step > k))); for (const e of ["#labels", "#mark"]) $(e).classList.toggle("off", step > 5 || (e === "#labels" && t < WAY.all)); $("#ask").classList.toggle("off", step > 0); G.lit = step === 0;
}
function lens([a, b, r0]) {
  const on = lensOpen > 0.002; $("#lens").style.display = $("#rays").style.display = on ? "" : "none"; if (!on) return;
  const e = ease(lensOpen), x = a + (LENS.x - a) * e, y = b + (LENS.y - b) * e, r = r0 + (LENS.r - r0) * e, w = r * 1.76; for (const q of ["#clip", ".glass", ".rim"]) set($(q), { cx: x, cy: y, r }); set($(".shade"), { cx: x, cy: y + 5 * e, r: r * 1.055 });
  set($("#view"), { x: x - w / 2, y: y - w * 0.49, width: w, height: w * 0.9556 }); $("#lens").style.opacity = clamp(lensOpen * 6);
  const d = Math.hypot(x - a, y - b); if (d < r - r0 + 4) return set($("#rays"), { d: "" }); const t = Math.atan2(y - b, x - a), k = Math.acos((r0 - r) / d);
  set($("#rays"), { d: [1, -1].map((s) => { const c = Math.cos(t + s * k), q = Math.sin(t + s * k); return `M${a + r0 * c} ${b + r0 * q}L${x + r * c} ${y + r * q}`; }).join("") });
}
let last = null;
function frame(now) {
  const dt = last === null ? 0 : Math.max(0, Math.min(0.1, (now - last) / 1000)); last = now; const i = lab(), still = step > 5 && G.flat === 1 && page === 1; if (still) tour += dt; else if (step < 6) tour = page ? tour : 0;
  if (t < WAY.all) way(dt);
  if (!still) {
    const ring = G.draw(dt), ready = i >= 0 && t === WAY.all && G.arrived > 0.93 && (shown === i || lensOpen === 0); lensOpen = clamp(lensOpen + (ready ? dt / 0.9 : -dt / 0.4)); if (i >= 0 && lensOpen === 0 && shown !== i) fill(i);
    if (ready) document.querySelectorAll(".where")[i].classList.add("show");
    $("#title").classList.toggle("show", ready && lensOpen > 0.55); lens(ring); page = clamp(page + (step > 5 && G.flat > 0.95 ? dt / 0.7 : -dt / 0.3)); view.el.style.opacity = ease(page);
  }
  if (page > 0) view.draw(tour);
  sign.classList.toggle("show", step === 6 && page === 1 && tour > 2);
  requestAnimationFrame(frame);
}
for (const l of LABS) { l.image = new Image(); l.image.src = `assets/block-${l.id}.png`; l.image.decode().catch(() => {}); }
way(0); show(Number(location.hash.slice(1)) || 0, true); requestAnimationFrame(frame);
addEventListener("keydown", (e) => { if (["ArrowRight", " ", "PageDown"].includes(e.key)) { e.preventDefault(); show(step + 1); } if (["ArrowLeft", "PageUp"].includes(e.key)) { if (step === 0 && parent === window) location.href = "scene-7-2.html#5"; else show(step - 1); } });
$("#stage").addEventListener("click", () => show(step + 1));
