const COLOURS = ["var(--environment)", "var(--society)", "var(--institutions)"];
const NAMES = [["Environmental conditions"], ["Socio-economic conditions", "and actor constellations"], ["Institutional conditions"]];
const LOOKS = {
  cut: {
    land: '<image href="assets/block.png" width="1200" height="675"/>', place: "translate(-110px,130px) scale(.72)",
    strands: ["M138 301 C138 40 720 40 700 328", "M493 362 C560 345 620 340 700 340", "M261 471 C300 650 600 650 700 352"],
    labels: [[48, 96], [374, 204], [120, 598]], plates: false,
    institutions: '<path class="rule" d="M179 280 L347 377 L516 279.5 L347.5 182.5 Z M515.6 474 L684 376.5 L742 343 M684 376.5 L516 279.5"/>',
  },
  aerial: {
    land: '<image href="assets/aerial-village.jpg" width="1200" height="675"/>', place: "none",
    strands: ["M430 230 C430 60 680 60 700 328", "M235 355 C235 660 600 660 700 352", "M600 380 C630 350 660 340 700 340"],
    labels: [[440, 78], [330, 622], [372, 470]], plates: true,
    institutions: `<path class="plots" d="${BOUNDARIES.plots}"/><path class="habitat" d="${BOUNDARIES.habitat}"/><path class="habitat" d="${BOUNDARIES.habitat}"/>`,
  },
};
const $ = (q) => document.querySelector(q), X0 = 700, X1 = 804, Y = 340, R = 15, TURN = (2 * Math.PI) / 3;

function build(look) {
  const L = LOOKS[look];
  $("#land").innerHTML = L.land + `<g class="p" data-from="3">${L.institutions}</g>`;
  let html = "";
  L.strands.forEach((d, i) => {
    const [x, y] = L.labels[i], n = NAMES[i], [sx, sy] = d.slice(1).split(" C")[0].split(" "), from = i + 1;
    const plate = L.plates ? `<rect class="plate" x="${x - 10}" y="${y - 24}" width="${n[1] ? 282 : 262}" height="${n[1] ? 58 : 34}" rx="3"/>` : "";
    html += `<g class="strand" data-from="${from}"><path class="halo" pathLength="1" d="${d}"/><path class="core" pathLength="1" style="stroke:${COLOURS[i]}" d="${d}"/>
      <circle cx="${sx}" cy="${sy}" r="9" style="fill:${COLOURS[i]}" stroke="#fff" stroke-width="2.5"/><circle r="5" fill="#fff" style="stroke:${COLOURS[i]}" stroke-width="2"><animateMotion dur="${3.4 + i * 0.5}s" repeatCount="indefinite" path="${d}"/></circle></g>
      <g class="p" data-from="${from}">${plate}<text class="name" x="${x}" y="${y}">${n[0]}</text>${n[1] ? `<text class="more" x="${x}" y="${y + 23}">${n[1]}</text>` : ""}</g>`;
  });
  const N = 56, segs = [], order = look === "cut" ? [0, 1, 2] : [0, 2, 1];
  order.forEach((i, k) => { const at = (j) => { const t = j / N, a = -Math.PI / 2 + k * TURN + t * 4 * Math.PI, grow = Math.min(1, t * 4), y0 = (k - 1) * 12; return [X0 + t * (X1 - X0), Y + y0 * (1 - grow) + R * Math.sin(a) * grow, Math.cos(a)]; };
    for (let j = 0; j < N; j++) { const a = at(j), b = at(j + 1); segs.push({ z: a[2], i, d: `M${a[0]} ${a[1]}L${b[0]} ${b[1]}` }); } });
  html += '<g class="p strand" data-from="4">' + segs.sort((a, b) => a.z - b.z).map((s) => `<path class="seg" stroke="#fff" stroke-width="9" style="stroke-linecap:butt" d="${s.d}"/><path class="seg" style="stroke:${COLOURS[s.i]}" stroke-width="6" d="${s.d}"/>`).join("") + "</g>";
  $("#strands").innerHTML = html;
  document.querySelectorAll("nav button").forEach((b) => b.classList.toggle("on", b.dataset.look === look));
}
let [look, step] = (location.hash.slice(1) || "cut-0").split("-"); step = Number(step) || 0; if (!LOOKS[look]) look = "cut";
function show(n) {
  step = Math.max(0, Math.min(5, n)); const on = (e, yes) => e.classList.toggle("show", yes);
  document.querySelectorAll("[data-from]").forEach((e) => on(e, step >= +e.dataset.from));
  on($("#panes"), true); on($("#band"), step >= 4); $("#stage").classList.toggle("pale", step === 5);
  $("#land").style.transform = LOOKS[look].place;
}
const next = () => { if (step === 5 && look === "cut" && parent === window) location.href = "scene-7-3.html"; else show(step + 1); };
{ const l1 = $("#l1"), x = l1.getStartPositionOfChar(18).x; $("#under").setAttribute("x", x); $("#under").setAttribute("width", l1.getEndPositionOfChar(28).x - x); }
function choose(l) { look = l; build(l); requestAnimationFrame(() => show(step)); }
addEventListener("keydown", (e) => { if (["ArrowRight", " ", "PageDown"].includes(e.key)) { e.preventDefault(); next(); } if (["ArrowLeft", "PageUp"].includes(e.key)) show(step - 1); if (e.key === "1") choose("cut"); if (e.key === "2") choose("aerial"); });
$("#stage").addEventListener("click", next);
document.querySelectorAll("nav button").forEach((b) => b.addEventListener("click", () => { choose(b.dataset.look); b.blur(); }));
choose(look);
