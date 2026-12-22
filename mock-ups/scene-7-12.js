const $ = (q) => document.querySelector(q), all = (q) => document.querySelectorAll(q), clamp = (t) => Math.min(1, Math.max(0, t));
const LAST = 1;
const ease = (a, b, k) => { const t = clamp((k - a) / (b - a)); return t * t * (3 - 2 * t); }, mix = (a, b, t) => a + (b - a) * t, f1 = (v) => v.toFixed(1);
function fit() { const k = Math.min(innerWidth / 1200, innerHeight / 675); $("#stage").style.transform = `scale(${k}) translate(-50%, -50%)`; } fit(); addEventListener("resize", fit);
const POSTERS = [
  { letter: "a", title: "Data and Modelling<br>Infrastructure for Living Labs", line: "with the Living Lab Explorer to try out", people: [["Benjamin Black", null]], picture: "poster-a.png" },
  { letter: "b", title: "The people in our Living Labs", line: "social network analysis", people: [["Name to come", null]], picture: "network-analysis.png" },
  { letter: "c", title: "Zukunft Land and its network managers", line: "with the visions of the five Living Labs", people: [["Nina Hagemann", null]], who: "Nina Hagemann and the network managers", picture: "zukunft-land.svg", inset: 9 },
  { letter: "d", title: "Innovation Fields", line: "a shared space for co-design<br>across the Living Labs", people: [["Name to follow", null]], picture: "poster-d.png" },
  { letter: "e", title: "KoopWein", line: "cooperative payment models for viticulture", people: [["Name to follow", null]], picture: "poster-e.png" },
  { letter: "f", title: "Paludiculture in the Havelland", line: "farming on rewetted peatland", people: [["Name to follow", null]], picture: "poster-f.png" },
  { letter: "g", title: "Resilient Farming Systems", line: "assessing with stakeholders<br>how resilient farms are", people: [["Name to follow", null]], picture: "poster-g.png" },
  { letter: "h", title: "Policy Labs", line: "how innovations might function<br>in a policy and regulatory setting", people: [["Name to follow", null]], picture: "poster-h.png" },
  { letter: "i", title: "Social-ecological monitoring", line: "making change visible across scales and actors", people: [["Name to follow", null], ["Name to follow", null]], picture: "poster-i.png" },
  { letter: "k", title: "Cooperation within and<br>beyond our Living Labs", line: "through projects and networks", people: [["Name to follow", null]], picture: "poster-k.png" },
];
const COLUMNS = [{ x: 36, text: 184 }, { x: 604, text: 226 }], ROWS = { y: 106, gap: 110, each: 5 }, CORNER = [36, 562];
const SMALL = { w: 60.7, h: 85.5, head: 19.5, letter: [8.9, 15.1, 15], img: [7.1, 24.8, 47.8], words: 1, foot: 11.5, face: [48, 12.5, 80 / 86] };
const WIDE = { w: 102, h: 91, head: 21, letter: [9, 16.3, 17], img: [7, 24.5, 88], words: 0, foot: 9, face: [88, 9, 1] };
const blend = (a, b, k) => Object.fromEntries(Object.keys(a).map((n) => [n, Array.isArray(a[n]) ? a[n].map((v, i) => mix(v, b[n][i], k)) : mix(a[n], b[n], k)]));

const NS = "http://www.w3.org/2000/svg", set = (e, o) => { for (const k in o) e.setAttribute(k, typeof o[k] === "number" ? o[k].toFixed(2) : o[k]); };
const ITEMS = POSTERS.map((P, i) => {
  const box = document.createElement("div"), col = COLUMNS[Math.floor(i / ROWS.each)], svg = document.createElementNS(NS, "svg"), part = (tag, cls) => { const e = document.createElementNS(NS, tag); e.setAttribute("class", cls); svg.append(e); return e; };
  box.className = "item"; svg.setAttribute("class", "sheet"); $("#menu").append(box); box.append(svg);
  const S = { feet: part("path", "line"), paper: part("rect", "paper"), head: part("path", "head"), letter: part("text", "letter"), img: part("image", "img"), words: part("path", "words"), edge: part("rect", "line") };
  S.letter.textContent = P.letter; S.img.setAttribute("href", `assets/${P.picture}`);
  box.insertAdjacentHTML("beforeend", `<div class="faces">${P.people.map(portrait).join("")}</div><div class="text"><b>${P.title}</b><span>${P.line}</span><span class="who">${P.who || P.people.map((p) => p[0]).join(", ")}</span></div>`);
  const text = box.querySelector(".text"); text.style.left = `${col.text}px`; text.style.top = `${WIDE.h / 2 + 4}px`; text.style.width = `${(i < ROWS.each ? COLUMNS[1].x - 12 : 1192) - col.x - col.text}px`;
  return { ...P, box, S, text, faces: box.querySelector(".faces"), to: [col.x, ROWS.y + (i % ROWS.each) * ROWS.gap] };
});
function sheet(I, k) {
  const g = blend(SMALL, WIDE, k), { S } = I, r = 2.7, inset = (I.inset || 0) * k;
  for (const e of [S.paper, S.edge]) set(e, { x: 1.3, y: 1.3, width: g.w - 1.3, height: g.h - 1.3, rx: r });
  set(S.head, { d: `M1.3 ${f1(1.3 + r)}a${r} ${r} 0 0 1 ${r} -${r}H${f1(g.w - r)}a${r} ${r} 0 0 1 ${r} ${r}V${f1(g.head)}H1.3z` });
  set(S.feet, { d: `M${f1(g.w * 0.28)} ${f1(g.h)}l-6.2 ${f1(g.foot)}M${f1(g.w * 0.74)} ${f1(g.h)}l6.2 ${f1(g.foot)}` });
  set(S.letter, { x: g.letter[0], y: g.letter[1], "font-size": g.letter[2] });
  set(S.img, { x: g.img[0], y: g.img[1], width: g.img[2] - inset, height: g.img[2] / 1.42, preserveAspectRatio: "xMidYMid slice" });
  set(S.words, { d: "M7.1 65.5h47.8M7.1 71.7h47.8M7.1 77.9h30" }); S.words.style.opacity = clamp(1 - 2.5 * k);
  I.faces.style.transform = `translate(${f1(g.face[0])}px, ${f1(g.face[1])}px) scale(${g.face[2].toFixed(3)})`;
}
const signK = posterSign({ letter: "k", title: "Cooperation within and<br>beyond our Living Labs", line: "projects and networks in our Living Labs, and beyond them", people: [["Name to follow", null]], picture: "poster-k.png" }); signK.classList.add("show"); $("#sign-k").append(signK);
const ONE = { map: [0, 0.9], leave: 0.35, gap: 0.24, flight: 1.05, logo: [3.3, 4], end: 4.2 };
function draw(t) {
  const on = step === 1, was = on ? 1 - ease(...ONE.map, t) : 1; $("#was").style.opacity = was; $("#was").style.display = was > 0 ? "" : "none";
  $("#sign-k").classList.toggle("gone", on); $("#logo").style.opacity = on ? ease(...ONE.logo, t) : 0;
  ITEMS.forEach((I, i) => {
    const start = ONE.leave + i * ONE.gap, k = on ? ease(start, start + ONE.flight, t) : 0, last = i === ITEMS.length - 1;
    const seen = !on ? 0 : last ? 1 : ease(start, start + 0.15, t); I.box.style.display = seen > 0 ? "" : "none"; if (!seen) return;
    I.box.style.opacity = seen; const s = (t - start) / ONE.flight, far = i >= ROWS.each;
    I.box.style.transform = `translate(${f1(mix(CORNER[0], I.to[0], far ? ease(0, 0.7, s) : k))}px, ${f1(mix(CORNER[1], I.to[1], far ? ease(0.35, 1, s) : k))}px)`;
    sheet(I, k); I.text.style.opacity = ease(start + ONE.flight - 0.15, start + ONE.flight + 0.35, t);
  });
}
let step = 0, t = 0, last = null, running = false;
function show(n, instant = false) {
  const was = step; step = Math.max(0, Math.min(LAST, n)); if (instant) t = 99; else if (step !== was) t = step > was ? 0 : 99;
  if (instant) { document.body.classList.add("instant"); setTimeout(() => document.body.classList.remove("instant"), 60); }
  all("[data-from]").forEach((e) => e.classList.toggle("show", step >= e.dataset.from && step <= e.dataset.to));
  if (!running) { running = true; last = null; requestAnimationFrame(frame); }
}
function frame(now) {
  t += last === null ? 0 : Math.max(0, Math.min(0.1, (now - last) / 1000)); last = now; draw(t);
  running = step === 1 && t < ONE.end; if (running) requestAnimationFrame(frame);
}
show(Number(location.hash.slice(1)) || 0, true);
addEventListener("keydown", (e) => { if (["ArrowRight", " ", "PageDown"].includes(e.key)) { e.preventDefault(); show(step + 1); } if (["ArrowLeft", "PageUp"].includes(e.key)) show(step - 1); });
$("#stage").addEventListener("click", () => show(step + 1));
